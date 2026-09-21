import { extractFallbackSectionTextDomSemantics } from './fallback-section-text-dom-semantics.ts';
import { extractInternalComponentSemantics } from './internal-component-semantics.ts';

export type SemanticSectionStatus = 'source-backed' | 'degraded-visual-fallback' | 'unsupported' | 'unclassified';

export type SemanticSectionRole =
  | 'header'
  | 'hero'
  | 'feature-section'
  | 'testimonial'
  | 'cta'
  | 'footer'
  | 'pricing'
  | 'faq'
  | 'social-proof'
  | 'integration-graphic'
  | 'product-preview'
  | 'unclassified';

export type SemanticComponentKind =
  | 'heading'
  | 'body-copy'
  | 'eyebrow'
  | 'primary-action'
  | 'secondary-action'
  | 'navigation-action'
  | 'asset'
  | 'nested-content';

export type SemanticAssetKind =
  | 'design-asset'
  | 'icon-or-vector-export'
  | 'content-image'
  | 'visual-region-fallback'
  | 'full-page-raster-fallback'
  | 'unclassified';

export interface SemanticProvenance {
  sourceNodeId?: string;
  sourceNodeName?: string;
  sourceNodeType?: string;
  extraction: 'section-classification' | 'asset-reference' | 'fallback-section-text-dom-semantics' | 'internal-component-semantics';
}

export interface SemanticTextHierarchyFact {
  nodeId: string;
  text: string;
  role: 'heading' | 'body' | 'eyebrow' | 'label' | 'other';
  provenance?: SemanticProvenance;
  confidence?: 'high' | 'medium' | 'low';
  ambiguities?: string[];
}

export interface SemanticComponentFact {
  id: string;
  kind: SemanticComponentKind;
  label?: string;
  sourceNodeId?: string;
  provenance?: SemanticProvenance;
  confidence?: 'high' | 'medium' | 'low';
  ambiguities?: string[];
}

export interface SemanticAssetClassification {
  assetId: string;
  kind: SemanticAssetKind;
  sourceRef: string;
  provenance: SemanticProvenance;
}

export interface SemanticUnclassifiedFinding {
  nodeId: string;
  reason: string;
  severity: 'blocks-semantic-coverage' | 'degraded-evidence' | 'unsupported-source';
}

export interface SemanticRepeatGroupFact {
  kind: 'list-group' | 'repeated-content';
  itemIds: string[];
  evidence: string;
}

export interface SemanticSectionFacts {
  status: SemanticSectionStatus;
  sectionRole: SemanticSectionRole;
  components: SemanticComponentFact[];
  textHierarchy: SemanticTextHierarchyFact[];
  actionLabels: string[];
  assetClassifications: SemanticAssetClassification[];
  repeatGroups: SemanticRepeatGroupFact[];
  layoutIntent: string;
  provenance: SemanticProvenance;
  confidence: 'high' | 'medium' | 'low';
  ambiguities: string[];
  unclassified: SemanticUnclassifiedFinding[];
}

interface SemanticTextLike {
  id: string;
  text: string;
  role?: string;
}

interface SemanticButtonLike {
  id: string;
  label: string;
  variant?: string;
}

interface SemanticImageLike {
  id: string;
  alt?: string;
  sourceRef?: string;
}

interface SemanticNestedContentLike {
  id: string;
  kind?: string;
  text?: string;
  role?: string;
  provenance?: {
    sourceNodeId?: string;
    sourceNodeType?: string;
    extractionStrategy?: string;
  };
}

interface SemanticVisualRegionFallbackLike {
  id: string;
  sourceNodeId?: string;
  fallbackReason?: string;
  unclassified?: string[];
}

export interface SemanticAssetLike {
  id: string;
  name?: string;
  kind?: string;
  sourceRef?: string;
  nodeId?: string;
  format?: string;
  renderRole?: string;
}

