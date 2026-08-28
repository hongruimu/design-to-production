import path from 'node:path';

import type {
  FigmaArtifactRecord,
  FigmaExportedNodeAssetRecord,
  FigmaSourceMetadata,
} from '../../source-adapters/src/index.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
} from './experiment-evidence-types.ts';

export function createExperimentCachedSourceMetadata(input: {
  manifest: ExperimentBaselineManifest;
  metadata: FigmaSourceMetadata;
  metadataArtifact: ExperimentArtifactRecord;
}): FigmaSourceMetadata {
  validateProviderIdentity(input.manifest, input.metadata);
  const sourceRoot = path.posix.dirname(requiredLocator(input.metadataArtifact));

  return {
    ...input.metadata,
    artifacts: {
      nodeTree: portableArtifact(
        input.metadata.artifacts.nodeTree,
        findAcceptedArtifact(input.manifest, sourceRoot, input.metadata.artifacts.nodeTree, 'node tree')
      ),
      pngBaseline: portableArtifact(
        input.metadata.artifacts.pngBaseline,
        findAcceptedArtifact(input.manifest, sourceRoot, input.metadata.artifacts.pngBaseline, 'baseline image')
      ),
      ...(input.metadata.artifacts.svg
        ? {
            svg: portableArtifact(
              input.metadata.artifacts.svg,
              findAcceptedArtifact(input.manifest, sourceRoot, input.metadata.artifacts.svg, 'SVG')
            ),
          }
        : {}),
      nodeAssets: input.metadata.artifacts.nodeAssets.map((asset) => {
        if (asset.status !== 'exported') {
          throw new Error(`Accepted cached source contains unavailable node asset ${asset.nodeId}.`);
        }

        return portableArtifact(
          asset,
          findAcceptedArtifact(input.manifest, sourceRoot, asset, `node asset ${asset.nodeId}`)
        );
      }),
    },
  };
}

function validateProviderIdentity(
  manifest: ExperimentBaselineManifest,
  metadata: FigmaSourceMetadata
): void {
  if (metadata.sourceMode !== 'figma-api') {
    throw new Error('Accepted cached source metadata is not provider-backed Figma evidence.');
  }
  if (metadata.source.id !== manifest.source.sourceId) {
    throw new Error('Accepted cached source metadata does not match the baseline source identity.');
  }
  if (
    manifest.source.sourceArtifactHash
    && metadata.artifacts.nodeTree.sha256 !== manifest.source.sourceArtifactHash
  ) {
    throw new Error('Accepted cached source node-tree hash does not match the baseline source identity.');
  }
  if (
    manifest.source.baselineHash
    && metadata.artifacts.pngBaseline.sha256 !== manifest.source.baselineHash
  ) {
    throw new Error('Accepted cached source image hash does not match the baseline source identity.');
  }
}

function findAcceptedArtifact(
  manifest: ExperimentBaselineManifest,
  sourceRoot: string,
  artifact: FigmaArtifactRecord,
  label: string
): ExperimentArtifactRecord {
  const fileName = path.basename(artifact.path);
  const matches = manifest.artifacts.filter((candidate) => (
    candidate.kind === 'file'
    && candidate.locator
    && path.posix.dirname(candidate.locator).startsWith(sourceRoot)
    && path.posix.basename(candidate.locator) === fileName
    && candidate.sizeBytes === artifact.sizeBytes
    && candidate.sha256 === artifact.sha256
  ));

  if (matches.length !== 1) {
    throw new Error(`Accepted cached source ${label} has no unique manifest-backed artifact.`);
  }

  return matches[0];
}

function portableArtifact<T extends FigmaArtifactRecord | FigmaExportedNodeAssetRecord>(
  artifact: T,
  acceptedArtifact: ExperimentArtifactRecord
): T {
  const locator = requiredLocator(acceptedArtifact);

  return {
    ...artifact,
    path: locator,
    locator,
    diagnosticPath: artifact.path,
  };
}

function requiredLocator(artifact: ExperimentArtifactRecord): string {
  if (!artifact.locator) {
    throw new Error(`Accepted artifact ${artifact.id} has no portable locator.`);
  }

  return artifact.locator;
}
