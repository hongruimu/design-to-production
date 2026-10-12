import {
  collectNestedContentCandidates,
  type DesignIrNestedContentNode,
} from './nested-content.ts';
import { readPngDimensions } from './png-dimensions.ts';
import {
  summarizeSemanticCoverage,
  type SemanticCoverageSummary,
} from './semantic-section-evidence.ts';
import {
  classifySemanticSection,
  type SemanticSectionFacts,
} from './semantic-section-classification.ts';
import {
  summarizeSourceEvidenceCoverage,
  summarizeSourceEvidenceNode,
  type SourceEvidenceCoverageSummary,
  type SourceEvidenceRecoverySummary,
} from './source-evidence-recovery.ts';
import {
  createVisualRegionFallbackForSection,
  type DesignIrVisualRegionFallback,
} from './visual-region-fallback.ts';

export {
  evaluateMultimodalDesignUnderstanding,
  multimodalDimensionOrder,
  multimodalDimensionOutcomes,
  normalizeStructureDerivedSectionObservation,
  serializeMultimodalDesignUnderstandingReport,
  validateHumanAuthoredVisualTruth,
  validateResolvedMultimodalFixtureEvidence,
  MultimodalDesignUnderstandingValidationError,
  type EvaluateMultimodalDesignUnderstandingInput,
  type HumanAuthoredVisualTruth,
  type MultimodalCandidateVisualAddition,
  type MultimodalClaimBoundary,
  type MultimodalConfidence,
  type MultimodalDesignUnderstandingEvaluationReport,
  type MultimodalDimension,
  type MultimodalDimensionOutcome,
  type MultimodalDimensionResult,
  type MultimodalEvaluationSummary,
  type MultimodalFactState,
  type ResolvedMultimodalFixtureEvidence,
  type StructureDerivedSectionObservation,
} from './multimodal-evaluation.ts';

export {
  extractInternalComponentSemantics,
  type InternalComponentSemantics,
} from './internal-component-semantics.ts';
export {
  classifySemanticAsset,
  classifySemanticSection,
  type SemanticAssetClassification,
  type SemanticAssetKind,
  type SemanticComponentFact,
  type SemanticComponentKind,
  type SemanticRepeatGroupFact,
  type SemanticSectionFacts,
  type SemanticSectionRole,
  type SemanticSectionStatus,
  type SemanticTextHierarchyFact,
  type SemanticUnclassifiedFinding,
} from './semantic-section-classification.ts';
export {
  summarizeSemanticCoverage,
  type SemanticCoverageSummary,
} from './semantic-section-evidence.ts';
export {
  classifySourceEvidenceFamily,
  summarizeSourceEvidenceCoverage,
  summarizeSourceEvidenceNode,
  type SourceEvidenceCoverageSummary,
  type SourceEvidenceFamily,
  type SourceEvidenceRecoveryFinding,
  type SourceEvidenceRecoveryStatus,
  type SourceEvidenceRecoverySummary,
} from './source-evidence-recovery.ts';
export {
  summarizeProviderDepthSourceConsumption,
  summarizeProviderDepthRecoveryCoverage,
  type ProviderDepthFamilyRecoverySummary,
  type ProviderDepthConsumptionDecisionOutcome,
  type ProviderDepthFamilyReadiness,
  type ProviderDepthNodeLike,
  type ProviderDepthRecoveryCoverage,
  type ProviderDepthRecoveryStatus,
  type ProviderDepthSourceConsumptionBaseline,
  type ProviderDepthSourceConsumptionBlocker,
  type ProviderDepthSourceConsumptionEvidence,
  type ProviderDepthSourceConsumptionMetrics,
  type ProviderDepthSourceConsumptionSummary,
} from './provider-depth-recovery.ts';

export type DesignIrSchemaVersion = 'design-understanding.design-ir.v0';

export type SourceMode = 'figma-api' | 'manual-fallback';

export interface GenericSourceArtifactReference {
  schemaVersion: string;
  capturedAt: string;
  source: {
    id: string;
    kind: string;
    originalPath: string;
  };
  artifact: {
    rawPath: string;
    metadataPath: string;
    sizeBytes: number;
    sha256: string;
  };
}

export interface FigmaArtifactReference {
  path: string;
  sizeBytes: number;
  sha256: string;
}

export interface FigmaNodeAssetArtifactReference extends Partial<FigmaArtifactReference> {
  status: 'exported' | 'failed';
  evidence?: string;
  nodeId: string;
  source?: {
    fileKey: string;
    nodeId: string;
    sourceUrl: string | null;
  };
  format?: string;
  reason?: string;
}

export interface FigmaSourceArtifactReference {
  schemaVersion: 'source-adapters.figma-source.v0';
  capturedAt: string;
  sourceMode: SourceMode;
  source: {
    id: string;
    type: 'figma-api';
  };
  figma: {
    fileKey: string;
    nodeId: string;
    sourceUrl: string | null;
    version?: string;
    renderScale?: number;
  };
  artifacts: {
    nodeTree: FigmaArtifactReference;
    pngBaseline: FigmaArtifactReference;
    svg?: FigmaArtifactReference;
    nodeAssets?: FigmaNodeAssetArtifactReference[];
  };
  generation?: {
    confidence: string;
    preservedNodeTreeFields: string[];
    nodeCount: number;
    textNodeCount: number;
    imageReferenceCount: number;
    componentReferenceCount: number;
  };
  warnings: string[];
  metadataPath?: string;
}

export type SourceArtifactReference = GenericSourceArtifactReference | FigmaSourceArtifactReference;

export interface DesignIrPage {
  id: string;
  name: string;
  width: number;
  height: number;
}

export interface DesignIrSpacing {
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
  paddingLeft: number;
}

export interface DesignIrLayout {
  intent: string;
  direction?: 'horizontal' | 'vertical' | 'grid';
  alignment?: string;
  gap?: number;
  ambiguities: string[];
}

export interface DesignIrTextNode {
  id: string;
  text: string;
  role: 'heading' | 'body' | 'caption' | 'label' | 'other';
  tokenRefs: string[];
  sourceBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  typography?: {
    fontFamily?: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: number;
    letterSpacing?: number;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
  };
  visualStyle?: {
    color?: string;
    linearGradient?: {
      direction: 'horizontal' | 'vertical';
      stops: Array<{
        color: string;
        opacity: number;
        position: number;
      }>;
    };
  };
}

export interface DesignIrImageNode {
  id: string;
  alt: string;
  sourceRef: string;
}

export interface DesignIrButtonNode {
  id: string;
  label: string;
  variant: string;
  sourceBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  visualStyle?: {
    color?: string;
    backgroundColor?: string;
    backgroundLinearGradient?: {
      direction: 'horizontal' | 'vertical';
      stops: Array<{
        color: string;
        opacity: number;
        position: number;
      }>;
    };
    borderRadius?: number;
  };
}

