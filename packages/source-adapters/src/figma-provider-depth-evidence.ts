export type FigmaProviderDepthRecoveryMethod = 'component-definition' | 'direct-node-refresh';

export type FigmaProviderDepthStatus =
  | 'recovered'
  | 'partially-recovered'
  | 'provider-access-required'
  | 'provider-response-omitted-children'
  | 'component-definition-unavailable'
  | 'unsupported-component-evidence'
  | 'unrecoverable-source-gap'
  | 'unclassified';

export interface FigmaProviderDepthNodeEvidence {
  nodeId: string;
  name: string;
  type: string;
  recoveryMethod: FigmaProviderDepthRecoveryMethod;
  status: FigmaProviderDepthStatus;
  directChildCount: number;
  descendantCount: number;
  textDescendantCount: number;
  instanceDescendantCount: number;
  componentDescendantCount: number;
  componentPropertyCount: number;
  componentPropertyTextCount: number;
  imageFillCount: number;
  componentId?: string;
  blockerReason?: string;
}

export interface FigmaProviderDepthEvidenceSummary {
  schemaVersion: 'source-adapters.figma-provider-depth-evidence.v0';
  status: 'recovered' | 'blocked' | 'partial';
  componentDefinitions: {
    requested: number;
    recovered: number;
    blocked: number;
    nodes: FigmaProviderDepthNodeEvidence[];
  };
  directNodes: {
    requested: number;
    recovered: number;
    blocked: number;
    nodes: FigmaProviderDepthNodeEvidence[];
  };
  totals: {
    requested: number;
    recovered: number;
    blocked: number;
    textDescendantCount: number;
    descendantCount: number;
  };
  blockers: FigmaProviderDepthNodeEvidence[];
}

export function summarizeFigmaProviderDepthEvidence(input: {
  componentDefinitionResponse?: unknown;
  componentDefinitionNodeIds?: string[];
  directNodeResponse?: unknown;
  directNodeIds?: string[];
}): FigmaProviderDepthEvidenceSummary {
  const componentDefinitions = summarizeResponse({
    response: input.componentDefinitionResponse,
    requestedNodeIds: input.componentDefinitionNodeIds,
    recoveryMethod: 'component-definition',
  });
  const directNodes = summarizeResponse({
    response: input.directNodeResponse,
    requestedNodeIds: input.directNodeIds,
    recoveryMethod: 'direct-node-refresh',
  });
  const nodes = [...componentDefinitions.nodes, ...directNodes.nodes];
  const blockers = nodes.filter((node) => node.status !== 'recovered' && node.status !== 'partially-recovered');
  const recovered = nodes.length - blockers.length;

  return {
    schemaVersion: 'source-adapters.figma-provider-depth-evidence.v0',
    status: blockers.length === 0 ? 'recovered' : recovered > 0 ? 'partial' : 'blocked',
    componentDefinitions,
    directNodes,
    totals: {
      requested: componentDefinitions.requested + directNodes.requested,
      recovered,
      blocked: blockers.length,
      textDescendantCount: nodes.reduce((sum, node) => sum + node.textDescendantCount, 0),
      descendantCount: nodes.reduce((sum, node) => sum + node.descendantCount, 0),
    },
    blockers,
  };
}

function summarizeResponse(input: {
  response?: unknown;
  requestedNodeIds?: string[];
  recoveryMethod: FigmaProviderDepthRecoveryMethod;
}): { requested: number; recovered: number; blocked: number; nodes: FigmaProviderDepthNodeEvidence[] } {
  const requestedNodeIds = (input.requestedNodeIds ?? []).map(normalizeNodeId);
  const responseRecord = readRecord(input.response);
  const responseStatus = typeof responseRecord?.status === 'number' ? responseRecord.status : undefined;
  const responseError = typeof responseRecord?.err === 'string' ? responseRecord.err : undefined;

  if (responseStatus && responseStatus >= 400) {
    const nodes = requestedNodeIds.map((nodeId) => blockedNode({
      nodeId,
      recoveryMethod: input.recoveryMethod,
      status: responseStatus === 401 || responseStatus === 403 ? 'provider-access-required' : 'provider-response-omitted-children',
      reason: responseError ? `Provider returned ${responseStatus}: ${responseError}` : `Provider returned ${responseStatus}.`,
    }));

    return { requested: requestedNodeIds.length, recovered: 0, blocked: nodes.length, nodes };
  }

  const responseNodes = readRecord(responseRecord?.nodes);
  const ids = requestedNodeIds.length > 0 ? requestedNodeIds : Object.keys(responseNodes ?? {}).map(normalizeNodeId);
  const nodes = ids.map((nodeId) => {
    const entry = readRecord(responseNodes?.[nodeId]) ?? readRecord(responseNodes?.[nodeId.replace(/:/g, '-')]);
    const document = readRecord(entry?.document);

    if (!document) {
      return blockedNode({
        nodeId,
        recoveryMethod: input.recoveryMethod,
        status: input.recoveryMethod === 'component-definition' ? 'component-definition-unavailable' : 'provider-response-omitted-children',
        reason: `Provider response omitted document for ${nodeId}.`,
      });
    }

    return summarizeNode(document, nodeId, input.recoveryMethod);
  });
  const blocked = nodes.filter((node) => node.status !== 'recovered' && node.status !== 'partially-recovered').length;

  return {
    requested: ids.length,
    recovered: nodes.length - blocked,
    blocked,
    nodes,
  };
}

