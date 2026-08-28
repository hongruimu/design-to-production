import {
  evaluateExperimentBaselineArchive,
  type ExperimentBaselineArchiveEvaluation,
} from './experiment-baseline-runtime.ts';
import {
  readExperiment02BaselineEvidence,
  type Experiment02BaselineEvidence,
} from './experiment-02-baseline-evidence.ts';
import type {
  ExperimentCoverageGates,
  ExperimentEvidenceSourceIdentity,
} from './experiment-evidence-types.ts';

const EXPERIMENT_02_ID = 'experiment-02-generalization-challenge';
const EXPERIMENT_02_REQUIREMENT_ID = 'REQ-EXP02-GENERALIZATION';

export type Experiment02BaselineFailurePhase =
  | 'workflow-readiness'
  | 'source'
  | 'section-coverage'
  | 'text-coverage'
  | 'asset-coverage'
  | 'desktop-semantics'
  | 'mobile-semantics'
  | 'maintainability'
  | 'visual'
  | 'terminal-decision';

export interface Experiment02BaselineFailure {
  phase: Experiment02BaselineFailurePhase;
  reason: string;
}

export interface Experiment02BaselineEvaluation {
  status: 'passed' | 'failed';
  failedPhase?: Experiment02BaselineFailurePhase;
  manifestPath: string;
  archive: ExperimentBaselineArchiveEvaluation['archive'];
  failures: Experiment02BaselineFailure[];
  visual: {
    mismatchRatio: number | null;
    maxMismatchRatio: number | null;
    withinProductGate: boolean;
  };
}

export async function evaluateExperiment02Baseline(input: {
  workspaceRoot: string;
  manifestPath: string;
}): Promise<Experiment02BaselineEvaluation> {
  const baseline = await evaluateExperimentBaselineArchive(input);
  const visual = visualSummary(baseline.manifest.gates);

  if (baseline.archive.status === 'failed') {
    return failedResult(
      baseline,
      baseline.archive.failures.map((failure) => ({
        phase: 'workflow-readiness',
        reason: failure.reason,
      })),
      visual
    );
  }

  let evidence: Experiment02BaselineEvidence;

  try {
    evidence = await readExperiment02BaselineEvidence(baseline.archive.artifacts);
  } catch (error) {
    return failedResult(
      baseline,
      [{
        phase: 'workflow-readiness',
        reason: error instanceof Error ? error.message : String(error),
      }],
      visual
    );
  }

  const failures = [
    ...evaluateSource(baseline.manifest.source, baseline.manifest.experimentId, baseline.manifest.requirementId, evidence),
    ...evaluateCoveragePhase(
      'section-coverage',
      baseline.manifest.gates.sections,
      nestedRecord(evidence.delivery, 'designIr', 'coverage', 'sections'),
      ['discovered', 'classified', 'ambiguous']
    ),
    ...evaluateCoveragePhase(
      'text-coverage',
      baseline.manifest.gates.text,
      nestedRecord(evidence.delivery, 'designIr', 'coverage', 'text'),
      ['total', 'mapped', 'unmapped']
    ),
    ...evaluateCoveragePhase(
      'asset-coverage',
      baseline.manifest.gates.assets,
      nestedRecord(evidence.delivery, 'designIr', 'coverage', 'assets'),
      ['candidates', 'referenced', 'exported', 'failed', 'deferred']
    ),
    ...evaluateResponsiveTarget('desktop', 'desktop-semantics', baseline.manifest.gates, evidence.responsive),
    ...evaluateResponsiveTarget('mobile', 'mobile-semantics', baseline.manifest.gates, evidence.responsive),
    ...evaluateMaintainability(baseline.manifest.gates, evidence.evaluation),
    ...evaluateVisual(baseline.manifest.gates, evidence),
    ...evaluateTerminalDecision(baseline.manifest.gates, evidence.evaluation),
  ];

  if (failures.length > 0) {
    return failedResult(baseline, failures, visual);
  }

  return {
    status: 'passed',
    manifestPath: baseline.manifestPath,
    archive: baseline.archive,
    failures: [],
    visual,
  };
}

