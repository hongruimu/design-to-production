import type {
  FigmaArtifactRecord,
  FigmaNodeAssetRecord,
  FigmaSourceMetadata,
} from './index.ts';

export function createPortableFigmaSourceMetadataSnapshot(
  metadata: FigmaSourceMetadata
): FigmaSourceMetadata {
  return {
    ...metadata,
    artifacts: {
      nodeTree: portableArtifact(metadata.artifacts.nodeTree),
      pngBaseline: portableArtifact(metadata.artifacts.pngBaseline),
      ...(metadata.artifacts.svg ? { svg: portableArtifact(metadata.artifacts.svg) } : {}),
      nodeAssets: metadata.artifacts.nodeAssets.map(portableNodeAsset),
    },
  };
}

function portableArtifact<T extends FigmaArtifactRecord>(artifact: T): T {
  return {
    ...artifact,
    path: artifact.locator,
  };
}

function portableNodeAsset(asset: FigmaNodeAssetRecord): FigmaNodeAssetRecord {
  return asset.status === 'exported' ? portableArtifact(asset) : { ...asset };
}
