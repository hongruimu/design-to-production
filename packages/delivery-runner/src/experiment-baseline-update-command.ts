import path from 'node:path';

import {
  createExperimentBaselineUpdateOperation,
  type ExperimentBaselineUpdateOperation,
} from './experiment-baseline-update-operation.ts';
import type { CachedSourceExperimentId } from './experiment-cached-source.ts';

interface ExperimentBaselineUpdateConfig {
  experimentRoot: string;
  generatedProjectName: string;
}

export interface PreparedExperimentBaselineUpdateCommand {
  experimentId: CachedSourceExperimentId;
  operation: ExperimentBaselineUpdateOperation;
  acceptedRoot: string;
  candidateRoot: string;
  generatedProjectRoot: string;
  acceptedManifestPath: string;
  acceptedRunManifestPath: string;
  candidateRunManifestPath: string;
  comparisonReportPath: string;
}

const experimentConfigs: Record<CachedSourceExperimentId, ExperimentBaselineUpdateConfig> = {
  'experiment-01-cruip-simple-light': {
    experimentRoot: 'examples/experiment-01-cruip-simple-light',
    generatedProjectName: 'cruip-simple-light',
  },
  'experiment-02-generalization-challenge': {
    experimentRoot: 'examples/experiment-02-generalization-challenge',
    generatedProjectName: 'app',
  },
};

export function prepareExperimentBaselineUpdateCommand(input: {
  workspaceRoot: string;
  experimentId: CachedSourceExperimentId;
  candidateRunId: string;
  reason: string;
}): PreparedExperimentBaselineUpdateCommand {
  const operation = createExperimentBaselineUpdateOperation({
    candidateRunId: input.candidateRunId,
    reason: input.reason,
  });
  const config = experimentConfigs[input.experimentId];
  if (!config) {
    throw new Error(`Unsupported baseline-update experiment: ${String(input.experimentId)}.`);
  }

  const workspaceRoot = path.resolve(input.workspaceRoot);
  const experimentRoot = path.join(workspaceRoot, config.experimentRoot);
  const acceptedRoot = path.join(experimentRoot, 'evidence', 'accepted');
  const candidateRoot = path.join(
    experimentRoot,
    'artifacts',
    'candidates',
    encodeURIComponent(operation.candidateRunId)
  );

  return {
    experimentId: input.experimentId,
    operation,
    acceptedRoot,
    candidateRoot,
    generatedProjectRoot: path.join(experimentRoot, 'generated', config.generatedProjectName),
    acceptedManifestPath: path.join(acceptedRoot, 'baseline-manifest.json'),
    acceptedRunManifestPath: path.join(acceptedRoot, 'run-manifest.json'),
    candidateRunManifestPath: path.join(candidateRoot, 'run-manifest.json'),
    comparisonReportPath: path.join(candidateRoot, 'reports', 'baseline-comparison.json'),
  };
}
