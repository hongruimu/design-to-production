import type {
  ExperimentEvidenceSourceIdentity,
  ExperimentEvidenceStage,
  ExperimentIdentityResolutionPolicy,
} from './experiment-evidence-types.ts';

export type { ExperimentEvidenceStage } from './experiment-evidence-types.ts';

export interface ExperimentEvidenceIdentityRecord {
  stage: ExperimentEvidenceStage;
  runId?: string;
  sourceId?: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
}

export interface ExperimentEvidenceConsistencyFailure {
  stage: ExperimentEvidenceStage;
  reason: string;
}

export const REQUIRED_EXPERIMENT_EVIDENCE_STAGES: ExperimentEvidenceStage[] = [
  'source',
  'design-ir',
  'environment',
  'verification',
  'delivery',
  'responsive',
  'evaluation',
];

export function requiredExperimentEvidenceStages(input: {
  responsiveEvidenceExpected: boolean;
}): ExperimentEvidenceStage[] {
  return input.responsiveEvidenceExpected
    ? [...REQUIRED_EXPERIMENT_EVIDENCE_STAGES]
    : REQUIRED_EXPERIMENT_EVIDENCE_STAGES.filter((stage) => stage !== 'responsive');
}

export function evaluateExperimentEvidenceConsistency(input: {
  acceptedRunId: string;
  source: ExperimentEvidenceSourceIdentity;
  records: ExperimentEvidenceIdentityRecord[];
  identityResolution?: ExperimentIdentityResolutionPolicy;
  requiredStages?: ExperimentEvidenceStage[];
}): ExperimentEvidenceConsistencyFailure[] {
  const failures: ExperimentEvidenceConsistencyFailure[] = [];
  const recordedStages = new Set(input.records.map((record) => record.stage));
  const attestedStages = new Set(
    input.identityResolution?.mode === 'manifest-attested-v0'
      ? input.identityResolution.stages
      : []
  );

  for (const stage of input.requiredStages ?? REQUIRED_EXPERIMENT_EVIDENCE_STAGES) {
    if (!recordedStages.has(stage)) {
      failures.push({
        stage,
        reason: `Missing ${stage} identity evidence.`,
      });
    }
  }

  for (const record of input.records) {
    const canResolveMissingIdentity = attestedStages.has(record.stage);

    if (!matchesIdentity(record.runId, input.acceptedRunId, canResolveMissingIdentity)) {
      failures.push({
        stage: record.stage,
        reason: `Mixed run identity detected in ${record.stage} evidence.`,
      });
    }

    if (!matchesIdentity(record.sourceId, input.source.sourceId, canResolveMissingIdentity)) {
      failures.push({
        stage: record.stage,
        reason: `Mixed source identity detected in ${record.stage} evidence.`,
      });
    }

    if (
      input.source.sourceArtifactHash
      && !matchesIdentity(
        record.sourceArtifactHash,
        input.source.sourceArtifactHash,
        canResolveMissingIdentity
      )
    ) {
      failures.push({
        stage: record.stage,
        reason: `Mixed source artifact identity detected in ${record.stage} evidence.`,
      });
    }

    if (
      input.source.baselineHash
      && !matchesIdentity(record.baselineHash, input.source.baselineHash, canResolveMissingIdentity)
    ) {
      failures.push({
        stage: record.stage,
        reason: `Mixed baseline identity detected in ${record.stage} evidence.`,
      });
    }
  }

  return failures;
}

function matchesIdentity(
  actual: string | undefined,
  expected: string,
  resolveMissing: boolean
): boolean {
  return actual === expected || (actual === undefined && resolveMissing);
}
