import type {
  SemanticComponentFact,
  SemanticComponentKind,
  SemanticSectionInputLike,
  SemanticTextHierarchyFact,
  SemanticUnclassifiedFinding,
} from './semantic-section-classification.ts';

export interface FallbackSectionTextDomSemantics {
  textHierarchy: SemanticTextHierarchyFact[];
  actionLabels: string[];
  components: SemanticComponentFact[];
  unclassified: SemanticUnclassifiedFinding[];
}

export function extractFallbackSectionTextDomSemantics(
  section: SemanticSectionInputLike
): FallbackSectionTextDomSemantics | undefined {
  if ((section.visualRegionFallbacks?.length ?? 0) === 0) {
    return undefined;
  }

  const textHierarchy = fallbackTextHierarchy(section);
  const actionLabels = uniqueStrings([
    ...(section.buttons ?? []).map((button) => button.label),
    ...(section.nestedContent ?? [])
      .filter((node) => node.kind === 'button-like')
      .map((node) => node.text)
      .filter(isString),
  ]);
  const components = fallbackComponents(section);

  if (textHierarchy.length === 0 && actionLabels.length === 0 && components.length === 0) {
    return undefined;
  }

  return {
    textHierarchy,
    actionLabels,
    components,
    unclassified: fallbackUnclassified(section),
  };
}

function fallbackTextHierarchy(section: SemanticSectionInputLike): SemanticTextHierarchyFact[] {
  return [
    ...(section.text ?? []).map((node, index) => ({
      nodeId: node.id,
      text: node.text,
      role: semanticTextRole(node.role, index),
      provenance: {
        sourceNodeId: node.id,
        extraction: 'fallback-section-text-dom-semantics' as const,
      },
      confidence: 'high' as const,
      ambiguities: [],
    })),
    ...(section.nestedContent ?? [])
      .filter((node) => typeof node.text === 'string' && node.text.trim().length > 0)
      .map((node) => ({
        nodeId: node.provenance?.sourceNodeId ?? node.id,
        text: node.text!.trim(),
        role: semanticTextRole(node.role, 1),
        provenance: {
          sourceNodeId: node.provenance?.sourceNodeId ?? node.id,
          sourceNodeType: node.provenance?.sourceNodeType,
          extraction: 'fallback-section-text-dom-semantics' as const,
        },
        confidence: node.confidence ?? 'medium' as const,
        ambiguities: [],
      })),
  ];
}

function fallbackComponents(section: SemanticSectionInputLike): SemanticComponentFact[] {
  return [
    ...(section.text ?? []).map((node) => ({
      id: node.id,
      kind: semanticTextComponentKind(node.role),
      label: node.text,
      sourceNodeId: node.id,
      provenance: {
        sourceNodeId: node.id,
        extraction: 'fallback-section-text-dom-semantics' as const,
      },
      confidence: 'high' as const,
      ambiguities: [],
    })),
    ...(section.buttons ?? []).map((button) => ({
      id: button.id,
      kind: semanticButtonComponentKind(button.variant, button.label),
      label: button.label,
      sourceNodeId: button.id,
      provenance: {
        sourceNodeId: button.id,
        extraction: 'fallback-section-text-dom-semantics' as const,
      },
      confidence: 'high' as const,
      ambiguities: [],
    })),
    ...(section.nestedContent ?? [])
      .filter((node) => typeof node.text === 'string' && node.text.trim().length > 0)
      .map((node) => ({
        id: node.id,
        kind: node.kind === 'button-like'
          ? semanticButtonComponentKind(undefined, node.text)
          : 'nested-content' as const,
        label: node.text,
        sourceNodeId: node.provenance?.sourceNodeId ?? node.id,
        provenance: {
          sourceNodeId: node.provenance?.sourceNodeId ?? node.id,
          sourceNodeType: node.provenance?.sourceNodeType,
          extraction: 'fallback-section-text-dom-semantics' as const,
        },
        confidence: node.confidence ?? 'medium' as const,
        ambiguities: [],
      })),
  ];
}

function fallbackUnclassified(section: SemanticSectionInputLike): SemanticUnclassifiedFinding[] {
  const sourceNodeId = section.sourceNode?.id ?? section.id;
  const fallbackFindings = (section.visualRegionFallbacks ?? []).flatMap((fallback) => (
    fallback.unclassified?.length
      ? fallback.unclassified.map((reason) => ({
        nodeId: fallback.sourceNodeId ?? sourceNodeId,
        reason: `${fallback.fallbackReason ?? 'visual-region-fallback'}: ${reason}`,
        severity: 'degraded-evidence' as const,
      }))
      : [{
        nodeId: fallback.sourceNodeId ?? sourceNodeId,
        reason: fallback.fallbackReason ?? 'visual-region-fallback',
        severity: 'degraded-evidence' as const,
      }]
  ));

  return fallbackFindings.length > 0
    ? fallbackFindings
    : [{
      nodeId: sourceNodeId,
      reason: 'visual-region fallback remains required for unresolved non-text semantics',
      severity: 'degraded-evidence',
    }];
}

function semanticTextRole(role: string | undefined, index: number): SemanticTextHierarchyFact['role'] {
  if (role === 'heading') return 'heading';
  if (role === 'caption' && index === 0) return 'eyebrow';
  if (role === 'label') return 'label';
  if (role === 'body') return 'body';
  return 'other';
}

function semanticTextComponentKind(role?: string): SemanticComponentKind {
  if (role === 'heading') return 'heading';
  if (role === 'caption') return 'eyebrow';
  return 'body-copy';
}

function semanticButtonComponentKind(variant?: string, label?: string): SemanticComponentKind {
  if (variant === 'primary' || /get started|start|try|sign up/i.test(label ?? '')) return 'primary-action';
  if (variant === 'secondary' || /learn more|pricing|faq/i.test(label ?? '')) return 'secondary-action';
  return 'navigation-action';
}

function uniqueStrings(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter((value) => value.length > 0))];
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}
