import type {
  ExperimentBaselineManifest,
  ExperimentCoverageGates,
  ExperimentRunManifest,
} from './experiment-evidence-types.ts';
import { readGeneratedSourceDriftDecision, type GeneratedSourceDriftDecision } from './generated-source-drift.ts';
import {
  evaluateGeneratedSourcePolicy,
  type BaselineComparisonStatus,
  type BaselineSyncStatus,
} from './generated-source-policy.ts';
import { hasAppliedBaselineSyncDriftDecision } from './generated-source-baseline-sync-drift-decision.ts';

export type ExperimentCandidateGatePhase =
  | 'source'
  | 'generated-source'
  | 'section-coverage'
  | 'text-coverage'
  | 'asset-coverage'
  | 'runtime'
  | 'responsive'
  | 'maintainability'
  | 'visual'
  | 'terminal-decision';

export interface ExperimentCandidateGateCheck {
  phase: ExperimentCandidateGatePhase;
  status: 'passed' | 'failed' | 'not-applicable';
  reasons: string[];
}

export interface ExperimentCandidateGateEvaluation {
  status: 'passed' | 'failed';
  failedPhase?: ExperimentCandidateGatePhase;
  baselineComparisonStatus: BaselineComparisonStatus;
  baselineSyncStatus: BaselineSyncStatus;
  strictGeneratedSourceStatus: 'passed' | 'failed';
  candidateGeneratedSourceStatus: 'passed' | 'failed';
  candidateGateStatus: 'passed' | 'failed';
  generatedSourceDrift: GeneratedSourceDriftDecision;
  allowedClaims: string[];
  forbiddenClaims: string[];
  checks: ExperimentCandidateGateCheck[];
}

export interface EvaluateExperimentCandidateGatesInput {
  manifest: ExperimentBaselineManifest;
  runManifest: ExperimentRunManifest;
  deliveryReport: unknown;
  verificationReport: unknown;
  responsiveReport?: unknown;
  evaluationReport: unknown;
  generatedSourceComparatorReport?: unknown;
}

export function evaluateExperimentCandidateGates(
  input: EvaluateExperimentCandidateGatesInput
): ExperimentCandidateGateEvaluation {
  const generatedSource = generatedSourceCheck(input);
  const visual = visualCheck(input);
  const checks = [
    sourceCheck(input),
    generatedSource.check,
    coverageCheck(
      'section-coverage',
      input.manifest.gates.sections,
      nestedRecord(input.deliveryReport, 'designIr', 'coverage', 'sections'),
      ['discovered', 'classified'],
      ['ambiguous']
    ),
    coverageCheck(
      'text-coverage',
      input.manifest.gates.text,
      nestedRecord(input.deliveryReport, 'designIr', 'coverage', 'text'),
      ['total', 'mapped'],
      ['unmapped']
    ),
    coverageCheck(
      'asset-coverage',
      input.manifest.gates.assets,
      nestedRecord(input.deliveryReport, 'designIr', 'coverage', 'assets'),
      ['candidates', 'referenced', 'exported'],
      ['failed', 'deferred']
    ),
    runtimeCheck(input),
    responsiveCheck(input),
    maintainabilityCheck(input),
    visual,
    terminalDecisionCheck(input),
  ];
  enforceGeneratedSourceVisualEvidence(generatedSource.check, generatedSource.policy.drift, visual);
  const failedCheck = checks.find((check) => check.status === 'failed');
  const candidateGateStatus = failedCheck ? 'failed' : 'passed';
  const allowedClaims = candidateGateStatus === 'passed'
    ? generatedSource.policy.allowedClaims
    : [];

  return {
    status: candidateGateStatus,
    ...(failedCheck ? { failedPhase: failedCheck.phase } : {}),
    baselineComparisonStatus: generatedSource.policy.baselineComparisonStatus,
    baselineSyncStatus: generatedSource.policy.baselineSyncStatus,
    strictGeneratedSourceStatus: generatedSource.policy.strictHashStatus,
    candidateGeneratedSourceStatus: generatedSource.policy.candidateGeneratedSourceStatus,
    candidateGateStatus,
    generatedSourceDrift: generatedSource.policy.drift,
    allowedClaims,
    forbiddenClaims: generatedSource.policy.forbiddenClaims,
    checks,
  };
}

