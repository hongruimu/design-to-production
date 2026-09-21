import { compileTypographyStyle, type FontAvailability, type TypographySource } from './typography-capability.ts';
import { quoteStyleString, roundCssNumber } from './typography-css.ts';
import type { TextActionFallbackRetirementReport } from './text-action-fallback-retirement.ts';

export interface TextActionSemanticBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextActionSemanticNestedContentLike {
  id: string;
  kind: 'text' | 'button-like';
  text: string;
  role?: string;
  sourceBounds?: TextActionSemanticBounds;
  relativeBounds?: TextActionSemanticBounds;
  typography?: TypographySource;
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

export interface TextActionSemanticFactLike {
  nodeId: string;
  text: string;
  role: 'heading' | 'body' | 'eyebrow' | 'label' | 'other';
  confidence?: 'high' | 'medium' | 'low';
  ambiguities?: string[];
  provenance?: {
    sourceNodeId?: string;
    sourceNodeName?: string;
    sourceNodeType?: string;
    extraction?: string;
  };
}

export interface TextActionSemanticComponentLike {
  id: string;
  kind: string;
  label?: string;
  sourceNodeId?: string;
  confidence?: 'high' | 'medium' | 'low';
  ambiguities?: string[];
  provenance?: {
    sourceNodeId?: string;
    sourceNodeType?: string;
    extraction?: string;
  };
}

export interface TextActionSemanticSectionLike {
  id: string;
  name: string;
  kind?: string;
  layout: {
    intent: string;
    ambiguities: string[];
  };
  sourceNode?: {
    id: string;
    name: string;
    type: string;
    bounds?: TextActionSemanticBounds;
  };
  nestedContent?: TextActionSemanticNestedContentLike[];
  visualRegionFallbacks?: Array<{
    id: string;
    fallbackReason: string;
  }>;
  semantic?: {
    status: string;
    sectionRole: string;
    components: TextActionSemanticComponentLike[];
    textHierarchy: TextActionSemanticFactLike[];
    actionLabels: string[];
    layoutIntent: string;
    confidence: 'high' | 'medium' | 'low';
    ambiguities: string[];
    unclassified: Array<{
      nodeId: string;
      reason: string;
      severity: string;
    }>;
  };
}

export interface TextActionSemanticsAppliedSection {
  sectionId: string;
  sectionKind: string | null;
  sectionRole: string;
  textFacts: number;
  actionFacts: number;
  retainedRasterFallbacks: number;
  evidence: string[];
}

export interface TextActionSemanticsUnsupportedSection {
  sectionId: string;
  sectionKind: string | null;
  reason:
    | 'missing-semantic-facts'
    | 'unsupported-section-role'
    | 'ambiguous-semantics'
    | 'missing-raster-fallback';
  message: string;
}

export interface TextActionSemanticsFinding {
  code: 'text-action-semantics-applied' | 'text-action-semantics-not-applied' | 'text-action-semantics-unclassified';
  stage: 'project-generator';
  category: 'Text/action semantic compilation' | 'unclassified';
  candidateCapability: 'Text/Action Semantics';
  severity: 'info' | 'degraded';
  sectionId?: string;
  message: string;
}

export interface TextActionSemanticsReport {
  capability: 'Text/Action Semantics';
  applied: boolean;
  appliedSections: TextActionSemanticsAppliedSection[];
  unsupportedSections: TextActionSemanticsUnsupportedSection[];
  findings: TextActionSemanticsFinding[];
  fallbackRetirement?: TextActionFallbackRetirementReport;
}

export function compileTextActionSemantics(sections: TextActionSemanticSectionLike[]): TextActionSemanticsReport {
  const appliedSections: TextActionSemanticsAppliedSection[] = [];
  const unsupportedSections: TextActionSemanticsUnsupportedSection[] = [];
  const findings: TextActionSemanticsFinding[] = [];

  for (const section of sections) {
    const support = classifyTextActionSemanticSupport(section);

    if (support.supported) {
      appliedSections.push({
        sectionId: section.id,
        sectionKind: section.kind ?? null,
        sectionRole: section.semantic?.sectionRole ?? 'unclassified',
        textFacts: supportedTextFacts(section).length,
        actionFacts: supportedActionFacts(section).length,
        retainedRasterFallbacks: section.visualRegionFallbacks?.length ?? 0,
        evidence: support.evidence,
      });
      continue;
    }

    if (section.semantic || (section.visualRegionFallbacks?.length ?? 0) > 0) {
      unsupportedSections.push({
        sectionId: section.id,
        sectionKind: section.kind ?? null,
        reason: support.reason,
        message: support.message,
      });
    }
  }

  if (appliedSections.length > 0) {
    findings.push({
      code: 'text-action-semantics-applied',
      stage: 'project-generator',
      category: 'Text/action semantic compilation',
      candidateCapability: 'Text/Action Semantics',
      severity: 'info',
      message: `Text/Action Semantics applied to ${appliedSections.length} announcement/cookie/banner-like section${appliedSections.length === 1 ? '' : 's'} using source-backed semantic facts while retaining unresolved raster fallback evidence.`,
    });
  } else {
    findings.push({
      code: 'text-action-semantics-not-applied',
      stage: 'project-generator',
      category: 'Text/action semantic compilation',
      candidateCapability: 'Text/Action Semantics',
      severity: 'info',
      message: 'Text/Action Semantics did not apply because no fallback-backed announcement/cookie/banner-like sections satisfied the first-slice predicate.',
    });
  }

  for (const unsupportedSection of unsupportedSections.filter((section) => section.reason === 'ambiguous-semantics')) {
    findings.push({
      code: 'text-action-semantics-unclassified',
      stage: 'project-generator',
      category: 'unclassified',
      candidateCapability: 'Text/Action Semantics',
      severity: 'degraded',
      sectionId: unsupportedSection.sectionId,
      message: unsupportedSection.message,
    });
  }

  return {
    capability: 'Text/Action Semantics',
    applied: appliedSections.length > 0,
    appliedSections,
    unsupportedSections,
    findings,
  };
}

export function textActionSemanticsAppliesToSection(
  report: TextActionSemanticsReport,
  sectionId: string
): boolean {
  return report.appliedSections.some((section) => section.sectionId === sectionId);
}

export function renderTextActionSemanticNodes(
  section: TextActionSemanticSectionLike,
  fontAvailability: FontAvailability,
  renderTextContent: (value: string) => string
): string {
  const textNodes = supportedTextFacts(section)
    .filter((fact) => !isActionLabel(section, fact.text))
    .map((fact) => renderTextFact(fact, section, fontAvailability, renderTextContent));
  const actionNodes = supportedActionFacts(section)
    .map((action) => renderActionFact(action, section, fontAvailability, renderTextContent));

  return [...textNodes, ...actionNodes].join('\n');
}

function classifyTextActionSemanticSupport(section: TextActionSemanticSectionLike):
  | { supported: true; evidence: string[] }
  | { supported: false; reason: TextActionSemanticsUnsupportedSection['reason']; message: string } {
  const semantic = section.semantic;

  if (!semantic || (supportedTextFacts(section).length === 0 && supportedActionFacts(section).length === 0)) {
    return {
      supported: false,
      reason: 'missing-semantic-facts',
      message: `Text/Action Semantics could not evaluate section '${section.id}' because source-backed text/action facts are missing.`,
    };
  }

  if ((section.visualRegionFallbacks?.length ?? 0) === 0) {
    return {
      supported: false,
      reason: 'missing-raster-fallback',
      message: `Text/Action Semantics first slice only supports fallback-backed sections; section '${section.id}' has no retained raster fallback evidence.`,
    };
  }

  if (semantic.ambiguities.length > 0 || supportedTextFacts(section).some((fact) => (fact.ambiguities?.length ?? 0) > 0)) {
    return {
      supported: false,
      reason: 'ambiguous-semantics',
      message: `Text/Action Semantics remains unclassified for section '${section.id}' because semantic ambiguity is unresolved.`,
    };
  }

  if (!isAnnouncementCookieOrBannerLike(section)) {
    return {
      supported: false,
      reason: 'unsupported-section-role',
      message: `Text/Action Semantics first slice does not support section '${section.id}' because it is not announcement/cookie/banner-like.`,
    };
  }

  return {
    supported: true,
    evidence: [
      `section-name:${section.name}`,
      `section-role:${semantic.sectionRole}`,
      `semantic-status:${semantic.status}`,
      `text-facts:${supportedTextFacts(section).length}`,
      `action-facts:${supportedActionFacts(section).length}`,
      `retained-raster-fallbacks:${section.visualRegionFallbacks?.length ?? 0}`,
    ],
  };
}

function isAnnouncementCookieOrBannerLike(section: TextActionSemanticSectionLike): boolean {
  return [
    section.kind,
    section.name,
    section.sourceNode?.name,
    section.layout.intent,
    section.semantic?.sectionRole,
    section.semantic?.layoutIntent,
  ].some((value) => /announcement|cookie|banner|notice|alert|bar/i.test(value ?? ''));
}

function supportedTextFacts(section: TextActionSemanticSectionLike): TextActionSemanticFactLike[] {
  return (section.semantic?.textHierarchy ?? [])
    .filter((fact) => fact.text.trim().length > 0)
    .filter((fact) => fact.confidence !== 'low');
}

function supportedActionFacts(section: TextActionSemanticSectionLike): TextActionSemanticComponentLike[] {
  const actionLabels = new Set((section.semantic?.actionLabels ?? []).map(normalizeTextValue));
  return (section.semantic?.components ?? [])
    .filter((component) => component.label && component.label.trim().length > 0)
    .filter((component) => component.confidence !== 'low')
    .filter((component) => actionLabels.has(normalizeTextValue(component.label ?? '')) || component.kind.endsWith('-action'));
}

function renderTextFact(
  fact: TextActionSemanticFactLike,
  section: TextActionSemanticSectionLike,
  fontAvailability: FontAvailability,
  renderTextContent: (value: string) => string
): string {
  const sourceNodeId = semanticSourceNodeId(fact);
  const backingNode = matchingNestedContent(section, sourceNodeId, fact.text);
  const tagName = textTagName(fact.role);
  const style = textActionSemanticStyle(backingNode, fontAvailability);
  const positionedClass = backingNode?.relativeBounds ?? backingNode?.sourceBounds ? ' text-action-semantic-positioned' : '';
  const provenance = sourceNodeId ? ` data-source-node-id="${escapeAttribute(sourceNodeId)}"` : '';

  return `<${tagName} className="text-action-semantic text-action-semantic-${className(fact.role)}${positionedClass}" data-text-action-semantic-id="${escapeAttribute(backingNode?.id ?? fact.nodeId)}" data-text-action-semantic-section-id="${escapeAttribute(section.id)}" data-semantic-confidence="${escapeAttribute(fact.confidence ?? 'unknown')}"${provenance}${style}>${renderTextContent(fact.text)}</${tagName}>`;
}

function renderActionFact(
  component: TextActionSemanticComponentLike,
  section: TextActionSemanticSectionLike,
  fontAvailability: FontAvailability,
  renderTextContent: (value: string) => string
): string {
  const sourceNodeId = component.sourceNodeId ?? component.provenance?.sourceNodeId;
  const label = component.label ?? '';
  const backingNode = matchingNestedContent(section, sourceNodeId, label);
  const style = textActionSemanticStyle(backingNode, fontAvailability);
  const positionedClass = backingNode?.relativeBounds ?? backingNode?.sourceBounds ? ' text-action-semantic-positioned' : '';
  const provenance = sourceNodeId ? ` data-source-node-id="${escapeAttribute(sourceNodeId)}"` : '';

  return `<button type="button" className="text-action-semantic text-action-semantic-action${positionedClass}" data-text-action-semantic-id="${escapeAttribute(backingNode?.id ?? component.id)}" data-text-action-semantic-section-id="${escapeAttribute(section.id)}" data-semantic-component-kind="${escapeAttribute(component.kind)}" data-semantic-confidence="${escapeAttribute(component.confidence ?? 'unknown')}"${provenance}${style}>${renderTextContent(label)}</button>`;
}

function textActionSemanticStyle(
  backingNode: TextActionSemanticNestedContentLike | undefined,
  fontAvailability: FontAvailability
): string {
  const bounds = backingNode?.relativeBounds ?? backingNode?.sourceBounds;
  const typographyStyle = compileTypographyStyle({
    typography: backingNode?.typography,
    sourceBounds: bounds,
    fontAvailability,
  });
  const styleEntries = [
    ...(bounds ? [
      `left: ${roundCssNumber(bounds.x)}`,
      `top: ${roundCssNumber(bounds.y)}`,
      `width: ${roundCssNumber(bounds.width)}`,
      `minHeight: ${roundCssNumber(bounds.height)}`,
    ] : []),
    ...typographyStyle.styleEntries,
    ...(backingNode?.visualStyle?.color ? [`color: ${quoteStyleString(backingNode.visualStyle.color)}`] : []),
  ];

  return styleEntries.length ? ` style={{ ${styleEntries.join(', ')} }}` : '';
}

function matchingNestedContent(
  section: TextActionSemanticSectionLike,
  sourceNodeId: string | undefined,
  text: string
): TextActionSemanticNestedContentLike | undefined {
  const normalizedText = normalizeTextValue(text);
  return (section.nestedContent ?? []).find((node) => (
    (sourceNodeId && (node.id === sourceNodeId || node.provenance?.sourceNodeId === sourceNodeId))
    || normalizeTextValue(node.text) === normalizedText
  ));
}

function isActionLabel(section: TextActionSemanticSectionLike, value: string): boolean {
  const normalizedValue = normalizeTextValue(value);
  return (section.semantic?.actionLabels ?? []).some((label) => normalizeTextValue(label) === normalizedValue);
}

function semanticSourceNodeId(fact: TextActionSemanticFactLike): string | undefined {
  return fact.provenance?.sourceNodeId ?? fact.nodeId;
}

function textTagName(role: TextActionSemanticFactLike['role']): 'h2' | 'p' | 'span' {
  if (role === 'heading') return 'h2';
  if (role === 'eyebrow' || role === 'label' || role === 'other') return 'span';
  return 'p';
}

function normalizeTextValue(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

function className(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'unknown';
}

function escapeAttribute(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}
