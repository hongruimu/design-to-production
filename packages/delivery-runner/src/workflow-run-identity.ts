import { randomUUID } from 'node:crypto';

import type { ExperimentEvidenceSourceIdentity } from './experiment-evidence-types.ts';

export interface WorkflowEvidenceIdentity extends ExperimentEvidenceSourceIdentity {
  runId: string;
}

export function createWorkflowRunId(requestedRunId?: string): string {
  const normalizedRunId = requestedRunId?.trim();

  return normalizedRunId || `run-${randomUUID()}`;
}

export function createWorkflowEvidenceIdentity(input: {
  runId: string;
  sourceId: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
}): WorkflowEvidenceIdentity {
  return {
    runId: input.runId,
    sourceId: input.sourceId,
    ...(input.sourceArtifactHash ? { sourceArtifactHash: input.sourceArtifactHash } : {}),
    ...(input.baselineHash ? { baselineHash: input.baselineHash } : {}),
  };
}

export function attachWorkflowEvidenceIdentity<T extends object>(
  value: T,
  evidenceIdentity: WorkflowEvidenceIdentity
): T & { evidenceIdentity: WorkflowEvidenceIdentity } {
  return {
    ...value,
    evidenceIdentity: { ...evidenceIdentity },
  };
}