function sourceCheck(input: EvaluateExperimentCandidateGatesInput): ExperimentCandidateGateCheck {
  const reasons: string[] = [];
  const expected = input.manifest.source;
  const deliverySource = nestedRecord(input.deliveryReport, 'sourceArtifact');

  compareEqual(reasons, 'experiment id', input.runManifest.experimentId, input.manifest.experimentId);
  compareEqual(reasons, 'requirement id', input.runManifest.requirementId, input.manifest.requirementId);
  compareEqual(reasons, 'run source id', input.runManifest.source.sourceId, expected.sourceId);
  compareEqual(reasons, 'run source mode', input.runManifest.source.sourceMode, expected.sourceMode);
  compareEqual(
    reasons,
    'run source artifact hash',
    input.runManifest.source.sourceArtifactHash,
    expected.sourceArtifactHash
  );
  compareEqual(reasons, 'run baseline hash', input.runManifest.source.baselineHash, expected.baselineHash);
  compareEqual(reasons, 'delivery source id', deliverySource?.sourceId, expected.sourceId);
  compareEqual(reasons, 'delivery source mode', deliverySource?.sourceMode, expected.sourceMode);
  compareEqual(reasons, 'delivery source artifact hash', deliverySource?.sha256, expected.sourceArtifactHash);
  compareEqual(reasons, 'delivery baseline hash', deliverySource?.baselineSha256, expected.baselineHash);

  for (const [label, report] of [
    ['delivery', input.deliveryReport],
    ['verification', input.verificationReport],
    ['responsive', input.responsiveReport],
    ['evaluation', input.evaluationReport],
  ] as const) {
    const identity = nestedRecord(report, 'evidenceIdentity');
    if (!identity) {
      continue;
    }
    compareEqual(reasons, `${label} run id`, identity.runId, input.runManifest.runId);
  }

  return check('source', reasons);
}

function generatedSourceCheck(
  input: EvaluateExperimentCandidateGatesInput
): { check: ExperimentCandidateGateCheck; policy: ReturnType<typeof evaluateGeneratedSourcePolicy> } {
  const accepted = input.manifest.artifacts.find((artifact) => artifact.role === 'generated-source');
  const candidate = input.runManifest.artifacts.find((artifact) => artifact.role === 'generated-source');
  const policy = evaluateGeneratedSourcePolicy({
    accepted,
    candidate,
    mode: input.runManifest.mode,
    drift: readGeneratedSourceDriftDecision(
      input.generatedSourceComparatorReport,
      input.evaluationReport,
      input.deliveryReport,
      input.verificationReport,
      input.responsiveReport
    ),
    baselineSyncAuthorized: hasAppliedBaselineSyncDriftDecision(input.generatedSourceComparatorReport),
  });

  return {
    check: check('generated-source', policy.reasons),
    policy,
  };
}

function enforceGeneratedSourceVisualEvidence(
  generatedSource: ExperimentCandidateGateCheck,
  drift: GeneratedSourceDriftDecision,
  visual: ExperimentCandidateGateCheck
): void {
  const requiresVisualEvidence = drift.items.some(
    (item) => item.classification === 'expected-capability-drift'
  );
  if (!requiresVisualEvidence || visual.status === 'passed') {
    return;
  }

  generatedSource.status = 'failed';
  generatedSource.reasons.push(
    'expected-capability-drift requires passed visual diff evidence before candidate completion.'
  );
}

