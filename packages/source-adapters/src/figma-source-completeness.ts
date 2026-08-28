import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

import {
  normalizeWorkspaceRelativeArtifactPath,
  resolveArtifactWorkspaceRoot,
} from './artifact-references.ts';
import type {
  FigmaArtifactRecord,
  FigmaExportedNodeAssetRecord,
  FigmaSourceArtifacts,
  FigmaSourceMetadata,
} from './index.ts';

export interface FrozenFigmaSourceIdentity {
  sourceId: string;
  fileKey: string;
  nodeId: string;
}

export interface LoadFrozenFigmaSourceArtifactsInput {
  workspaceRoot?: string;
  metadataPath: string;
  expectedSource: FrozenFigmaSourceIdentity;
}

export async function loadFrozenFigmaSourceArtifacts(
  input: LoadFrozenFigmaSourceArtifactsInput
): Promise<FigmaSourceArtifacts> {
  try {
    const workspaceRoot = resolveArtifactWorkspaceRoot(
      path.dirname(path.resolve(input.metadataPath)),
      input.workspaceRoot
    );
    const metadataLocator = normalizeWorkspaceRelativeArtifactPath(workspaceRoot, input.metadataPath);
    const metadataPath = path.resolve(workspaceRoot, metadataLocator);

    const metadata = await readMetadata(metadataPath);
    validateSourceIdentity(metadata, input.expectedSource);

    const nodeTreePath = await validateArtifact(
      workspaceRoot,
      metadata.artifacts.nodeTree,
      'node tree'
    );
    const baselineImagePath = await validateArtifact(
      workspaceRoot,
      metadata.artifacts.pngBaseline,
      'baseline image'
    );
    const svgPath = metadata.artifacts.svg
      ? await validateArtifact(workspaceRoot, metadata.artifacts.svg, 'SVG')
      : undefined;

    const nodeAssets: FigmaSourceMetadata['artifacts']['nodeAssets'] = [];
    for (const asset of metadata.artifacts.nodeAssets) {
      if (asset.status !== 'exported') {
        throw completenessError(`required exported asset ${asset.nodeId} is unavailable`);
      }

      validateAssetIdentity(asset, metadata);
      const assetPath = await validateArtifact(workspaceRoot, asset, `required exported asset ${asset.nodeId}`);
      nodeAssets.push(withRuntimePath(asset, assetPath));
    }

    const runtimeMetadata: FigmaSourceMetadata = {
      ...metadata,
      artifacts: {
        nodeTree: withRuntimePath(metadata.artifacts.nodeTree, nodeTreePath),
        pngBaseline: withRuntimePath(metadata.artifacts.pngBaseline, baselineImagePath),
        ...(metadata.artifacts.svg && svgPath
          ? { svg: withRuntimePath(metadata.artifacts.svg, svgPath) }
          : {}),
        nodeAssets,
      },
    };

    return {
      nodeTreePath,
      baselineImagePath,
      ...(svgPath ? { svgPath } : {}),
      metadataPath,
      metadata: runtimeMetadata,
    };
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Figma source completeness failed:')) {
      throw error;
    }

    throw completenessError(error instanceof Error ? error.message : String(error));
  }
}

async function readMetadata(metadataPath: string): Promise<FigmaSourceMetadata> {
  const metadataStats = await stat(metadataPath);
  if (!metadataStats.isFile()) {
    throw completenessError('source metadata path does not reference a file');
  }

  const parsed = JSON.parse(await readFile(metadataPath, 'utf8')) as Partial<FigmaSourceMetadata>;
  if (parsed.schemaVersion !== 'source-adapters.figma-source.v0') {
    throw completenessError(`unsupported source metadata schema ${String(parsed.schemaVersion)}`);
  }

  if (!parsed.artifacts || !Array.isArray(parsed.artifacts.nodeAssets)) {
    throw completenessError('source metadata has no complete artifact inventory');
  }

  return parsed as FigmaSourceMetadata;
}

