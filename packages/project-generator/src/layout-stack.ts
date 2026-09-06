export interface LayoutStackSourceBoundsLike {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LayoutStackSectionLike {
  id: string;
  name: string;
  kind?: string;
  layout: {
    intent: string;
    direction?: string;
    alignment?: string;
    gap?: number;
    ambiguities: string[];
  };
  sourceNode?: {
    bounds?: LayoutStackSourceBoundsLike;
  };
  text: Array<{ sourceBounds?: LayoutStackSourceBoundsLike }>;
  buttons: Array<{ sourceBounds?: LayoutStackSourceBoundsLike }>;
  assets?: Array<{ sourceBounds?: LayoutStackSourceBoundsLike }>;
}

export interface LayoutStackAppliedSection {
  sectionId: string;
  sectionKind: string;
  pattern: 'repeated-card-grid';
  evidence: string[];
}

export interface LayoutStackUnsupportedSection {
  sectionId: string;
  sectionKind: string | null;
  reason: 'missing-bounds' | 'unsupported-kind' | 'ambiguous-layout' | 'insufficient-repetition';
  message: string;
}

export interface LayoutStackFinding {
  code: 'layout-stack-applied' | 'layout-stack-not-applied' | 'layout-stack-unsupported' | 'layout-stack-unclassified';
  stage: 'project-generator';
  category: 'Layout Stack / Repeated Section Composition' | 'unclassified';
  candidateCapability: 'Layout Stack / Repeated Section Composition';
  severity: 'info' | 'degraded';
  sectionId?: string;
  message: string;
}

export interface LayoutStackReport {
  capability: 'Layout Stack / Repeated Section Composition';
  applied: boolean;
  appliedSections: LayoutStackAppliedSection[];
  unsupportedSections: LayoutStackUnsupportedSection[];
  findings: LayoutStackFinding[];
}

export interface CompileLayoutStackInput {
  sections: LayoutStackSectionLike[];
  usePageCoordinates: boolean;
}

const supportedRepeatedSectionKinds = new Set(['pricing', 'feature-section', 'testimonial']);

export function compileLayoutStack(input: CompileLayoutStackInput): LayoutStackReport {
  const appliedSections: LayoutStackAppliedSection[] = [];
  const unsupportedSections: LayoutStackUnsupportedSection[] = [];
  const findings: LayoutStackFinding[] = [];

  if (!input.usePageCoordinates) {
    findings.push({
      code: 'layout-stack-not-applied',
      stage: 'project-generator',
      category: 'Layout Stack / Repeated Section Composition',
      candidateCapability: 'Layout Stack / Repeated Section Composition',
      severity: 'info',
      message: 'Layout Stack did not apply because the Design IR does not use page-coordinate section bounds.',
    });

    return createLayoutStackReport(appliedSections, unsupportedSections, findings);
  }

  for (const section of input.sections) {
    const sectionKind = section.kind ?? null;
    const support = classifySectionSupport(section);

    if (support.supported) {
      appliedSections.push({
        sectionId: section.id,
        sectionKind: section.kind ?? 'unknown',
        pattern: 'repeated-card-grid',
        evidence: support.evidence,
      });
      continue;
    }

    if (section.sourceNode?.bounds) {
      unsupportedSections.push({
        sectionId: section.id,
        sectionKind,
        reason: support.reason,
        message: support.message,
      });
    }
  }

  if (appliedSections.length === 0) {
    findings.push({
      code: 'layout-stack-not-applied',
      stage: 'project-generator',
      category: 'Layout Stack / Repeated Section Composition',
      candidateCapability: 'Layout Stack / Repeated Section Composition',
      severity: 'info',
      message: 'Layout Stack did not apply because no bounded repeated/card-grid sections satisfied the first-slice predicate.',
    });
  } else {
    findings.push({
      code: 'layout-stack-applied',
      stage: 'project-generator',
      category: 'Layout Stack / Repeated Section Composition',
      candidateCapability: 'Layout Stack / Repeated Section Composition',
      severity: 'info',
      message: `Layout Stack applied to ${appliedSections.length} repeated section${appliedSections.length === 1 ? '' : 's'} using explicit Design IR section and child bounds.`,
    });
  }

  for (const section of unsupportedSections.filter((section) => section.reason === 'ambiguous-layout')) {
    findings.push({
      code: 'layout-stack-unclassified',
      stage: 'project-generator',
      category: 'unclassified',
      candidateCapability: 'Layout Stack / Repeated Section Composition',
      severity: 'degraded',
      sectionId: section.sectionId,
      message: section.message,
    });
  }

  return createLayoutStackReport(appliedSections, unsupportedSections, findings);
}

export function layoutStackAppliesToSection(
  report: LayoutStackReport,
  sectionId: string
): boolean {
  return report.appliedSections.some((section) => section.sectionId === sectionId);
}

function classifySectionSupport(section: LayoutStackSectionLike):
  | { supported: true; evidence: string[] }
  | { supported: false; reason: LayoutStackUnsupportedSection['reason']; message: string } {
  if (!section.sourceNode?.bounds) {
    return {
      supported: false,
      reason: 'missing-bounds',
      message: `Layout Stack could not evaluate section '${section.id}' because source bounds are missing.`,
    };
  }

  if (section.layout.ambiguities.length > 0) {
    return {
      supported: false,
      reason: 'ambiguous-layout',
      message: `Layout Stack remains unclassified for section '${section.id}' because layout ambiguity is unresolved: ${section.layout.ambiguities.join('; ')}.`,
    };
  }

  if (!supportedRepeatedSectionKinds.has(section.kind ?? '')) {
    return {
      supported: false,
      reason: 'unsupported-kind',
      message: `Layout Stack first slice does not support section kind '${section.kind ?? 'unknown'}'.`,
    };
  }

  const boundedChildren = countBoundedChildren(section);
  const repeatedSignals = countRepeatedSignals(section);

  if (boundedChildren < 4 || repeatedSignals < 2) {
    return {
      supported: false,
      reason: 'insufficient-repetition',
      message: `Layout Stack did not apply to section '${section.id}' because repeated child bounds were insufficient.`,
    };
  }

  return {
    supported: true,
    evidence: [
      `section-kind:${section.kind}`,
      `layout-intent:${section.layout.intent}`,
      `bounded-children:${boundedChildren}`,
      `repeated-signals:${repeatedSignals}`,
    ],
  };
}

function countBoundedChildren(section: LayoutStackSectionLike): number {
  return [
    ...section.text,
    ...section.buttons,
    ...(section.assets ?? []),
  ].filter((child) => Boolean(child.sourceBounds)).length;
}

function countRepeatedSignals(section: LayoutStackSectionLike): number {
  const boundedButtons = section.buttons.filter((button) => button.sourceBounds).length;
  const boundedAssets = (section.assets ?? []).filter((asset) => asset.sourceBounds).length;
  const boundedText = section.text.filter((text) => text.sourceBounds).length;

  return Math.max(boundedButtons, boundedAssets, Math.floor(boundedText / 2));
}

function createLayoutStackReport(
  appliedSections: LayoutStackAppliedSection[],
  unsupportedSections: LayoutStackUnsupportedSection[],
  findings: LayoutStackFinding[]
): LayoutStackReport {
  return {
    capability: 'Layout Stack / Repeated Section Composition',
    applied: appliedSections.length > 0,
    appliedSections,
    unsupportedSections,
    findings,
  };
}
