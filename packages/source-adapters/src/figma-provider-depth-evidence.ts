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

export type FigmaProviderDepthSourceMode = 'figma-api' | 'manual-fallback';

export type FigmaProviderDepthArtifactProvenanceKind =
  | 'archived-summary'
  | 'component-definition-recovery'
  | 'direct-node-refresh'
  | 'user-supplied-provider-artifacts';

export type FigmaProviderDepthConsumptionBlockerReason =
  | 'provider-depth-artifact-missing'
  | 'provider-depth-artifact-invalid'
  | 'provider-access-required'
  | 'provider-depth-insufficient';

export interface FigmaProviderDepthArtifactProvenance {
  kind: FigmaProviderDepthArtifactProvenanceKind;
  summaryPath?: string;
  rawInputLocators?: {
    componentDefinitions?: string;
    directSectionDepth?: string;
  };
}

export interface FigmaProviderDepthConsumptionEvidence {
  fileKey: string;
  requestedNodeId: string;
  recoveredNodeId: string;
  family: string;
  recoveryMethod: FigmaProviderDepthRecoveryMethod | string;
  sourceMode: FigmaProviderDepthSourceMode;
  capturedAt: string;
  artifactProvenance: FigmaProviderDepthArtifactProvenanceKind | string;
  rawInputLocator?: string;
  status: FigmaProviderDepthStatus | string;
  directChildCount: number;
  descendantCount: number;
  textDescendantCount: number;
  instanceDescendantCount: number;
  componentDescendantCount: number;
  componentPropertyTextCount: number;
  imageFillCount: number;
  blockerReason?: string;
}

export interface FigmaProviderDepthConsumptionBlocker {
  reason: FigmaProviderDepthConsumptionBlockerReason;
  message: string;
  userRunCommand?: string;
}

