import {
  textActionSemanticsAppliesToSection,
  type TextActionSemanticSectionLike,
  type TextActionSemanticsReport,
} from './text-action-semantics.ts';

export type TextActionFallbackRetirementOutcome = 'retired' | 'preserved' | 'unsupported' | 'unsafe' | 'unclassified';

export interface TextActionFallbackRetirementSection {
  sectionId: string;
  sectionKind: string | null;
  outcome: TextActionFallbackRetirementOutcome;
  retiredRasterFallbacks: number;
  preservedRasterFallbacks: number;
  textFacts: number;
  actionFacts: number;
  fallbackRatioContribution: number;
  evidence: string[];
  reason?: string;
}

export interface TextActionFallbackRetirementFinding {
  code:
    | 'text-action-fallback-retired'
    | 'text-action-fallback-preserved'
    | 'text-action-fallback-unsupported'
    | 'text-action-fallback-unsafe'
    | 'text-action-fallback-unclassified';
  stage: 'project-generator';
  category: 'Text/action raster fallback retirement' | 'unclassified';
  candidateCapability: 'Text/Action Fallback Retirement';
  severity: 'info' | 'degraded';
  sectionId?: string;
  message: string;
}

export interface TextActionFallbackRetirementReport {
  capability: 'Text/Action Fallback Retirement';
  applied: boolean;
  evaluatedSections: TextActionFallbackRetirementSection[];
  retiredSections: TextActionFallbackRetirementSection[];
  preservedSections: TextActionFallbackRetirementSection[];
  findings: TextActionFallbackRetirementFinding[];
  totals: {
    candidateSections: number;
    retiredSections: number;
    retiredRasterFallbacks: number;
    preservedRasterFallbacks: number;
  };
}

interface TextActionFallbackRetirementSupport {
  outcome: TextActionFallbackRetirementOutcome;
  retiredRasterFallbacks: number;
  preservedRasterFallbacks: number;
  evidence: string[];
  reason?: string;
}

export function compileTextActionFallbackRetirement(
  sections: TextActionSemanticSectionLike[],
  textActionSemanticsReport: TextActionSemanticsReport
): TextActionFallbackRetirementReport {
  const evaluatedSections: TextActionFallbackRetirementSection[] = [];
  const findings: TextActionFallbackRetirementFinding[] = [];

  for (const section of sections) {
    if (!textActionSemanticsAppliesToSection(textActionSemanticsReport, section.id)) {
      continue;
    }

    const support = classifyTextActionFallbackRetirement(section);
    const textFacts = supportedTextFactCount(section);
    const actionFacts = supportedActionFactCount(section);
    const evaluatedSection: TextActionFallbackRetirementSection = {
      sectionId: section.id,
      sectionKind: section.kind ?? null,
      outcome: support.outcome,
      retiredRasterFallbacks: support.retiredRasterFallbacks,
      preservedRasterFallbacks: support.preservedRasterFallbacks,
      textFacts,
      actionFacts,
      fallbackRatioContribution: support.retiredRasterFallbacks,
      evidence: support.evidence,
      ...(support.reason ? { reason: support.reason } : {}),
    };
    evaluatedSections.push(evaluatedSection);
    findings.push(findingForSection(evaluatedSection));
  }

  const retiredSections = evaluatedSections.filter((section) => section.outcome === 'retired');
  const preservedSections = evaluatedSections.filter((section) => section.outcome !== 'retired');

  return {
    capability: 'Text/Action Fallback Retirement',
    applied: retiredSections.length > 0,
    evaluatedSections,
    retiredSections,
    preservedSections,
    findings,
    totals: {
      candidateSections: evaluatedSections.length,
      retiredSections: retiredSections.length,
      retiredRasterFallbacks: retiredSections.reduce((total, section) => total + section.retiredRasterFallbacks, 0),
      preservedRasterFallbacks: evaluatedSections.reduce((total, section) => total + section.preservedRasterFallbacks, 0),
    },
  };
}

export function textActionFallbackRetirementAppliesToSection(
  report: TextActionFallbackRetirementReport | undefined,
  sectionId: string
): boolean {
  return Boolean(report?.retiredSections.some((section) => section.sectionId === sectionId));
}