export interface DesignIrAssetReference {
  id: string;
  name: string;
  kind: 'image' | 'svg' | 'node-export';
  sourceRef: string;
  nodeId?: string;
  path?: string;
  format?: string;
  status?: 'available' | 'failed';
  evidence?: string;
  sizeBytes?: number;
  sha256?: string;
  fallbackReason?: string;
  renderRole?: 'semantic-section-export' | 'visual-region';
  coveredNodeIds?: string[];
  sourceBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface DesignIrSourceNodeReference {
  id: string;
  name: string;
  type: string;
  componentId?: string;
  characters?: string;
  style?: {
    fontFamily?: string;
    fontSize?: number;
    lineHeightPx?: number;
    lineHeight?: number;
    fontWeight?: number;
    letterSpacing?: number;
    textAlignHorizontal?: string;
  };
  componentProperties?: Record<string, {
    type?: string;
    value?: unknown;
  }>;
  fills?: Array<{
    type?: string;
    visible?: boolean;
    imageRef?: string;
  }>;
  bounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  visualStyle?: {
    backgroundColor?: string;
    borderRadius?: number;
    backgroundLayers?: Array<{
      id: string;
      backgroundColor?: string;
      backgroundLinearGradient?: {
        direction: 'horizontal' | 'vertical';
        stops: Array<{
          color: string;
          opacity: number;
          position: number;
        }>;
      };
      borderRadius?: number;
      filterBlur?: number;
      bounds: {
        x: number;
        y: number;
        width: number;
        height: number;
      };
    }>;
    boxShadows?: Array<{
      color: string;
      opacity: number;
      offsetX: number;
      offsetY: number;
      blurRadius: number;
      spreadRadius: number;
    }>;
  };
  sourceEvidence?: SourceEvidenceRecoverySummary;
  children?: DesignIrSourceNodeReference[];
}

export interface DesignIrCoverage {
  sections: {
    discovered: number;
    classified: number;
    ambiguous: number;
    sourceBackedNodeIds: string[];
  };
  text: {
    total: number;
    mapped: number;
    unmapped: number;
    unmappedNodeIds: string[];
  };
  nestedContent?: {
    total: number;
    mapped: number;
    unmapped: number;
    sourceBackedNodeIds: string[];
  };
  visualRegionFallbacks?: {
    total: number;
    sourceBackedNodeIds: string[];
  };
  sourceEvidenceRecovery?: SourceEvidenceCoverageSummary;
  semantic?: SemanticCoverageSummary;
  assets: {
    candidates: number;
    referenced: number;
    exported: number;
    failed: number;
    deferred: number;
  };
  ambiguities: {
    count: number;
    nodeIds: string[];
    reasons: string[];
  };
}

export interface DesignIrFontAssetReference {
  family: string;
  weight: number;
  style?: 'normal' | 'italic';
  format?: 'woff2' | 'woff' | 'ttf' | 'otf';
  sourcePath: string;
}

export interface DesignIrSectionInput {
  id: string;
  name: string;
  kind?: string;
  layout?: {
    intent?: string;
    direction?: 'horizontal' | 'vertical' | 'grid';
    alignment?: string;
    gap?: number;
    ambiguityReason?: string;
    ambiguityReasons?: string[];
  };
  spacing?: Partial<DesignIrSpacing>;
  text?: Array<Partial<DesignIrTextNode> & Pick<DesignIrTextNode, 'id' | 'text'>>;
  images?: Array<Partial<DesignIrImageNode> & Pick<DesignIrImageNode, 'id'>>;
  buttons?: Array<Partial<DesignIrButtonNode> & Pick<DesignIrButtonNode, 'id' | 'label'>>;
  nestedContent?: DesignIrNestedContentNode[];
  visualRegionFallbacks?: DesignIrVisualRegionFallback[];
  assets?: DesignIrAssetReference[];
  sourceNode?: DesignIrSourceNodeReference;
  semantic?: SemanticSectionFacts;
}

export interface DesignIrTokens {
  colors: Record<string, string>;
  spacing: Record<string, number>;
  typography: Record<string, {
    fontFamily: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: number;
    letterSpacing?: number;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
  }>;
}

export interface DesignIrSection {
  id: string;
  name: string;
  kind?: string;
  layout: DesignIrLayout;
  spacing: DesignIrSpacing;
  text: DesignIrTextNode[];
  images: DesignIrImageNode[];
  buttons: DesignIrButtonNode[];
  nestedContent: DesignIrNestedContentNode[];
  visualRegionFallbacks: DesignIrVisualRegionFallback[];
  assets: DesignIrAssetReference[];
  sourceNode?: DesignIrSourceNodeReference;
  semantic?: SemanticSectionFacts;
}

export interface DesignIrV0 {
  schemaVersion: DesignIrSchemaVersion;
  sourceArtifact: {
    sourceId: string;
    sourceKind: string;
    originalPath: string;
    rawPath: string;
    metadataPath: string;
    sha256: string;
    capturedAt: string;
    sourceMode?: SourceMode;
    nodeTreePath?: string;
    baselineImagePath?: string;
    baselineSha256?: string;
    figma?: {
      fileKey: string;
      nodeId: string;
      sourceUrl: string | null;
      version?: string;
      renderScale?: number;
    };
    warnings?: string[];
    generation?: FigmaSourceArtifactReference['generation'];
    fontAssets?: DesignIrFontAssetReference[];
  };
  page: DesignIrPage;
  sections: DesignIrSection[];
  tokens: DesignIrTokens;
  coverage: DesignIrCoverage;
}

export interface CreateDesignIrV0Input {
  sourceArtifact: SourceArtifactReference;
  page: DesignIrPage;
  sections?: DesignIrSectionInput[];
  tokens?: Partial<DesignIrTokens>;
  coverage?: DesignIrCoverage;
}

export interface CreateDesignIrFromFigmaNodeTreeInput {
  sourceArtifact: FigmaSourceArtifactReference;
  nodeTree: unknown;
}

interface FigmaNodeLike {
  id?: string;
  name?: string;
  type?: string;
  componentId?: string;
  characters?: string;
  style?: {
    fontFamily?: string;
    fontSize?: number;
    lineHeightPx?: number;
    lineHeight?: number;
    fontWeight?: number;
    letterSpacing?: number;
    textAlignHorizontal?: string;
  };
  absoluteBoundingBox?: {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
  };
  fills?: Array<{
    type?: string;
    visible?: boolean;
    opacity?: number;
    imageRef?: string;
    color?: {
      r?: number;
      g?: number;
      b?: number;
      a?: number;
    };
    gradientHandlePositions?: Array<{
      x?: number;
      y?: number;
    }>;
    gradientStops?: Array<{
      color?: {
        r?: number;
        g?: number;
        b?: number;
        a?: number;
      };
      position?: number;
    }>;
  }>;
  effects?: unknown[];
  cornerRadius?: number;
  componentProperties?: Record<string, {
    type?: string;
    value?: unknown;
  }>;
  children?: FigmaNodeLike[];
}

const emptyTokens: DesignIrTokens = {
  colors: {},
  spacing: {},
  typography: {},
};

const zeroSpacing: DesignIrSpacing = {
  paddingTop: 0,
  paddingRight: 0,
  paddingBottom: 0,
  paddingLeft: 0,
};

const minimumProviderNodeAssetSectionOverlapRatio = 0.5;

export function createDesignIrV0(input: CreateDesignIrV0Input): DesignIrV0 {
  const sections = (input.sections ?? []).map(normalizeSection);

  return {
    schemaVersion: 'design-understanding.design-ir.v0',
    sourceArtifact: normalizeSourceArtifact(input.sourceArtifact),
    page: input.page,
    sections,
    tokens: {
      colors: input.tokens?.colors ?? emptyTokens.colors,
      spacing: input.tokens?.spacing ?? emptyTokens.spacing,
      typography: input.tokens?.typography ?? emptyTokens.typography,
    },
    coverage: input.coverage ?? coverageFromSections(sections),
  };
}

export function createDesignIrFromFigmaNodeTree(input: CreateDesignIrFromFigmaNodeTreeInput): DesignIrV0 {
  const rootNode = findFigmaRootNode(input.nodeTree, input.sourceArtifact.figma.nodeId);
  const pageBounds = rootNode.absoluteBoundingBox ?? {};
  const fallbackCanvas = fallbackCanvasFromSource(input.sourceArtifact, pageBounds);
  const sectionNodes = sortLogicalSectionNodes(extractLogicalSectionNodes(rootNode), rootNode);
  const sections = sectionNodes.map((node) => {
    const section = fixtureNodeToSection(
      node,
      nodeAssetsForSection(node, input.sourceArtifact, rootNode.id, rootNode, sectionNodes),
      rootNode.absoluteBoundingBox
    );

    const sectionWithFallbacks = {
      ...section,
      visualRegionFallbacks: createVisualRegionFallbackForSection({
        section: {
          id: section.id,
          kind: section.kind,
          sourceBounds: section.sourceNode?.bounds,
          textCount: section.text?.length ?? 0,
          imageCount: section.images?.length ?? 0,
          buttonCount: section.buttons?.length ?? 0,
          nestedContentCount: section.nestedContent?.length ?? 0,
          assetCount: section.assets?.length ?? 0,
        },
        baselineImagePath: input.sourceArtifact.artifacts.pngBaseline.path,
        baselineImageHash: input.sourceArtifact.artifacts.pngBaseline.sha256,
        pageBounds: fallbackCanvas,
      }),
    };

    return {
      ...sectionWithFallbacks,
      semantic: classifySemanticSection(sectionWithFallbacks),
    };
  });

  return createDesignIrV0({
    sourceArtifact: input.sourceArtifact,
    page: {
      id: rootNode.id ?? 'figma-page',
      name: rootNode.name ?? input.sourceArtifact.source.id,
      width: pageBounds.width ?? 0,
      height: pageBounds.height ?? 0,
    },
    sections,
    tokens: extractTokenCandidates(rootNode),
    coverage: coverageFromFigma(rootNode, sections, input.sourceArtifact),
  });
}

function fallbackCanvasFromSource(
  sourceArtifact: FigmaSourceArtifactReference,
  pageBounds: FigmaNodeLike['absoluteBoundingBox']
): { width?: number; height?: number } {
  const imageDimensions = readPngDimensions(sourceArtifact.artifacts.pngBaseline.path);
  const renderScale = sourceArtifact.figma.renderScale ?? 1;
  if (!imageDimensions || !Number.isFinite(renderScale) || renderScale <= 0) {
    return pageBounds;
  }

  return {
    width: imageDimensions.width / renderScale,
    height: imageDimensions.height / renderScale,
  };
}

function normalizeSourceArtifact(sourceArtifact: SourceArtifactReference): DesignIrV0['sourceArtifact'] {
  if (sourceArtifact.schemaVersion === 'source-adapters.figma-source.v0') {
    return {
      sourceId: sourceArtifact.source.id,
      sourceKind: sourceArtifact.source.type,
      originalPath: sourceArtifact.figma.sourceUrl ?? '',
      rawPath: sourceArtifact.artifacts.nodeTree.path,
      metadataPath: sourceArtifact.metadataPath ?? '',
      sha256: sourceArtifact.artifacts.nodeTree.sha256,
      capturedAt: sourceArtifact.capturedAt,
      sourceMode: sourceArtifact.sourceMode,
      nodeTreePath: sourceArtifact.artifacts.nodeTree.path,
      baselineImagePath: sourceArtifact.artifacts.pngBaseline.path,
      baselineSha256: sourceArtifact.artifacts.pngBaseline.sha256,
      figma: sourceArtifact.figma,
      warnings: sourceArtifact.warnings,
      generation: sourceArtifact.generation,
    };
  }

  return {
    sourceId: sourceArtifact.source.id,
    sourceKind: sourceArtifact.source.kind,
    originalPath: sourceArtifact.source.originalPath,
    rawPath: sourceArtifact.artifact.rawPath,
    metadataPath: sourceArtifact.artifact.metadataPath,
    sha256: sourceArtifact.artifact.sha256,
    capturedAt: sourceArtifact.capturedAt,
  };
}

function normalizeSection(section: DesignIrSectionInput): DesignIrSection {
  const ambiguities = [
    ...(section.layout?.ambiguityReason ? [section.layout.ambiguityReason] : []),
    ...(section.layout?.ambiguityReasons ?? []),
  ];

  return {
    id: section.id,
    name: section.name,
    layout: {
      intent: section.layout?.intent ?? 'ambiguous',
      direction: section.layout?.direction,
      alignment: section.layout?.alignment,
      gap: section.layout?.gap,
      ambiguities,
    },
    spacing: {
      ...zeroSpacing,
      ...section.spacing,
    },
    text: (section.text ?? []).map((node) => ({
      id: node.id,
      text: node.text,
      role: node.role ?? 'body',
      tokenRefs: node.tokenRefs ?? [],
      ...(node.sourceBounds ? { sourceBounds: node.sourceBounds } : {}),
      ...(node.typography ? { typography: node.typography } : {}),
      ...(node.visualStyle ? { visualStyle: node.visualStyle } : {}),
    })),
    images: (section.images ?? []).map((node) => ({
      id: node.id,
      alt: node.alt ?? '',
      sourceRef: node.sourceRef ?? '',
    })),
    buttons: (section.buttons ?? []).map((node) => ({
      id: node.id,
      label: node.label,
      variant: node.variant ?? 'default',
      ...(node.sourceBounds ? { sourceBounds: node.sourceBounds } : {}),
      ...(node.visualStyle ? { visualStyle: node.visualStyle } : {}),
    })),
    nestedContent: section.nestedContent ?? [],
    visualRegionFallbacks: section.visualRegionFallbacks ?? [],
    kind: section.kind,
    assets: section.assets ?? [],
    sourceNode: section.sourceNode,
    ...(section.semantic ? { semantic: section.semantic } : {}),
  };
}

function coverageFromSections(sections: DesignIrSection[]): DesignIrCoverage {
  const ambiguousSections = sections.filter((section) => section.kind === 'ambiguous');
  const textCount = sections.reduce((count, section) => count + section.text.length, 0);
  const nestedContent = sections.flatMap((section) => section.nestedContent ?? []);
  const visualRegionFallbacks = sections.flatMap((section) => section.visualRegionFallbacks ?? []);
  const assetCount = sections.reduce((count, section) => count + section.assets.length, 0);

  return {
    sections: {
      discovered: sections.length,
      classified: sections.length - ambiguousSections.length,
      ambiguous: ambiguousSections.length,
      sourceBackedNodeIds: sections.map((section) => section.sourceNode?.id ?? section.id),
    },
    text: {
      total: textCount,
      mapped: textCount,
      unmapped: 0,
      unmappedNodeIds: [],
    },
    nestedContent: {
      total: nestedContent.length,
      mapped: nestedContent.length,
      unmapped: 0,
      sourceBackedNodeIds: uniqueStrings(nestedContent
        .map((node) => node.provenance.sourceNodeId ?? node.id)
        .filter(isString)
        .map(normalizeFigmaNodeId)),
    },
    visualRegionFallbacks: {
      total: visualRegionFallbacks.length,
      sourceBackedNodeIds: uniqueStrings(visualRegionFallbacks
        .map((fallback) => fallback.sourceNodeId ?? fallback.id)
        .filter(isString)
        .map(normalizeFigmaNodeId)),
    },
    sourceEvidenceRecovery: summarizeSourceEvidenceCoverage(sections.map((section) => ({
      id: section.id,
      name: section.name,
      kind: section.kind,
      sourceNode: section.sourceNode,
    }))),
    semantic: summarizeSemanticCoverage(sections),
    assets: {
      candidates: assetCount,
      referenced: assetCount,
      exported: 0,
      failed: 0,
      deferred: 0,
    },
    ambiguities: {
      count: ambiguousSections.length,
      nodeIds: ambiguousSections.map((section) => section.sourceNode?.id ?? section.id),
      reasons: ambiguousSections.flatMap((section) => section.layout.ambiguities),
    },
  };
}

function coverageFromFigma(
  rootNode: FigmaNodeLike,
  sectionInputs: DesignIrSectionInput[],
  sourceArtifact: FigmaSourceArtifactReference
): DesignIrCoverage {
  const sections = sectionInputs.map(normalizeSection);
  const baseCoverage = coverageFromSections(sections);
  const sourceTextNodeIds = collectSourceTextNodeIds(rootNode);
  const sourceNodeAssets = providerNodeAssets(sourceArtifact, rootNode.id);
  const assetCandidateNodeIds = uniqueStrings([
    ...collectAssetCandidateNodeIds(rootNode),
    ...sourceNodeAssets.map((asset) => normalizeFigmaNodeId(asset.nodeId)),
  ]);
  const referencedAssetNodeIds = new Set(sections
    .flatMap((section) => section.assets.flatMap((asset) => [asset.nodeId, ...(asset.coveredNodeIds ?? [])]))
    .filter(isString)
    .map(normalizeFigmaNodeId));
  const linkedNodeAssets = sections.flatMap((section) => section.assets.filter((asset) => asset.kind === 'node-export'));
  const representedNodeAssetIds = new Set(linkedNodeAssets
    .flatMap((asset) => [asset.nodeId, ...(asset.coveredNodeIds ?? [])])
    .filter(isString)
    .map(normalizeFigmaNodeId));
  const unlinkedNodeAssets = sourceNodeAssets.filter((asset) => !representedNodeAssetIds.has(normalizeFigmaNodeId(asset.nodeId)));
  const exportedAssets = sourceNodeAssets.filter((asset) => asset.status === 'exported').length;
  const failedAssets = sourceNodeAssets.filter((asset) => asset.status === 'failed').length;
  const failedAssetNodeIds = new Set(sourceNodeAssets
    .filter((asset) => asset.status === 'failed')
    .map((asset) => normalizeFigmaNodeId(asset.nodeId)));
  const accountedTextNodeIds = accountedSourceTextNodeIds(sourceTextNodeIds, sections);
  const unmappedTextNodeIds = sourceTextNodeIds.filter((nodeId) => !accountedTextNodeIds.has(nodeId));
  const unlinkedReasons = unlinkedNodeAssets.map((asset) => asset.status === 'failed'
    ? `Figma node asset export failed for ${normalizeFigmaNodeId(asset.nodeId)}: ${asset.reason ?? 'unknown reason'}`
    : `Could not link provider-exported Figma node asset ${normalizeFigmaNodeId(asset.nodeId)} to a discovered section.`);

  return {
    ...baseCoverage,
    text: {
      total: sourceTextNodeIds.length,
      mapped: accountedTextNodeIds.size,
      unmapped: unmappedTextNodeIds.length,
      unmappedNodeIds: unmappedTextNodeIds,
    },
    assets: {
      candidates: assetCandidateNodeIds.length,
      referenced: assetCandidateNodeIds.filter((nodeId) => referencedAssetNodeIds.has(nodeId)).length,
      exported: exportedAssets,
      failed: failedAssets,
      deferred: Math.max(
        0,
        assetCandidateNodeIds.filter((nodeId) => !referencedAssetNodeIds.has(nodeId) && !failedAssetNodeIds.has(nodeId)).length
      ),
    },
    ambiguities: {
      count: baseCoverage.ambiguities.count + unlinkedNodeAssets.length,
      nodeIds: [
        ...baseCoverage.ambiguities.nodeIds,
        ...unlinkedNodeAssets.map((asset) => normalizeFigmaNodeId(asset.nodeId)),
      ],
      reasons: [
        ...baseCoverage.ambiguities.reasons,
        ...unlinkedReasons,
      ],
    },
  };
}

function findFigmaRootNode(nodeTree: unknown, nodeId: string): FigmaNodeLike {
  if (!isRecord(nodeTree)) {
    return { id: nodeId, name: 'Figma frame', type: 'FRAME', children: [] };
  }

  const nodes = isRecord(nodeTree.nodes) ? nodeTree.nodes : undefined;
  const directNode = nodes && isRecord(nodes[nodeId]) ? nodes[nodeId] : undefined;
  const firstNode = nodes ? Object.values(nodes).find(isRecord) : undefined;
  const document = isRecord(directNode?.document)
    ? directNode.document
    : isRecord(firstNode) && isRecord(firstNode.document)
      ? firstNode.document
      : isRecord(nodeTree.document)
        ? nodeTree.document
        : undefined;

  return normalizeFigmaNode(document ?? {});
}

function fixtureNodeToSection(
  node: FigmaNodeLike,
  nodeAssets: DesignIrAssetReference[] = [],
  rootBounds?: FigmaNodeLike['absoluteBoundingBox']
): DesignIrSectionInput {
  const kind = classifySectionKind(node);
  const ambiguityReason = kind === 'ambiguous'
    ? `Could not classify Figma node "${node.name ?? node.id ?? 'unknown'}" as a supported landing page section.`
    : undefined;
  const coveredVisualNodeIds = coveredVisualRegionNodeIds(nodeAssets);
  const text = collectTextNodes(node, coveredVisualNodeIds, node.absoluteBoundingBox);
  const assets = [...collectAssets(node, coveredVisualNodeIds, node.absoluteBoundingBox), ...nodeAssets];
  const buttons = collectButtonNodes(node, coveredVisualNodeIds, node.absoluteBoundingBox, text);
  const nestedContent = collectNestedContentCandidates(node, {
    sectionBounds: node.absoluteBoundingBox,
    suppressedNodeIds: coveredVisualNodeIds,
    existingTexts: text.map((textNode) => textNode.text),
    existingButtonLabels: buttons.map((button) => button.label),
    normalizeNodeId: normalizeFigmaNodeId,
  });

  return {
    id: sectionId(node),
    name: node.name ?? node.id ?? 'Unnamed section',
    kind,
    layout: {
      intent: layoutIntentForKind(kind),
      direction: directionForKind(kind),
      alignment: alignmentForKind(kind),
      ambiguityReason,
      ambiguityReasons: nodeAssets
        .filter((asset) => asset.status === 'failed' && asset.fallbackReason)
        .map((asset) => `Figma node asset export failed for ${asset.nodeId}: ${asset.fallbackReason}`),
    },
    spacing: spacingFromBounds(node, rootBounds),
    sourceNode: sourceNodeReference(node, rootBounds),
    text,
    images: assets.map((asset) => ({
      id: asset.id,
      alt: asset.name,
      sourceRef: asset.sourceRef,
    })),
    buttons,
    nestedContent,
    assets,
  };
}

function collectButtonNodes(
  node: FigmaNodeLike,
  suppressedNodeIds: Set<string> = new Set(),
  sectionBounds?: FigmaNodeLike['absoluteBoundingBox'],
  fallbackTextNodes: NonNullable<DesignIrSectionInput['text']> = []
): NonNullable<DesignIrSectionInput['buttons']> {
  const buttons: NonNullable<DesignIrSectionInput['buttons']> = [];
  const buttonTextNodeIds = new Set<string>();

  const visitButtonCandidate = (child: FigmaNodeLike): void => {
    if (child.id && suppressedNodeIds.has(normalizeFigmaNodeId(child.id))) {
      return;
    }

    const labelNode = (child.children ?? []).find((candidate) => (
      candidate.type === 'TEXT'
      && Boolean(candidate.characters)
      && isButtonText(candidate.characters ?? '')
      && !suppressedNodeIds.has(normalizeFigmaNodeId(candidate.id ?? ''))
    ));

    if (!labelNode?.characters) {
      return;
    }

    if (labelNode.id) {
      buttonTextNodeIds.add(labelNode.id);
    }

    const visualStyle = buttonVisualStyleFromFigmaFrame(child, labelNode);
    buttons.push({
      id: `${labelNode.id ?? child.id ?? `button-${buttons.length + 1}`}-button`,
      label: labelNode.characters,
      variant: buttonVariant(labelNode.characters),
      ...(child.absoluteBoundingBox ? { sourceBounds: normalizedBounds(child.absoluteBoundingBox, sectionBounds) } : {}),
      ...(visualStyle ? { visualStyle } : {}),
    });
  };

  for (const child of node.children ?? []) {
    visitNode(child, visitButtonCandidate);
  }

  for (const textNode of fallbackTextNodes) {
    if (!isButtonText(textNode.text) || buttonTextNodeIds.has(textNode.id)) {
      continue;
    }

    buttons.push({
      id: `${textNode.id}-button`,
      label: textNode.text,
      variant: buttonVariant(textNode.text),
      ...(textNode.sourceBounds ? { sourceBounds: textNode.sourceBounds } : {}),
    });
  }

  return buttons;
}

function extractLogicalSectionNodes(rootNode: FigmaNodeLike): FigmaNodeLike[] {
  return (rootNode.children ?? []).flatMap(expandSectionNode);
}

function sortLogicalSectionNodes(sectionNodes: FigmaNodeLike[], rootNode: FigmaNodeLike): FigmaNodeLike[] {
  const rootBounds = rootNode.absoluteBoundingBox;

  return [...sectionNodes].sort((left, right) => {
    const leftPriority = visualSectionPriority(left);
    const rightPriority = visualSectionPriority(right);

    if (leftPriority !== rightPriority) {
      return leftPriority - rightPriority;
    }

    return relativeY(left, rootBounds) - relativeY(right, rootBounds);
  });
}

function expandSectionNode(node: FigmaNodeLike): FigmaNodeLike[] {
  if (isGenericContainer(node)) {
    const nestedSections = (node.children ?? []).flatMap(expandSectionNode);
    return nestedSections.length > 0 ? nestedSections : [node];
  }

  return [node];
}

function isGenericContainer(node: FigmaNodeLike): boolean {
  if (!node.children?.length) {
    return false;
  }

  const value = `${node.id ?? ''} ${node.name ?? ''}`.toLowerCase().trim();
  return /(^|\b)(sections|wrapper|container|content|main)(\b|$)/.test(value);
}

function classifySectionKind(node: FigmaNodeLike): string {
  const identityKind = classifySectionSearchText(`${node.id ?? ''} ${node.name ?? ''}`.toLowerCase());
  if (identityKind) return identityKind;

  return classifySectionSearchText(figmaNodeSearchText(node)) ?? 'ambiguous';
}

function classifySectionSearchText(value: string): string | null {
  if (/customer logos?|logo cloud/.test(value)) return 'integration-graphic';
  if (/social proof|trusted worldwide|600 million users/.test(value)) return 'social-proof';
  if (/pricing|pay as you grow/.test(value)) return 'pricing';
  if (/(^|\s)faq($|\s)|frequently asked questions/.test(value)) return 'faq';
  if (/footer/.test(value)) return 'footer';
  if (/(^|\s)(header|navigation|navbar|nav)($|\s)/.test(value)) return 'header';
  if (/hero/.test(value)) return 'hero';
  if (/terminal|product[-\s]?preview/.test(value)) return 'product-preview';
  if (/integration|logo network/.test(value)) return 'integration-graphic';
  if (/dark|feature|simple helps your teams|instant analytics|metadata|seo/.test(value)) return 'feature-section';
  if (/testimonial|quote/.test(value)) return 'testimonial';
  if (/\bcta\b|call to action/.test(value)) return 'cta';

  return null;
}

function visualSectionPriority(node: FigmaNodeLike): number {
  const kind = classifySectionKind(node);

  if (kind === 'header') return 0;
  if (kind === 'hero') return 1;
  if (kind === 'ambiguous') return 3;
  return 2;
}

function figmaNodeSearchText(node: FigmaNodeLike): string {
  const values: string[] = [];
  visitNode(node, (child) => {
    values.push(child.id ?? '', child.name ?? '', child.characters ?? '');
  });

  return values.join(' ').toLowerCase();
}

function sourceNodeReference(
  node: FigmaNodeLike,
  rootBounds?: FigmaNodeLike['absoluteBoundingBox']
): DesignIrSourceNodeReference {
  const visualStyle = sourceNodeVisualStyle(node);
  const children = sourceNodeChildReferences(node, node.absoluteBoundingBox);

  return {
    id: node.id ?? sectionId(node),
    name: node.name ?? node.id ?? 'Unnamed section',
    type: node.type ?? 'UNKNOWN',
    ...(node.componentId ? { componentId: node.componentId } : {}),
    ...(node.characters ? { characters: node.characters } : {}),
    ...(node.style ? { style: sourceNodeTextStyle(node) } : {}),
    ...(node.componentProperties ? { componentProperties: sourceNodeComponentProperties(node) } : {}),
    ...(node.fills ? { fills: sourceNodeFills(node) } : {}),
    ...(node.absoluteBoundingBox ? { bounds: normalizedBounds(node.absoluteBoundingBox, rootBounds) } : {}),
    ...(visualStyle ? { visualStyle } : {}),
    sourceEvidence: summarizeSourceEvidenceNode(node),
    ...(children.length > 0 ? { children } : {}),
  };
}

function sourceNodeChildReferences(
  node: FigmaNodeLike,
  sectionBounds?: FigmaNodeLike['absoluteBoundingBox']
): DesignIrSourceNodeReference[] {
  return (node.children ?? []).map((child) => sourceNodeEvidenceReference(child, sectionBounds));
}

function sourceNodeEvidenceReference(
  node: FigmaNodeLike,
  sectionBounds?: FigmaNodeLike['absoluteBoundingBox']
): DesignIrSourceNodeReference {
  const children = sourceNodeChildReferences(node, sectionBounds);

  return {
    id: node.id ?? node.name ?? 'unknown-node',
    name: node.name ?? node.id ?? 'Unnamed node',
    type: node.type ?? 'UNKNOWN',
    ...(node.componentId ? { componentId: node.componentId } : {}),
    ...(node.characters ? { characters: node.characters } : {}),
    ...(node.style ? { style: sourceNodeTextStyle(node) } : {}),
    ...(node.componentProperties ? { componentProperties: sourceNodeComponentProperties(node) } : {}),
    ...(node.fills ? { fills: sourceNodeFills(node) } : {}),
    ...(node.absoluteBoundingBox ? { bounds: normalizedBounds(node.absoluteBoundingBox, sectionBounds) } : {}),
    sourceEvidence: summarizeSourceEvidenceNode(node),
    ...(children.length > 0 ? { children } : {}),
  };
}

function sourceNodeTextStyle(node: FigmaNodeLike): NonNullable<DesignIrSourceNodeReference['style']> {
  return {
    ...(node.style?.fontFamily ? { fontFamily: node.style.fontFamily } : {}),
    ...(typeof node.style?.fontSize === 'number' ? { fontSize: node.style.fontSize } : {}),
    ...(typeof node.style?.lineHeightPx === 'number' ? { lineHeightPx: node.style.lineHeightPx } : {}),
    ...(typeof node.style?.lineHeight === 'number' ? { lineHeight: node.style.lineHeight } : {}),
    ...(typeof node.style?.fontWeight === 'number' ? { fontWeight: node.style.fontWeight } : {}),
    ...(typeof node.style?.letterSpacing === 'number' ? { letterSpacing: node.style.letterSpacing } : {}),
    ...(node.style?.textAlignHorizontal ? { textAlignHorizontal: node.style.textAlignHorizontal } : {}),
  };
}

function sourceNodeComponentProperties(
  node: FigmaNodeLike
): NonNullable<DesignIrSourceNodeReference['componentProperties']> {
  return Object.fromEntries(Object.entries(node.componentProperties ?? {}).map(([name, property]) => [
    name,
    {
      ...(property.type ? { type: property.type } : {}),
      ...(typeof property.value === 'string' || typeof property.value === 'number' || typeof property.value === 'boolean'
        ? { value: property.value }
        : {}),
    },
  ]));
}

function sourceNodeFills(node: FigmaNodeLike): NonNullable<DesignIrSourceNodeReference['fills']> {
  return (node.fills ?? []).map((fill) => ({
    ...(fill.type ? { type: fill.type } : {}),
    ...(typeof fill.visible === 'boolean' ? { visible: fill.visible } : {}),
    ...(fill.imageRef ? { imageRef: fill.imageRef } : {}),
  }));
}

function normalizedBounds(
  bounds: NonNullable<FigmaNodeLike['absoluteBoundingBox']>,
  rootBounds?: FigmaNodeLike['absoluteBoundingBox']
): NonNullable<DesignIrSourceNodeReference['bounds']> {
  return {
    x: (bounds.x ?? 0) - (rootBounds?.x ?? 0),
    y: (bounds.y ?? 0) - (rootBounds?.y ?? 0),
    width: bounds.width ?? 0,
    height: bounds.height ?? 0,
  };
}

function layoutIntentForKind(kind: string): string {
  if (kind === 'header') return 'navigation-row';
  if (kind === 'feature-section') return 'feature-grid';
  if (kind === 'footer') return 'footer-columns';
  if (kind === 'ambiguous') return 'ambiguous';
  if (kind === 'integration-graphic') return 'asset-cluster';
  if (kind === 'product-preview') return 'asset-card';
  return 'centered-stack';
}

function directionForKind(kind: string): DesignIrLayout['direction'] {
  if (kind === 'header' || kind === 'footer') return 'horizontal';
  if (kind === 'feature-section') return 'grid';
  return 'vertical';
}

function alignmentForKind(kind: string): string {
  if (kind === 'header') return 'space-between';
  if (kind === 'footer') return 'start';
  return 'center';
}

function spacingFromBounds(
  node: FigmaNodeLike,
  rootBounds?: FigmaNodeLike['absoluteBoundingBox']
): Partial<DesignIrSpacing> {
  return {
    paddingTop: Math.max(0, Math.round(relativeY(node, rootBounds))),
    paddingRight: 0,
    paddingBottom: 0,
    paddingLeft: Math.max(0, Math.round((node.absoluteBoundingBox?.x ?? 0) - (rootBounds?.x ?? 0))),
  };
}

function collectTextNodes(
  node: FigmaNodeLike,
  suppressedNodeIds: Set<string> = new Set(),
  sectionBounds?: FigmaNodeLike['absoluteBoundingBox']
): DesignIrSectionInput['text'] {
  const nodes: NonNullable<DesignIrSectionInput['text']> = [];

  visitNode(node, (child) => {
    if (child.id && suppressedNodeIds.has(normalizeFigmaNodeId(child.id))) {
      return;
    }

    if (child.type !== 'TEXT' || !child.characters) {
      return;
    }

    nodes.push({
      id: child.id ?? `text-${nodes.length + 1}`,
      text: child.characters,
      role: textRole(child),
      tokenRefs: typographyTokenRefs(child),
      ...(child.absoluteBoundingBox ? { sourceBounds: normalizedBounds(child.absoluteBoundingBox, sectionBounds) } : {}),
      ...(child.style ? { typography: typographyFromFigmaText(child) } : {}),
      ...(textVisualStyleFromFigmaText(child) ? { visualStyle: textVisualStyleFromFigmaText(child) } : {}),
    });
  });

  return nodes;
}

function collectAssets(
  node: FigmaNodeLike,
  suppressedNodeIds: Set<string> = new Set(),
  sectionBounds?: FigmaNodeLike['absoluteBoundingBox']
): DesignIrAssetReference[] {
  const assets: DesignIrAssetReference[] = [];

  visitNode(node, (child) => {
    if (child.id && suppressedNodeIds.has(normalizeFigmaNodeId(child.id))) {
      return;
    }

    for (const fill of child.fills ?? []) {
      if (fill.type === 'IMAGE' && fill.imageRef) {
        assets.push({
          id: `${child.id ?? `asset-${assets.length + 1}`}-asset`,
          name: child.name ?? child.id ?? 'Figma asset',
          kind: 'image',
          sourceRef: `figma://image/${fill.imageRef}`,
          nodeId: child.id,
          ...(child.absoluteBoundingBox ? { sourceBounds: normalizedBounds(child.absoluteBoundingBox, sectionBounds) } : {}),
        });
      }
    }
  });

  return assets;
}

function nodeAssetsForSection(
  sectionNode: FigmaNodeLike,
  sourceArtifact: FigmaSourceArtifactReference,
  rootNodeId?: string,
  rootNode?: FigmaNodeLike,
  sectionNodes: FigmaNodeLike[] = [sectionNode]
): DesignIrAssetReference[] {
  const sectionNodeAssets = (sourceArtifact.artifacts.nodeAssets ?? [])
    .filter((asset) => normalizeFigmaNodeId(asset.nodeId) !== normalizeFigmaNodeId(rootNodeId ?? ''))
    .filter((asset) => providerNodeAssetOwner(asset, rootNode ?? sectionNode, sectionNodes) === sectionNode);

  return omitNestedVisualRegionNodeAssets(sectionNodeAssets, sectionNode, rootNode)
    .map((asset) => nodeAssetToDesignIrAsset(asset, sectionNode, rootNode ? findNodeById(rootNode, normalizeFigmaNodeId(asset.nodeId)) : undefined));
}

function providerNodeAssetOwner(
  asset: FigmaNodeAssetArtifactReference,
  rootNode: FigmaNodeLike,
  sectionNodes: FigmaNodeLike[]
): FigmaNodeLike | undefined {
  const nodeId = normalizeFigmaNodeId(asset.nodeId);
  const directOwner = sectionNodes.find((sectionNode) => (
    classifySectionKind(sectionNode) !== 'ambiguous'
    && containsNodeId(sectionNode, nodeId)
  ));

  if (directOwner) {
    return directOwner;
  }

  const exportedNode = findNodeById(rootNode, nodeId);

  if (!exportedNode) {
    return undefined;
  }

  return strongestOverlappingSection(exportedNode, sectionNodes);
}

function containsNodeId(node: FigmaNodeLike, nodeId: string): boolean {
  let found = false;

  visitNode(node, (child) => {
    if (child.id && normalizeFigmaNodeId(child.id) === nodeId) {
      found = true;
    }
  });

  return found;
}

function strongestOverlappingSection(
  exportedNode: FigmaNodeLike,
  sectionNodes: FigmaNodeLike[]
): FigmaNodeLike | undefined {
  if (!exportedNode.absoluteBoundingBox) {
    return undefined;
  }

  return sectionNodes
    .filter((sectionNode) => classifySectionKind(sectionNode) !== 'ambiguous')
    .map((sectionNode) => ({
      sectionNode,
      score: sectionNode.absoluteBoundingBox
        ? boundsOverlapArea(exportedNode.absoluteBoundingBox!, sectionNode.absoluteBoundingBox) / boundsArea(exportedNode.absoluteBoundingBox!)
        : 0,
    }))
    .filter(({ score }) => score >= minimumProviderNodeAssetSectionOverlapRatio)
    .sort((left, right) => right.score - left.score)[0]?.sectionNode;
}

function boundsArea(bounds: NonNullable<FigmaNodeLike['absoluteBoundingBox']>): number {
  return Math.max(0, bounds.width ?? 0) * Math.max(0, bounds.height ?? 0);
}

function boundsOverlapArea(
  left: NonNullable<FigmaNodeLike['absoluteBoundingBox']>,
  right: NonNullable<FigmaNodeLike['absoluteBoundingBox']>
): number {
  const overlapWidth = Math.max(0, Math.min((left.x ?? 0) + (left.width ?? 0), (right.x ?? 0) + (right.width ?? 0)) - Math.max(left.x ?? 0, right.x ?? 0));
  const overlapHeight = Math.max(0, Math.min((left.y ?? 0) + (left.height ?? 0), (right.y ?? 0) + (right.height ?? 0)) - Math.max(left.y ?? 0, right.y ?? 0));

  return overlapWidth * overlapHeight;
}

function omitNestedVisualRegionNodeAssets(
  assets: FigmaNodeAssetArtifactReference[],
  sectionNode: FigmaNodeLike,
  rootNode?: FigmaNodeLike
): FigmaNodeAssetArtifactReference[] {
  const sectionNodeId = normalizeFigmaNodeId(sectionNode.id ?? '');
  const availableVisualAssets = assets
    .filter((asset) => asset.status !== 'failed')
    .filter((asset) => normalizeFigmaNodeId(asset.nodeId) !== sectionNodeId)
    .map((asset) => {
      const nodeId = normalizeFigmaNodeId(asset.nodeId);
      const exportedNode = findNodeById(rootNode ?? sectionNode, nodeId);

      return {
        asset,
        coveredNodeIds: new Set(exportedNode ? collectNodeIds(exportedNode) : [nodeId]),
      };
    });

  return assets.filter((asset) => {
    if (asset.status === 'failed') {
      return true;
    }

    const nodeId = normalizeFigmaNodeId(asset.nodeId);
    if (nodeId === sectionNodeId) {
      return true;
    }

    return !availableVisualAssets.some(({ asset: candidate, coveredNodeIds }) => (
      candidate !== asset
      && normalizeFigmaNodeId(candidate.nodeId) !== sectionNodeId
      && coveredNodeIds.has(nodeId)
    ));
  });
}

function providerNodeAssets(
  sourceArtifact: FigmaSourceArtifactReference,
  rootNodeId?: string
): FigmaNodeAssetArtifactReference[] {
  return (sourceArtifact.artifacts.nodeAssets ?? [])
    .filter((asset) => normalizeFigmaNodeId(asset.nodeId) !== normalizeFigmaNodeId(rootNodeId ?? ''));
}

function nodeAssetToDesignIrAsset(
  asset: FigmaNodeAssetArtifactReference,
  sectionNode?: FigmaNodeLike,
  exportedNodeInput?: FigmaNodeLike
): DesignIrAssetReference {
  const nodeId = normalizeFigmaNodeId(asset.nodeId);
  const path = typeof asset.path === 'string' ? asset.path : undefined;
  const failed = asset.status === 'failed';
  const exportedNode = exportedNodeInput ?? (sectionNode ? findNodeById(sectionNode, nodeId) : undefined);
  const renderRole = sectionNode && normalizeFigmaNodeId(sectionNode.id ?? '') === nodeId && hasVisibleTextNode(sectionNode)
    ? 'semantic-section-export'
    : 'visual-region';

  return {
    id: `${nodeId}-node-export`,
    name: `Figma node export ${nodeId}`,
    kind: 'node-export',
    sourceRef: path ?? `figma://node/${nodeId}`,
    nodeId,
    ...(path ? { path } : {}),
    ...(asset.format ? { format: asset.format } : {}),
    status: failed ? 'failed' : 'available',
    evidence: asset.evidence ?? (failed ? 'provider-backed-unavailable' : 'provider-backed'),
    ...(typeof asset.sizeBytes === 'number' ? { sizeBytes: asset.sizeBytes } : {}),
    ...(asset.sha256 ? { sha256: asset.sha256 } : {}),
    ...(asset.reason ? { fallbackReason: asset.reason } : {}),
    renderRole,
    coveredNodeIds: exportedNode ? collectNodeIds(exportedNode) : [nodeId],
    ...(exportedNode?.absoluteBoundingBox && sectionNode?.absoluteBoundingBox
      ? { sourceBounds: normalizedBounds(exportedNode.absoluteBoundingBox, sectionNode.absoluteBoundingBox) }
      : {}),
  };
}

function coveredVisualRegionNodeIds(nodeAssets: DesignIrAssetReference[]): Set<string> {
  return new Set(nodeAssets
    .filter((asset) => asset.renderRole === 'visual-region' && asset.status !== 'failed')
    .flatMap((asset) => asset.coveredNodeIds ?? (asset.nodeId ? [asset.nodeId] : []))
    .map(normalizeFigmaNodeId));
}

function accountedSourceTextNodeIds(sourceTextNodeIds: string[], sections: DesignIrSection[]): Set<string> {
  const sourceTextNodeIdSet = new Set(sourceTextNodeIds.map(normalizeFigmaNodeId));
  const accounted = new Set(sections
    .flatMap((section) => section.text.map((node) => node.id))
    .map(normalizeFigmaNodeId)
    .filter((nodeId) => sourceTextNodeIdSet.has(nodeId)));

  for (const nodeId of sections
    .flatMap((section) => section.assets)
    .filter((asset) => asset.renderRole === 'visual-region' && asset.status !== 'failed')
    .flatMap((asset) => asset.coveredNodeIds ?? [])) {
    const normalizedNodeId = normalizeFigmaNodeId(nodeId);

    if (sourceTextNodeIdSet.has(normalizedNodeId)) {
      accounted.add(normalizedNodeId);
    }
  }

  return accounted;
}

function collectNodeIds(node: FigmaNodeLike): string[] {
  const nodeIds: string[] = [];

  visitNode(node, (child) => {
    if (child.id) {
      nodeIds.push(normalizeFigmaNodeId(child.id));
    }
  });

  return nodeIds;
}

function findNodeById(node: FigmaNodeLike, nodeId: string): FigmaNodeLike | undefined {
  if (node.id && normalizeFigmaNodeId(node.id) === nodeId) {
    return node;
  }

  for (const child of node.children ?? []) {
    const result = findNodeById(child, nodeId);

    if (result) {
      return result;
    }
  }

  return undefined;
}

function hasVisibleTextNode(node: FigmaNodeLike): boolean {
  let hasText = false;

  visitNode(node, (child) => {
    if (child.type === 'TEXT' && Boolean(child.characters?.trim())) {
      hasText = true;
    }
  });

  return hasText;
}

function relativeY(node: FigmaNodeLike, rootBounds?: FigmaNodeLike['absoluteBoundingBox']): number {
  return (node.absoluteBoundingBox?.y ?? 0) - (rootBounds?.y ?? 0);
}

function normalizeFigmaNodeId(nodeId: string): string {
  return /^\d+-\d+$/.test(nodeId) ? nodeId.replace('-', ':') : nodeId;
}

function uniqueStrings(values: string[]): string[] {
  return [...new Set(values)];
}

function collectSourceTextNodeIds(node: FigmaNodeLike): string[] {
  const nodeIds: string[] = [];

  visitNode(node, (child) => {
    if (child.type === 'TEXT' && child.characters) {
      nodeIds.push(child.id ?? `text-${nodeIds.length + 1}`);
    }
  });

  return nodeIds;
}

function collectAssetCandidateNodeIds(node: FigmaNodeLike): string[] {
  const nodeIds: string[] = [];

  visitNode(node, (child) => {
    if ((child.fills ?? []).some((fill) => fill.type === 'IMAGE' && fill.imageRef)) {
      nodeIds.push(child.id ?? `asset-${nodeIds.length + 1}`);
    }
  });

  return nodeIds;
}

function extractTokenCandidates(rootNode: FigmaNodeLike): DesignIrTokens {
  const colors: Record<string, string> = {};
  const typography: DesignIrTokens['typography'] = {};

  visitNode(rootNode, (node) => {
    (node.fills ?? []).forEach((fill, fillIndex) => {
      if (fill.type === 'SOLID' && fill.color) {
        colors[`figma.color.${className(node.id ?? node.name ?? 'node')}.fill.${fillIndex}`] = colorToHex(fill.color);
      }
    });

    if (node.type === 'TEXT' && node.style) {
      typography[`figma.typography.${className(node.id ?? node.name ?? 'text')}`] = {
        fontFamily: node.style.fontFamily ?? 'Inter',
        fontSize: node.style.fontSize ?? 16,
        lineHeight: node.style.lineHeightPx ?? node.style.lineHeight ?? Math.round((node.style.fontSize ?? 16) * 1.2),
        fontWeight: node.style.fontWeight ?? 400,
        ...(typeof node.style.letterSpacing === 'number' ? { letterSpacing: node.style.letterSpacing } : {}),
        ...(textAlignFromFigmaText(node.style.textAlignHorizontal) ? { textAlign: textAlignFromFigmaText(node.style.textAlignHorizontal) } : {}),
      };
    }
  });

  return {
    colors,
    spacing: {},
    typography,
  };
}

function visitNode(node: FigmaNodeLike, visitor: (node: FigmaNodeLike) => void): void {
  visitor(node);

  for (const child of node.children ?? []) {
    visitNode(child, visitor);
  }
}

function normalizeFigmaNode(value: Record<string, unknown>): FigmaNodeLike {
  return value as FigmaNodeLike;
}

function sectionId(node: FigmaNodeLike): string {
  return node.id ?? `section-${className(node.name ?? 'unknown')}`;
}

function textRole(node: FigmaNodeLike): DesignIrTextNode['role'] {
  const value = `${node.id ?? ''} ${node.name ?? ''}`.toLowerCase();

  if (/title|headline|heading/.test(value)) return 'heading';
  if ((node.style?.fontSize ?? 0) >= 32 && (node.style?.fontWeight ?? 400) >= 600) return 'heading';
  if (isButtonText(node.characters ?? '')) return 'label';
  return 'body';
}

function typographyTokenRefs(node: FigmaNodeLike): string[] {
  return node.style ? [`figma.typography.${className(node.id ?? node.name ?? 'text')}`] : [];
}

function typographyFromFigmaText(node: FigmaNodeLike): NonNullable<DesignIrTextNode['typography']> {
  return {
    ...(node.style?.fontFamily ? { fontFamily: node.style.fontFamily } : {}),
    fontSize: node.style?.fontSize ?? 16,
    lineHeight: node.style?.lineHeightPx ?? node.style?.lineHeight ?? Math.round((node.style?.fontSize ?? 16) * 1.2),
    fontWeight: node.style?.fontWeight ?? 400,
    ...(typeof node.style?.letterSpacing === 'number' ? { letterSpacing: node.style.letterSpacing } : {}),
    ...(textAlignFromFigmaText(node.style?.textAlignHorizontal) ? { textAlign: textAlignFromFigmaText(node.style?.textAlignHorizontal) } : {}),
  };
}

function textAlignFromFigmaText(value: string | undefined): NonNullable<DesignIrTextNode['typography']>['textAlign'] | undefined {
  switch (value) {
    case 'LEFT':
      return 'left';
    case 'CENTER':
      return 'center';
    case 'RIGHT':
      return 'right';
    case 'JUSTIFIED':
      return 'justify';
    default:
      return undefined;
  }
}

function sourceNodeVisualStyle(node: FigmaNodeLike): DesignIrSourceNodeReference['visualStyle'] | undefined {
  const backgroundColor = firstVisibleSolidFillColor(node);
  const borderRadius = typeof node.cornerRadius === 'number' ? Math.round(node.cornerRadius * 1000) / 1000 : undefined;
  const backgroundLayers = sourceBackgroundLayers(node);
  const boxShadows = sourceBoxShadows(node);

  if (!backgroundColor && typeof borderRadius !== 'number' && backgroundLayers.length === 0 && boxShadows.length === 0) {
    return undefined;
  }

  return {
    ...(backgroundColor ? { backgroundColor } : {}),
    ...(typeof borderRadius === 'number' ? { borderRadius } : {}),
    ...(backgroundLayers.length > 0 ? { backgroundLayers } : {}),
    ...(boxShadows.length > 0 ? { boxShadows } : {}),
  };
}

function sourceBoxShadows(node: FigmaNodeLike): NonNullable<NonNullable<DesignIrSourceNodeReference['visualStyle']>['boxShadows']> {
  return (node.effects ?? [])
    .filter((effect): effect is Record<string, unknown> => isRecord(effect))
    .filter((effect) => effect.visible !== false && effect.type === 'DROP_SHADOW')
    .map((effect) => {
      const color = isRecord(effect.color) ? effect.color : {};
      const offset = isRecord(effect.offset) ? effect.offset : {};

      return {
        color: colorToHex(color),
        opacity: roundStyleNumber(typeof color.a === 'number' ? color.a : 1),
        offsetX: roundStyleNumber(typeof offset.x === 'number' ? offset.x : 0),
        offsetY: roundStyleNumber(typeof offset.y === 'number' ? offset.y : 0),
        blurRadius: roundStyleNumber(typeof effect.radius === 'number' ? effect.radius : 0),
        spreadRadius: roundStyleNumber(typeof effect.spread === 'number' ? effect.spread : 0),
      };
    });
}

function sourceBackgroundLayers(node: FigmaNodeLike): NonNullable<NonNullable<DesignIrSourceNodeReference['visualStyle']>['backgroundLayers']> {
  const backgroundContainerLayers = (node.children ?? [])
    .filter((child) => /^bg$/i.test(child.name ?? ''))
    .flatMap((child) => {
      if (!child.absoluteBoundingBox || !node.absoluteBoundingBox) {
        return [];
      }

      return backgroundLayerCandidates(child)
        .filter((candidate) => candidate.absoluteBoundingBox)
        .flatMap((candidate) => {
          const backgroundColor = firstVisibleSolidFillColor(candidate);
          const backgroundLinearGradient = firstVisibleLinearGradientFill(candidate);

          if (!backgroundColor && !backgroundLinearGradient) {
            return [];
          }

          return [{
            id: candidate.id ?? `${node.id ?? 'section'}-background`,
            ...(backgroundColor ? { backgroundColor } : {}),
            ...(backgroundLinearGradient ? { backgroundLinearGradient } : {}),
            ...(candidate.type === 'ELLIPSE' ? { borderRadius: 9999 } : {}),
            ...(layerBlurRadius(candidate) ? { filterBlur: layerBlurRadius(candidate) } : {}),
            bounds: normalizedBounds(candidate.absoluteBoundingBox!, node.absoluteBoundingBox),
          }];
        });
    });

  const decorativeLayers = (node.children ?? [])
    .filter((child) => !/^bg$/i.test(child.name ?? ''))
    .filter((child) => isDecorativeBackgroundLayerCandidate(child))
    .flatMap((child) => {
      if (!child.absoluteBoundingBox || !node.absoluteBoundingBox) {
        return [];
      }

      const backgroundLinearGradient = firstVisibleLinearGradientFill(child);
      if (!backgroundLinearGradient) {
        return [];
      }

      return [{
        id: child.id ?? `${node.id ?? 'section'}-decorative-background`,
        backgroundLinearGradient,
        ...(child.type === 'ELLIPSE' ? { borderRadius: 9999 } : {}),
        ...(layerBlurRadius(child) ? { filterBlur: layerBlurRadius(child) } : {}),
        bounds: normalizedBounds(child.absoluteBoundingBox, node.absoluteBoundingBox),
      }];
    });

  return [...backgroundContainerLayers, ...decorativeLayers];
}

function backgroundLayerCandidates(backgroundNode: FigmaNodeLike): FigmaNodeLike[] {
  return [
    backgroundNode,
    ...(backgroundNode.children ?? []).filter((child) => child.type !== 'TEXT'),
  ];
}

function layerBlurRadius(node: FigmaNodeLike): number | undefined {
  const blur = (node.effects ?? []).find((effect) => (
    isRecord(effect)
    && effect.visible !== false
    && effect.type === 'LAYER_BLUR'
    && typeof effect.radius === 'number'
  ));

  return isRecord(blur) && typeof blur.radius === 'number'
    ? roundStyleNumber(blur.radius)
    : undefined;
}

function isDecorativeBackgroundLayerCandidate(node: FigmaNodeLike): boolean {
  return !hasVisibleTextNode(node)
    && Boolean(firstVisibleLinearGradientFill(node))
    && typeof layerBlurRadius(node) === 'number';
}

function textVisualStyleFromFigmaText(node: FigmaNodeLike): DesignIrTextNode['visualStyle'] | undefined {
  const color = firstVisibleSolidFillColor(node);
  if (color) {
    return { color };
  }

  const linearGradient = firstVisibleLinearGradientFill(node);
  return linearGradient ? { linearGradient } : undefined;
}

function buttonVisualStyleFromFigmaFrame(
  frame: FigmaNodeLike,
  labelNode: FigmaNodeLike
): DesignIrButtonNode['visualStyle'] | undefined {
  const color = firstVisibleSolidFillColor(labelNode);
  const backgroundColor = firstVisibleSolidFillColor(frame);
  const backgroundLinearGradient = firstVisibleLinearGradientFill(frame);
  const borderRadius = typeof frame.cornerRadius === 'number' ? Math.round(frame.cornerRadius * 1000) / 1000 : undefined;

  if (!color && !backgroundColor && !backgroundLinearGradient && typeof borderRadius !== 'number') {
    return undefined;
  }

  return {
    ...(color ? { color } : {}),
    ...(backgroundColor ? { backgroundColor } : {}),
    ...(backgroundLinearGradient ? { backgroundLinearGradient } : {}),
    ...(typeof borderRadius === 'number' ? { borderRadius } : {}),
  };
}

function firstVisibleLinearGradientFill(node: FigmaNodeLike): NonNullable<DesignIrTextNode['visualStyle']>['linearGradient'] | undefined {
  const fill = (node.fills ?? []).find((candidate) => (
    candidate.visible !== false
    && candidate.type === 'GRADIENT_LINEAR'
    && (candidate.gradientStops ?? []).length >= 2
  ));

  if (!fill) {
    return undefined;
  }

  const stops = (fill.gradientStops ?? [])
    .filter((stop) => stop.color)
    .map((stop) => ({
      color: colorToHex(stop.color ?? {}),
      opacity: roundStyleNumber((stop.color?.a ?? 1) * (fill.opacity ?? 1)),
      position: roundStyleNumber(stop.position ?? 0),
    }));

  return stops.length >= 2
    ? { direction: gradientDirection(fill.gradientHandlePositions), stops }
    : undefined;
}

function firstVisibleSolidFillColor(node: FigmaNodeLike): string | undefined {
  const fill = (node.fills ?? []).find((candidate) => candidate.visible !== false && candidate.type === 'SOLID' && candidate.color);
  return fill?.color ? colorToHex(fill.color) : undefined;
}

function gradientDirection(handles?: Array<{ x?: number; y?: number }>): 'horizontal' | 'vertical' {
  const [start, end] = handles ?? [];
  if (!start || !end) {
    return 'vertical';
  }

  const deltaX = Math.abs((end.x ?? 0) - (start.x ?? 0));
  const deltaY = Math.abs((end.y ?? 0) - (start.y ?? 0));

  return deltaX > deltaY ? 'horizontal' : 'vertical';
}

function isButtonText(value: string): boolean {
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*(?:->|→|›|»)\s*$/, '');

  if (!normalized || normalized.length > 64) {
    return false;
  }

  return /^(?:get started|start(?: your)?(?: \d+[- ]day)? free trial|free trial for \d+ days|learn more|register|log ?in|pricing\s*&\s*faq)$/.test(normalized);
}

function buttonVariant(value: string): string {
  return /^(?:get started|start|free trial|register)/i.test(value.trim()) ? 'primary' : 'secondary';
}

function colorToHex(color: { r?: number; g?: number; b?: number }): string {
  const channels = [color.r ?? 0, color.g ?? 0, color.b ?? 0]
    .map((channel) => Math.round(Math.max(0, Math.min(1, channel)) * 255).toString(16).padStart(2, '0'));

  return `#${channels.join('')}`;
}

function roundStyleNumber(value: number): number {
  return Math.round(value * 1000) / 1000;
}

function className(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
