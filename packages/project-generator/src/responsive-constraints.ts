export interface ResponsiveSourceBoundsLike {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ResponsiveSectionLike {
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
    bounds?: ResponsiveSourceBoundsLike;
  };
  text: Array<{ sourceBounds?: ResponsiveSourceBoundsLike }>;
  buttons: Array<{ sourceBounds?: ResponsiveSourceBoundsLike }>;
  assets?: Array<{ sourceBounds?: ResponsiveSourceBoundsLike }>;
}

export interface ResponsiveConstraintsFinding {
  code: 'responsive-applied' | 'responsive-not-applied' | 'responsive-unsupported' | 'responsive-unclassified';
  stage: 'project-generator';
  category: 'Responsive behavior' | 'Geometry and constraints' | 'unclassified';
  candidateCapability: 'Responsive Constraints';
  severity: 'info' | 'degraded';
  sectionId?: string;
  message: string;
}

export interface ResponsiveConstraintsReport {
  capability: 'Responsive Constraints';
  applied: boolean;
  breakpointPx: number;
  findings: ResponsiveConstraintsFinding[];
}

export interface CompileResponsiveConstraintsInput {
  page: {
    width: number;
    height: number;
  };
  sections: ResponsiveSectionLike[];
  usePageCoordinates: boolean;
}

const responsiveBreakpointPx = 900;

export function compileResponsiveConstraints(input: CompileResponsiveConstraintsInput): ResponsiveConstraintsReport {
  const findings: ResponsiveConstraintsFinding[] = [];
  const boundedSections = input.sections.filter((section) => Boolean(section.sourceNode?.bounds));

  if (!input.usePageCoordinates) {
    findings.push({
      code: 'responsive-not-applied',
      stage: 'project-generator',
      category: 'Responsive behavior',
      candidateCapability: 'Responsive Constraints',
      severity: 'info',
      message: 'Responsive Constraints did not apply because the Design IR does not use page-coordinate section bounds.',
    });

    return createResponsiveConstraintsReport(false, findings);
  }

  if (input.page.width <= 0 || input.page.height <= 0 || boundedSections.length === 0) {
    findings.push({
      code: 'responsive-unsupported',
      stage: 'project-generator',
      category: 'unclassified',
      candidateCapability: 'Responsive Constraints',
      severity: 'degraded',
      message: 'Responsive Constraints could not apply because page or section bounds are missing or invalid.',
    });

    return createResponsiveConstraintsReport(false, findings);
  }

  if (input.page.width <= responsiveBreakpointPx) {
    findings.push({
      code: 'responsive-not-applied',
      stage: 'project-generator',
      category: 'Responsive behavior',
      candidateCapability: 'Responsive Constraints',
      severity: 'info',
      message: `Responsive Constraints did not apply because the source page width ${input.page.width}px is already at or below the ${responsiveBreakpointPx}px responsive breakpoint.`,
    });

    return createResponsiveConstraintsReport(false, findings);
  }

  for (const section of boundedSections) {
    const visibleAmbiguities = section.layout.ambiguities.filter(isResponsiveRelevantAmbiguity);
    if (visibleAmbiguities.length > 0) {
      findings.push({
        code: 'responsive-unclassified',
        stage: 'project-generator',
        category: 'unclassified',
        candidateCapability: 'Responsive Constraints',
        severity: 'degraded',
        sectionId: section.id,
        message: `Responsive behavior remains unclassified for section '${section.id}' because layout ambiguity is unresolved: ${visibleAmbiguities.join('; ')}.`,
      });
    }
  }

  findings.push({
    code: 'responsive-applied',
    stage: 'project-generator',
    category: 'Responsive behavior',
    candidateCapability: 'Responsive Constraints',
    severity: 'info',
    message: `Responsive Constraints applied to ${boundedSections.length} bounded section${boundedSections.length === 1 ? '' : 's'} using explicit page and source bounds.`,
  });

  return createResponsiveConstraintsReport(true, findings);
}

function createResponsiveConstraintsReport(
  applied: boolean,
  findings: ResponsiveConstraintsFinding[]
): ResponsiveConstraintsReport {
  return {
    capability: 'Responsive Constraints',
    applied,
    breakpointPx: responsiveBreakpointPx,
    findings,
  };
}

function isResponsiveRelevantAmbiguity(ambiguity: string): boolean {
  return !/^Figma node asset export failed for /.test(ambiguity);
}
