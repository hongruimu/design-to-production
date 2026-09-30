import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

import {
  createPortableArtifactRecord,
  resolveArtifactWorkspaceRoot,
} from './artifact-references.ts';
import { createPortableFigmaSourceMetadataSnapshot } from './figma-source-metadata.ts';

export {
  loadFrozenFigmaSourceArtifacts,
  type FrozenFigmaSourceIdentity,
  type LoadFrozenFigmaSourceArtifactsInput,
} from './figma-source-completeness.ts';
export {
  summarizeFigmaInstanceComponentSourceEvidence,
  type FigmaInstanceComponentEvidenceStatus,
  type FigmaInstanceComponentNodeEvidence,
  type FigmaInstanceComponentRecoveryState,
  type FigmaInstanceComponentSourceEvidenceSummary,
} from './figma-instance-component-evidence.ts';
export {
  createFigmaProviderDepthConsumptionRecord,
  summarizeFigmaProviderDepthEvidence,
  type FigmaProviderDepthArtifactProvenance,
  type FigmaProviderDepthArtifactProvenanceKind,
  type FigmaProviderDepthConsumptionBlocker,
  type FigmaProviderDepthConsumptionBlockerReason,
  type FigmaProviderDepthConsumptionEvidence,
  type FigmaProviderDepthConsumptionRecord,
  type FigmaProviderDepthEvidenceSummary,
  type FigmaProviderDepthNodeEvidence,
  type FigmaProviderDepthRecoveryMethod,
  type FigmaProviderDepthSourceMode,
  type FigmaProviderDepthStatus,
} from './figma-provider-depth-evidence.ts';
export { createPortableFigmaSourceMetadataSnapshot } from './figma-source-metadata.ts';

export type SourceKind = 'figma-node-tree' | 'figma-rendered-screenshot' | 'screenshot' | 'svg' | 'html' | 'other';
export type FigmaSourceMode = 'figma-api' | 'manual-fallback';
export type FigmaImageFormat = 'png' | 'svg';

export interface PreserveSourceArtifactInput {
  sourcePath: string;
  artifactRoot: string;
  sourceKind: SourceKind;
  sourceId: string;
  capturedAt?: string;
}

export interface SourceArtifactMetadata {
  schemaVersion: 'source-adapters.artifact.v0';
  capturedAt: string;
  source: {
    id: string;
    kind: SourceKind;
    originalPath: string;
  };
  artifact: {
    rawPath: string;
    metadataPath: string;
    sizeBytes: number;
    sha256: string;
  };
}

export interface PreservedSourceArtifact {
  rawArtifactPath: string;
  metadataPath: string;
  metadata: SourceArtifactMetadata;
}

export interface FigmaReferenceInput {
  figmaUrl?: string;
  fileKey?: string;
  nodeId?: string;
  sourceId: string;
  changeId: string;
  artifactRoot: string;
  workspaceRoot?: string;
  includeSvg?: boolean;
  exportNodeIds?: string[];
  autoExportImageFillNodes?: boolean;
  autoExportVectorGroups?: boolean;
  maxAutoExportVectorNodes?: number;
  capturedAt?: string;
  accessToken?: string;
  renderRetryDelaysMs?: number[];
}

export interface ParsedFigmaReference {
  fileKey: string;
  nodeId: string;
  sourceUrl: string | null;
}

export interface FigmaApiRequestContext {
  accessToken: string;
}

export interface FigmaApiClient {
  getNodeTree(reference: ParsedFigmaReference, context: FigmaApiRequestContext): Promise<unknown>;
  getRenderedImage(
    reference: ParsedFigmaReference,
    options: FigmaApiRequestContext & { format: FigmaImageFormat; scale?: number }
  ): Promise<Uint8Array | ArrayBuffer | string>;
  getRenderedImages?(
    reference: ParsedFigmaReference,
    options: FigmaApiRequestContext & { nodeIds: string[]; format: FigmaImageFormat; scale?: number }
  ): Promise<Record<string, Uint8Array | ArrayBuffer | string | null>>;
}

export interface FigmaArtifactRecord {
  path: string;
  locator: string;
  diagnosticPath?: string;
  sizeBytes: number;
  sha256: string;
}

export interface FigmaAssetExportSource {
  fileKey: string;
  nodeId: string;
  sourceUrl: string | null;
}

export interface FigmaExportedNodeAssetRecord extends FigmaArtifactRecord {
  status: 'exported';
  evidence: 'provider-backed';
  nodeId: string;
  source: FigmaAssetExportSource;
  format: 'png';
}

export interface FigmaFailedNodeAssetRecord {
  status: 'failed';
  evidence: 'provider-backed-unavailable';
  nodeId: string;
  source: FigmaAssetExportSource;
  format: 'png';
  reason: string;
}