export interface SemanticSectionInputLike {
  id: string;
  name: string;
  kind?: string;
  layout?: {
    intent?: string;
    ambiguities?: string[];
  };
  text?: SemanticTextLike[];
  images?: SemanticImageLike[];
  buttons?: SemanticButtonLike[];
  nestedContent?: SemanticNestedContentLike[];
  visualRegionFallbacks?: SemanticVisualRegionFallbackLike[];
  assets?: SemanticAssetLike[];
  sourceNode?: {
    id?: string;
    name?: string;
    type?: string;
    bounds?: {
      x?: number;
      y?: number;
      width?: number;
      height?: number;
    };
    absoluteBoundingBox?: {
      x?: number;
      y?: number;
      width?: number;
      height?: number;
    };
    characters?: string;
    style?: Record<string, unknown>;
    componentProperties?: Record<string, {
      type?: string;
      value?: unknown;
    }>;
    fills?: Array<{
      type?: string;
      visible?: boolean;
      imageRef?: string;
    }>;
    children?: SemanticSectionInputLike['sourceNode'][];
  };
}

export function classifySemanticSection(section: SemanticSectionInputLike): SemanticSectionFacts {
  const visualFallbacks = section.visualRegionFallbacks ?? [];
  const sourceNodeId = section.sourceNode?.id ?? section.id;
  const layoutAmbiguities = section.layout?.ambiguities ?? [];
  const hasSourceBackedContent = semanticContentCount(section) > 0;
  const sectionRole = normalizeSectionRole(section.kind);
  const fallbackTextDomSemantics = extractFallbackSectionTextDomSemantics(section);
  const internalComponentSemantics = extractInternalComponentSemantics(section);
  const hasInternalComponentEvidence = internalComponentSemantics.components.length > 0
    || internalComponentSemantics.textHierarchy.length > 0
    || internalComponentSemantics.actionLabels.length > 0
    || internalComponentSemantics.assetClassifications.length > 0;
  const fallbackFindings = visualFallbacks.flatMap((fallback) => (
    fallback.unclassified?.length
      ? fallback.unclassified.map((reason) => ({
        nodeId: fallback.sourceNodeId ?? sourceNodeId,
        reason: `${fallback.fallbackReason ?? 'visual-region-fallback'}: ${reason}`,
        severity: 'blocks-semantic-coverage' as const,
      }))
      : [{
        nodeId: fallback.sourceNodeId ?? sourceNodeId,
        reason: fallback.fallbackReason ?? 'visual-region-fallback',
        severity: 'blocks-semantic-coverage' as const,
      }]
  ));

  const status = visualFallbacks.length > 0
    ? 'degraded-visual-fallback'
    : sectionRole === 'unclassified' || !hasSourceBackedContent
      ? 'unclassified'
      : 'source-backed';

  const unclassified = status === 'source-backed'
    ? []
    : fallbackFindings.length > 0
      ? fallbackFindings
      : [{
        nodeId: sourceNodeId,
        reason: sectionRole === 'unclassified'
          ? 'section role could not be inferred from source evidence'
          : 'section lacks source-backed semantic content',
        severity: 'blocks-semantic-coverage' as const,
      }];

  return {
    status,
    sectionRole: status === 'source-backed' || fallbackTextDomSemantics || hasInternalComponentEvidence ? sectionRole : 'unclassified',
    components: status === 'source-backed'
      ? semanticComponents(section)
      : mergeComponents(fallbackTextDomSemantics?.components ?? [], internalComponentSemantics.components),
    textHierarchy: status === 'source-backed'
      ? semanticTextHierarchy(section.text ?? [])
      : mergeTextHierarchy(fallbackTextDomSemantics?.textHierarchy ?? [], internalComponentSemantics.textHierarchy),
    actionLabels: status === 'source-backed'
      ? uniqueStrings((section.buttons ?? []).map((button) => button.label))
      : uniqueStrings([...(fallbackTextDomSemantics?.actionLabels ?? []), ...internalComponentSemantics.actionLabels]),
    assetClassifications: mergeAssetClassifications((section.assets ?? []).map(classifySemanticAsset), internalComponentSemantics.assetClassifications),
    repeatGroups: status === 'source-backed' || fallbackTextDomSemantics || hasInternalComponentEvidence ? semanticRepeatGroups(section.nestedContent ?? []) : [],
    layoutIntent: section.layout?.intent ?? 'ambiguous',
    provenance: {
      sourceNodeId,
      sourceNodeName: section.sourceNode?.name ?? section.name,
      sourceNodeType: section.sourceNode?.type,
      extraction: 'section-classification',
    },
    confidence: (fallbackTextDomSemantics || hasInternalComponentEvidence) && status === 'degraded-visual-fallback'
      ? 'medium'
      : confidenceFor(status, section, layoutAmbiguities),
    ambiguities: layoutAmbiguities,
    unclassified: semanticUnclassified({
      fallbackTextDomUnclassified: fallbackTextDomSemantics?.unclassified,
      internalComponentUnclassified: internalComponentSemantics.unclassified,
      defaultUnclassified: unclassified,
      hasInternalComponentEvidence,
    }),
  };
}

