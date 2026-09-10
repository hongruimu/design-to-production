export interface VisualRegionFallbackBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DesignIrVisualRegionFallback {
  id: string;
  kind: 'visual-region-fallback';
  sourceNodeId?: string;
  route?: string;
  viewportId?: string;
  bounds: VisualRegionFallbackBounds;
  assetPath: string;
  assetHash?: string;
  confidence: 'source-backed-page-crop';
  fallbackReason: 'empty-section' | 'sparse-section' | 'source-semantics-missing';
  semanticStatus: 'degraded-visual-fallback';
  unclassified: string[];
  canvas: {
    width: number;
    height: number;
  };
}

export interface VisualRegionFallbackSectionInput {
  id: string;
  kind?: string;
  sourceBounds?: VisualRegionFallbackBounds;
  textCount: number;
  imageCount: number;
  buttonCount: number;
  nestedContentCount: number;
  assetCount: number;
}

export interface CreateVisualRegionFallbackInput {
  section: VisualRegionFallbackSectionInput;
  baselineImagePath?: string;
  baselineImageHash?: string;
  pageBounds: {
    width?: number;
    height?: number;
  };
}

export function createVisualRegionFallbackForSection(
  input: CreateVisualRegionFallbackInput
): DesignIrVisualRegionFallback[] {
  const { section, baselineImagePath, baselineImageHash, pageBounds } = input;
  if (!baselineImagePath || !isEligibleForVisualRegionFallback(section) || !section.sourceBounds) {
    return [];
  }

  return [{
    id: `${normalizeFallbackId(section.id)}-visual-region-fallback`,
    kind: 'visual-region-fallback',
    sourceNodeId: section.id,
    bounds: section.sourceBounds,
    assetPath: baselineImagePath,
    ...(baselineImageHash ? { assetHash: baselineImageHash } : {}),
    confidence: 'source-backed-page-crop',
    fallbackReason: fallbackReasonForSection(section),
    semanticStatus: 'degraded-visual-fallback',
    unclassified: ['internal component semantics unavailable'],
    canvas: {
      width: pageBounds.width ?? section.sourceBounds.width,
      height: pageBounds.height ?? section.sourceBounds.height,
    },
  }];
}

export function isEligibleForVisualRegionFallback(section: VisualRegionFallbackSectionInput): boolean {
  if (!section.sourceBounds || section.sourceBounds.width <= 0 || section.sourceBounds.height <= 0) {
    return false;
  }

  if (!section.kind) {
    return false;
  }

  const semanticCount = section.textCount + section.imageCount + section.buttonCount + section.nestedContentCount + section.assetCount;
  if (section.kind === 'ambiguous') {
    return semanticCount <= 2;
  }

  return semanticCount === 0;
}

function fallbackReasonForSection(section: VisualRegionFallbackSectionInput): DesignIrVisualRegionFallback['fallbackReason'] {
  if (section.kind === 'ambiguous') {
    return 'source-semantics-missing';
  }

  const semanticCount = section.textCount + section.imageCount + section.buttonCount + section.nestedContentCount + section.assetCount;
  return semanticCount === 0 ? 'empty-section' : 'sparse-section';
}

function normalizeFallbackId(id: string): string {
  return id.trim().replace(/:/g, '-').replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'visual-region';
}
