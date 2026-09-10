import {
  fontAvailabilityKey,
  normalizeFontWeight,
  type FontAvailability,
} from './typography-capability.ts';
import { quoteStyleString, roundCssNumber } from './typography-css.ts';

export interface NestedContentBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface NestedContentNodeLike {
  id: string;
  kind: 'text' | 'button-like';
  text: string;
  role?: string;
  sourceBounds?: NestedContentBounds;
  relativeBounds?: NestedContentBounds;
  typography?: {
    fontFamily?: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: number;
    fontStyle?: 'normal' | 'italic';
    letterSpacing?: number;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
    confidence?: number;
    ambiguities?: string[];
    provenance?: Array<{
      source: string;
      nodeId?: string;
      property?: string;
    }>;
  };
  visualStyle?: {
    color?: string;
  };
  provenance?: {
    sourceNodeId?: string;
    sourceNodeType?: string;
    extractionStrategy?: string;
    componentPropertyName?: string;
    ancestorPath?: string[];
  };
  confidence?: string;
}

export interface ExistingSectionContent {
  text: string[];
  buttonLabels: string[];
}

export function renderNestedContentNodes(
  nestedContent: NestedContentNodeLike[] | undefined,
  existingContent: ExistingSectionContent,
  fontAvailability: FontAvailability,
  renderTextContent: (value: string) => string
): string {
  const represented = new Set([...existingContent.text, ...existingContent.buttonLabels].map(normalizeTextValue));
  const seen = new Set<string>();

  return (nestedContent ?? [])
    .filter((node) => {
      const normalizedText = normalizeTextValue(node.text);
      if (!normalizedText || represented.has(normalizedText) || seen.has(normalizedText)) {
        return false;
      }
      seen.add(normalizedText);
      return true;
    })
    .map((node) => renderNestedContentNode(node, fontAvailability, renderTextContent))
    .join('\n');
}

function renderNestedContentNode(
  node: NestedContentNodeLike,
  fontAvailability: FontAvailability,
  renderTextContent: (value: string) => string
): string {
  const kindClass = node.kind === 'button-like' ? 'nested-content-button-like' : 'nested-content-text';
  const positionedClass = node.relativeBounds ?? node.sourceBounds ? ' nested-content-positioned' : '';
  const sourceNodeId = node.provenance?.sourceNodeId ? ` data-source-node-id="${escapeAttribute(node.provenance.sourceNodeId)}"` : '';
  const style = nestedContentStyle(node, fontAvailability);
  const tagName = node.kind === 'button-like' ? 'span' : 'p';

  return `<${tagName} className="nested-content ${kindClass}${positionedClass}" data-nested-content-id="${escapeAttribute(node.id)}"${sourceNodeId}${style}>${renderTextContent(node.text)}</${tagName}>`;
}

function nestedContentStyle(node: NestedContentNodeLike, fontAvailability: FontAvailability): string {
  const bounds = node.relativeBounds ?? node.sourceBounds;
  const typographyStyle = compileNestedTypographyStyle(node.typography, fontAvailability);
  const styleEntries = [
    ...(bounds ? [
      `left: ${roundCssNumber(bounds.x)}`,
      `top: ${roundCssNumber(bounds.y)}`,
      `width: ${roundCssNumber(bounds.width)}`,
      `minHeight: ${roundCssNumber(bounds.height)}`,
    ] : []),
    ...typographyStyle,
    ...(node.visualStyle?.color ? [`color: ${quoteStyleString(node.visualStyle.color)}`] : []),
  ];

  return styleEntries.length ? ` style={{ ${styleEntries.join(', ')} }}` : '';
}

function compileNestedTypographyStyle(
  typography: NestedContentNodeLike['typography'],
  fontAvailability: FontAvailability
): string[] {
  if (!typography) {
    return [];
  }

  const weight = normalizeFontWeight(typography.fontWeight);
  const family = typography.fontFamily && isFontFamilyAvailable(typography.fontFamily, weight, fontAvailability)
    ? typography.fontFamily
    : undefined;

  return [
    ...(family ? [`fontFamily: ${quoteStyleString(family)}`] : []),
    `fontSize: ${roundCssNumber(typography.fontSize)}`,
    `lineHeight: ${roundCssNumber(typography.lineHeight)}`,
    `fontWeight: ${weight}`,
    ...(typography.fontStyle ? [`fontStyle: ${quoteStyleString(typography.fontStyle)}`] : []),
    ...(typeof typography.letterSpacing === 'number' ? [`letterSpacing: ${roundCssNumber(typography.letterSpacing)}`] : []),
    ...(typography.textAlign ? [`textAlign: ${quoteStyleString(typography.textAlign)}`] : []),
  ];
}

function isFontFamilyAvailable(family: string, weight: number, fontAvailability: FontAvailability): boolean {
  const normalizedFamily = family.trim().toLowerCase();
  return fontAvailability.sourceFontKeys.has(fontAvailabilityKey(family, weight))
    || ((normalizedFamily === 'inter' || normalizedFamily.startsWith('inter ')) && fontAvailability.bundledInterWeights.has(weight));
}

function escapeAttribute(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function normalizeTextValue(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}
