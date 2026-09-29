export type SourceEvidenceFamily = 'header' | 'footer' | 'hero' | 'feature' | 'cta' | 'faq' | 'repeated-content' | 'other';

export type SourceEvidenceRecoveryStatus =
  | 'source-backed'
  | 'component-property-backed'
  | 'shallow-instance'
  | 'empty-container'
  | 'unclassified';

export type SourceEvidenceRecoveryState =
  | 'recovered'
  | 'partially-recovered'
  | 'provider-blocked'
  | 'still-unavailable'
  | 'unclassified';

export interface SourceEvidenceNodeLike {
  id?: string;
  name?: string;
  type?: string;
  characters?: string;
  componentId?: string;
  componentProperties?: Record<string, {
    type?: string;
    value?: unknown;
  }>;
  fills?: Array<{
    type?: string;
    visible?: boolean;
    imageRef?: string;
  }>;
  children?: SourceEvidenceNodeLike[];
}

export interface SourceEvidenceRecoverySummary {
  family: SourceEvidenceFamily;
  status: SourceEvidenceRecoveryStatus;
  recoveryState: SourceEvidenceRecoveryState;
  confidence: 'high' | 'medium' | 'blocked';
  directChildCount: number;
  descendantCount: number;
  textDescendantCount: number;
  componentDescendantCount: number;
  instanceDescendantCount: number;
  componentPropertyCount: number;
  componentPropertyTextCount: number;
  imageFillCount: number;
  vectorLikeCount: number;
  hasComponentReference: boolean;
  evidenceKinds: string[];
  blockerReason?: string;
}

export interface SourceEvidenceRecoveryFinding {
  nodeId: string;
  nodeName: string;
  family: SourceEvidenceFamily;
  status: SourceEvidenceRecoveryStatus;
  recoveryState: SourceEvidenceRecoveryState;
  reason: string;
}

export interface SourceEvidenceCoverageSummary {
  totalSections: number;
  childBearingSections: number;
  componentPropertyBackedSections: number;
  shallowInstanceSections: number;
  emptyContainerSections: number;
  textBackedSections: number;
  assetBackedSections: number;
  componentReferencedSections: number;
  families: Array<{
    family: SourceEvidenceFamily;
    total: number;
    sourceBacked: number;
    componentPropertyBacked: number;
    shallowInstance: number;
    emptyContainer: number;
    unclassified: number;
    nodeIds: string[];
    blockerReasons: string[];
  }>;
  findings: SourceEvidenceRecoveryFinding[];
}

export function summarizeSourceEvidenceNode(node: SourceEvidenceNodeLike | undefined): SourceEvidenceRecoverySummary {
  if (!node) {
    return blockedSummary('other', 'Source node is missing.');
  }

  const descendants = flattenDescendants(node);
  const directChildCount = node.children?.length ?? 0;
  const componentProperties = Object.values(node.componentProperties ?? {});
  const componentPropertyTextCount = componentProperties.filter((property) => (
    property.type === 'TEXT'
    && typeof property.value === 'string'
    && property.value.trim().length > 0
  )).length;
  const textDescendantCount = descendants.filter((descendant) => (
    descendant.type === 'TEXT'
    && typeof descendant.characters === 'string'
    && descendant.characters.trim().length > 0
  )).length;
  const componentDescendantCount = descendants.filter((descendant) => Boolean(descendant.componentId)).length;
  const instanceDescendantCount = descendants.filter((descendant) => descendant.type === 'INSTANCE').length;
  const imageFillCount = descendants.filter(hasImageFill).length + (hasImageFill(node) ? 1 : 0);
  const vectorLikeCount = descendants.filter(isVectorLike).length + (isVectorLike(node) ? 1 : 0);
  const hasComponentReference = Boolean(node.componentId);
  const family = classifySourceEvidenceFamily(node);
  const evidenceKinds = uniqueStrings([
    directChildCount > 0 ? 'children' : '',
    textDescendantCount > 0 ? 'text-descendants' : '',
    componentDescendantCount > 0 ? 'component-descendants' : '',
    componentPropertyTextCount > 0 ? 'component-property-text' : '',
    imageFillCount > 0 ? 'image-fills' : '',
    vectorLikeCount > 0 ? 'vector-like' : '',
    hasComponentReference ? 'component-reference' : '',
  ].filter(Boolean));

  const hasSourceBackedFacts = textDescendantCount > 0 || componentDescendantCount > 0 || imageFillCount > 0;
  const status: SourceEvidenceRecoveryStatus = hasSourceBackedFacts
    ? 'source-backed'
    : componentPropertyTextCount > 0
      ? 'component-property-backed'
      : hasComponentReference || node.type === 'INSTANCE'
        ? 'shallow-instance'
        : directChildCount === 0
          ? 'empty-container'
          : 'unclassified';
  const blockerReason = blockerReasonForStatus(status, node);

  return {
    family,
    status,
    recoveryState: recoveryStateForStatus(status),
    confidence: status === 'source-backed' ? 'high' : status === 'component-property-backed' ? 'medium' : 'blocked',
    directChildCount,
    descendantCount: descendants.length,
    textDescendantCount,
    componentDescendantCount,
    instanceDescendantCount,
    componentPropertyCount: componentProperties.length,
    componentPropertyTextCount,
    imageFillCount,
    vectorLikeCount,
    hasComponentReference,
    evidenceKinds,
    ...(blockerReason ? { blockerReason } : {}),
  };
}

