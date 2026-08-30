import {
  runExperiment01BaselineCommand,
  type Experiment01BaselineCommandResult,
} from './experiment-01-baseline-command.ts';
import {
  runExperiment02BaselineCommand,
  type Experiment02BaselineCommandResult,
} from './experiment-02-baseline-command.ts';
import {
  runExperiment01RegressionBaseline,
  type VisualRefinementBaselineResult,
} from './visual-refinement-baseline.ts';
import {
  createExperimentBaselineOperation,
  type ExperimentBaselineOperation,
} from './experiment-baseline-operation.ts';

export const EXPERIMENT_BASELINE_SUITE_RESULT_SCHEMA_VERSION =
  'delivery-runner.experiment-baseline-suite-result.v1' as const;

export interface ExperimentBaselineExecutionFailure {
  schemaVersion: 'delivery-runner.experiment-baseline-execution-error.v1';
  status: 'failed';
  failedPhase: 'workflow-readiness';
  failures: Array<{
    phase: 'workflow-readiness';
    reason: string;
  }>;
}

export interface ExperimentBaselineSuiteResult {
  schemaVersion: typeof EXPERIMENT_BASELINE_SUITE_RESULT_SCHEMA_VERSION;
  status: 'passed' | 'failed';
  operation: ExperimentBaselineOperation;
  experiments: {
    experiment01: VisualRefinementBaselineResult | Experiment01BaselineCommandResult | ExperimentBaselineExecutionFailure;
    experiment02: Experiment02BaselineCommandResult | ExperimentBaselineExecutionFailure;
  };
}

export async function runExperimentBaselineSuite(input: {
  experiment01EvaluationPath?: string;
  experiment01WorkspaceRoot: string;
  experiment01ManifestPath: string;
  experiment02WorkspaceRoot: string;
  experiment02ManifestPath: string;
}): Promise<ExperimentBaselineSuiteResult> {
  const [experiment01, experiment02] = await Promise.all([
    captureBaselineFailure(() => input.experiment01EvaluationPath
      ? runExperiment01RegressionBaseline({ evaluationPath: input.experiment01EvaluationPath })
      : runExperiment01BaselineCommand({
          workspaceRoot: input.experiment01WorkspaceRoot,
          manifestPath: input.experiment01ManifestPath,
        })),
    captureBaselineFailure(() => runExperiment02BaselineCommand({
      workspaceRoot: input.experiment02WorkspaceRoot,
      manifestPath: input.experiment02ManifestPath,
    })),
  ]);

  return {
    schemaVersion: EXPERIMENT_BASELINE_SUITE_RESULT_SCHEMA_VERSION,
    status: experiment01.status === 'passed' && experiment02.status === 'passed'
      ? 'passed'
      : 'failed',
    operation: createExperimentBaselineOperation(),
    experiments: {
      experiment01,
      experiment02,
    },
  };
}

async function captureBaselineFailure<T extends { status: 'passed' | 'failed' }>(
  run: () => Promise<T>
): Promise<T | ExperimentBaselineExecutionFailure> {
  try {
    return await run();
  } catch (error) {
    return {
      schemaVersion: 'delivery-runner.experiment-baseline-execution-error.v1',
      status: 'failed',
      failedPhase: 'workflow-readiness',
      failures: [{
        phase: 'workflow-readiness',
        reason: error instanceof Error ? error.message : String(error),
      }],
    };
  }
}