function semanticUnclassified(input: {
  fallbackTextDomUnclassified?: SemanticUnclassifiedFinding[];
  internalComponentUnclassified: SemanticUnclassifiedFinding[];
  defaultUnclassified: SemanticUnclassifiedFinding[];
  hasInternalComponentEvidence: boolean;
}): SemanticUnclassifiedFinding[] {
  if (!input.hasInternalComponentEvidence) {
    return input.fallbackTextDomUnclassified ?? input.defaultUnclassified;
  }

  const findings = [
    ...(input.fallbackTextDomUnclassified ?? input.defaultUnclassified),
    ...input.internalComponentUnclassified,
  ];

  return uniqueUnclassified(findings.filter((finding) => !/internal component semantics unavailable/i.test(finding.reason)));
}

export function classifySemanticAsset(asset: SemanticAssetLike): SemanticAssetClassification {
  return {
    assetId: asset.id,
    kind: semanticAssetKind(asset),
    sourceRef: asset.sourceRef ?? '',
    provenance: {
      sourceNodeId: asset.nodeId,
      extraction: 'asset-reference',
    },
  };
}

function semanticContentCount(section: SemanticSectionInputLike): number {
  return (section.text?.length ?? 0)
    + (section.buttons?.length ?? 0)
    + (section.images?.length ?? 0)
    + (section.nestedContent?.length ?? 0)
    + (section.assets?.length ?? 0);
}

function normalizeSectionRole(kind?: string): SemanticSectionRole {
  switch (kind) {
    case 'header':
    case 'hero':
    case 'feature-section':
    case 'testimonial':
    case 'cta':
    case 'footer':
    case 'pricing':
    case 'faq':
    case 'social-proof':
    case 'integration-graphic':
    case 'product-preview':
      return kind;
    default:
      return 'unclassified';
  }
}

function semanticTextHierarchy(textNodes: SemanticTextLike[]): SemanticTextHierarchyFact[] {
  return textNodes.map((node, index) => ({
    nodeId: node.id,
    text: node.text,
    role: semanticTextRole(node.role, index),
  }));
}

function semanticTextRole(role: string | undefined, index: number): SemanticTextHierarchyFact['role'] {
  if (role === 'heading') return 'heading';
  if (role === 'caption' && index === 0) return 'eyebrow';
  if (role === 'label') return 'label';
  if (role === 'body') return 'body';
  return 'other';
}

function semanticComponents(section: SemanticSectionInputLike): SemanticComponentFact[] {
  return [
    ...(section.text ?? []).map((node) => ({
      id: node.id,
      kind: semanticTextComponentKind(node.role),
      label: node.text,
      sourceNodeId: node.id,
    })),
    ...(section.buttons ?? []).map((button) => ({
      id: button.id,
      kind: semanticButtonComponentKind(button),
      label: button.label,
      sourceNodeId: button.id,
    })),
    ...(section.assets ?? []).map((asset) => ({
      id: asset.id,
      kind: 'asset' as const,
      label: asset.name,
      sourceNodeId: asset.nodeId,
    })),
    ...(section.nestedContent ?? []).map((node) => ({
      id: node.id,
      kind: 'nested-content' as const,
      sourceNodeId: node.id,
    })),
  ];
}