export function summarizeSourceEvidenceCoverage(sections: Array<{
  id: string;
  name: string;
  kind?: string;
  sourceNode?: SourceEvidenceNodeLike;
}>): SourceEvidenceCoverageSummary {
  const summaries = sections.map((section) => ({
    section,
    summary: summarizeSourceEvidenceNode(section.sourceNode),
  }));
  const familyNames: SourceEvidenceFamily[] = ['header', 'footer', 'hero', 'feature', 'cta', 'faq', 'repeated-content', 'other'];

  return {
    totalSections: summaries.length,
    childBearingSections: summaries.filter(({ summary }) => summary.directChildCount > 0).length,
    componentPropertyBackedSections: summaries.filter(({ summary }) => summary.status === 'component-property-backed').length,
    shallowInstanceSections: summaries.filter(({ summary }) => summary.status === 'shallow-instance').length,
    emptyContainerSections: summaries.filter(({ summary }) => summary.status === 'empty-container').length,
    textBackedSections: summaries.filter(({ summary }) => summary.textDescendantCount > 0 || summary.componentPropertyTextCount > 0).length,
    assetBackedSections: summaries.filter(({ summary }) => summary.imageFillCount > 0 || summary.vectorLikeCount > 0).length,
    componentReferencedSections: summaries.filter(({ summary }) => summary.hasComponentReference || summary.componentDescendantCount > 0).length,
    families: familyNames.map((family) => {
      const familySummaries = summaries.filter(({ summary }) => summary.family === family);

      return {
        family,
        total: familySummaries.length,
        sourceBacked: familySummaries.filter(({ summary }) => summary.status === 'source-backed').length,
        componentPropertyBacked: familySummaries.filter(({ summary }) => summary.status === 'component-property-backed').length,
        shallowInstance: familySummaries.filter(({ summary }) => summary.status === 'shallow-instance').length,
        emptyContainer: familySummaries.filter(({ summary }) => summary.status === 'empty-container').length,
        unclassified: familySummaries.filter(({ summary }) => summary.status === 'unclassified').length,
        nodeIds: familySummaries.map(({ section }) => section.sourceNode?.id ?? section.id),
        blockerReasons: uniqueStrings(familySummaries.map(({ summary }) => summary.blockerReason).filter(isString)),
      };
    }).filter((family) => family.total > 0),
    findings: summaries
      .filter(({ summary }) => summary.confidence === 'blocked')
      .map(({ section, summary }) => ({
        nodeId: section.sourceNode?.id ?? section.id,
        nodeName: section.sourceNode?.name ?? section.name,
        family: summary.family,
        status: summary.status,
        recoveryState: summary.recoveryState,
        reason: summary.blockerReason ?? 'Source evidence recovery status remains unclassified.',
      })),
  };
}

export function classifySourceEvidenceFamily(node: SourceEvidenceNodeLike | undefined): SourceEvidenceFamily {
  const value = `${node?.name ?? ''} ${node?.type ?? ''}`.toLowerCase();

  if (/top navigation|nav|header/.test(value)) return 'header';
  if (/footer/.test(value)) return 'footer';
  if (/hero/.test(value)) return 'hero';
  if (/faq/.test(value)) return 'faq';
  if (/cta|call to action/.test(value)) return 'cta';
  if (/feature|stats|trust|values|sdk|logic|grid|editorial|main section/.test(value)) return 'feature';
  if (/announcement|cookie|banner|card|list|repeated/.test(value)) return 'repeated-content';
  return 'other';
}

function blockedSummary(family: SourceEvidenceFamily, blockerReason: string): SourceEvidenceRecoverySummary {
  return {
    family,
    status: 'unclassified',
    recoveryState: 'unclassified',
    confidence: 'blocked',
    directChildCount: 0,
    descendantCount: 0,
    textDescendantCount: 0,
    componentDescendantCount: 0,
    instanceDescendantCount: 0,
    componentPropertyCount: 0,
    componentPropertyTextCount: 0,
    imageFillCount: 0,
    vectorLikeCount: 0,
    hasComponentReference: false,
    evidenceKinds: [],
    blockerReason,
  };
}

function recoveryStateForStatus(status: SourceEvidenceRecoveryStatus): SourceEvidenceRecoveryState {
  if (status === 'source-backed') return 'recovered';
  if (status === 'component-property-backed') return 'partially-recovered';
  if (status === 'shallow-instance') return 'provider-blocked';
  if (status === 'empty-container') return 'still-unavailable';
  return 'unclassified';
}

function blockerReasonForStatus(status: SourceEvidenceRecoveryStatus, node: SourceEvidenceNodeLike): string | undefined {
  if (status === 'shallow-instance') {
    return `Figma ${node.type ?? 'node'} has component reference but lacks source-backed descendants or text component properties.`;
  }

  if (status === 'empty-container') {
    return `Figma ${node.type ?? 'node'} has no children, component text properties, or source-backed descendants.`;
  }

  if (status === 'unclassified') {
    return `Figma ${node.type ?? 'node'} has children but no recognized text, component, or asset evidence.`;
  }

  return undefined;
}

function flattenDescendants(node: SourceEvidenceNodeLike): SourceEvidenceNodeLike[] {
  return (node.children ?? []).flatMap((child) => [child, ...flattenDescendants(child)]);
}

function hasImageFill(node: SourceEvidenceNodeLike): boolean {
  return (node.fills ?? []).some((fill) => fill.visible !== false && fill.type === 'IMAGE' && Boolean(fill.imageRef));
}

function isVectorLike(node: SourceEvidenceNodeLike): boolean {
  return /vector|boolean_operation|star|polygon|line|ellipse|icon|illustration|svg/i.test(`${node.type ?? ''} ${node.name ?? ''}`);
}

function uniqueStrings(values: string[]): string[] {
  return [...new Set(values)];
}

function isString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}