export type FigmaNodeAssetRecord = FigmaExportedNodeAssetRecord | FigmaFailedNodeAssetRecord;

export type FigmaGenerationEvidenceConfidence = 'api-node-tree' | 'manual-fallback';

export interface FigmaEvidenceIdentity {
  runId: string;
  sourceId: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
}

export interface FigmaGenerationEvidence {
  confidence: FigmaGenerationEvidenceConfidence;
  preservedNodeTreeFields: string[];
  nodeCount: number;
  textNodeCount: number;
  imageReferenceCount: number;
  componentReferenceCount: number;
}

export interface FigmaSourceMetadata {
  schemaVersion: 'source-adapters.figma-source.v0';
  capturedAt: string;
  evidenceIdentity?: FigmaEvidenceIdentity;
  sourceMode: FigmaSourceMode;
  source: {
    id: string;
    type: 'figma-api';
  };
  figma: {
    fileKey: string;
    nodeId: string;
    sourceUrl: string | null;
    renderScale?: number;
    version?: string;
  };
  artifacts: {
    nodeTree: FigmaArtifactRecord;
    pngBaseline: FigmaArtifactRecord;
    svg?: FigmaArtifactRecord;
    nodeAssets: FigmaNodeAssetRecord[];
  };
  generation: FigmaGenerationEvidence;
  warnings: string[];
}

export interface FigmaSourceArtifacts {
  nodeTreePath: string;
  baselineImagePath: string;
  svgPath?: string;
  metadataPath: string;
  metadata: FigmaSourceMetadata;
}

export interface PreserveManualFigmaSourceArtifactsInput {
  sourceId: string;
  changeId: string;
  artifactRoot: string;
  workspaceRoot?: string;
  nodeTreePath: string;
  baselineImagePath: string;
  svgPath?: string;
  fileKey: string;
  nodeId: string;
  figmaUrl?: string;
  capturedAt?: string;
  warnings?: string[];
}

export async function preserveSourceArtifact(input: PreserveSourceArtifactInput): Promise<PreservedSourceArtifact> {
  assertSafeSourceId(input.sourceId);

  const sourcePath = path.resolve(input.sourcePath);
  const artifactRoot = path.resolve(input.artifactRoot);
  const sourceStats = await stat(sourcePath);

  if (!sourceStats.isFile()) {
    throw new Error(`sourcePath must reference a file: ${input.sourcePath}`);
  }

  const rawArtifactPath = path.join(artifactRoot, 'raw', `${input.sourceId}${path.extname(sourcePath)}`);
  const metadataPath = path.join(artifactRoot, 'metadata', `${input.sourceId}.json`);

  await mkdir(path.dirname(rawArtifactPath), { recursive: true });
  await mkdir(path.dirname(metadataPath), { recursive: true });
  await copyFile(sourcePath, rawArtifactPath);

  const preservedContent = await readFile(rawArtifactPath);
  const metadata: SourceArtifactMetadata = {
    schemaVersion: 'source-adapters.artifact.v0',
    capturedAt: input.capturedAt ?? new Date().toISOString(),
    source: {
      id: input.sourceId,
      kind: input.sourceKind,
      originalPath: sourcePath,
    },
    artifact: {
      rawPath: rawArtifactPath,
      metadataPath,
      sizeBytes: preservedContent.byteLength,
      sha256: createHash('sha256').update(preservedContent).digest('hex'),
    },
  };

  await writeFile(metadataPath, `${JSON.stringify(metadata, null, 2)}\n`, 'utf8');

  return {
    rawArtifactPath,
    metadataPath,
    metadata,
  };
}

export function parseFigmaReference(input: FigmaReferenceInput): ParsedFigmaReference {
  if (input.figmaUrl) {
    const reference = parseFigmaUrl(input.figmaUrl);
    if (reference) {
      return reference;
    }
  }

  if (input.fileKey && input.nodeId) {
    return {
      fileKey: input.fileKey,
      nodeId: normalizeNodeId(input.nodeId),
      sourceUrl: null,
    };
  }

  throw new Error('Figma reference requires a parseable figmaUrl or both fileKey and nodeId');
}

