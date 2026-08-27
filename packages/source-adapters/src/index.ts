import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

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
  includeSvg?: boolean;
  exportNodeIds?: string[];
  capturedAt?: string;
  accessToken?: string;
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
    options: FigmaApiRequestContext & { format: FigmaImageFormat }
  ): Promise<Uint8Array | ArrayBuffer | string>;
}

export interface FigmaArtifactRecord {
  path: string;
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
  sourceMode: FigmaSourceMode;
  source: {
    id: string;
    type: 'figma-api';
  };
  figma: {
    fileKey: string;
    nodeId: string;
    sourceUrl: string | null;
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
    const artifactDirectory = figmaArtifactDirectory(input.artifactRoot, input.changeId);
    const nodeTreePath = path.join(artifactDirectory, 'figma-node-tree.json');
    const baselineImagePath = path.join(artifactDirectory, 'figma-frame.png');
    const svgPath = input.includeSvg ? path.join(artifactDirectory, 'figma-frame.svg') : undefined;
    const metadataPath = path.join(artifactDirectory, 'metadata.json');

    await mkdir(artifactDirectory, { recursive: true });

    const nodeTree = await client.getNodeTree(reference, { accessToken });
    const nodeTreeRecord = await writeArtifact(nodeTreePath, `${JSON.stringify(nodeTree, null, 2)}\n`);

    const pngImage = await client.getRenderedImage(reference, { accessToken, format: 'png' });
    const pngRecord = await writeArtifact(baselineImagePath, renderContentToBuffer(pngImage));

    const svgRecord = svgPath
      ? await writeArtifact(svgPath, renderContentToBuffer(await client.getRenderedImage(reference, { accessToken, format: 'svg' })))
      : undefined;

    const warnings: string[] = [];
    const nodeAssets = await exportSelectedNodeAssets({
      artifactDirectory,
      accessToken,
      client,
      reference,
      nodeIds: input.exportNodeIds ?? [],
      warnings,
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

    await writeFile(metadataPath, `${JSON.stringify(metadata, null, 2)}\n`, 'utf8');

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
      nodeTree: await artifactRecord(nodeTreePath),
      pngBaseline: await artifactRecord(baselineImagePath),
      ...(svgPath ? { svg: await artifactRecord(svgPath) } : {}),
      nodeAssets: [],
    },
    generation: summarizeFigmaNodeTree(nodeTree, 'manual-fallback'),
    warnings: ['Using manual fallback artifacts; automated Figma API evidence is missing.', ...(input.warnings ?? [])],
  };

  await writeFile(metadataPath, `${JSON.stringify(metadata, null, 2)}\n`, 'utf8');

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

async function writeArtifact(outputPath: string, content: Buffer | string): Promise<FigmaArtifactRecord> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, content);
  return artifactRecord(outputPath);
}

async function artifactRecord(outputPath: string): Promise<FigmaArtifactRecord> {
  const content = await readFile(outputPath);

  return {
    path: outputPath,
    sizeBytes: content.byteLength,
    sha256: createHash('sha256').update(content).digest('hex'),
  };
}

async function exportSelectedNodeAssets(input: {
  artifactDirectory: string;
  accessToken: string;
  client: FigmaApiClient;
  reference: ParsedFigmaReference;
  nodeIds: string[];
  warnings: string[];
}): Promise<FigmaNodeAssetRecord[]> {
  const normalizedNodeIds = [...new Set(input.nodeIds.map(normalizeNodeId))];
  const assetRecords: FigmaNodeAssetRecord[] = [];

  for (const nodeId of normalizedNodeIds) {
    const source: FigmaAssetExportSource = {
      fileKey: input.reference.fileKey,
      nodeId,
      sourceUrl: input.reference.sourceUrl,
    };

    try {
      const renderedAsset = await input.client.getRenderedImage(
        { ...input.reference, nodeId },
        { accessToken: input.accessToken, format: 'png' }
      );
      const assetPath = path.join(input.artifactDirectory, 'assets', `${assetFileStem(nodeId)}.png`);
      const artifact = await writeArtifact(assetPath, renderContentToBuffer(renderedAsset));
      assetRecords.push({
        ...artifact,
        status: 'exported',
        evidence: 'provider-backed',
        nodeId,
        source,
        format: 'png',
      });
    } catch (error) {
      const reason = redactSecret(error instanceof Error ? error.message : String(error), input.accessToken);
      assetRecords.push({
        status: 'failed',
        evidence: 'provider-backed-unavailable',
        nodeId,
        source,
        format: 'png',
        reason,
      });
      input.warnings.push(`Failed to export Figma node ${nodeId} as png: ${reason}`);
    }
  }

  return assetRecords;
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
    const imageResponse = await fetch(
      `https://api.figma.com/v1/images/${encodeURIComponent(reference.fileKey)}?ids=${encodeURIComponent(reference.nodeId)}&format=${options.format}`,
      { headers: figmaHeaders(options.accessToken) }
    );
    await assertOkResponse(imageResponse, 'Figma image render request failed');

    const imagePayload = await imageResponse.json() as { images?: Record<string, string | null> };
    const imageUrl = imagePayload.images?.[reference.nodeId];

    if (!imageUrl) {
      throw new Error('Figma image render response did not include a URL for the selected node');
    }

    const assetResponse = await fetch(imageUrl);
    await assertOkResponse(assetResponse, 'Figma rendered image download failed');
    return assetResponse.arrayBuffer();
  },
};

function figmaHeaders(accessToken: string): HeadersInit {
  return {
    'X-Figma-Token': accessToken,
  };
}

async function assertOkResponse(response: Response, failureMessage: string): Promise<void> {
  if (!response.ok) {
    throw new Error(`${failureMessage}: ${response.status} ${response.statusText}`);
  }
}