function evaluateSource(
  source: ExperimentEvidenceSourceIdentity,
  experimentId: string,
  requirementId: string,
  evidence: Experiment02BaselineEvidence
): Experiment02BaselineFailure[] {
  const failures: Experiment02BaselineFailure[] = [];
  const sourceArtifact = nestedRecord(evidence.delivery, 'sourceArtifact');

  if (experimentId !== EXPERIMENT_02_ID) {
    addFailure(failures, 'source', `Expected Experiment 02 id ${EXPERIMENT_02_ID}.`);
  }
  if (requirementId !== EXPERIMENT_02_REQUIREMENT_ID) {
    addFailure(failures, 'source', `Expected Experiment 02 requirement ${EXPERIMENT_02_REQUIREMENT_ID}.`);
  }
  if (source.sourceMode !== 'figma-api') {
    addFailure(failures, 'source', 'Experiment 02 accepted source must remain provider-backed figma-api evidence.');
  }

  compareValue(failures, 'source', 'delivery source id', sourceArtifact?.sourceId, source.sourceId);
  compareValue(failures, 'source', 'delivery source mode', sourceArtifact?.sourceMode, source.sourceMode);
  compareValue(failures, 'source', 'delivery source artifact hash', sourceArtifact?.sha256, source.sourceArtifactHash);
  compareValue(failures, 'source', 'delivery baseline hash', sourceArtifact?.baselineSha256, source.baselineHash);
  compareValue(failures, 'source', 'evaluation source mode', evidence.evaluation.sourceMode, source.sourceMode);
  compareValue(failures, 'source', 'delivery requirement id', evidence.delivery.requirementId, requirementId);
  compareValue(failures, 'source', 'evaluation experiment id', evidence.evaluation.experimentId, experimentId);
  compareValue(failures, 'source', 'evaluation requirement id', evidence.evaluation.requirementId, requirementId);

  return failures;
}

function evaluateCoveragePhase(
  phase: 'section-coverage' | 'text-coverage' | 'asset-coverage',
  expected: object | undefined,
  actual: Record<string, unknown> | undefined,
  fields: string[]
): Experiment02BaselineFailure[] {
  const failures: Experiment02BaselineFailure[] = [];

  if (!expected) {
    addFailure(failures, phase, `Accepted ${phase} gates are missing.`);
    return failures;
  }
  if (!actual) {
    addFailure(failures, phase, `Observed ${phase} evidence is missing.`);
    return failures;
  }

  const expectedValues = expected as Record<string, unknown>;
  for (const field of fields) {
    compareValue(failures, phase, `${phase} ${field}`, actual[field], expectedValues[field]);
  }

  return failures;
}

function evaluateResponsiveTarget(
  targetId: 'desktop' | 'mobile',
  phase: 'desktop-semantics' | 'mobile-semantics',
  gates: ExperimentCoverageGates,
  responsiveReport: Record<string, unknown>
): Experiment02BaselineFailure[] {
  const failures: Experiment02BaselineFailure[] = [];
  const expected = gates.responsive?.find((target) => target.id === targetId);
  const targets = Array.isArray(responsiveReport.targets) ? responsiveReport.targets : [];
  const actual = targets.find((target) => isRecord(target) && target.id === targetId);

  if (!expected) {
    addFailure(failures, phase, `Accepted ${targetId} responsive gate is missing.`);
    return failures;
  }
  if (!isRecord(actual)) {
    addFailure(failures, phase, `Observed ${targetId} responsive target is missing.`);
    return failures;
  }

  compareValue(failures, phase, `${targetId} role`, actual.role, expected.role);
  compareValue(failures, phase, `${targetId} width`, actual.width, expected.width);
  compareValue(failures, phase, `${targetId} height`, actual.height, expected.height);
  compareValue(
    failures,
    phase,
    `${targetId} horizontal overflow`,
    actual.horizontalOverflow,
    expected.horizontalOverflow
  );
  compareValue(failures, phase, `${targetId} render status`, actual.renderStatus, 'captured');

  if (targetId === 'desktop') {
    compareValue(failures, phase, 'desktop semantic role', actual.role, 'primary-visual-baseline');
  } else {
    compareValue(failures, phase, 'mobile semantic role', actual.role, 'responsive-behavior');
  }

  if (responsiveReport.status !== 'passed') {
    addFailure(failures, phase, 'Responsive report status must be passed.');
  }
  if (actual.horizontalOverflow !== false) {
    addFailure(failures, phase, `${targetId} must not have horizontal overflow.`);
  }
  if (typeof actual.documentWidth !== 'number' || actual.documentWidth > expected.width) {
    addFailure(failures, phase, `${targetId} document width exceeds its accepted viewport.`);
  }

  return failures;
}

function evaluateMaintainability(
  gates: ExperimentCoverageGates,
  evaluation: Record<string, unknown>
): Experiment02BaselineFailure[] {
  const failures: Experiment02BaselineFailure[] = [];
  const expected = gates.maintainability;
  const actual = nestedRecord(evaluation, 'maintainability');

  if (!expected) {
    addFailure(failures, 'maintainability', 'Accepted maintainability gates are missing.');
    return failures;
  }
  if (!actual) {
    addFailure(failures, 'maintainability', 'Observed maintainability evidence is missing.');
    return failures;
  }

  for (const [key, expectedValue] of Object.entries(expected)) {
    compareValue(failures, 'maintainability', `maintainability ${key}`, actual[key], expectedValue);
  }

  if (actual.fullPageScreenshotSubstitution !== false) {
    addFailure(failures, 'maintainability', 'Full-page screenshot substitution is not allowed.');
  }
  if (actual.handEditedGeneratedBusinessCode !== false) {
    addFailure(failures, 'maintainability', 'Hand-edited generated business code is not allowed.');
  }
  if (actual.missingAssetPlaceholderCount !== 0) {
    addFailure(failures, 'maintainability', 'Missing asset placeholders are not allowed.');
  }
  if (actual.sourceArtifactsTraceable !== true) {
    addFailure(failures, 'maintainability', 'Source artifacts must remain traceable.');
  }

  return failures;
}