export interface FigmaProviderDepthConsumptionRecord {
  schemaVersion: 'source-adapters.figma-provider-depth-consumption.v0';
  status: 'available' | 'partial' | 'blocked';
  fileKey: string;
  sourceMode: FigmaProviderDepthSourceMode;
  capturedAt: string;
  artifactProvenance: FigmaProviderDepthArtifactProvenance;
  evidence: FigmaProviderDepthConsumptionEvidence[];
  blockers: FigmaProviderDepthConsumptionBlocker[];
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

export function createFigmaProviderDepthConsumptionRecord(input: {
  fileKey: string;
  sourceMode: FigmaProviderDepthSourceMode;
  capturedAt: string;
  artifactProvenance: FigmaProviderDepthArtifactProvenance;
  summary?: unknown;
  familyByNodeId?: Record<string, string>;
}): FigmaProviderDepthConsumptionRecord {
  const summaryRoot = readRecord(input.summary);
  if (!summaryRoot) {
    return blockedConsumptionRecord(input, {
      reason: 'provider-depth-artifact-missing',
      message: 'Provider-depth summary artifact is missing.',
      userRunCommand: providerDepthUserRunCommand(),
    });
  }

  const sourceSummary = readProviderDepthSourceSummary(summaryRoot);
  if (!sourceSummary) {
    return blockedConsumptionRecord(input, {
      reason: 'provider-depth-artifact-invalid',
      message: 'Provider-depth summary artifact does not contain a valid source-adapter summary.',
    });
  }

  const nodes = [...sourceSummary.componentDefinitions.nodes, ...sourceSummary.directNodes.nodes];
  if (!hasConsistentTotals(sourceSummary, nodes)) {
    return blockedConsumptionRecord(input, {
      reason: 'provider-depth-artifact-invalid',
      message: 'Provider-depth summary artifact has inconsistent totals.',
    });
  }

  const evidence = nodes.map((node) => consumptionEvidenceForNode(node, input));
  const sourceBlockers = sourceSummary.blockers.length > 0
    ? sourceSummary.blockers
    : nodes.filter((node) => node.status !== 'recovered' && node.status !== 'partially-recovered');
  const blockers = sourceBlockers.map(consumptionBlockerForNode);
  const availableEvidenceCount = evidence.filter((entry) => entry.status === 'recovered' || entry.status === 'partially-recovered').length;

  if (evidence.length === 0 && blockers.length === 0) {
    blockers.push({
      reason: 'provider-depth-insufficient',
      message: 'Provider-depth summary artifact contains no recoverable node evidence.',
      userRunCommand: providerDepthUserRunCommand(),
    });
  }

  return {
    schemaVersion: 'source-adapters.figma-provider-depth-consumption.v0',
    status: blockers.length === 0 ? 'available' : availableEvidenceCount > 0 ? 'partial' : 'blocked',
    fileKey: input.fileKey,
    sourceMode: input.sourceMode,
    capturedAt: input.capturedAt,
    artifactProvenance: input.artifactProvenance,
    evidence,
    blockers,
  };
}

function readProviderDepthSourceSummary(value: Record<string, unknown>): FigmaProviderDepthEvidenceSummary | undefined {
  const candidate = readRecord(value.sourceSummary) ?? value;
  if (candidate.schemaVersion !== 'source-adapters.figma-provider-depth-evidence.v0') return undefined;

  const componentDefinitions = readProviderDepthNodeGroup(candidate.componentDefinitions);
  const directNodes = readProviderDepthNodeGroup(candidate.directNodes);
  const totals = readProviderDepthTotals(candidate.totals);
  const blockers = Array.isArray(candidate.blockers)
    ? candidate.blockers.filter(isProviderDepthNodeEvidence)
    : [];
  const status = candidate.status;
  if ((status !== 'recovered' && status !== 'blocked' && status !== 'partial') || !componentDefinitions || !directNodes || !totals) {
    return undefined;
  }

  return {
    schemaVersion: 'source-adapters.figma-provider-depth-evidence.v0',
    status,
    componentDefinitions,
    directNodes,
    totals,
    blockers,
  };
}

function readProviderDepthNodeGroup(value: unknown): FigmaProviderDepthEvidenceSummary['componentDefinitions'] | undefined {
  const record = readRecord(value);
  if (!record || typeof record.requested !== 'number' || typeof record.recovered !== 'number' || typeof record.blocked !== 'number' || !Array.isArray(record.nodes)) {
    return undefined;
  }

  const nodes = record.nodes.filter(isProviderDepthNodeEvidence);
  if (nodes.length !== record.nodes.length) return undefined;

  return {
    requested: record.requested,
    recovered: record.recovered,
    blocked: record.blocked,
    nodes,
  };
}

function readProviderDepthTotals(value: unknown): FigmaProviderDepthEvidenceSummary['totals'] | undefined {
  const record = readRecord(value);
  if (
    !record
    || typeof record.requested !== 'number'
    || typeof record.recovered !== 'number'
    || typeof record.blocked !== 'number'
    || typeof record.textDescendantCount !== 'number'
    || typeof record.descendantCount !== 'number'
  ) {
    return undefined;
  }

  return {
    requested: record.requested,
    recovered: record.recovered,
    blocked: record.blocked,
    textDescendantCount: record.textDescendantCount,
    descendantCount: record.descendantCount,
  };
}

function isProviderDepthNodeEvidence(value: unknown): value is FigmaProviderDepthNodeEvidence {
  const record = readRecord(value);
  return Boolean(record)
    && typeof record.nodeId === 'string'
    && typeof record.name === 'string'
    && typeof record.type === 'string'
    && typeof record.recoveryMethod === 'string'
    && typeof record.status === 'string'
    && typeof record.directChildCount === 'number'
    && typeof record.descendantCount === 'number'
    && typeof record.textDescendantCount === 'number'
    && typeof record.instanceDescendantCount === 'number'
    && typeof record.componentDescendantCount === 'number'
    && typeof record.componentPropertyTextCount === 'number'
    && typeof record.imageFillCount === 'number';
}

function hasConsistentTotals(summary: FigmaProviderDepthEvidenceSummary, nodes: FigmaProviderDepthNodeEvidence[]): boolean {
  const recovered = nodes.filter((node) => node.status === 'recovered' || node.status === 'partially-recovered').length;
  const blocked = nodes.length - recovered;
  return summary.totals.requested >= nodes.length
    && summary.totals.recovered === recovered
    && summary.totals.blocked === blocked
    && summary.componentDefinitions.recovered <= summary.componentDefinitions.requested
    && summary.directNodes.recovered <= summary.directNodes.requested;
}

function consumptionEvidenceForNode(
  node: FigmaProviderDepthNodeEvidence,
  input: {
    fileKey: string;
    sourceMode: FigmaProviderDepthSourceMode;
    capturedAt: string;
    artifactProvenance: FigmaProviderDepthArtifactProvenance;
    familyByNodeId?: Record<string, string>;
  }
): FigmaProviderDepthConsumptionEvidence {
  return {
    fileKey: input.fileKey,
    requestedNodeId: node.nodeId,
    recoveredNodeId: node.nodeId,
    family: input.familyByNodeId?.[node.nodeId] ?? inferProviderDepthFamily(node),
    recoveryMethod: node.recoveryMethod,
    sourceMode: input.sourceMode,
    capturedAt: input.capturedAt,
    artifactProvenance: input.artifactProvenance.kind,
    ...(rawInputLocatorForNode(node, input.artifactProvenance) ? { rawInputLocator: rawInputLocatorForNode(node, input.artifactProvenance) } : {}),
    status: node.status,
    directChildCount: node.directChildCount,
    descendantCount: node.descendantCount,
    textDescendantCount: node.textDescendantCount,
    instanceDescendantCount: node.instanceDescendantCount,
    componentDescendantCount: node.componentDescendantCount,
    componentPropertyTextCount: node.componentPropertyTextCount,
    imageFillCount: node.imageFillCount,
    ...(node.blockerReason ? { blockerReason: node.blockerReason } : {}),
  };
}

function rawInputLocatorForNode(
  node: FigmaProviderDepthNodeEvidence,
  provenance: FigmaProviderDepthArtifactProvenance
): string | undefined {
  return node.recoveryMethod === 'component-definition'
    ? provenance.rawInputLocators?.componentDefinitions
    : provenance.rawInputLocators?.directSectionDepth;
}

function inferProviderDepthFamily(node: FigmaProviderDepthNodeEvidence): string {
  const value = `${node.name} ${node.type}`.toLowerCase();
  if (/top navigation|nav|header/.test(value)) return 'header';
  if (/footer/.test(value)) return 'footer';
  if (/hero/.test(value)) return 'hero';
  if (/faq/.test(value)) return 'faq';
  if (/cta|call to action/.test(value)) return 'cta';
  if (/feature|stats|trust|values|sdk|logic|grid|editorial|main section/.test(value)) return 'feature';
  if (/announcement|cookie|banner|card|list|repeated/.test(value)) return 'repeated-content';
  return 'other';
}

function consumptionBlockerForNode(node: FigmaProviderDepthNodeEvidence): FigmaProviderDepthConsumptionBlocker {
  if (node.status === 'provider-access-required') {
    return {
      reason: 'provider-access-required',
      message: node.blockerReason ?? 'Provider-depth evidence requires token-backed provider access.',
      userRunCommand: providerDepthUserRunCommand(),
    };
  }

  return {
    reason: 'provider-depth-insufficient',
    message: node.blockerReason ?? `Provider-depth evidence for ${node.nodeId} is insufficient.`,
    ...(node.status === 'provider-response-omitted-children' ? { userRunCommand: providerDepthUserRunCommand() } : {}),
  };
}

function blockedConsumptionRecord(
  input: {
    fileKey: string;
    sourceMode: FigmaProviderDepthSourceMode;
    capturedAt: string;
    artifactProvenance: FigmaProviderDepthArtifactProvenance;
  },
  blocker: FigmaProviderDepthConsumptionBlocker
): FigmaProviderDepthConsumptionRecord {
  return {
    schemaVersion: 'source-adapters.figma-provider-depth-consumption.v0',
    status: 'blocked',
    fileKey: input.fileKey,
    sourceMode: input.sourceMode,
    capturedAt: input.capturedAt,
    artifactProvenance: input.artifactProvenance,
    evidence: [],
    blockers: [blocker],
  };
}

function providerDepthUserRunCommand(): string {
  return [
    'read -s FIGMA_ACCESS_TOKEN',
    'export FIGMA_ACCESS_TOKEN',
    'curl -sS -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" "https://api.figma.com/v1/files/<file-key>/nodes?ids=<node-ids>" -o /tmp/exp03-provider-depth.json',
    'unset FIGMA_ACCESS_TOKEN',
  ].join(' && ');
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
