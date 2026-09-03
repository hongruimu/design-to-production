import { cssFontStack, quoteStyleString, roundCssNumber } from './typography-css.ts';

export interface TypographySource {
  fontFamily?: string;
  fallbackFamilies?: string[];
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
}

export interface SourceBoundsLike {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FontAvailability {
  defaultFamily: string;
  sourceFontKeys: Set<string>;
  bundledInterWeights: Set<number>;
}

export interface TypographyFinding {
  code: 'font-unavailable' | 'typography-ambiguous' | 'typography-missing';
  stage: 'project-generator';
  category: 'Typography and text layout' | 'unclassified';
  candidateCapability: 'Font Metrics and Fallback';
  severity: 'degraded';
  message: string;
}

export interface TypographyReport {
  capability: 'Font Metrics and Fallback';
  findings: TypographyFinding[];
}

export interface CompileTypographyStyleInput {
  typography?: TypographySource;
  sourceBounds?: SourceBoundsLike;
  fontAvailability: FontAvailability;
}

export interface CompiledTypographyStyle {
  styleEntries: string[];
  hasStableFont: boolean;
  report: TypographyReport;
}

export function compileTypographyStyle(input: CompileTypographyStyleInput): CompiledTypographyStyle {
  const findings: TypographyFinding[] = [];
  const typography = input.typography;

  if (!typography) {
    findings.push({
      code: 'typography-missing',
      stage: 'project-generator',
      category: 'unclassified',
      candidateCapability: 'Font Metrics and Fallback',
      severity: 'degraded',
      message: 'Typography facts are missing; generated output preserves legacy fallback behavior without inferring hidden text metrics.',
    });

    return {
      styleEntries: [],
      hasStableFont: false,
      report: createTypographyReport(findings),
    };
  }

  const family = typography.fontFamily ?? input.fontAvailability.defaultFamily;
  const fallbackFamilies = typography.fallbackFamilies ?? ['Inter', 'system-ui', 'sans-serif'];
  const hasStableFont = hasReproducibleFont(typography, input.fontAvailability);

  if (typography.fontFamily && !hasStableFont) {
    findings.push({
      code: 'font-unavailable',
      stage: 'project-generator',
      category: 'Typography and text layout',
      candidateCapability: 'Font Metrics and Fallback',
      severity: 'degraded',
      message: `Font family '${typography.fontFamily}' is not available; using fallback stack '${fallbackFamilies.join(', ')}'.`,
    });
  }

  if (typography.ambiguities && typography.ambiguities.length > 0) {
    findings.push({
      code: 'typography-ambiguous',
      stage: 'project-generator',
      category: 'unclassified',
      candidateCapability: 'Font Metrics and Fallback',
      severity: 'degraded',
      message: `Typography contains ambiguous facts: ${typography.ambiguities.join('; ')}.`,
    });
  }

  return {
    styleEntries: [
      ...(typography.fontFamily ? [`fontFamily: ${quoteStyleString(cssFontStack(family, fallbackFamilies))}`] : []),
      `fontSize: ${roundCssNumber(typography.fontSize)}`,
      `lineHeight: '${roundCssNumber(typography.lineHeight)}px'`,
      `fontWeight: ${roundCssNumber(typography.fontWeight)}`,
      ...(typography.fontStyle ? [`fontStyle: ${quoteStyleString(typography.fontStyle)}`] : []),
      ...(typeof typography.letterSpacing === 'number' ? [`letterSpacing: '${roundCssNumber(typography.letterSpacing)}px'`] : []),
      ...(typography.textAlign ? [`textAlign: ${quoteStyleString(typography.textAlign)}`] : []),
      ...(shouldApplyCenteredTextFallbackOffset(input.sourceBounds, typography, hasStableFont) ? [`transform: 'translateX(-3px)'`] : []),
    ],
    hasStableFont,
    report: createTypographyReport(findings),
  };
}

export function collectTypographyReport(
  textNodes: Array<{ typography?: TypographySource; sourceBounds?: SourceBoundsLike }>,
  fontAvailability: FontAvailability
): TypographyReport {
  return createTypographyReport(textNodes.flatMap((node) => (
    compileTypographyStyle({
      typography: node.typography,
      sourceBounds: node.sourceBounds,
      fontAvailability,
    }).report.findings
  )));
}

export function hasReproducibleFont(
  typography: TypographySource | undefined,
  availability: FontAvailability
): boolean {
  const family = typography?.fontFamily ?? availability.defaultFamily;
  const weight = normalizeFontWeight(typography?.fontWeight ?? 400);
  if (availability.sourceFontKeys.has(fontAvailabilityKey(family, weight))) {
    return true;
  }

  const normalizedFamily = family.trim().toLowerCase();
  return (normalizedFamily === 'inter' || normalizedFamily.startsWith('inter '))
    && availability.bundledInterWeights.has(weight);
}

export function fontAvailabilityKey(family: string, weight: number): string {
  return `${family.trim().toLowerCase()}:${normalizeFontWeight(weight)}`;
}

export function normalizeFontWeight(weight: number): number {
  return Math.min(900, Math.max(100, Math.round(weight / 100) * 100));
}

function shouldApplyCenteredTextFallbackOffset(
  sourceBounds: SourceBoundsLike | undefined,
  typography: TypographySource,
  hasStableFont: boolean
): boolean {
  return Boolean(sourceBounds && typography.textAlign === 'center' && !hasStableFont);
}

function createTypographyReport(findings: TypographyFinding[]): TypographyReport {
  return {
    capability: 'Font Metrics and Fallback',
    findings,
  };
}