function coverageCheck(
  phase: 'section-coverage' | 'text-coverage' | 'asset-coverage',
  expected: Record<string, number> | undefined,
  actual: Record<string, unknown> | undefined,
  minimumKeys: string[],
  maximumKeys: string[]
): ExperimentCandidateGateCheck {
  if (!expected) {
    return notApplicable(phase);
  }

  const reasons: string[] = [];
  for (const key of minimumKeys) {
    compareMinimum(reasons, key, actual?.[key], expected[key]);
  }
  for (const key of maximumKeys) {
    compareMaximum(reasons, key, actual?.[key], expected[key]);
  }
  return check(phase, reasons);
}

function runtimeCheck(input: EvaluateExperimentCandidateGatesInput): ExperimentCandidateGateCheck {
  const reasons: string[] = [];
  const verificationChecks = nestedRecord(input.verificationReport, 'checks');

  compareEqual(reasons, 'delivery build status', nestedValue(input.deliveryReport, 'buildEvidence', 'status'), 'passed');
  compareEqual(reasons, 'delivery browser status', nestedValue(input.deliveryReport, 'browserEvidence', 'status'), 'passed');
  compareEqual(
    reasons,
    'delivery screenshot status',
    nestedValue(input.deliveryReport, 'browserEvidence', 'screenshotStatus'),
    'captured'
  );
  compareEqual(reasons, 'verification build status', nestedValue(verificationChecks, 'build', 'status'), 'passed');
  compareEqual(
    reasons,
    'verification browser status',
    nestedValue(verificationChecks, 'browserRender', 'status'),
    'passed'
  );
  compareEqual(
    reasons,
    'verification screenshot status',
    nestedValue(verificationChecks, 'screenshot', 'status'),
    'captured'
  );

  return check('runtime', reasons);
}

function responsiveCheck(input: EvaluateExperimentCandidateGatesInput): ExperimentCandidateGateCheck {
  const expectedTargets = input.manifest.gates.responsive;
  if (!expectedTargets) {
    return notApplicable('responsive');
  }

  const reasons: string[] = [];
  const responsive = record(input.responsiveReport);
  const targets = Array.isArray(responsive?.targets) ? responsive.targets : [];
  compareEqual(reasons, 'responsive report status', responsive?.status, 'passed');

  for (const expected of expectedTargets) {
    const candidate = targets
      .map(record)
      .find((target) => target?.id === expected.id);
    if (!candidate) {
      reasons.push(`Responsive target ${expected.id} is missing.`);
      continue;
    }

    compareEqual(reasons, `${expected.id} role`, candidate.role, expected.role);
    compareEqual(reasons, `${expected.id} width`, candidate.width, expected.width);
    compareEqual(reasons, `${expected.id} height`, candidate.height, expected.height);
    compareEqual(reasons, `${expected.id} render status`, candidate.renderStatus, 'captured');
    compareEqual(reasons, `${expected.id} horizontal overflow`, candidate.horizontalOverflow, false);
    const documentWidth = numeric(candidate.documentWidth);
    if (documentWidth === undefined || documentWidth > expected.width) {
      reasons.push(`${expected.id} document width must not exceed ${expected.width}.`);
    }
  }

  return check('responsive', reasons);
}

function maintainabilityCheck(
  input: EvaluateExperimentCandidateGatesInput
): ExperimentCandidateGateCheck {
  const expected = input.manifest.gates.maintainability;
  if (!expected) {
    return notApplicable('maintainability');
  }

  const actual = nestedRecord(input.evaluationReport, 'maintainability');
  const reasons: string[] = [];
  compareEqual(
    reasons,
    'full-page screenshot substitution',
    actual?.fullPageScreenshotSubstitution,
    expected.fullPageScreenshotSubstitution
  );
  compareEqual(
    reasons,
    'hand-edited generated business code',
    actual?.handEditedGeneratedBusinessCode,
    expected.handEditedGeneratedBusinessCode
  );
  compareMaximum(
    reasons,
    'missing asset placeholder count',
    actual?.missingAssetPlaceholderCount,
    expected.missingAssetPlaceholderCount
  );
  compareEqual(
    reasons,
    'source artifacts traceable',
    actual?.sourceArtifactsTraceable,
    expected.sourceArtifactsTraceable
  );
  return check('maintainability', reasons);
}

