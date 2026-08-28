import {
  writeExperimentCandidateResult,
  type ExperimentCandidateResult,
  type WriteExperimentCandidateResultInput,
} from './experiment-candidate-result.ts';

export async function writeExperimentProviderRefreshResult(
  input: Omit<WriteExperimentCandidateResultInput, 'mode'>
): Promise<ExperimentCandidateResult> {
  return writeExperimentCandidateResult({
    ...input,
    mode: 'provider-refresh',
  });
}