function semanticTextComponentKind(role?: string): SemanticComponentKind {
  if (role === 'heading') return 'heading';
  if (role === 'caption') return 'eyebrow';
  return 'body-copy';
}

function semanticButtonComponentKind(button: SemanticButtonLike): SemanticComponentKind {
  if (button.variant === 'primary') return 'primary-action';
  if (button.variant === 'secondary') return 'secondary-action';
  return 'navigation-action';
}

function mergeComponents(
  left: SemanticComponentFact[],
  right: SemanticComponentFact[]
): SemanticComponentFact[] {
  const seen = new Set<string>();
  return [...left, ...right].filter((component) => {
    const key = `${component.id}:${component.kind}:${component.label ?? ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mergeTextHierarchy(
  left: SemanticTextHierarchyFact[],
  right: SemanticTextHierarchyFact[]
): SemanticTextHierarchyFact[] {
  const seen = new Set<string>();
  return [...left, ...right].filter((fact) => {
    const key = `${fact.nodeId}:${fact.role}:${fact.text}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mergeAssetClassifications(
  left: SemanticAssetClassification[],
  right: SemanticAssetClassification[]
): SemanticAssetClassification[] {
  const seen = new Set<string>();
  return [...left, ...right].filter((asset) => {
    const key = `${asset.assetId}:${asset.kind}:${asset.sourceRef}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function uniqueUnclassified(findings: SemanticUnclassifiedFinding[]): SemanticUnclassifiedFinding[] {
  const seen = new Set<string>();
  return findings.filter((finding) => {
    const key = `${finding.nodeId}:${finding.reason}:${finding.severity}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function semanticRepeatGroups(nestedContent: SemanticNestedContentLike[]): SemanticRepeatGroupFact[] {
  if (nestedContent.length === 0) {
    return [];
  }

  return [{
    kind: nestedContent.length > 1 ? 'repeated-content' : 'list-group',
    itemIds: nestedContent.map((node) => node.id),
    evidence: 'nested content candidates',
  }];
}

function semanticAssetKind(asset: SemanticAssetLike): SemanticAssetKind {
  if (asset.renderRole === 'visual-region') {
    return isLikelyFullPageRaster(asset) ? 'full-page-raster-fallback' : 'visual-region-fallback';
  }

  if (asset.kind === 'svg' || asset.format === 'svg' || /\.svg($|\?)/i.test(asset.sourceRef ?? '')) {
    return 'icon-or-vector-export';
  }

  if (asset.kind === 'node-export' && asset.renderRole === 'semantic-section-export') {
    return 'design-asset';
  }

  if (asset.kind === 'image') {
    return 'content-image';
  }

  return 'unclassified';
}

function isLikelyFullPageRaster(asset: SemanticAssetLike): boolean {
  return /full[-\s]?page|page[-\s]?raster|screenshot|baseline/i.test(`${asset.id} ${asset.name ?? ''} ${asset.sourceRef ?? ''}`);
}

function confidenceFor(
  status: SemanticSectionStatus,
  section: SemanticSectionInputLike,
  ambiguities: string[]
): SemanticSectionFacts['confidence'] {
  if (status !== 'source-backed') return 'low';
  if ((section.buttons?.length ?? 0) > 0 || (section.assets?.length ?? 0) > 0 || (section.nestedContent?.length ?? 0) > 0) {
    return 'high';
  }
  if (ambiguities.length > 0) return 'medium';

  return 'medium';
}

function uniqueStrings(values: string[]): string[] {
  return [...new Set(values.filter((value) => value.length > 0))];
}
