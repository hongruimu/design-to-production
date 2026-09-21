import type {
  SemanticAssetKind,
  SemanticSectionFacts,
  SemanticUnclassifiedFinding,
} from './semantic-section-classification.ts';

export interface SemanticCoverageSummary {
  sections: {
    total: number;
    sourceBacked: number;
    degraded: number;
    unclassified: number;
    coverageRatio: number;
  };
  textDomReadiness: {
    ready: number;
    total: number;
    coverageRatio: number;
  };
  componentRecognition: {
    recognized: number;
    total: number;
    coverageRatio: number;
  };
  assets: {
    designAssets: number;
    iconOrVectorExports: number;
    contentImages: number;
    visualRegionFallbacks: number;
    fullPageRasterFallbacks: number;
    unclassified: number;
  };
  fallbackBudget: {
    fallbackBackedSections: number;
    totalSections: number;
    ratio: number;
    status: 'within-budget' | 'over-budget' | 'budget-not-established';
    baselineFallbackBackedSections?: number;
    baselineTotalSections?: number;
  };
  unclassified: Array<{
    nodeId: string;
    reason: string;
    severity: string;
  }>;
}

export interface SemanticCoverageSectionLike {
  id: string;
  text?: unknown[];
  images?: unknown[];
  buttons?: unknown[];
  nestedContent?: unknown[];
  visualRegionFallbacks?: unknown[];
  assets?: unknown[];
  semantic?: SemanticSectionFacts;
}

export interface SummarizeSemanticCoverageOptions {
  fallbackBudgetRatio?: number;
  baselineFallbackBackedSections?: number;
  baselineTotalSections?: number;
}

export function summarizeSemanticCoverage(
  sections: SemanticCoverageSectionLike[],
  options: SummarizeSemanticCoverageOptions = {}
): SemanticCoverageSummary {
  const totalSections = sections.length;
  const sourceBackedSections = sections.filter((section) => section.semantic?.status === 'source-backed').length;
  const fallbackBackedSections = sections.filter((section) => (
    section.semantic?.status === 'degraded-visual-fallback'
    || (section.visualRegionFallbacks?.length ?? 0) > 0
  )).length;
  const unclassifiedSections = Math.max(0, totalSections - sourceBackedSections - fallbackBackedSections);
  const textTotal = sections.reduce((count, section) => count + semanticTextDenominator(section), 0);
  const textReady = sections.reduce((count, section) => count + (section.semantic?.textHierarchy.length ?? 0), 0);
  const componentTotal = sections.reduce((count, section) => count + semanticComponentDenominator(section), 0);
  const recognizedComponents = sections.reduce((count, section) => count + (section.semantic?.components.length ?? 0), 0);
  const assetCounts = summarizeAssetKinds(sections);
  const unclassified = sections.flatMap((section) => semanticUnclassifiedFindings(section));
  const fallbackRatio = ratio(fallbackBackedSections, totalSections);

  return {
    sections: {
      total: totalSections,
      sourceBacked: sourceBackedSections,
      degraded: fallbackBackedSections,
      unclassified: unclassifiedSections,
      coverageRatio: ratio(sourceBackedSections, totalSections),
    },
    textDomReadiness: {
      ready: textReady,
      total: textTotal,
      coverageRatio: ratio(textReady, textTotal),
    },
    componentRecognition: {
      recognized: recognizedComponents,
      total: componentTotal,
      coverageRatio: ratio(recognizedComponents, componentTotal),
    },
    assets: assetCounts,
    fallbackBudget: {
      fallbackBackedSections,
      totalSections,
      ratio: fallbackRatio,
      status: fallbackBudgetStatus(fallbackRatio, options.fallbackBudgetRatio),
      ...(options.baselineFallbackBackedSections === undefined ? {} : {
        baselineFallbackBackedSections: options.baselineFallbackBackedSections,
      }),
      ...(options.baselineTotalSections === undefined ? {} : {
        baselineTotalSections: options.baselineTotalSections,
      }),
    },
    unclassified,
  };
}

function semanticComponentDenominator(section: SemanticCoverageSectionLike): number {
  const sourceCandidateCount = (section.text?.length ?? 0)
    + (section.images?.length ?? 0)
    + (section.buttons?.length ?? 0)
    + (section.nestedContent?.length ?? 0)
    + (section.assets?.length ?? 0);
  return Math.max(sourceCandidateCount, section.semantic?.components.length ?? 0);
}

function semanticTextDenominator(section: SemanticCoverageSectionLike): number {
  const sourceTextCount = (section.text?.length ?? 0)
    + (section.nestedContent?.length ?? 0);
  return Math.max(sourceTextCount, section.semantic?.textHierarchy.length ?? 0);
}

function summarizeAssetKinds(sections: SemanticCoverageSectionLike[]): SemanticCoverageSummary['assets'] {
  const counts: SemanticCoverageSummary['assets'] = {
    designAssets: 0,
    iconOrVectorExports: 0,
    contentImages: 0,
    visualRegionFallbacks: 0,
    fullPageRasterFallbacks: 0,
    unclassified: 0,
  };

  for (const section of sections) {
    for (const asset of section.semantic?.assetClassifications ?? []) {
      incrementAssetKind(counts, asset.kind);
    }

    counts.visualRegionFallbacks += section.visualRegionFallbacks?.length ?? 0;
  }

  return counts;
}

function incrementAssetKind(counts: SemanticCoverageSummary['assets'], kind: SemanticAssetKind): void {
  if (kind === 'design-asset') counts.designAssets += 1;
  else if (kind === 'icon-or-vector-export') counts.iconOrVectorExports += 1;
  else if (kind === 'content-image') counts.contentImages += 1;
  else if (kind === 'visual-region-fallback') counts.visualRegionFallbacks += 1;
  else if (kind === 'full-page-raster-fallback') counts.fullPageRasterFallbacks += 1;
  else counts.unclassified += 1;
}

function semanticUnclassifiedFindings(section: SemanticCoverageSectionLike): SemanticCoverageSummary['unclassified'] {
  if (section.semantic) {
    return section.semantic.unclassified.map(normalizeUnclassifiedFinding);
  }

  return [{
    nodeId: section.id,
    reason: 'semantic section facts missing',
    severity: 'blocks-semantic-coverage',
  }];
}

function normalizeUnclassifiedFinding(finding: SemanticUnclassifiedFinding): SemanticCoverageSummary['unclassified'][number] {
  return {
    nodeId: finding.nodeId,
    reason: finding.reason,
    severity: finding.severity,
  };
}

function fallbackBudgetStatus(
  fallbackRatio: number,
  fallbackBudgetRatio: number | undefined
): SemanticCoverageSummary['fallbackBudget']['status'] {
  if (fallbackBudgetRatio === undefined) return 'budget-not-established';

  return fallbackRatio <= fallbackBudgetRatio ? 'within-budget' : 'over-budget';
}

function ratio(numerator: number, denominator: number): number {
  if (denominator === 0) return 0;

  return Number((numerator / denominator).toFixed(4));
}