function evaluateVisual(
  gates: ExperimentCoverageGates,
  evidence: Experiment02BaselineEvidence
): Experiment02BaselineFailure[] {
  const failures: Experiment02BaselineFailure[] = [];
  const expected = gates.visual;
  const actual = nestedRecord(evidence.delivery, 'visualReview');

  if (!expected) {
    addFailure(failures, 'visual', 'Accepted visual gates are missing.');
    return failures;
  }
  if (!actual) {
    addFailure(failures, 'visual', 'Observed visual evidence is missing.');
    return failures;
  }

  compareValue(failures, 'visual', 'visual status', actual.status, expected.status);
  compareValue(failures, 'visual', 'visual mismatch ratio', actual.mismatchRatio, expected.mismatchRatio);
  compareValue(failures, 'visual', 'visual product threshold', actual.maxMismatchRatio, expected.maxMismatchRatio);
  compareValue(failures, 'visual', 'evaluation mismatch ratio', evidence.evaluation.mismatchRatio, expected.mismatchRatio);

  if (typeof actual.mismatchRatio !== 'number' || actual.mismatchRatio > expected.maxMismatchRatio) {
    addFailure(failures, 'visual', 'Observed mismatch ratio exceeds the product gate.');
  }

  return failures;
}

function evaluateTerminalDecision(
  gates: ExperimentCoverageGates,
  evaluation: Record<string, unknown>
): Experiment02BaselineFailure[] {
  const failures: Experiment02BaselineFailure[] = [];
  const expected = gates.acceptance;
  const decision = nestedRecord(evaluation, 'decision');

  if (!expected) {
    addFailure(failures, 'terminal-decision', 'Accepted terminal decision gates are missing.');
    return failures;
  }

  compareValue(failures, 'terminal-decision', 'terminal status', evaluation.status, expected.status);
  compareValue(
    failures,
    'terminal-decision',
    'final acceptance',
    evaluation.finalAcceptance,
    expected.finalAcceptance
  );
  compareValue(failures, 'terminal-decision', 'terminal action', decision?.action, expected.decision);
  if (expected.ownerPhase !== undefined) {
    compareValue(failures, 'terminal-decision', 'terminal owner phase', evaluation.ownerPhase, expected.ownerPhase);
  }

  compareValue(failures, 'terminal-decision', 'accepted terminal status', evaluation.status, 'ready');
  compareValue(failures, 'terminal-decision', 'accepted final decision', evaluation.finalAcceptance, 'eligible');
  compareValue(failures, 'terminal-decision', 'accepted terminal action', decision?.action, 'stop-and-archive');
  compareValue(failures, 'terminal-decision', 'accepted owner phase', evaluation.ownerPhase, 'polish-stop');

  const blockers = Array.isArray(evaluation.blockers) ? evaluation.blockers : [];
  if (blockers.length > 0) {
    addFailure(failures, 'terminal-decision', 'Terminal evaluation contains blockers.');
  }

  return failures;
}

function visualSummary(gates: ExperimentCoverageGates): Experiment02BaselineEvaluation['visual'] {
  const mismatchRatio = gates.visual?.mismatchRatio ?? null;
  const maxMismatchRatio = gates.visual?.maxMismatchRatio ?? null;

  return {
    mismatchRatio,
    maxMismatchRatio,
    withinProductGate: mismatchRatio !== null
      && maxMismatchRatio !== null
      && mismatchRatio <= maxMismatchRatio,
  };
}

function failedResult(
  baseline: ExperimentBaselineArchiveEvaluation,
  failures: Experiment02BaselineFailure[],
  visual: Experiment02BaselineEvaluation['visual']
): Experiment02BaselineEvaluation {
  return {
    status: 'failed',
    failedPhase: failures[0]?.phase ?? 'workflow-readiness',
    manifestPath: baseline.manifestPath,
    archive: baseline.archive,
    failures,
    visual,
  };
}

function compareValue(
  failures: Experiment02BaselineFailure[],
  phase: Experiment02BaselineFailurePhase,
  label: string,
  actual: unknown,
  expected: unknown
): void {
  if (!Object.is(actual, expected)) {
    addFailure(failures, phase, `${label} does not match the accepted baseline.`);
  }
}

function addFailure(
  failures: Experiment02BaselineFailure[],
  phase: Experiment02BaselineFailurePhase,
  reason: string
): void {
  failures.push({ phase, reason });
}

function nestedRecord(
  value: Record<string, unknown>,
  ...keys: string[]
): Record<string, unknown> | undefined {
  let current: unknown = value;

  for (const key of keys) {
    if (!isRecord(current)) {
      return undefined;
    }
    current = current[key];
  }

  return isRecord(current) ? current : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