function summarizeNode(
  node: Record<string, unknown>,
  requestedNodeId: string,
  recoveryMethod: FigmaProviderDepthRecoveryMethod
): FigmaProviderDepthNodeEvidence {
  const descendants = flattenDescendants(node);
  const componentProperties = Object.values(readRecord(node.componentProperties) ?? {});
  const directChildCount = Array.isArray(node.children) ? node.children.length : 0;
  const textDescendantCount = descendants.filter((descendant) => (
    descendant.type === 'TEXT'
    && typeof descendant.characters === 'string'
    && descendant.characters.trim().length > 0
  )).length;
  const componentPropertyTextCount = componentProperties.filter((property) => {
    const propertyRecord = readRecord(property);
    return propertyRecord?.type === 'TEXT'
      && typeof propertyRecord.value === 'string'
      && propertyRecord.value.trim().length > 0;
  }).length;
  const instanceDescendantCount = descendants.filter((descendant) => descendant.type === 'INSTANCE').length;
  const componentDescendantCount = descendants.filter((descendant) => descendant.type === 'COMPONENT' || Boolean(descendant.componentId)).length;
  const imageFillCount = [node, ...descendants].filter(hasImageFill).length;
  const hasSemanticDepth = directChildCount > 0 && (textDescendantCount > 0 || componentPropertyTextCount > 0 || instanceDescendantCount > 0 || imageFillCount > 0);
  const status: FigmaProviderDepthStatus = hasSemanticDepth
    ? 'recovered'
    : directChildCount > 0
      ? 'partially-recovered'
      : 'provider-response-omitted-children';
  const blockerReason = status === 'provider-response-omitted-children'
    ? `Provider returned ${node.type ?? 'node'} ${requestedNodeId} without children or semantic depth.`
    : undefined;

  return {
    nodeId: normalizeNodeId(typeof node.id === 'string' ? node.id : requestedNodeId),
    name: typeof node.name === 'string' ? node.name : requestedNodeId,
    type: typeof node.type === 'string' ? node.type : 'UNKNOWN',
    recoveryMethod,
    status,
    directChildCount,
    descendantCount: descendants.length,
    textDescendantCount,
    instanceDescendantCount,
    componentDescendantCount,
    componentPropertyCount: componentProperties.length,
    componentPropertyTextCount,
    imageFillCount,
    ...(typeof node.componentId === 'string' ? { componentId: node.componentId } : {}),
    ...(blockerReason ? { blockerReason } : {}),
  };
}

function blockedNode(input: {
  nodeId: string;
  recoveryMethod: FigmaProviderDepthRecoveryMethod;
  status: FigmaProviderDepthStatus;
  reason: string;
}): FigmaProviderDepthNodeEvidence {
  return {
    nodeId: normalizeNodeId(input.nodeId),
    name: input.nodeId,
    type: 'UNKNOWN',
    recoveryMethod: input.recoveryMethod,
    status: input.status,
    directChildCount: 0,
    descendantCount: 0,
    textDescendantCount: 0,
    instanceDescendantCount: 0,
    componentDescendantCount: 0,
    componentPropertyCount: 0,
    componentPropertyTextCount: 0,
    imageFillCount: 0,
    blockerReason: input.reason,
  };
}

function flattenDescendants(node: Record<string, unknown>): Array<Record<string, unknown>> {
  const children = Array.isArray(node.children) ? node.children.filter(isRecord) : [];
  return children.flatMap((child) => [child, ...flattenDescendants(child)]);
}

function hasImageFill(node: Record<string, unknown>): boolean {
  const fills = Array.isArray(node.fills) ? node.fills.filter(isRecord) : [];
  return fills.some((fill) => fill.visible !== false && fill.type === 'IMAGE' && typeof fill.imageRef === 'string');
}

function readRecord(value: unknown): Record<string, unknown> | undefined {
  return isRecord(value) ? value : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function normalizeNodeId(nodeId: string): string {
  return nodeId.replace(/-/g, ':');
}
