import { createHash } from 'node:crypto';

import {
  EXPERIMENT_CANDIDATE_COMPARISON_SCHEMA_VERSION,
  type ExperimentCandidateComparisonReport,
} from './experiment-candidate-result.ts';
import { createExperimentBaselineManifest } from './experiment-evidence-contract.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from './experiment-evidence-types.ts';

export function createExperimentBaselineUpdateManifest(input: {
  acceptedManifest: ExperimentBaselineManifest;
  candidateRunManifest: ExperimentRunManifest;
  comparison: ExperimentCandidateComparisonReport;
  reason: string;
  updatedAt: string;
  previousManifestBytes: Uint8Array;
  previousManifestLocator: string;
  artifacts: ExperimentArtifactRecord[];
}): ExperimentBaselineManifest {
  validateCandidate(input);
  validateProposedArtifacts(input);

  const reason = input.reason.trim();
  if (!reason) {
    throw new Error('Baseline update reason is required.');
  }

  return createExperimentBaselineManifest({
    experimentId: input.acceptedManifest.experimentId,
    requirementId: input.acceptedManifest.requirementId,
    acceptedAt: input.updatedAt,
    acceptedRunId: input.candidateRunManifest.runId,
    source: { ...input.candidateRunManifest.source },
    ...(input.candidateRunManifest.runtimeFingerprint
      ? { runtimeFingerprint: { ...input.candidateRunManifest.runtimeFingerprint } }
      : {}),
    artifacts: input.artifacts,
    gates: structuredClone(input.comparison.candidateGates),
    updatePolicy: { ...input.acceptedManifest.updatePolicy },
    updateHistory: [
      ...structuredClone(input.acceptedManifest.updateHistory),
      {
        updatedAt: input.updatedAt,
        reason,
        previousAcceptedRunId: input.acceptedManifest.acceptedRunId,
        acceptedRunId: input.candidateRunManifest.runId,
        previousGates: structuredClone(input.acceptedManifest.gates),
        acceptedGates: structuredClone(input.comparison.candidateGates),
        previousManifestSha256: createHash('sha256')
          .update(input.previousManifestBytes)
          .digest('hex'),
        previousManifestLocator: validateHistoryLocator(input.previousManifestLocator),
      },
    ],
  });
}

function validateCandidate(input: {
  acceptedManifest: ExperimentBaselineManifest;
  candidateRunManifest: ExperimentRunManifest;
  comparison: ExperimentCandidateComparisonReport;
}): void {
  const { acceptedManifest, candidateRunManifest, comparison } = input;

  if (comparison.schemaVersion !== EXPERIMENT_CANDIDATE_COMPARISON_SCHEMA_VERSION) {
    throw new Error('Baseline update candidate comparison schema version is stale.');
  }
  if (
    comparison.updateEligibility?.status !== 'eligible'
    || comparison.updateEligibility.reasons.length > 0
  ) {
    throw new Error('Baseline update candidate must pass update eligibility checks.');
  }
  if (comparison.baselineSyncStatus !== 'current') {
    throw new Error('Baseline update candidate must have current baseline sync status.');
  }
  if (candidateRunManifest.mode !== 'cached-source' && candidateRunManifest.mode !== 'provider-refresh') {
    throw new Error('Baseline update candidate mode must be cached-source or provider-refresh.');
  }
  if (candidateRunManifest.experimentId !== acceptedManifest.experimentId) {
    throw new Error('Baseline update candidate experiment id does not match the accepted manifest.');
  }
  if (candidateRunManifest.requirementId !== acceptedManifest.requirementId) {
    throw new Error('Baseline update candidate requirement id does not match the accepted manifest.');
  }
  if (comparison.experimentId !== acceptedManifest.experimentId) {
    throw new Error('Baseline update comparison experiment id does not match the accepted manifest.');
  }
  if (comparison.runId !== candidateRunManifest.runId) {
    throw new Error('Baseline update comparison run id does not match the candidate manifest.');
  }
  if (comparison.acceptedRunId !== acceptedManifest.acceptedRunId) {
    throw new Error('Baseline update comparison accepted run id is stale.');
  }
  if (!comparison.candidateGates || Object.keys(comparison.candidateGates).length === 0) {
    throw new Error('Baseline update candidate must record actual candidate gates.');
  }
  if (
    candidateRunManifest.mode === 'cached-source'
    && !sameSource(candidateRunManifest.source, acceptedManifest.source)
  ) {
    throw new Error('Cached-source candidate must retain the accepted source identity.');
  }
}

function validateProposedArtifacts(input: {
  acceptedManifest: ExperimentBaselineManifest;
  candidateRunManifest: ExperimentRunManifest;
  artifacts: ExperimentArtifactRecord[];
}): void {
  const proposedById = new Map(input.artifacts.map((artifact) => [artifact.id, artifact]));
  const acceptedById = new Map(input.acceptedManifest.artifacts.map((artifact) => [artifact.id, artifact]));

  for (const candidate of input.candidateRunManifest.artifacts) {
    const proposed = proposedById.get(candidate.id);
    if (!proposed || !sameArtifactEvidence(proposed, candidate)) {
      throw new Error(`Baseline update artifact ${candidate.id} does not preserve candidate evidence.`);
    }
  }

  for (const proposed of input.artifacts) {
    if (input.candidateRunManifest.artifacts.some((candidate) => candidate.id === proposed.id)) {
      continue;
    }
    const accepted = acceptedById.get(proposed.id);
    if (!accepted || !sameArtifactEvidence(proposed, accepted)) {
      throw new Error(`Baseline update artifact ${proposed.id} is neither candidate nor retained accepted evidence.`);
    }
  }
}

function sameSource(
  left: ExperimentRunManifest['source'],
  right: ExperimentBaselineManifest['source']
): boolean {
  return left.sourceId === right.sourceId
    && left.sourceMode === right.sourceMode
    && left.sourceArtifactHash === right.sourceArtifactHash
    && left.baselineHash === right.baselineHash;
}

function sameArtifactEvidence(left: ExperimentArtifactRecord, right: ExperimentArtifactRecord): boolean {
  return left.id === right.id
    && left.kind === right.kind
    && left.role === right.role
    && (right.role === 'source-metadata' || (
      left.sizeBytes === right.sizeBytes
      && left.sha256 === right.sha256
    ))
    && JSON.stringify(left.tree) === JSON.stringify(right.tree);
}

function validateHistoryLocator(locator: string): string {
  const normalized = locator.trim();
  if (
    !normalized
    || normalized.startsWith('/')
    || /^[a-zA-Z]:[\\/]/.test(normalized)
    || normalized.includes('\\')
    || normalized.split('/').some((segment) => !segment || segment === '.' || segment === '..')
  ) {
    throw new Error('Previous manifest history locator must be workspace-relative.');
  }
  return normalized;
}
