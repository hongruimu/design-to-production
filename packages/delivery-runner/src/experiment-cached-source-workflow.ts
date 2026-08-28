import path from 'node:path';

import type {
  LocalDeliveryWorkflowInput,
  LocalDeliveryWorkflowResult,
} from './index.ts';
import {
  assertExperimentCandidateWorkflowOutputs,
  type ExperimentCandidateAdditionalOutput,
} from './experiment-candidate-workflow-isolation.ts';
import type { PreparedExperimentCachedSource } from './experiment-cached-source.ts';

export type LocalDeliveryWorkflowExecutor<TResult = LocalDeliveryWorkflowResult> = (
  input: LocalDeliveryWorkflowInput
) => Promise<TResult>;

export async function runExperimentCachedSourceWorkflow<TResult = LocalDeliveryWorkflowResult>(input: {
  prepared: PreparedExperimentCachedSource;
  workflowInput: LocalDeliveryWorkflowInput;
  additionalOutputPaths?: ExperimentCandidateAdditionalOutput[];
  execute: LocalDeliveryWorkflowExecutor<TResult>;
}): Promise<TResult> {
  assertExperimentCachedSourceWorkflowIsolation(
    input.prepared,
    input.workflowInput,
    input.additionalOutputPaths
  );
  return input.execute(input.workflowInput);
}

export function assertExperimentCachedSourceWorkflowIsolation(
  prepared: PreparedExperimentCachedSource,
  workflowInput: LocalDeliveryWorkflowInput,
  additionalOutputPaths: ExperimentCandidateAdditionalOutput[] = []
): void {
  if (workflowInput.runId !== prepared.runId) {
    throw new Error('Cached-source workflow run id must match the prepared candidate run.');
  }
  if (workflowInput.source.mode !== 'reuse') {
    throw new Error('Cached-source workflow must use reuse source execution.');
  }
  if (
    path.resolve(workflowInput.source.metadataPath)
    !== path.resolve(prepared.source.metadataPath)
  ) {
    throw new Error('Cached-source workflow metadata must match the prepared frozen source.');
  }

  assertExperimentCandidateWorkflowOutputs({
    candidateRoot: prepared.candidateRoot,
    workflowInput,
    additionalOutputPaths,
    rootLabel: 'cached-source candidate root',
  });
}
