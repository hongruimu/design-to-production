import { quoteStyleString, roundCssNumber } from './typography-css.ts';

export interface VisualRegionFallbackBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface VisualRegionFallbackLike {
  id: string;
  kind: 'visual-region-fallback';
  sourceNodeId?: string;
  route?: string;
  viewportId?: string;
  bounds: VisualRegionFallbackBounds;
  assetPath: string;
  assetHash?: string;
  confidence: string | number;
  fallbackReason: string;
  semanticStatus: 'degraded-visual-fallback';
  unclassified?: string[];
  canvas?: {
    width: number;
    height: number;
  };
}

export interface VisualRegionFallbackRenderableAsset {
  id: string;
  name: string;
  kind: 'visual-region-fallback';
  sourceRef: string;
  sourcePath: string;
  format?: string;
  sourceBacked: true;
}

export function renderVisualRegionFallbacks(
  fallbacks: VisualRegionFallbackLike[] | undefined,
  assetPublicPath: (fallback: VisualRegionFallbackLike) => string
): string {
  return validVisualRegionFallbacks(fallbacks)
    .map((fallback) => renderVisualRegionFallback(fallback, assetPublicPath(fallback)))
    .join('\n');
}

export function visualRegionFallbackAssets(
  fallbacks: VisualRegionFallbackLike[] | undefined
): VisualRegionFallbackRenderableAsset[] {
  return validVisualRegionFallbacks(fallbacks).map((fallback) => ({
    id: fallback.id,
    name: `Visual region fallback ${fallback.sourceNodeId ?? fallback.id}`,
    kind: 'visual-region-fallback',
    sourceRef: fallback.assetPath,
    sourcePath: fallback.assetPath,
    format: assetExtensionFromPath(fallback.assetPath),
    sourceBacked: true,
  }));
}

function validVisualRegionFallbacks(fallbacks: VisualRegionFallbackLike[] | undefined): VisualRegionFallbackLike[] {
  return (fallbacks ?? []).filter((fallback) => (
    fallback.kind === 'visual-region-fallback'
    && fallback.semanticStatus === 'degraded-visual-fallback'
    && Boolean(fallback.assetPath)
    && fallback.bounds.width > 0
    && fallback.bounds.height > 0
  ));
}

function renderVisualRegionFallback(fallback: VisualRegionFallbackLike, publicPath: string): string {
  const canvas = fallback.canvas ?? {
    width: fallback.bounds.width,
    height: fallback.bounds.height,
  };
  const renderWidth = Math.max(fallback.bounds.width, canvas.width);
  const styleEntries = [
    `width: ${roundCssNumber(renderWidth)}`,
    `height: ${roundCssNumber(fallback.bounds.height)}`,
    `backgroundImage: ${quoteStyleString(`url(${publicPath})`)}`,
    `backgroundPosition: ${quoteStyleString(`-${roundCssNumber(fallback.bounds.x)}px -${roundCssNumber(fallback.bounds.y)}px`)}`,
    `backgroundSize: ${quoteStyleString(`${roundCssNumber(canvas.width)}px ${roundCssNumber(canvas.height)}px`)}`,
  ];
  const sourceNodeId = fallback.sourceNodeId ? ` data-source-node-id="${escapeAttribute(fallback.sourceNodeId)}"` : '';
  const viewportId = fallback.viewportId ? ` data-viewport-id="${escapeAttribute(fallback.viewportId)}"` : '';

  return `<div className="visual-region-fallback" data-visual-region-fallback-id="${escapeAttribute(fallback.id)}"${sourceNodeId}${viewportId} data-semantic-status="${escapeAttribute(fallback.semanticStatus)}" data-fallback-reason="${escapeAttribute(fallback.fallbackReason)}" aria-hidden="true" style={{ ${styleEntries.join(', ')} }} />`;
}

function assetExtensionFromPath(assetPath: string): string | undefined {
  const match = assetPath.match(/\.([a-zA-Z0-9]+)$/);
  return match?.[1]?.toLowerCase();
}

function escapeAttribute(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}
