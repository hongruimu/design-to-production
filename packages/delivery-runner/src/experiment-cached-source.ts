import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import type { FigmaSourceMetadata } from '../../source-adapters/src/index.ts';
import { createExperimentCachedSourceMetadata } from './experiment-cached-source-metadata.ts';
import {
  createExperimentCachedSourceOperation,
  type ExperimentCachedSourceOperation,
} from './experiment-cached-source-operation.ts';
import { loadExperimentBaselineManifest } from './experiment-baseline-runtime.ts';
import { evaluateExperimentArtifactIntegrity } from './experiment-evidence-integrity.ts';
import { scanExperimentEvidenceSecrets } from './experiment-evidence-secrets.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import type { ExperimentArtifactRecord } from './experiment-evidence-types.ts';
import type { LocalDeliveryWorkflowSourceInput } from './index.ts';
import { createWorkflowRunId } from './workflow-run-identity.ts';

export type CachedSourceExperimentId =
  | 'experiment-01-cruip-simple-light'
  | 'experiment-02-generalization-challenge';

interface CachedSourceExperimentConfig {
  experimentRoot: string;
  generatedProjectName: string;
}

export interface PreparedExperimentCachedSource {
  operation: ExperimentCachedSourceOperation;
  experimentId: CachedSourceExperimentId;
  runId: string;
  acceptedRunId: string;
  acceptedManifestPath: string;
  acceptedMetadataPath: string;
  candidateRoot: string;
  artifactRoot: string;
  generatedProjectRoot: string;
  source: Extract<LocalDeliveryWorkflowSourceInput, { mode: 'reuse' }>;
}

export interface ExperimentCachedSourcePreparationOutput {
  schemaVersion: 'delivery-runner.cached-source-preparation.v1';
  experimentId: CachedSourceExperimentId;
  runId: string;
  acceptedRunId: string;
  operation: ExperimentCachedSourceOperation;
  sourceMode: 'reuse';
  sourceProvenance: 'provider-backed';
  acceptedManifestPath: string;
  acceptedMetadataPath: string;
  candidateMetadataPath: string;
  candidateRoot: string;
}

const experimentConfigs: Record<CachedSourceExperimentId, CachedSourceExperimentConfig> = {
  'experiment-01-cruip-simple-light': {
    experimentRoot: 'examples/experiment-01-cruip-simple-light',
    generatedProjectName: 'cruip-simple-light',
  },
  'experiment-02-generalization-challenge': {
    experimentRoot: 'examples/experiment-02-generalization-challenge',
    generatedProjectName: 'app',
  },
};

export async function prepareAcceptedExperimentCachedSource(input: {
  workspaceRoot: string;
  experimentId: CachedSourceExperimentId;
  runId?: string;
  candidateRoot?: string;
}): Promise<PreparedExperimentCachedSource> {
  const config = experimentConfigs[input.experimentId];
  if (!config) {
    throw new Error(`Unsupported cached-source experiment: ${String(input.experimentId)}.`);
  }

  const workspaceRoot = path.resolve(input.workspaceRoot);
  const runId = createWorkflowRunId(input.runId);
  const acceptedManifestPath = path.posix.join(
    config.experimentRoot,
    'evidence/accepted/baseline-manifest.json'
  );
  const manifest = await loadExperimentBaselineManifest({
    workspaceRoot,
    manifestPath: acceptedManifestPath,
  });
  const metadataArtifact = requireSourceMetadataArtifact(manifest.artifacts);
  const sourceArtifacts = selectAcceptedSourceArtifacts(manifest.artifacts, metadataArtifact);
  const integrity = await evaluateExperimentArtifactIntegrity({
    workspaceRoot,
    artifacts: sourceArtifacts,
  });
  const secretFailures = await scanExperimentEvidenceSecrets({ artifacts: integrity.artifacts });

  if (integrity.failures.length > 0 || secretFailures.length > 0) {
    const firstFailure = integrity.failures[0]?.reason ?? secretFailures[0]?.reason;
    throw new Error(
      `Accepted cached source archive failed integrity verification${firstFailure ? `: ${firstFailure}` : '.'}`
    );
  }

  const acceptedMetadataPath = path.resolve(workspaceRoot, requiredLocator(metadataArtifact));
  const acceptedMetadata = JSON.parse(await readFile(acceptedMetadataPath, 'utf8')) as FigmaSourceMetadata;
  const candidateMetadata = createExperimentCachedSourceMetadata({
    manifest,
    metadata: acceptedMetadata,
    metadataArtifact,
  });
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
    throw new Error('Cached-source candidate root must end with the encoded run id.');
  }
  const candidateMetadataPath = path.join(candidateRoot, 'source', 'metadata.json');

  await mkdir(path.dirname(candidateMetadataPath), { recursive: true });
  await writeFile(candidateMetadataPath, `${JSON.stringify(candidateMetadata, null, 2)}\n`, {
    encoding: 'utf8',
    flag: 'wx',
  });

  return {
    operation: createExperimentCachedSourceOperation(),
    experimentId: input.experimentId,
    runId,
    acceptedRunId: manifest.acceptedRunId,
    acceptedManifestPath: path.resolve(workspaceRoot, acceptedManifestPath),
    acceptedMetadataPath,
    candidateRoot,
    artifactRoot: path.join(candidateRoot, 'artifacts'),
    generatedProjectRoot: path.join(candidateRoot, 'generated', config.generatedProjectName),
    source: {
      mode: 'reuse',
      workspaceRoot,
      metadataPath: candidateMetadataPath,
      sourceId: candidateMetadata.source.id,
      fileKey: candidateMetadata.figma.fileKey,
      nodeId: candidateMetadata.figma.nodeId,
    },
  };
}

export function createExperimentCachedSourcePreparationOutput(
  prepared: PreparedExperimentCachedSource
): ExperimentCachedSourcePreparationOutput {
  return {
    schemaVersion: 'delivery-runner.cached-source-preparation.v1',
    experimentId: prepared.experimentId,
    runId: prepared.runId,
    acceptedRunId: prepared.acceptedRunId,
    operation: prepared.operation,
    sourceMode: 'reuse',
    sourceProvenance: 'provider-backed',
    acceptedManifestPath: prepared.acceptedManifestPath,
    acceptedMetadataPath: prepared.acceptedMetadataPath,
    candidateMetadataPath: prepared.source.metadataPath,
    candidateRoot: prepared.candidateRoot,
  };
}

function selectAcceptedSourceArtifacts(
  artifacts: ExperimentArtifactRecord[],
  metadataArtifact: ExperimentArtifactRecord
): ExperimentArtifactRecord[] {
  const sourceRoot = `${path.posix.dirname(requiredLocator(metadataArtifact))}/`;

  return artifacts.filter((artifact) => artifact.locator?.startsWith(sourceRoot));
}

function requireSourceMetadataArtifact(artifacts: ExperimentArtifactRecord[]): ExperimentArtifactRecord {
  const matches = artifacts.filter((artifact) => artifact.role === 'source-metadata');

  if (matches.length !== 1) {
    throw new Error('Accepted baseline must declare exactly one source-metadata artifact.');
  }

  return matches[0];
}

function requiredLocator(artifact: ExperimentArtifactRecord): string {
  if (!artifact.locator) {
    throw new Error(`Accepted artifact ${artifact.id} has no portable locator.`);
  }

  return artifact.locator;
}