function classifyTextActionFallbackRetirement(section: TextActionSemanticSectionLike): TextActionFallbackRetirementSupport {
  const fallbackCount = section.visualRegionFallbacks?.length ?? 0;
  if (fallbackCount === 0) {
    return preserved('unsupported', fallbackCount, 'missing-raster-fallback', [
      'fallback-retirement:skipped-no-raster-fallback',
    ]);
  }

  const textFacts = supportedTextFacts(section);
  const actionFacts = supportedActionFacts(section);
  if (textFacts.length + actionFacts.length === 0) {
    return preserved('unsupported', fallbackCount, 'missing-text-action-facts', [
      'fallback-retirement:skipped-missing-text-action-facts',
    ]);
  }

  const unresolvedAmbiguities = [
    ...(section.semantic?.ambiguities ?? []),
    ...textFacts.flatMap((fact) => fact.ambiguities ?? []),
    ...actionFacts.flatMap((fact) => fact.ambiguities ?? []),
  ];
  if (unresolvedAmbiguities.length > 0) {
    return preserved('unsafe', fallbackCount, 'ambiguous-semantics', [
      'fallback-retirement:blocked-ambiguous-semantics',
      ...unresolvedAmbiguities.map((ambiguity) => `ambiguity:${ambiguity}`),
    ]);
  }

  const factsMissingBounds = [...textFacts, ...actionFacts]
    .filter((fact) => !matchingNestedContent(section, fact.sourceNodeId, fact.text)?.relativeBounds && !matchingNestedContent(section, fact.sourceNodeId, fact.text)?.sourceBounds)
    .map((fact) => fact.id);
  if (factsMissingBounds.length > 0) {
    return preserved('unsafe', fallbackCount, 'missing-source-bounds', [
      'fallback-retirement:blocked-missing-source-bounds',
      ...factsMissingBounds.map((id) => `missing-bounds:${id}`),
    ]);
  }

  const visualStyle = section.sourceNode?.visualStyle;
  if (!visualStyle || !simpleSupportedVisualStyle(visualStyle)) {
    return preserved('unsupported', fallbackCount, 'unsupported-section-visual-style', [
      'fallback-retirement:blocked-unsupported-visual-style',
    ]);
  }

  const sourceBounds = section.sourceNode?.bounds;
  if (!sourceBounds || sourceBounds.width < 768) {
    return preserved('unsafe', fallbackCount, 'small-viewport-visual-risk', [
      'fallback-retirement:blocked-small-viewport-visual-risk',
      `source-width:${sourceBounds?.width ?? 'missing'}`,
    ]);
  }

  const unsupportedComponentLabels = unsupportedSemanticComponentLabels(section, textFacts, actionFacts);
  if (unsupportedComponentLabels.length > 0) {
    return preserved('unclassified', fallbackCount, 'internal-component-semantics-unavailable', [
      'fallback-retirement:blocked-unclassified-components',
      ...unsupportedComponentLabels.map((label) => `unclassified-component:${label}`),
    ]);
  }

  return {
    outcome: 'retired',
    retiredRasterFallbacks: fallbackCount,
    preservedRasterFallbacks: 0,
    evidence: [
      'fallback-retirement:retired',
      `source-node:${section.sourceNode?.id ?? 'unknown'}`,
      `text-facts:${textFacts.length}`,
      `action-facts:${actionFacts.length}`,
      `source-bounds:${sourceBounds ? 'present' : 'missing'}`,
      'identity-keying:not-used',
    ],
  };
}

function preserved(
  outcome: Exclude<TextActionFallbackRetirementOutcome, 'retired'>,
  fallbackCount: number,
  reason: string,
  evidence: string[]
): TextActionFallbackRetirementSupport {
  return {
    outcome,
    retiredRasterFallbacks: 0,
    preservedRasterFallbacks: fallbackCount,
    reason,
    evidence,
  };
}

