import path from 'node:path';

import type { CachedSourceExperimentId } from './experiment-cached-source.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import {
  createExperimentProviderRefreshOperation,
  type ExperimentProviderRefreshOperation,
} from './experiment-provider-refresh-operation.ts';
import { createWorkflowRunId } from './workflow-run-identity.ts';

interface ProviderRefreshExperimentConfig {
  experimentRoot: string;
  generatedProjectName: string;
}

export interface PreparedExperimentProviderRefresh {
  operation: ExperimentProviderRefreshOperation;
  experimentId: CachedSourceExperimentId;
  runId: string;
  acceptedManifestPath: string;
  candidateRoot: string;
  artifactRoot: string;
  generatedProjectRoot: string;
}

export interface ExperimentProviderRefreshPreparationOutput {
  schemaVersion: 'delivery-runner.provider-refresh-preparation.v1';
  experimentId: CachedSourceExperimentId;
  runId: string;
  operation: ExperimentProviderRefreshOperation;
  sourceMode: 'figma-api';
  sourceStatus: 'pending-provider-fetch';
  acceptedManifestPath: string;
  candidateRoot: string;
}

const experimentConfigs: Record<CachedSourceExperimentId, ProviderRefreshExperimentConfig> = {
  'experiment-01-cruip-simple-light': {
    experimentRoot: 'examples/experiment-01-cruip-simple-light',
    generatedProjectName: 'cruip-simple-light',
  },
  'experiment-02-generalization-challenge': {
    experimentRoot: 'examples/experiment-02-generalization-challenge',
    generatedProjectName: 'app',
  },
};

export function prepareExperimentProviderRefresh(input: {
  workspaceRoot: string;
  experimentId: CachedSourceExperimentId;
  accessToken?: string;
  runId?: string;
  candidateRoot?: string;
}): PreparedExperimentProviderRefresh {
  if (!input.accessToken?.trim()) {
    throw new Error('FIGMA_ACCESS_TOKEN is required before provider access.');
  }

  const config = experimentConfigs[input.experimentId];
  if (!config) {
    throw new Error(`Unsupported provider-refresh experiment: ${String(input.experimentId)}.`);
  }

  const workspaceRoot = path.resolve(input.workspaceRoot);
  const runId = createWorkflowRunId(input.runId);
  const candidateRoot = input.candidateRoot
    ? path.resolve(
        workspaceRoot,
        normalizeWorkspaceRelativePath(workspaceRoot, input.candidateRoot)
      )
    : path.join(
        workspaceRoot,
        config.experimentRoot,
        'artifacts',
        'candidates',
        encodeURIComponent(runId)
      );

  if (path.basename(candidateRoot) !== encodeURIComponent(runId)) {
    throw new Error('Provider-refresh candidate root must end with the encoded run id.');
  }

  return {
    operation: createExperimentProviderRefreshOperation(),
    experimentId: input.experimentId,
    runId,
    acceptedManifestPath: path.join(
      workspaceRoot,
      config.experimentRoot,
      'evidence',
      'accepted',
      'baseline-manifest.json'
    ),
    candidateRoot,
    artifactRoot: path.join(candidateRoot, 'artifacts'),
    generatedProjectRoot: path.join(candidateRoot, 'generated', config.generatedProjectName),
  };
}

export function createExperimentProviderRefreshPreparationOutput(
  prepared: PreparedExperimentProviderRefresh
): ExperimentProviderRefreshPreparationOutput {
  return {
    schemaVersion: 'delivery-runner.provider-refresh-preparation.v1',
    experimentId: prepared.experimentId,
    runId: prepared.runId,
    operation: prepared.operation,
    sourceMode: 'figma-api',
    sourceStatus: 'pending-provider-fetch',
    acceptedManifestPath: prepared.acceptedManifestPath,
    candidateRoot: prepared.candidateRoot,
  };
}