function visualCheck(input: EvaluateExperimentCandidateGatesInput): ExperimentCandidateGateCheck {
  const expected = input.manifest.gates.visual;
  if (!expected) {
    return notApplicable('visual');
  }

  const delivery = nestedRecord(input.deliveryReport, 'visualReview');
  const verification = nestedRecord(input.verificationReport, 'checks', 'visualDiff');
  const reasons: string[] = [];
  compareEqual(reasons, 'delivery visual status', delivery?.status, expected.status);
  compareMaximum(reasons, 'delivery mismatch ratio', delivery?.mismatchRatio, expected.maxMismatchRatio);
  compareEqual(reasons, 'verification visual status', verification?.status, expected.status);
  compareMaximum(
    reasons,
    'verification mismatch ratio',
    verification?.mismatchRatio,
    expected.maxMismatchRatio
  );
  return check('visual', reasons);
}

function terminalDecisionCheck(
  input: EvaluateExperimentCandidateGatesInput
): ExperimentCandidateGateCheck {
  const expected = input.manifest.gates.acceptance;
  if (!expected) {
    return notApplicable('terminal-decision');
  }

  const direct = record(input.evaluationReport);
  const nested = nestedRecord(input.evaluationReport, 'gateEvaluation');
  const actual = nested ?? direct;
  const reasons: string[] = [];
  compareEqual(reasons, 'acceptance status', actual?.status, expected.status);
  compareEqual(
    reasons,
    'final acceptance',
    nested ? (actual?.canAdvance === true ? 'eligible' : 'ineligible') : actual?.finalAcceptance,
    expected.finalAcceptance
  );
  compareEqual(reasons, 'terminal decision', nestedValue(actual, 'decision', 'action'), expected.decision);
  if (expected.ownerPhase !== undefined) {
    compareEqual(reasons, 'owner phase', actual?.ownerPhase, expected.ownerPhase);
  }
  return check('terminal-decision', reasons);
}

function check(
  phase: ExperimentCandidateGatePhase,
  reasons: string[]
): ExperimentCandidateGateCheck {
  return {
    phase,
    status: reasons.length === 0 ? 'passed' : 'failed',
    reasons,
  };
}

function notApplicable(phase: ExperimentCandidateGatePhase): ExperimentCandidateGateCheck {
  return { phase, status: 'not-applicable', reasons: [] };
}

function compareEqual(reasons: string[], label: string, actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    reasons.push(`${label} expected ${format(expected)}, received ${format(actual)}.`);
  }
}

function compareMinimum(reasons: string[], label: string, actual: unknown, minimum: number): void {
  const value = numeric(actual);
  if (value === undefined || value < minimum) {
    reasons.push(`${label} must be at least ${minimum}, received ${format(actual)}.`);
  }
}

function compareMaximum(reasons: string[], label: string, actual: unknown, maximum: number): void {
  const value = numeric(actual);
  if (value === undefined || value > maximum) {
    reasons.push(`${label} must be at most ${maximum}, received ${format(actual)}.`);
  }
}

function nestedRecord(value: unknown, ...keys: string[]): Record<string, unknown> | undefined {
  return record(nestedValue(value, ...keys));
}

function nestedValue(value: unknown, ...keys: string[]): unknown {
  let current: unknown = value;
  for (const key of keys) {
    current = record(current)?.[key];
  }
  return current;
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}

function numeric(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function format(value: unknown): string {
  return value === undefined ? 'undefined' : JSON.stringify(value);
}