export async function fetchFigmaSourceArtifacts(
  input: FigmaReferenceInput,
  client: FigmaApiClient = defaultFigmaApiClient
): Promise<FigmaSourceArtifacts> {
  assertSafeSourceId(input.sourceId);
  assertSafeSourceId(input.changeId);

  const reference = parseFigmaReference(input);
  const accessToken = input.accessToken !== undefined ? input.accessToken : process.env.FIGMA_ACCESS_TOKEN;

  if (!accessToken?.trim()) {
    throw new Error('FIGMA_ACCESS_TOKEN is required for Figma API ingestion');
  }

  try {
    const workspaceRoot = resolveArtifactWorkspaceRoot(input.artifactRoot, input.workspaceRoot);
    const artifactDirectory = figmaArtifactDirectory(input.artifactRoot, input.changeId);
    const nodeTreePath = path.join(artifactDirectory, 'figma-node-tree.json');
    const baselineImagePath = path.join(artifactDirectory, 'figma-frame.png');
    const svgPath = input.includeSvg ? path.join(artifactDirectory, 'figma-frame.svg') : undefined;
    const metadataPath = path.join(artifactDirectory, 'metadata.json');

    await mkdir(artifactDirectory, { recursive: true });

    const nodeTree = await client.getNodeTree(reference, { accessToken });
    const nodeTreeRecord = await writeArtifact(nodeTreePath, `${JSON.stringify(nodeTree, null, 2)}\n`, workspaceRoot);

    const warnings: string[] = [];
    const renderScale = selectFigmaRenderScale(nodeTree, reference.nodeId);
    if (renderScale < 1) {
      warnings.push(`Figma baseline uses render scale ${renderScale} to keep the longest image dimension within 4096px.`);
    }

    const pngRender = await renderFigmaImageWithRetry(
      client,
      reference,
      { accessToken, format: 'png', scale: renderScale },
      input.renderRetryDelaysMs
    );
    if (pngRender.attempts > 1) {
      warnings.push(`Figma png baseline render succeeded after ${pngRender.attempts} attempts.`);
    }
    const pngRecord = await writeArtifact(baselineImagePath, renderContentToBuffer(pngRender.content), workspaceRoot);

    let svgRecord: FigmaArtifactRecord | undefined;
    if (svgPath) {
      const svgRender = await renderFigmaImageWithRetry(
        client,
        reference,
        { accessToken, format: 'svg', scale: renderScale },
        input.renderRetryDelaysMs
      );
      if (svgRender.attempts > 1) {
        warnings.push(`Figma svg baseline render succeeded after ${svgRender.attempts} attempts.`);
      }
      svgRecord = await writeArtifact(svgPath, renderContentToBuffer(svgRender.content), workspaceRoot);
    }

    const discoveredImageNodeIds = input.autoExportImageFillNodes
      ? discoverImageFillNodeIds(nodeTree, reference.nodeId)
      : [];
    const discoveredVectorGroupNodeIds = input.autoExportVectorGroups
      ? discoverVectorGroupNodeIds(nodeTree, reference.nodeId)
      : [];
    const maxAutoExportVectorNodes = normalizeAutoExportVectorNodeLimit(input.maxAutoExportVectorNodes);
    const selectedVectorGroupNodeIds = discoveredVectorGroupNodeIds.slice(0, maxAutoExportVectorNodes);
    if (selectedVectorGroupNodeIds.length < discoveredVectorGroupNodeIds.length) {
      warnings.push(
        `Automatically discovered vector exports were limited from ${discoveredVectorGroupNodeIds.length} to ${selectedVectorGroupNodeIds.length} nodes.`
      );
    }
    const nodeAssets = await exportSelectedNodeAssets({
      artifactDirectory,
      workspaceRoot,
      accessToken,
      client,
      reference,
      nodeIds: [...(input.exportNodeIds ?? []), ...discoveredImageNodeIds, ...selectedVectorGroupNodeIds],
      warnings,
      renderRetryDelaysMs: input.renderRetryDelaysMs,
    });

    const metadata: FigmaSourceMetadata = {
      schemaVersion: 'source-adapters.figma-source.v0',
      capturedAt: input.capturedAt ?? new Date().toISOString(),
      sourceMode: 'figma-api',
      source: {
        id: input.sourceId,
        type: 'figma-api',
      },
      figma: {
        fileKey: reference.fileKey,
        nodeId: reference.nodeId,
        sourceUrl: reference.sourceUrl,
        renderScale,
        ...figmaVersionField(nodeTree),
      },
      artifacts: {
        nodeTree: nodeTreeRecord,
        pngBaseline: pngRecord,
        ...(svgRecord ? { svg: svgRecord } : {}),
        nodeAssets,
      },
      generation: summarizeFigmaNodeTree(nodeTree, 'api-node-tree'),
      warnings,
    };

    await writeFile(
      metadataPath,
      `${JSON.stringify(createPortableFigmaSourceMetadataSnapshot(metadata), null, 2)}\n`,
      'utf8'
    );

    return {
      nodeTreePath,
      baselineImagePath,
      ...(svgPath ? { svgPath } : {}),
      metadataPath,
      metadata,
    };
  } catch (error) {
    throw new Error(redactSecret(error instanceof Error ? error.message : String(error), accessToken));
  }
}

