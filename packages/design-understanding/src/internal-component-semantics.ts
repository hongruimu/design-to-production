import type {
  SemanticAssetClassification,
  SemanticComponentFact,
  SemanticComponentKind,
  SemanticProvenance,
  SemanticSectionInputLike,
  SemanticTextHierarchyFact,
  SemanticUnclassifiedFinding,
} from './semantic-section-classification.ts';

type Confidence = 'high' | 'medium' | 'low';

type SourceNodeLike = NonNullable<SemanticSectionInputLike['sourceNode']>;

export interface InternalComponentSemantics {
  components: SemanticComponentFact[];
  textHierarchy: SemanticTextHierarchyFact[];
  actionLabels: string[];
  assetClassifications: SemanticAssetClassification[];
  layoutIntent: string;
  provenance: SemanticProvenance;
  confidence: Confidence;
  ambiguities: string[];
  unclassified: SemanticUnclassifiedFinding[];
}

interface MutableFacts {
  components: SemanticComponentFact[];
  textHierarchy: SemanticTextHierarchyFact[];
  actionLabels: string[];
  assetClassifications: SemanticAssetClassification[];
}

export function extractInternalComponentSemantics(section: SemanticSectionInputLike): InternalComponentSemantics {
  const sourceNode = section.sourceNode;
  const provenance = provenanceFor(sourceNode, section);
  const facts: MutableFacts = {
    components: [],
    textHierarchy: [],
    actionLabels: [],
    assetClassifications: [],
  };

  for (const child of sourceNode?.children ?? []) {
    visitInternalNode(child, facts, { includeNestedContainer: true, depth: 0 });
  }

  const normalizedFacts = {
    components: uniqueComponents(facts.components),
    textHierarchy: uniqueTextHierarchy(facts.textHierarchy),
    actionLabels: uniqueStrings(facts.actionLabels),
    assetClassifications: uniqueAssetClassifications(facts.assetClassifications),
  };
  const hasEvidence = normalizedFacts.components.length > 0
    || normalizedFacts.textHierarchy.length > 0
    || normalizedFacts.actionLabels.length > 0
    || normalizedFacts.assetClassifications.length > 0;

  return {
    ...normalizedFacts,
    layoutIntent: section.layout?.intent ?? 'ambiguous',
    provenance,
    confidence: hasEvidence ? 'medium' : 'low',
    ambiguities: section.layout?.ambiguities ?? [],
    unclassified: hasEvidence ? [] : fallbackUnclassified(section),
  };
}

function visitInternalNode(
  node: SourceNodeLike,
  facts: MutableFacts,
  options: { includeNestedContainer: boolean; depth: number }
): void {
  const componentPropertyText = componentTextValues(node);
  const directText = node.type === 'TEXT' && typeof node.characters === 'string'
    ? node.characters.trim()
    : '';
  const imageRef = imageFillRef(node);

  if (options.includeNestedContainer && isNestedContainer(node) && hasRecognizableDescendant(node)) {
    facts.components.push(componentFor(node, 'nested-content', undefined, 'medium'));
  }

  if (directText) {
    const role = textRole(node, directText, facts.textHierarchy.length);
    facts.textHierarchy.push({
      nodeId: node.id ?? `internal-text-${facts.textHierarchy.length + 1}`,
      text: directText,
      role,
      provenance: provenanceFor(node),
      confidence: 'high',
      ambiguities: [],
    });
    facts.components.push(componentFor(node, textComponentKind(role), directText, 'high'));
  }

  for (const value of componentPropertyText) {
    const role = componentPropertyTextRole(node, value);
    const kind = actionComponentKind(node, value);
    facts.textHierarchy.push({
      nodeId: node.id ?? `internal-component-text-${facts.textHierarchy.length + 1}`,
      text: value,
      role,
      provenance: provenanceFor(node),
      confidence: 'medium',
      ambiguities: [],
    });
    facts.components.push(componentFor(node, kind, value, 'medium'));
    if (isActionKind(kind)) {
      facts.actionLabels.push(value);
    }
  }

  if (imageRef) {
    facts.assetClassifications.push({
      assetId: node.id ?? `internal-asset-${facts.assetClassifications.length + 1}`,
      kind: 'design-asset',
      sourceRef: imageRef,
      provenance: provenanceFor(node),
    });
  } else if (isVectorLike(node)) {
    facts.assetClassifications.push({
      assetId: node.id ?? `internal-vector-${facts.assetClassifications.length + 1}`,
      kind: 'icon-or-vector-export',
      sourceRef: node.id ?? '',
      provenance: provenanceFor(node),
    });
  }

  for (const child of node.children ?? []) {
    visitInternalNode(child, facts, { includeNestedContainer: true, depth: options.depth + 1 });
  }
}

function componentFor(
  node: SourceNodeLike,
  kind: SemanticComponentKind,
  label: string | undefined,
  confidence: Confidence
): SemanticComponentFact {
  return {
    id: node.id ?? `${kind}-${safeId(node.name ?? label ?? 'component')}`,
    kind,
    ...(label ? { label } : {}),
    sourceNodeId: node.id,
    provenance: provenanceFor(node),
    confidence,
    ambiguities: [],
  };
}

