import type { ExperimentArtifactRecord, ExperimentRunMode } from './experiment-evidence-types.ts';
import {
  GENERATED_SOURCE_FORBIDDEN_CLAIMS,
  missingGeneratedSourceDriftDecision,
  noGeneratedSourceDriftDecision,
  type GeneratedSourceDriftDecision,
} from './generated-source-drift.ts';

export type BaselineComparisonStatus = 'passed' | 'failed';
export type BaselineSyncStatus = 'current' | 'deferred' | 'blocked';

export interface GeneratedSourcePolicyDecision {
  baselineComparisonStatus: BaselineComparisonStatus;
  baselineSyncStatus: BaselineSyncStatus;
  candidateGeneratedSourceStatus: 'passed' | 'failed';
  strictHashStatus: 'passed' | 'failed';
  drift: GeneratedSourceDriftDecision;
  reasons: string[];
  allowedClaims: string[];
  forbiddenClaims: string[];
}

export interface EvaluateGeneratedSourcePolicyInput {
  accepted?: ExperimentArtifactRecord;
  candidate?: ExperimentArtifactRecord;
  mode: ExperimentRunMode;
  drift?: GeneratedSourceDriftDecision;
  baselineSyncAuthorized?: boolean;
}

export function evaluateGeneratedSourcePolicy(
  input: EvaluateGeneratedSourcePolicyInput
): GeneratedSourcePolicyDecision {
  const artifactReasons = missingArtifactReasons(input.accepted, input.candidate);
  if (artifactReasons.length > 0) {
    const drift = missingGeneratedSourceDriftDecision(artifactReasons.join(' '));
    return failureDecision('blocked', drift, artifactReasons);
  }

  const acceptedHash = input.accepted?.sha256;
  const candidateHash = input.candidate?.sha256;
  if (candidateHash === acceptedHash) {
    const drift = noGeneratedSourceDriftDecision();
    return {
      baselineComparisonStatus: 'passed',
      baselineSyncStatus: 'current',
      candidateGeneratedSourceStatus: 'passed',
      strictHashStatus: 'passed',
      drift,
      reasons: [],
      allowedClaims: [...drift.allowedClaims],
      forbiddenClaims: [...drift.forbiddenClaims],
    };
  }

  const hashReason = `generated-source hash expected ${format(acceptedHash)}, received ${format(candidateHash)}.`;
  if (input.mode === 'archive-check') {
    const drift = input.drift ?? missingGeneratedSourceDriftDecision(hashReason);
    return failureDecision('blocked', drift, [
      hashReason,
      'Strict baseline replay requires generated-source hash equality.',
    ]);
  }

  const drift = input.drift ?? missingGeneratedSourceDriftDecision(
    'Generated-source hash mismatch requires drift classification evidence.'
  );
  if (drift.status !== 'non-blocking') {
    return failureDecision('blocked', drift, [hashReason, ...drift.reasons]);
  }

  return {
    baselineComparisonStatus: 'failed',
    baselineSyncStatus: input.baselineSyncAuthorized ? 'current' : 'deferred',
    candidateGeneratedSourceStatus: 'passed',
    strictHashStatus: 'failed',
    drift,
    reasons: [],
    allowedClaims: [...drift.allowedClaims],
    forbiddenClaims: [...drift.forbiddenClaims],
  };
}

function missingArtifactReasons(
  accepted: ExperimentArtifactRecord | undefined,
  candidate: ExperimentArtifactRecord | undefined
): string[] {
  return [
    ...(accepted ? [] : ['Accepted manifest does not declare generated-source evidence.']),
    ...(candidate ? [] : ['Candidate run does not declare generated-source evidence.']),
  ];
}

function failureDecision(
  baselineSyncStatus: BaselineSyncStatus,
  drift: GeneratedSourceDriftDecision,
  reasons: string[]
): GeneratedSourcePolicyDecision {
  return {
    baselineComparisonStatus: 'failed',
    baselineSyncStatus,
    candidateGeneratedSourceStatus: 'failed',
    strictHashStatus: 'failed',
    drift,
    reasons,
    allowedClaims: [],
    forbiddenClaims: drift.forbiddenClaims.length > 0
      ? [...drift.forbiddenClaims]
      : [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
  };
}

function format(value: unknown): string {
  return value === undefined ? 'undefined' : JSON.stringify(value);
}