function findingForSection(section: TextActionFallbackRetirementSection): TextActionFallbackRetirementFinding {
  if (section.outcome === 'retired') {
    return {
      code: 'text-action-fallback-retired',
      stage: 'project-generator',
      category: 'Text/action raster fallback retirement',
      candidateCapability: 'Text/Action Fallback Retirement',
      severity: 'info',
      sectionId: section.sectionId,
      message: `Retired ${section.retiredRasterFallbacks} visual-region fallback${section.retiredRasterFallbacks === 1 ? '' : 's'} for source-backed Text/Action section '${section.sectionId}'.`,
    };
  }

  const code = section.outcome === 'preserved'
    ? 'text-action-fallback-preserved'
    : section.outcome === 'unsupported'
      ? 'text-action-fallback-unsupported'
      : section.outcome === 'unsafe'
        ? 'text-action-fallback-unsafe'
        : 'text-action-fallback-unclassified';

  return {
    code,
    stage: 'project-generator',
    category: section.outcome === 'unclassified' ? 'unclassified' : 'Text/action raster fallback retirement',
    candidateCapability: 'Text/Action Fallback Retirement',
    severity: 'degraded',
    sectionId: section.sectionId,
    message: `Preserved ${section.preservedRasterFallbacks} visual-region fallback${section.preservedRasterFallbacks === 1 ? '' : 's'} for section '${section.sectionId}' because ${section.reason ?? section.outcome}.`,
  };
}

function supportedTextFacts(section: TextActionSemanticSectionLike): Array<{ id: string; text: string; sourceNodeId?: string; ambiguities?: string[] }> {
  return (section.semantic?.textHierarchy ?? [])
    .filter((fact) => fact.text.trim().length > 0)
    .filter((fact) => fact.confidence !== 'low')
    .map((fact) => ({
      id: fact.nodeId,
      text: fact.text,
      sourceNodeId: fact.provenance?.sourceNodeId ?? fact.nodeId,
      ambiguities: fact.ambiguities,
    }));
}

function supportedActionFacts(section: TextActionSemanticSectionLike): Array<{ id: string; text: string; sourceNodeId?: string; ambiguities?: string[] }> {
  const actionLabels = new Set((section.semantic?.actionLabels ?? []).map(normalizeTextValue));
  return (section.semantic?.components ?? [])
    .filter((component) => component.label && component.label.trim().length > 0)
    .filter((component) => component.confidence !== 'low')
    .filter((component) => actionLabels.has(normalizeTextValue(component.label ?? '')) || component.kind.endsWith('-action'))
    .map((component) => ({
      id: component.id,
      text: component.label ?? '',
      sourceNodeId: component.sourceNodeId ?? component.provenance?.sourceNodeId,
      ambiguities: component.ambiguities,
    }));
}

function supportedTextFactCount(section: TextActionSemanticSectionLike): number {
  return supportedTextFacts(section).length;
}

function supportedActionFactCount(section: TextActionSemanticSectionLike): number {
  return supportedActionFacts(section).length;
}

function matchingNestedContent(
  section: TextActionSemanticSectionLike,
  sourceNodeId: string | undefined,
  text: string
): TextActionSemanticSectionLike['nestedContent'][number] | undefined {
  const normalizedText = normalizeTextValue(text);
  return (section.nestedContent ?? []).find((node) => (
    (sourceNodeId && (node.id === sourceNodeId || node.provenance?.sourceNodeId === sourceNodeId))
    || normalizeTextValue(node.text) === normalizedText
  ));
}

function simpleSupportedVisualStyle(visualStyle: NonNullable<TextActionSemanticSectionLike['sourceNode']>['visualStyle']): boolean {
  return Boolean(visualStyle?.backgroundColor)
    && !visualStyle.backgroundLayers?.length
    && !visualStyle.boxShadows?.length;
}

function unsupportedSemanticComponentLabels(
  section: TextActionSemanticSectionLike,
  textFacts: Array<{ text: string }>,
  actionFacts: Array<{ text: string }>
): string[] {
  const supportedLabels = new Set([...textFacts, ...actionFacts].map((fact) => normalizeTextValue(fact.text)));
  return (section.semantic?.components ?? [])
    .filter((component) => component.label && !supportedLabels.has(normalizeTextValue(component.label)))
    .map((component) => component.label as string);
}

function normalizeTextValue(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}