export async function preserveManualFigmaSourceArtifacts(
  input: PreserveManualFigmaSourceArtifactsInput
): Promise<FigmaSourceArtifacts> {
  assertSafeSourceId(input.sourceId);
  assertSafeSourceId(input.changeId);

  const artifactDirectory = figmaArtifactDirectory(input.artifactRoot, input.changeId);
  const workspaceRoot = resolveArtifactWorkspaceRoot(input.artifactRoot, input.workspaceRoot);
  const nodeTreePath = path.join(artifactDirectory, 'figma-node-tree.json');
  const baselineImagePath = path.join(artifactDirectory, 'figma-frame.png');
  const svgPath = input.svgPath ? path.join(artifactDirectory, 'figma-frame.svg') : undefined;
  const metadataPath = path.join(artifactDirectory, 'metadata.json');

  await mkdir(artifactDirectory, { recursive: true });
  await copyFile(input.nodeTreePath, nodeTreePath);
  await copyFile(input.baselineImagePath, baselineImagePath);

  if (input.svgPath && svgPath) {
    await copyFile(input.svgPath, svgPath);
  }

  const nodeTree = await readJsonIfPossible(nodeTreePath);

  const metadata: FigmaSourceMetadata = {
    schemaVersion: 'source-adapters.figma-source.v0',
    capturedAt: input.capturedAt ?? new Date().toISOString(),
    sourceMode: 'manual-fallback',
    source: {
      id: input.sourceId,
      type: 'figma-api',
    },
    figma: {
      fileKey: input.fileKey,
      nodeId: normalizeNodeId(input.nodeId),
      sourceUrl: input.figmaUrl ?? null,
    },
    artifacts: {
      nodeTree: await createPortableArtifactRecord(nodeTreePath, workspaceRoot),
      pngBaseline: await createPortableArtifactRecord(baselineImagePath, workspaceRoot),
      ...(svgPath ? { svg: await createPortableArtifactRecord(svgPath, workspaceRoot) } : {}),
      nodeAssets: [],
    },
    generation: summarizeFigmaNodeTree(nodeTree, 'manual-fallback'),
    warnings: ['Using manual fallback artifacts; automated Figma API evidence is missing.', ...(input.warnings ?? [])],
  };

  await writeFile(
    metadataPath,
    `${JSON.stringify(createPortableFigmaSourceMetadataSnapshot(metadata), null, 2)}\n`,
    'utf8'
  );

  return {
    nodeTreePath,
    baselineImagePath,
    ...(svgPath ? { svgPath } : {}),
    metadataPath,
    metadata,
  };
}

function assertSafeSourceId(sourceId: string): void {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(sourceId)) {
    throw new Error('sourceId must contain only letters, numbers, dots, underscores, or hyphens');
  }
}

function parseFigmaUrl(figmaUrl: string): ParsedFigmaReference | null {
  try {
    const url = new URL(figmaUrl);
    const pathSegments = url.pathname.split('/').filter(Boolean);
    const fileSegmentIndex = pathSegments.findIndex((segment) => ['design', 'file', 'proto'].includes(segment));
    const fileKey = fileSegmentIndex >= 0 ? pathSegments[fileSegmentIndex + 1] : undefined;
    const nodeId = url.searchParams.get('node-id');

    if (!fileKey || !nodeId) {
      return null;
    }

    return {
      fileKey,
      nodeId: normalizeNodeId(nodeId),
      sourceUrl: figmaUrl,
    };
  } catch {
    return null;
  }
}

function normalizeNodeId(nodeId: string): string {
  const decodedNodeId = decodeURIComponent(nodeId);
  return /^\d+-\d+$/.test(decodedNodeId) ? decodedNodeId.replace('-', ':') : decodedNodeId;
}

function figmaArtifactDirectory(artifactRoot: string, changeId: string): string {
  return path.join(path.resolve(artifactRoot), changeId, 'source');
}

async function writeArtifact(
  outputPath: string,
  content: Buffer | string,
  workspaceRoot: string
): Promise<FigmaArtifactRecord> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, content);
  return createPortableArtifactRecord(outputPath, workspaceRoot);
}

