import {
  evaluateExperiment02Baseline,
  type Experiment02BaselineFailure,
  type Experiment02BaselineFailurePhase,
} from './experiment-02-baseline.ts';
import {
  createExperimentBaselineOperation,
  type ExperimentBaselineOperation,
} from './experiment-baseline-operation.ts';

export const EXPERIMENT_02_BASELINE_RESULT_SCHEMA_VERSION =
  'delivery-runner.experiment-02-baseline-result.v1' as const;

export interface Experiment02BaselineCommandResult {
  schemaVersion: typeof EXPERIMENT_02_BASELINE_RESULT_SCHEMA_VERSION;
  status: 'passed' | 'failed';
  operation: ExperimentBaselineOperation;
  failedPhase?: Experiment02BaselineFailurePhase;
  manifestPath: string;
  archive: {
    status: 'passed' | 'failed';
    verifiedRequiredArtifacts: number;
    optionalMissingArtifacts: number;
  };
  visual: {
    mismatchRatio: number | null;
    maxMismatchRatio: number | null;
    withinProductGate: boolean;
  };
  failures: Experiment02BaselineFailure[];
}

export async function runExperiment02BaselineCommand(input: {
  workspaceRoot: string;
  manifestPath: string;
}): Promise<Experiment02BaselineCommandResult> {
  const evaluation = await evaluateExperiment02Baseline(input);

  return {
    schemaVersion: EXPERIMENT_02_BASELINE_RESULT_SCHEMA_VERSION,
    status: evaluation.status,
    operation: createExperimentBaselineOperation(),
    ...(evaluation.failedPhase ? { failedPhase: evaluation.failedPhase } : {}),
    manifestPath: evaluation.manifestPath,
    archive: {
      status: evaluation.archive.status,
      verifiedRequiredArtifacts: evaluation.archive.artifacts.filter((artifact) => (
        artifact.classification === 'required' && artifact.status === 'verified'
      )).length,
      optionalMissingArtifacts: evaluation.archive.artifacts.filter((artifact) => (
        artifact.classification === 'optional' && artifact.status === 'optional-missing'
      )).length,
    },
    visual: evaluation.visual,
    failures: evaluation.failures,
  };
}
