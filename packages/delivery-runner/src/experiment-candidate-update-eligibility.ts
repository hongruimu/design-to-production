import type {
  EvaluateExperimentCandidateGatesInput,
  ExperimentCandidateGateEvaluation,
} from './experiment-candidate-evaluation.ts';

export interface ExperimentCandidateUpdateEligibility {
  status: 'eligible' | 'ineligible';
  reasons: string[];
}

export interface EvaluateExperimentCandidateUpdateEligibilityInput
  extends EvaluateExperimentCandidateGatesInput {
  evaluation: ExperimentCandidateGateEvaluation;
}

export function evaluateExperimentCandidateUpdateEligibility(
  input: EvaluateExperimentCandidateUpdateEligibilityInput
): ExperimentCandidateUpdateEligibility {
  const reasons: string[] = [];
  const mode = input.runManifest.mode;

  if (mode !== 'cached-source' && mode !== 'provider-refresh') {
    reasons.push('Candidate mode must be cached-source or provider-refresh.');
  }

  compareEqual(reasons, 'Candidate experiment id', input.runManifest.experimentId, input.manifest.experimentId);
  compareEqual(reasons, 'Candidate requirement id', input.runManifest.requirementId, input.manifest.requirementId);
  compareEqual(reasons, 'Candidate source id', input.runManifest.source.sourceId, input.manifest.source.sourceId);
  compareEqual(reasons, 'Candidate source mode', input.runManifest.source.sourceMode, input.manifest.source.sourceMode);

  const failedQualityChecks = input.evaluation.checks.filter(
    (check) => check.status === 'failed'
      && check.phase !== 'source'
      && check.phase !== 'generated-source'
  );
  for (const check of failedQualityChecks) {
    reasons.push(`${check.phase} gate failed: ${check.reasons.join(' ')}`);
  }

  if (!input.runManifest.artifacts.some((artifact) => artifact.role === 'generated-source')) {
    reasons.push('Candidate generated-source artifact is required for baseline update.');
  }

  if (input.evaluation.baselineSyncStatus !== 'current') {
    reasons.push('Baseline update requires generated-source baseline sync status to be current.');
  }

  if (mode === 'cached-source' && !sameSourceIdentity(input.runManifest.source, input.manifest.source)) {
    reasons.push('Cached-source candidate must retain the accepted source identity.');
  }

  validateDeliverySource(input, reasons);
  validateReportIdentities(input, reasons);

  return {
    status: reasons.length === 0 ? 'eligible' : 'ineligible',
    reasons,
  };
}

function validateDeliverySource(
  input: EvaluateExperimentCandidateUpdateEligibilityInput,
  reasons: string[]
): void {
  const actual = nestedRecord(input.deliveryReport, 'sourceArtifact');
  const expected = input.runManifest.source;

  if (!actual) {
    reasons.push('Delivery source artifact identity is required for baseline update.');
    return;
  }

  compareEqual(reasons, 'Delivery source id', actual.sourceId, expected.sourceId);
  compareEqual(reasons, 'Delivery source mode', actual.sourceMode, expected.sourceMode);
  compareEqual(reasons, 'Delivery source artifact hash', actual.sha256, expected.sourceArtifactHash);
  compareEqual(reasons, 'Delivery baseline hash', actual.baselineSha256, expected.baselineHash);
}

function validateReportIdentities(
  input: EvaluateExperimentCandidateUpdateEligibilityInput,
  reasons: string[]
): void {
  const reports = [
    ['delivery', input.deliveryReport],
    ['verification', input.verificationReport],
    ...(input.responsiveReport ? [['responsive', input.responsiveReport] as const] : []),
    ['evaluation', input.evaluationReport],
  ] as const;

  for (const [label, report] of reports) {
    const identity = nestedRecord(report, 'evidenceIdentity');
    if (!identity) {
      reasons.push(`${label} evidence identity is required for baseline update.`);
      continue;
    }

    compareEqual(reasons, `${label} run id`, identity.runId, input.runManifest.runId);
    compareEqual(reasons, `${label} source id`, identity.sourceId, input.runManifest.source.sourceId);
    compareOptionalEqual(
      reasons,
      `${label} source mode`,
      identity.sourceMode,
      input.runManifest.source.sourceMode
    );
    compareEqual(
      reasons,
      `${label} source artifact hash`,
      identity.sourceArtifactHash,
      input.runManifest.source.sourceArtifactHash
    );
    compareEqual(
      reasons,
      `${label} baseline hash`,
      identity.baselineHash,
      input.runManifest.source.baselineHash
    );
  }
}

function sameSourceIdentity(
  left: EvaluateExperimentCandidateUpdateEligibilityInput['runManifest']['source'],
  right: EvaluateExperimentCandidateUpdateEligibilityInput['manifest']['source']
): boolean {
  return left.sourceId === right.sourceId
    && left.sourceMode === right.sourceMode
    && left.sourceArtifactHash === right.sourceArtifactHash
    && left.baselineHash === right.baselineHash;
}

function compareEqual(reasons: string[], label: string, actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    reasons.push(`${label} must match the candidate run identity.`);
  }
}

function compareOptionalEqual(
  reasons: string[],
  label: string,
  actual: unknown,
  expected: unknown
): void {
  if (actual !== undefined) {
    compareEqual(reasons, label, actual, expected);
  }
}

function nestedRecord(value: unknown, ...keys: string[]): Record<string, unknown> | undefined {
  let current: unknown = value;
  for (const key of keys) {
    current = record(current)?.[key];
  }
  return record(current);
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}