async function exportSelectedNodeAssets(input: {
  artifactDirectory: string;
  workspaceRoot: string;
  accessToken: string;
  client: FigmaApiClient;
  reference: ParsedFigmaReference;
  nodeIds: string[];
  warnings: string[];
  renderRetryDelaysMs?: number[];
}): Promise<FigmaNodeAssetRecord[]> {
  const normalizedNodeIds = [...new Set(input.nodeIds.map(normalizeNodeId))];
  const assetRecords: FigmaNodeAssetRecord[] = [];

  if (input.client.getRenderedImages) {
    for (let index = 0; index < normalizedNodeIds.length; index += 20) {
      const nodeIds = normalizedNodeIds.slice(index, index + 20);

      try {
        const renderedBatch = await renderFigmaImagesWithRetry(
          input.client,
          input.reference,
          { accessToken: input.accessToken, nodeIds, format: 'png' },
          input.renderRetryDelaysMs
        );
        if (renderedBatch.attempts > 1) {
          input.warnings.push(`Figma node batch render succeeded after ${renderedBatch.attempts} attempts.`);
        }

        for (const nodeId of nodeIds) {
          const renderedAsset = renderedBatch.content[nodeId];
          if (renderedAsset === null || renderedAsset === undefined) {
            recordFailedNodeAsset(
              assetRecords,
              input,
              nodeId,
              'Figma image render response did not include a URL for the selected node'
            );
            continue;
          }

          assetRecords.push(await writeExportedNodeAsset(input, nodeId, renderedAsset));
        }
      } catch (error) {
        const reason = redactSecret(error instanceof Error ? error.message : String(error), input.accessToken);
        for (const nodeId of nodeIds) {
          recordFailedNodeAsset(assetRecords, input, nodeId, reason);
        }
      }
    }

    return assetRecords;
  }

  for (const nodeId of normalizedNodeIds) {
    try {
      const renderedAsset = await renderFigmaImageWithRetry(
        input.client,
        { ...input.reference, nodeId },
        { accessToken: input.accessToken, format: 'png' },
        input.renderRetryDelaysMs
      );
      if (renderedAsset.attempts > 1) {
        input.warnings.push(`Figma node ${nodeId} render succeeded after ${renderedAsset.attempts} attempts.`);
      }
      assetRecords.push(await writeExportedNodeAsset(input, nodeId, renderedAsset.content));
    } catch (error) {
      const reason = redactSecret(error instanceof Error ? error.message : String(error), input.accessToken);
      recordFailedNodeAsset(assetRecords, input, nodeId, reason);
    }
  }

  return assetRecords;
}

async function writeExportedNodeAsset(
  input: Pick<Parameters<typeof exportSelectedNodeAssets>[0], 'artifactDirectory' | 'workspaceRoot' | 'reference'>,
  nodeId: string,
  renderedAsset: Uint8Array | ArrayBuffer | string
): Promise<FigmaExportedNodeAssetRecord> {
  const assetPath = path.join(input.artifactDirectory, 'assets', `${assetFileStem(nodeId)}.png`);
  const artifact = await writeArtifact(assetPath, renderContentToBuffer(renderedAsset), input.workspaceRoot);

  return {
    ...artifact,
    status: 'exported',
    evidence: 'provider-backed',
    nodeId,
    source: nodeAssetSource(input.reference, nodeId),
    format: 'png',
  };
}

function recordFailedNodeAsset(
  assetRecords: FigmaNodeAssetRecord[],
  input: Pick<Parameters<typeof exportSelectedNodeAssets>[0], 'reference' | 'warnings'>,
  nodeId: string,
  reason: string
): void {
  assetRecords.push({
    status: 'failed',
    evidence: 'provider-backed-unavailable',
    nodeId,
    source: nodeAssetSource(input.reference, nodeId),
    format: 'png',
    reason,
  });
  input.warnings.push(`Failed to export Figma node ${nodeId} as png: ${reason}`);
}

function nodeAssetSource(reference: ParsedFigmaReference, nodeId: string): FigmaAssetExportSource {
  return {
    fileKey: reference.fileKey,
    nodeId,
    sourceUrl: reference.sourceUrl,
  };
}

function assetFileStem(nodeId: string): string {
  return nodeId.replace(/[^a-zA-Z0-9._-]+/g, '-');
}

function renderContentToBuffer(content: Uint8Array | ArrayBuffer | string): Buffer | string {
  if (typeof content === 'string') {
    return content;
  }

  if (content instanceof ArrayBuffer) {
    return Buffer.from(content);
  }

  return Buffer.from(content);
}

async function renderFigmaImageWithRetry(
  client: FigmaApiClient,
  reference: ParsedFigmaReference,
  options: FigmaApiRequestContext & { format: FigmaImageFormat; scale?: number },
  retryDelaysMs: number[] = [250, 1000]
): Promise<{ content: Uint8Array | ArrayBuffer | string; attempts: number }> {
  return runFigmaRenderWithRetry(
    () => client.getRenderedImage(reference, options),
    retryDelaysMs
  );
}

async function renderFigmaImagesWithRetry(
  client: FigmaApiClient,
  reference: ParsedFigmaReference,
  options: FigmaApiRequestContext & { nodeIds: string[]; format: FigmaImageFormat; scale?: number },
  retryDelaysMs?: number[]
): Promise<{ content: Record<string, Uint8Array | ArrayBuffer | string | null>; attempts: number }> {
  if (!client.getRenderedImages) {
    throw new Error('Figma client does not support batched image rendering');
  }

  return runFigmaRenderWithRetry(
    () => client.getRenderedImages!(reference, options),
    retryDelaysMs
  );
}

