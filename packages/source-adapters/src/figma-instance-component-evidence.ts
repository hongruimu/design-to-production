export type FigmaInstanceComponentEvidenceStatus =
  | 'source-backed'
  | 'component-property-backed'
  | 'shallow-instance'
  | 'empty-container'
  | 'unclassified';

export type FigmaInstanceComponentRecoveryState =
  | 'recovered'
  | 'partially-recovered'
  | 'provider-blocked'
  | 'still-unavailable'
  | 'unclassified';

export interface FigmaEvidenceNodeLike {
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
  children?: FigmaEvidenceNodeLike[];
}

export interface FigmaInstanceComponentNodeEvidence {
  nodeId: string;
  name: string;
  type: string;
  status: FigmaInstanceComponentEvidenceStatus;
  recoveryState: FigmaInstanceComponentRecoveryState;
  componentId?: string;
  directChildCount: number;
  descendantCount: number;
  textDescendantCount: number;
  componentDescendantCount: number;
  componentPropertyCount: number;
  componentPropertyTextCount: number;
  imageFillCount: number;
  blockerReason?: string;
}

export interface FigmaInstanceComponentSourceEvidenceSummary {
  schemaVersion: 'source-adapters.figma-instance-component-evidence.v0';
  rootNodeCount: number;
  inspectedNodeCount: number;
  sourceBackedNodeCount: number;
  componentPropertyBackedNodeCount: number;
  shallowInstanceNodeCount: number;
  emptyContainerNodeCount: number;
  unclassifiedNodeCount: number;
  componentReferenceCount: number;
  textDescendantNodeCount: number;
  imageFillNodeCount: number;
  blockedNodes: FigmaInstanceComponentNodeEvidence[];
  nodes: FigmaInstanceComponentNodeEvidence[];
}

export function summarizeFigmaInstanceComponentSourceEvidence(
  nodeTree: unknown,
  options: { includeNodeIds?: string[] } = {}
): FigmaInstanceComponentSourceEvidenceSummary {
  const includeNodeIds = new Set((options.includeNodeIds ?? []).map(normalizeNodeId));
  const rootNodes = Object.values(readRecord(nodeTree)?.nodes ?? {})
    .map((entry) => readRecord(entry)?.document)
    .filter(isNodeLike);
  const nodes = rootNodes
    .flatMap((rootNode) => flattenNodes(rootNode))
    .filter((node) => includeNodeIds.size === 0 || includeNodeIds.has(normalizeNodeId(node.id ?? '')))
    .map(summarizeNode);

  return {
    schemaVersion: 'source-adapters.figma-instance-component-evidence.v0',
    rootNodeCount: rootNodes.length,
    inspectedNodeCount: nodes.length,
    sourceBackedNodeCount: nodes.filter((node) => node.status === 'source-backed').length,
    componentPropertyBackedNodeCount: nodes.filter((node) => node.status === 'component-property-backed').length,
    shallowInstanceNodeCount: nodes.filter((node) => node.status === 'shallow-instance').length,
    emptyContainerNodeCount: nodes.filter((node) => node.status === 'empty-container').length,
    unclassifiedNodeCount: nodes.filter((node) => node.status === 'unclassified').length,
    componentReferenceCount: nodes.filter((node) => Boolean(node.componentId)).length,
    textDescendantNodeCount: nodes.filter((node) => node.textDescendantCount > 0 || node.componentPropertyTextCount > 0).length,
    imageFillNodeCount: nodes.filter((node) => node.imageFillCount > 0).length,
    blockedNodes: nodes.filter((node) => node.blockerReason),
    nodes,
  };
}

function summarizeNode(node: FigmaEvidenceNodeLike): FigmaInstanceComponentNodeEvidence {
  const descendants = flattenNodes(node).slice(1);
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
  const imageFillCount = flattenNodes(node).filter(hasImageFill).length;
  const status = textDescendantCount > 0 || componentDescendantCount > 0 || imageFillCount > 0
    ? 'source-backed'
    : componentPropertyTextCount > 0
      ? 'component-property-backed'
      : node.componentId || node.type === 'INSTANCE'
        ? 'shallow-instance'
        : (node.children?.length ?? 0) === 0
          ? 'empty-container'
          : 'unclassified';

  return {
    nodeId: normalizeNodeId(node.id ?? 'unknown-node'),
    name: node.name ?? node.id ?? 'Unnamed node',
    type: node.type ?? 'UNKNOWN',
    status,
    recoveryState: recoveryStateForStatus(status),
    ...(node.componentId ? { componentId: node.componentId } : {}),
    directChildCount: node.children?.length ?? 0,
    descendantCount: descendants.length,
    textDescendantCount,
    componentDescendantCount,
    componentPropertyCount: componentProperties.length,
    componentPropertyTextCount,
    imageFillCount,
    ...(blockedReason(status, node) ? { blockerReason: blockedReason(status, node) } : {}),
  };
}

function recoveryStateForStatus(status: FigmaInstanceComponentEvidenceStatus): FigmaInstanceComponentRecoveryState {
  if (status === 'source-backed') return 'recovered';
  if (status === 'component-property-backed') return 'partially-recovered';
  if (status === 'shallow-instance') return 'provider-blocked';
  if (status === 'empty-container') return 'still-unavailable';
  return 'unclassified';
}

function blockedReason(status: FigmaInstanceComponentEvidenceStatus, node: FigmaEvidenceNodeLike): string | undefined {
  if (status === 'shallow-instance') {
    return `Figma ${node.type ?? 'node'} has a component reference but no provider-returned source-backed descendants or text component properties.`;
  }
  if (status === 'empty-container') {
    return `Figma ${node.type ?? 'node'} is an empty container in the provider artifact.`;
  }
  if (status === 'unclassified') {
    return `Figma ${node.type ?? 'node'} has children but no recognized text, component, or asset evidence.`;
  }
  return undefined;
}

function flattenNodes(node: FigmaEvidenceNodeLike): FigmaEvidenceNodeLike[] {
  return [node, ...(node.children ?? []).flatMap(flattenNodes)];
}

function hasImageFill(node: FigmaEvidenceNodeLike): boolean {
  return (node.fills ?? []).some((fill) => fill.visible !== false && fill.type === 'IMAGE' && Boolean(fill.imageRef));
}

function readRecord(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
}

function isNodeLike(value: unknown): value is FigmaEvidenceNodeLike {
  return Boolean(readRecord(value));
}

function normalizeNodeId(nodeId: string): string {
  return nodeId.replace(/-/g, ':');
}
