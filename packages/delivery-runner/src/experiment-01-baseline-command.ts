import { readFile } from 'node:fs/promises';

import {
  createExperimentBaselineOperation,
  type ExperimentBaselineOperation,
} from './experiment-baseline-operation.ts';
import { evaluateExperimentBaselineArchive } from './experiment-baseline-runtime.ts';
import {
  evaluateVisualRefinementBaseline,
  experiment01RegressionBaselineManifest,
  type VisualRefinementBaselineResult,
} from './visual-refinement-baseline.ts';
import type { Experiment01VisualRefinementLoopEvaluation } from './visual-refinement-experiment.ts';

export interface Experiment01BaselineCommandResult extends VisualRefinementBaselineResult {
  operation: ExperimentBaselineOperation;
  manifestPath: string;
  archive: {
    status: 'passed';
    verifiedRequiredArtifacts: number;
    optionalMissingArtifacts: number;
  };
}

export async function runExperiment01BaselineCommand(input: {
  workspaceRoot: string;
  manifestPath: string;
}): Promise<Experiment01BaselineCommandResult> {
  const baseline = await evaluateExperimentBaselineArchive(input);
  if (baseline.archive.status !== 'passed') {
    throw new Error(
      `Experiment 01 archive integrity failed: ${baseline.archive.failures.map((failure) => failure.reason).join(' ')}`
    );
  }

  const evaluationArtifact = baseline.archive.artifacts.find((artifact) => (
    artifact.role === 'evaluation-report'
    && artifact.status === 'verified'
    && artifact.resolvedPath
  ));
  if (!evaluationArtifact?.resolvedPath) {
    throw new Error('Verified Experiment 01 evaluation-report evidence is unavailable.');
  }

  const evaluation = JSON.parse(
    await readFile(evaluationArtifact.resolvedPath, 'utf8')
  ) as Experiment01VisualRefinementLoopEvaluation;
  const quality = evaluateVisualRefinementBaseline({
    manifest: experiment01RegressionBaselineManifest,
    evaluation,
  });

  return {
    ...quality,
    operation: createExperimentBaselineOperation(),
    manifestPath: baseline.manifestPath,
    archive: {
      status: 'passed',
      verifiedRequiredArtifacts: baseline.archive.artifacts.filter((artifact) => (
        artifact.classification === 'required' && artifact.status === 'verified'
      )).length,
      optionalMissingArtifacts: baseline.archive.artifacts.filter((artifact) => (
        artifact.classification === 'optional' && artifact.status === 'optional-missing'
      )).length,
    },
  };
}