async function runFigmaRenderWithRetry<T>(
  render: () => Promise<T>,
  retryDelaysMs: number[] = [1000, 5000, 15000]
): Promise<{ content: T; attempts: number }> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return {
        content: await render(),
        attempts: attempt + 1,
      };
    } catch (error) {
      if (!isRetryableFigmaRenderError(error) || attempt >= retryDelaysMs.length) {
        throw error;
      }

      await delay(Math.max(retryDelaysMs[attempt] ?? 0, retryAfterMilliseconds(error) ?? 0));
    }
  }
}

function isRetryableFigmaRenderError(error: unknown): boolean {
  if (error instanceof FigmaHttpError) {
    return error.status === 429 || error.status >= 500;
  }

  return /\b429\b|\b5\d\d\b/.test(error instanceof Error ? error.message : String(error));
}

function retryAfterMilliseconds(error: unknown): number | null {
  return error instanceof FigmaHttpError ? error.retryAfterMs : null;
}

async function delay(milliseconds: number): Promise<void> {
  if (milliseconds <= 0) {
    return;
  }

  await new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function selectFigmaRenderScale(nodeTree: unknown, nodeId: string): number {
  const bounds = selectedNodeBounds(nodeTree, nodeId);
  const longestDimension = Math.max(bounds?.width ?? 0, bounds?.height ?? 0);
  let scale = 1;

  while (longestDimension * scale > 4096 && scale > 0.01) {
    scale /= 2;
  }

  return scale;
}

function selectedNodeBounds(nodeTree: unknown, nodeId: string): { width: number; height: number } | null {
  const document = selectedNodeDocument(nodeTree, nodeId);
  if (!document) return null;

  const bounds = isRecord(document.absoluteRenderBounds)
    ? document.absoluteRenderBounds
    : document.absoluteBoundingBox;

  if (!isRecord(bounds) || typeof bounds.width !== 'number' || typeof bounds.height !== 'number') {
    return null;
  }

  return { width: bounds.width, height: bounds.height };
}

function discoverImageFillNodeIds(nodeTree: unknown, selectedNodeId: string): string[] {
  const document = selectedNodeDocument(nodeTree, selectedNodeId);
  if (!document) return [];

  const nodeIds: string[] = [];
  visit(document, true);
  return [...new Set(nodeIds)];

  function visit(value: unknown, ancestorsVisible: boolean): void {
    if (!isRecord(value)) return;

    const visible = ancestorsVisible && value.visible !== false;
    const nodeId = typeof value.id === 'string' ? normalizeNodeId(value.id) : null;
    if (
      visible
      && nodeId
      && nodeId !== normalizeNodeId(selectedNodeId)
      && Array.isArray(value.fills)
      && value.fills.some(isVisibleImageFill)
    ) {
      nodeIds.push(nodeId);
    }

    if (!visible || !Array.isArray(value.children)) return;
    value.children.forEach((child) => visit(child, visible));
  }
}

function discoverVectorGroupNodeIds(nodeTree: unknown, selectedNodeId: string): string[] {
  const document = selectedNodeDocument(nodeTree, selectedNodeId);
  if (!document) return [];

  const nodeIds: string[] = [];
  visit(document, true);
  return [...new Set(nodeIds)];

  function visit(value: unknown, ancestorsVisible: boolean): void {
    if (!isRecord(value)) return;

    const visible = ancestorsVisible && value.visible !== false;
    if (!visible) return;

    const nodeId = typeof value.id === 'string' ? normalizeNodeId(value.id) : null;
    if (
      nodeId
      && nodeId !== normalizeNodeId(selectedNodeId)
      && isExportableVectorGroup(value)
    ) {
      nodeIds.push(nodeId);
      return;
    }

    if (Array.isArray(value.children)) {
      value.children.forEach((child) => visit(child, visible));
    }
  }
}

function isExportableVectorGroup(value: Record<string, unknown>): boolean {
  if (!['FRAME', 'GROUP', 'COMPONENT', 'INSTANCE'].includes(String(value.type))) {
    return false;
  }

  const bounds = isRecord(value.absoluteBoundingBox) ? value.absoluteBoundingBox : value.absoluteRenderBounds;
  if (!isRecord(bounds) || typeof bounds.width !== 'number' || typeof bounds.height !== 'number') {
    return false;
  }

  if (Array.isArray(value.fills) && value.fills.some(isVisiblePaint)) {
    return false;
  }

  const content = summarizeVisibleVectorGroupContent(value);
  if (content.textCount > 0 || content.imageFillCount > 0) {
    return false;
  }

  const isWideVectorGroup = bounds.width >= 64
    && bounds.height >= 16
    && bounds.width / bounds.height >= 3
    && content.vectorCount >= 2;
  const isSmallVectorContainer = bounds.width >= 8
    && bounds.height >= 8
    && bounds.width <= 64
    && bounds.height <= 64
    && content.vectorCount >= 1;

  return isWideVectorGroup || isSmallVectorContainer;
}

function normalizeAutoExportVectorNodeLimit(limit: number | undefined): number {
  if (limit === undefined) {
    return 48;
  }

  return Math.max(0, Math.floor(limit));
}

function summarizeVisibleVectorGroupContent(value: Record<string, unknown>): {
  vectorCount: number;
  textCount: number;
  imageFillCount: number;
} {
  const summary = { vectorCount: 0, textCount: 0, imageFillCount: 0 };
  for (const child of Array.isArray(value.children) ? value.children : []) {
    visit(child, true);
  }
  return summary;

  function visit(node: unknown, ancestorsVisible: boolean): void {
    if (!isRecord(node)) return;
    const visible = ancestorsVisible && node.visible !== false;
    if (!visible) return;

    if (node.type === 'VECTOR') summary.vectorCount += 1;
    if (node.type === 'TEXT' || typeof node.characters === 'string') summary.textCount += 1;
    if (Array.isArray(node.fills)) {
      summary.imageFillCount += node.fills.filter(isVisibleImageFill).length;
    }

    if (Array.isArray(node.children)) {
      node.children.forEach((child) => visit(child, visible));
    }
  }
}

function isVisiblePaint(value: unknown): boolean {
  if (!isRecord(value) || value.visible === false || value.opacity === 0) {
    return false;
  }

  if (isRecord(value.color) && value.color.a === 0) {
    return false;
  }

  return typeof value.type === 'string';
}

function selectedNodeDocument(nodeTree: unknown, nodeId: string): Record<string, unknown> | null {
  if (!isRecord(nodeTree) || !isRecord(nodeTree.nodes)) {
    return null;
  }

  const normalizedNodeId = normalizeNodeId(nodeId);
  const selectedNode = nodeTree.nodes[normalizedNodeId] ?? nodeTree.nodes[nodeId];
  return isRecord(selectedNode) && isRecord(selectedNode.document) ? selectedNode.document : null;
}

function isVisibleImageFill(value: unknown): boolean {
  return isRecord(value)
    && value.type === 'IMAGE'
    && value.visible !== false
    && typeof value.imageRef === 'string'
    && value.imageRef.length > 0;
}

function figmaVersionField(nodeTree: unknown): { version?: string } {
  if (typeof nodeTree !== 'object' || nodeTree === null || !('version' in nodeTree)) {
    return {};
  }

  const version = (nodeTree as { version?: unknown }).version;
  return typeof version === 'string' ? { version } : {};
}

async function readJsonIfPossible(filePath: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function summarizeFigmaNodeTree(
  nodeTree: unknown,
  confidence: FigmaGenerationEvidenceConfidence
): FigmaGenerationEvidence {
  const summary = {
    confidence,
    preservedNodeTreeFields: new Set<string>(),
    nodeCount: 0,
    textNodeCount: 0,
    imageReferenceCount: 0,
    componentReferenceCount: 0,
  };

  visitFigmaValue(nodeTree, summary);

  return {
    confidence,
    preservedNodeTreeFields: [...summary.preservedNodeTreeFields].sort(),
    nodeCount: summary.nodeCount,
    textNodeCount: summary.textNodeCount,
    imageReferenceCount: summary.imageReferenceCount,
    componentReferenceCount: summary.componentReferenceCount,
  };
}

function visitFigmaValue(
  value: unknown,
  summary: {
    preservedNodeTreeFields: Set<string>;
    nodeCount: number;
    textNodeCount: number;
    imageReferenceCount: number;
    componentReferenceCount: number;
  }
): void {
  if (Array.isArray(value)) {
    for (const item of value) {
      visitFigmaValue(item, summary);
    }

    return;
  }

  if (!isRecord(value)) {
    return;
  }

  if (typeof value.id === 'string' && typeof value.type === 'string') {
    summary.nodeCount += 1;
  }

  if (Array.isArray(value.children)) {
    summary.preservedNodeTreeFields.add('children');
  }

  if (value.type === 'TEXT' || typeof value.characters === 'string') {
    summary.preservedNodeTreeFields.add('text');
    summary.textNodeCount += 1;
  }

  if (Array.isArray(value.fills)) {
    summary.preservedNodeTreeFields.add('fills');
  }

  if (value.type === 'IMAGE' || typeof value.imageRef === 'string') {
    summary.preservedNodeTreeFields.add('imageReferences');
    summary.imageReferenceCount += 1;
  }

  if (isRecord(value.absoluteBoundingBox) || isRecord(value.absoluteRenderBounds)) {
    summary.preservedNodeTreeFields.add('absoluteBoundingBox');
  }

  if (Array.isArray(value.effects)) {
    summary.preservedNodeTreeFields.add('effects');
  }

  if (typeof value.cornerRadius === 'number' || Array.isArray(value.rectangleCornerRadii)) {
    summary.preservedNodeTreeFields.add('cornerRadius');
  }

  if (isRecord(value.constraints)) {
    summary.preservedNodeTreeFields.add('constraints');
  }

  if (isRecord(value.components)) {
    summary.preservedNodeTreeFields.add('componentMetadata');
  }

  if (
    typeof value.componentId === 'string'
    || isRecord(value.componentProperties)
    || isRecord(value.componentPropertyReferences)
  ) {
    summary.preservedNodeTreeFields.add('componentMetadata');
    summary.componentReferenceCount += 1;
  }

  for (const childValue of Object.values(value)) {
    visitFigmaValue(childValue, summary);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function redactSecret(message: string, secret: string): string {
  return secret ? message.split(secret).join('[REDACTED]') : message;
}

class FigmaHttpError extends Error {
  readonly status: number;
  readonly retryAfterMs: number | null;

  constructor(message: string, status: number, retryAfterMs: number | null) {
    super(message);
    this.name = 'FigmaHttpError';
    this.status = status;
    this.retryAfterMs = retryAfterMs;
  }
}

const defaultFigmaApiClient: FigmaApiClient = {
  async getNodeTree(reference, context) {
    const response = await fetch(
      `https://api.figma.com/v1/files/${encodeURIComponent(reference.fileKey)}/nodes?ids=${encodeURIComponent(reference.nodeId)}`,
      { headers: figmaHeaders(context.accessToken) }
    );
    await assertOkResponse(response, 'Figma node tree fetch failed');
    return response.json();
  },
  async getRenderedImage(reference, options) {
    const renderedImages = await fetchRenderedFigmaImages(reference, [reference.nodeId], options);
    const renderedImage = renderedImages[reference.nodeId];
    if (renderedImage === null || renderedImage === undefined) {
      throw new Error('Figma image render response did not include a URL for the selected node');
    }
    return renderedImage;
  },
  async getRenderedImages(reference, options) {
    return fetchRenderedFigmaImages(reference, options.nodeIds, options);
  },
};

async function fetchRenderedFigmaImages(
  reference: ParsedFigmaReference,
  nodeIds: string[],
  options: FigmaApiRequestContext & { format: FigmaImageFormat; scale?: number }
): Promise<Record<string, Uint8Array | ArrayBuffer | string | null>> {
  const query = new URLSearchParams({ ids: nodeIds.join(','), format: options.format });
  if (options.scale !== undefined) {
    query.set('scale', String(options.scale));
  }
  const imageResponse = await fetch(
    `https://api.figma.com/v1/images/${encodeURIComponent(reference.fileKey)}?${query}`,
    { headers: figmaHeaders(options.accessToken) }
  );
  await assertOkResponse(imageResponse, 'Figma image render request failed');

  const imagePayload = await imageResponse.json() as { images?: Record<string, string | null> };
  const renderedImages: Record<string, Uint8Array | ArrayBuffer | string | null> = {};
  await Promise.all(nodeIds.map(async (nodeId) => {
    const imageUrl = imagePayload.images?.[nodeId];
    if (!imageUrl) {
      renderedImages[nodeId] = null;
      return;
    }

    const assetResponse = await fetch(imageUrl);
    await assertOkResponse(assetResponse, 'Figma rendered image download failed');
    renderedImages[nodeId] = await assetResponse.arrayBuffer();
  }));

  return renderedImages;
}

function figmaHeaders(accessToken: string): HeadersInit {
  return {
    'X-Figma-Token': accessToken,
  };
}

async function assertOkResponse(response: Response, failureMessage: string): Promise<void> {
  if (!response.ok) {
    throw new FigmaHttpError(
      `${failureMessage}: ${response.status} ${response.statusText}`,
      response.status,
      parseRetryAfterMilliseconds(response.headers.get('retry-after'))
    );
  }
}

function parseRetryAfterMilliseconds(value: string | null): number | null {
  if (!value) {
    return null;
  }

  const seconds = Number(value);
  if (Number.isFinite(seconds)) {
    return Math.max(0, seconds * 1000);
  }

  const retryAt = Date.parse(value);
  return Number.isNaN(retryAt) ? null : Math.max(0, retryAt - Date.now());
}