function fallbackUnclassified(section: SemanticSectionInputLike): SemanticUnclassifiedFinding[] {
  const sourceNodeId = section.sourceNode?.id ?? section.id;
  const fallbackFindings = (section.visualRegionFallbacks ?? []).flatMap((fallback) => (
    fallback.unclassified?.length
      ? fallback.unclassified.map((reason) => ({
        nodeId: sourceNodeId,
        reason: `${fallback.fallbackReason ?? 'visual-region-fallback'}: ${reason}`,
        severity: 'degraded-evidence' as const,
      }))
      : [{
        nodeId: sourceNodeId,
        reason: `${fallback.fallbackReason ?? 'visual-region-fallback'}: internal component semantics unavailable`,
        severity: 'degraded-evidence' as const,
      }]
  ));

  return fallbackFindings.length > 0
    ? fallbackFindings
    : [{
      nodeId: sourceNodeId,
      reason: 'source-backed internal component evidence unavailable',
      severity: 'degraded-evidence',
    }];
}

function isNestedContainer(node: SourceNodeLike): boolean {
  if ((node.children?.length ?? 0) === 0) return false;
  const value = `${node.type ?? ''} ${node.name ?? ''}`.toLowerCase();
  return /frame|group|component|instance|section|content|stack|card|list|row|column/.test(value);
}

function hasRecognizableDescendant(node: SourceNodeLike): boolean {
  return (node.children ?? []).some((child) => (
    (child.type === 'TEXT' && typeof child.characters === 'string' && child.characters.trim().length > 0)
    || componentTextValues(child).length > 0
    || Boolean(imageFillRef(child))
    || hasRecognizableDescendant(child)
  ));
}

function componentTextValues(node: SourceNodeLike): string[] {
  return Object.entries(node.componentProperties ?? {})
    .filter(([, property]) => property.type === 'TEXT' && typeof property.value === 'string' && property.value.trim().length > 0)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, property]) => String(property.value).trim());
}

function imageFillRef(node: SourceNodeLike): string | undefined {
  return (node.fills ?? []).find((fill) => fill.visible !== false && fill.type === 'IMAGE' && fill.imageRef)?.imageRef;
}

function isVectorLike(node: SourceNodeLike): boolean {
  const value = `${node.type ?? ''} ${node.name ?? ''}`.toLowerCase();
  return /vector|boolean_operation|star|polygon|line|ellipse|icon|illustration/.test(value);
}

function textRole(
  node: SourceNodeLike,
  text: string,
  index: number
): SemanticTextHierarchyFact['role'] {
  const value = `${node.name ?? ''} ${text}`.toLowerCase();
  const fontSize = typeof node.style?.fontSize === 'number' ? node.style.fontSize : 0;
  const fontWeight = typeof node.style?.fontWeight === 'number' ? node.style.fontWeight : 400;

  if (/eyebrow|caption|label/.test(value) && index === 0) return 'eyebrow';
  if (/heading|headline|title/.test(value) || (fontSize >= 28 && fontWeight >= 600)) return 'heading';
  if (/button|cta|get started|learn more|sign up|log in|login/.test(value)) return 'label';
  if (/body|copy|description|paragraph|subtitle/.test(value)) return 'body';
  return index === 0 ? 'heading' : 'body';
}

function componentPropertyTextRole(node: SourceNodeLike, value: string): SemanticTextHierarchyFact['role'] {
  return /button|action|cta|get started|learn more|sign up|log in|login/i.test(`${node.name ?? ''} ${value}`)
    ? 'label'
    : textRole(node, value, 1);
}

function textComponentKind(role: SemanticTextHierarchyFact['role']): SemanticComponentKind {
  if (role === 'heading') return 'heading';
  if (role === 'eyebrow') return 'eyebrow';
  return 'body-copy';
}

function actionComponentKind(node: SourceNodeLike, label: string): SemanticComponentKind {
  const value = `${node.name ?? ''} ${label}`.toLowerCase();
  if (/primary|get started|start|try|sign up|signup|contact sales|book demo/.test(value)) return 'primary-action';
  if (/secondary|learn more|pricing|faq|read more|explore/.test(value)) return 'secondary-action';
  return 'navigation-action';
}

function isActionKind(kind: SemanticComponentKind): boolean {
  return kind === 'primary-action' || kind === 'secondary-action' || kind === 'navigation-action';
}

function provenanceFor(node: SourceNodeLike | undefined, section?: SemanticSectionInputLike): SemanticProvenance {
  return {
    sourceNodeId: node?.id ?? section?.id,
    sourceNodeName: node?.name ?? section?.name,
    sourceNodeType: node?.type,
    extraction: 'internal-component-semantics',
  };
}

function uniqueComponents(components: SemanticComponentFact[]): SemanticComponentFact[] {
  const seen = new Set<string>();
  return components.filter((component) => {
    const key = `${component.id}:${component.kind}:${component.label ?? ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function uniqueTextHierarchy(facts: SemanticTextHierarchyFact[]): SemanticTextHierarchyFact[] {
  const seen = new Set<string>();
  return facts.filter((fact) => {
    const key = `${fact.nodeId}:${fact.role}:${fact.text}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function uniqueAssetClassifications(assets: SemanticAssetClassification[]): SemanticAssetClassification[] {
  const seen = new Set<string>();
  return assets.filter((asset) => {
    const key = `${asset.assetId}:${asset.kind}:${asset.sourceRef}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function uniqueStrings(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter((value) => value.length > 0))];
}

function safeId(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'component';
}
