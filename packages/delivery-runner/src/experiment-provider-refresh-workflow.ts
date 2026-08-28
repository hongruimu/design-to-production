import type {
  LocalDeliveryWorkflowInput,
  LocalDeliveryWorkflowResult,
} from './index.ts';
import {
  assertExperimentCandidateWorkflowOutputs,
  type ExperimentCandidateAdditionalOutput,
} from './experiment-candidate-workflow-isolation.ts';
import type { PreparedExperimentProviderRefresh } from './experiment-provider-refresh.ts';

export type ProviderRefreshWorkflowExecutor<TResult = LocalDeliveryWorkflowResult> = (
  input: LocalDeliveryWorkflowInput
) => Promise<TResult>;

export async function runExperimentProviderRefreshWorkflow<
  TResult = LocalDeliveryWorkflowResult,
>(input: {
  prepared: PreparedExperimentProviderRefresh;
  workflowInput: LocalDeliveryWorkflowInput;
  additionalOutputPaths?: ExperimentCandidateAdditionalOutput[];
  execute: ProviderRefreshWorkflowExecutor<TResult>;
}): Promise<TResult> {
  assertExperimentProviderRefreshWorkflow(input.prepared, input.workflowInput);
  assertExperimentCandidateWorkflowOutputs({
    candidateRoot: input.prepared.candidateRoot,
    workflowInput: input.workflowInput,
    additionalOutputPaths: input.additionalOutputPaths,
  });
  return input.execute(input.workflowInput);
}

export function assertExperimentProviderRefreshWorkflow(
  prepared: PreparedExperimentProviderRefresh,
  workflowInput: LocalDeliveryWorkflowInput
): void {
  if (workflowInput.runId !== prepared.runId) {
    throw new Error('Provider-refresh workflow run id must match the prepared candidate run.');
  }
  if (workflowInput.source.mode !== 'figma-api') {
    throw new Error('Provider-refresh workflow must use figma-api source execution.');
  }
  if (!workflowInput.source.accessToken?.trim()) {
    throw new Error('FIGMA_ACCESS_TOKEN is required before provider access.');
  }
}