function validateSourceIdentity(metadata: FigmaSourceMetadata, expected: FrozenFigmaSourceIdentity): void {
  if (metadata.sourceMode !== 'figma-api') {
    throw completenessError('source identity is not provider-backed Figma evidence');
  }

  const actual = {
    sourceId: metadata.source?.id,
    fileKey: metadata.figma?.fileKey,
    nodeId: normalizeNodeId(metadata.figma?.nodeId),
  };

  if (!actual.sourceId || !actual.fileKey || !actual.nodeId) {
    throw completenessError('source identity is incomplete');
  }

  const normalizedExpected = {
    sourceId: expected.sourceId,
    fileKey: expected.fileKey,
    nodeId: normalizeNodeId(expected.nodeId),
  };

  if (
    actual.sourceId !== normalizedExpected.sourceId
    || actual.fileKey !== normalizedExpected.fileKey
    || actual.nodeId !== normalizedExpected.nodeId
  ) {
    throw completenessError('source identity does not match the requested frozen snapshot');
  }
}

function withRuntimePath<T extends FigmaArtifactRecord>(artifact: T, runtimePath: string): T {
  return {
    ...artifact,
    path: runtimePath,
  };
}

function validateAssetIdentity(asset: FigmaExportedNodeAssetRecord, metadata: FigmaSourceMetadata): void {
  if (
    asset.source.fileKey !== metadata.figma.fileKey
    || normalizeNodeId(asset.source.nodeId) !== normalizeNodeId(asset.nodeId)
  ) {
    throw completenessError(`required exported asset ${asset.nodeId} has mismatched source identity`);
  }
}

async function validateArtifact(
  workspaceRoot: string,
  artifact: FigmaArtifactRecord | undefined,
  label: string
): Promise<string> {
  if (!artifact) {
    throw completenessError(`${label} is not declared`);
  }

  const artifactPath = resolveArtifactPath(workspaceRoot, artifact);
  let artifactStats;
  try {
    artifactStats = await stat(artifactPath);
  } catch (error) {
    if (isMissingFileError(error)) {
      throw completenessError(`${label} is missing at ${artifact.locator ?? artifact.path}`);
    }
    throw error;
  }

  if (!artifactStats.isFile()) {
    throw completenessError(`${label} does not reference a file`);
  }

  if (!Number.isSafeInteger(artifact.sizeBytes) || artifact.sizeBytes < 0) {
    throw completenessError(`${label} has no valid recorded size`);
  }

  if (!/^[a-f0-9]{64}$/.test(artifact.sha256)) {
    throw completenessError(`${label} has no valid recorded SHA-256`);
  }

  const content = await readFile(artifactPath);
  if (content.byteLength !== artifact.sizeBytes) {
    throw completenessError(`${label} size does not match frozen source metadata`);
  }

  const actualSha256 = createHash('sha256').update(content).digest('hex');
  if (actualSha256 !== artifact.sha256) {
    throw completenessError(`${label} SHA-256 does not match frozen source metadata`);
  }

  return artifactPath;
}

function resolveArtifactPath(workspaceRoot: string, artifact: FigmaArtifactRecord): string {
  const candidatePath = artifact.locator || artifact.path;
  if (!candidatePath) {
    throw completenessError('artifact has no portable locator or legacy path');
  }

  const locator = normalizeWorkspaceRelativeArtifactPath(workspaceRoot, candidatePath);
  return path.resolve(workspaceRoot, locator);
}

function normalizeNodeId(nodeId: string | undefined): string | undefined {
  if (!nodeId) {
    return undefined;
  }

  return /^\d+-\d+$/.test(nodeId) ? nodeId.replace('-', ':') : nodeId;
}

function isMissingFileError(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}

function completenessError(message: string): Error {
  return new Error(`Figma source completeness failed: ${message}.`);
}
