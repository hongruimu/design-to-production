import {
  writeExperimentCandidateResult,
  type ExperimentCandidateResult,
  type WriteExperimentCandidateResultInput,
} from './experiment-candidate-result.ts';

export type {
  ExperimentCandidateComparisonReport,
  ExperimentCandidateReportPaths as ExperimentCachedSourceReportPaths,
  ExperimentCandidateResult as ExperimentCachedSourceResult,
} from './experiment-candidate-result.ts';

export async function writeExperimentCachedSourceResult(
  input: Omit<WriteExperimentCandidateResultInput, 'mode'>
): Promise<ExperimentCandidateResult> {
  return writeExperimentCandidateResult({
    ...input,
    mode: 'cached-source',
  });
}
