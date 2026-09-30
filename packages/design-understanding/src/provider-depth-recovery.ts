import { classifySourceEvidenceFamily, type SourceEvidenceFamily } from './source-evidence-recovery.ts';

export type ProviderDepthRecoveryStatus =
  | 'recovered'
  | 'partially-recovered'
  | 'provider-blocked'
  | 'unsupported'
  | 'unrecoverable'
  | 'still-unavailable'
  | 'unclassified';

export interface ProviderDepthNodeLike {
  nodeId?: string;
  id?: string;
  name?: string;
  type?: string;
  recoveryMethod?: string;
  status?: string;
  directChildCount?: number;
  descendantCount?: number;
  textDescendantCount?: number;
  instanceDescendantCount?: number;
  componentDescendantCount?: number;
  componentPropertyTextCount?: number;
  imageFillCount?: number;
  blockerReason?: string;
}

export interface ProviderDepthFamilyRecoverySummary {
  family: SourceEvidenceFamily;
  total: number;
  recovered: number;
  partiallyRecovered: number;
  providerBlocked: number;
  unsupported: number;
  unrecoverable: number;
  stillUnavailable: number;
  unclassified: number;
  nodeIds: string[];
  blockerReasons: string[];
}

export interface ProviderDepthRecoveryCoverage {
  total: number;
  recovered: number;
  partiallyRecovered: number;
  providerBlocked: number;
  unsupported: number;
  unrecoverable: number;
  stillUnavailable: number;
  unclassified: number;
  families: ProviderDepthFamilyRecoverySummary[];
}

export type ProviderDepthConsumptionDecisionOutcome = 'go-generator-slice' | 'no-go-current-route' | 'provider-data-required';

export interface ProviderDepthSourceConsumptionBaseline {
  totalSections: number;
  sourceBackedSections: number;
  fallbackBackedSections: number;
  textDomReady: number;
  componentRecognized: number;
  actionFacts: number;
  assetClassifications: number;
  providerBlockedFindings: number;
  stillUnavailableFindings: number;
  unsupportedFindings: number;
  unrecoverableFindings: number;
  unclassifiedFindings: number;
}

export interface ProviderDepthSourceConsumptionEvidence {
  fileKey: string;
  requestedNodeId: string;
  recoveredNodeId: string;
  family?: string;
  recoveryMethod: string;
  sourceMode: string;
  capturedAt: string;
  artifactProvenance: string;
  rawInputLocator?: string;
  status: string;
  directChildCount: number;
  descendantCount: number;
  textDescendantCount: number;
  instanceDescendantCount: number;
  componentDescendantCount: number;
  componentPropertyTextCount: number;
  imageFillCount: number;
  blockerReason?: string;
}

export interface ProviderDepthSourceConsumptionBlocker {
  reason: string;
  message: string;
  userRunCommand?: string;
}

export interface ProviderDepthSourceConsumptionMetrics extends ProviderDepthSourceConsumptionBaseline {
  providerDepthBackedSections: number;
  recoveredDescendants: number;
  textDescendants: number;
}

export interface ProviderDepthFamilyReadiness {
  family: SourceEvidenceFamily;
  status: 'ready' | 'blocked' | 'not-covered';
  providerDepthBackedSections: number;
  recoveredDescendants: number;
  textDescendants: number;
  actionFacts: number;
  componentFacts: number;
  assetFacts: number;
  blockers: string[];
  boundedSliceCandidate?: SourceEvidenceFamily;
}

export interface ProviderDepthSourceConsumptionSummary {
  schemaVersion: 'design-understanding.provider-depth-source-consumption.v0';
  before: ProviderDepthSourceConsumptionBaseline;
  after: ProviderDepthSourceConsumptionMetrics;
  consumedEvidenceCount: number;
  ignoredEvidenceCount: number;
  familyReadiness: ProviderDepthFamilyReadiness[];
  decision: {
    outcome: ProviderDepthConsumptionDecisionOutcome;
    boundedSliceCandidate?: SourceEvidenceFamily;
    rationale: string;
  };
  blockers: ProviderDepthSourceConsumptionBlocker[];
}

export function summarizeProviderDepthRecoveryCoverage(nodes: ProviderDepthNodeLike[]): ProviderDepthRecoveryCoverage {
  const familyNames: SourceEvidenceFamily[] = ['header', 'footer', 'hero', 'feature', 'cta', 'faq', 'repeated-content', 'other'];
  const normalized = nodes.map((node) => ({
    node,
    family: classifySourceEvidenceFamily({ id: node.nodeId ?? node.id, name: node.name, type: node.type }),
    status: normalizeProviderDepthStatus(node.status),
  }));

  return {
    total: normalized.length,
    recovered: normalized.filter((entry) => entry.status === 'recovered').length,
    partiallyRecovered: normalized.filter((entry) => entry.status === 'partially-recovered').length,
    providerBlocked: normalized.filter((entry) => entry.status === 'provider-blocked').length,
    unsupported: normalized.filter((entry) => entry.status === 'unsupported').length,
    unrecoverable: normalized.filter((entry) => entry.status === 'unrecoverable').length,
    stillUnavailable: normalized.filter((entry) => entry.status === 'still-unavailable').length,
    unclassified: normalized.filter((entry) => entry.status === 'unclassified').length,
    families: familyNames.map((family) => {
      const entries = normalized.filter((entry) => entry.family === family);

      return {
        family,
        total: entries.length,
        recovered: entries.filter((entry) => entry.status === 'recovered').length,
        partiallyRecovered: entries.filter((entry) => entry.status === 'partially-recovered').length,
        providerBlocked: entries.filter((entry) => entry.status === 'provider-blocked').length,
        unsupported: entries.filter((entry) => entry.status === 'unsupported').length,
        unrecoverable: entries.filter((entry) => entry.status === 'unrecoverable').length,
        stillUnavailable: entries.filter((entry) => entry.status === 'still-unavailable').length,
        unclassified: entries.filter((entry) => entry.status === 'unclassified').length,
        nodeIds: entries.map(({ node }) => node.nodeId ?? node.id ?? 'unknown-node'),
        blockerReasons: uniqueStrings(entries.map(({ node }) => node.blockerReason).filter(isString)),
      };
    }).filter((family) => family.total > 0),
  };
}

export function summarizeProviderDepthSourceConsumption(input: {
  baseline: ProviderDepthSourceConsumptionBaseline;
  providerDepthEvidence: ProviderDepthSourceConsumptionEvidence[];
  blockers: ProviderDepthSourceConsumptionBlocker[];
}): ProviderDepthSourceConsumptionSummary {
  const validEvidence = input.providerDepthEvidence.filter(isSemanticProviderDepthEvidence);
  const ignoredEvidenceCount = input.providerDepthEvidence.length - validEvidence.length;
  const providerDepthBackedSections = validEvidence.length;
  const recoveredDescendants = validEvidence.reduce((sum, evidence) => sum + evidence.descendantCount, 0);
  const textDescendants = validEvidence.reduce((sum, evidence) => sum + evidence.textDescendantCount + evidence.componentPropertyTextCount, 0);
  const componentFacts = validEvidence.reduce((sum, evidence) => sum + Math.max(evidence.componentDescendantCount, evidence.instanceDescendantCount), 0);
  const actionFacts = validEvidence.filter((evidence) => evidence.textDescendantCount > 0 || evidence.componentPropertyTextCount > 0).length;
  const assetFacts = validEvidence.reduce((sum, evidence) => sum + evidence.imageFillCount, 0);
  const familyReadiness = summarizeProviderDepthFamilyReadiness(validEvidence, input.blockers);
  const readyFamily = familyReadiness.find((family) => family.status === 'ready');
  const decision = decideProviderDepthConsumption({
    readyFamily,
    validEvidenceCount: validEvidence.length,
    ignoredEvidenceCount,
    blockers: input.blockers,
  });

  return {
    schemaVersion: 'design-understanding.provider-depth-source-consumption.v0',
    before: input.baseline,
    after: {
      ...input.baseline,
      sourceBackedSections: Math.min(input.baseline.totalSections, input.baseline.sourceBackedSections + providerDepthBackedSections),
      fallbackBackedSections: Math.max(0, input.baseline.fallbackBackedSections - providerDepthBackedSections),
      textDomReady: input.baseline.textDomReady + textDescendants,
      componentRecognized: input.baseline.componentRecognized + componentFacts,
      actionFacts: input.baseline.actionFacts + actionFacts,
      assetClassifications: input.baseline.assetClassifications + assetFacts,
      providerBlockedFindings: Math.max(0, input.baseline.providerBlockedFindings - providerDepthBackedSections),
      stillUnavailableFindings: Math.max(0, input.baseline.stillUnavailableFindings - providerDepthBackedSections),
      providerDepthBackedSections,
      recoveredDescendants,
      textDescendants,
    },
    consumedEvidenceCount: validEvidence.length,
    ignoredEvidenceCount,
    familyReadiness,
    decision,
    blockers: input.blockers,
  };
}

function summarizeProviderDepthFamilyReadiness(
  evidence: ProviderDepthSourceConsumptionEvidence[],
  blockers: ProviderDepthSourceConsumptionBlocker[]
): ProviderDepthFamilyReadiness[] {
  const familyNames: SourceEvidenceFamily[] = ['header', 'footer', 'hero', 'feature', 'cta', 'faq', 'repeated-content', 'other'];

  return familyNames.map((family) => {
    const familyEvidence = evidence.filter((entry) => normalizeSourceEvidenceFamily(entry.family, entry) === family);
    const recoveredDescendants = familyEvidence.reduce((sum, entry) => sum + entry.descendantCount, 0);
    const textDescendants = familyEvidence.reduce((sum, entry) => sum + entry.textDescendantCount + entry.componentPropertyTextCount, 0);
    const componentFacts = familyEvidence.reduce((sum, entry) => sum + Math.max(entry.componentDescendantCount, entry.instanceDescendantCount), 0);
    const actionFacts = familyEvidence.filter((entry) => entry.textDescendantCount > 0 || entry.componentPropertyTextCount > 0).length;
    const assetFacts = familyEvidence.reduce((sum, entry) => sum + entry.imageFillCount, 0);
    const familyBlockers = blockers.map((blocker) => blocker.message);
    const ready = familyEvidence.some((entry) => (
      entry.status === 'recovered'
      && entry.directChildCount > 0
      && entry.descendantCount > 0
      && (entry.textDescendantCount > 0 || entry.componentPropertyTextCount > 0)
    ));

    return {
      family,
      status: ready ? 'ready' : familyEvidence.length > 0 || familyBlockers.length > 0 ? 'blocked' : 'not-covered',
      providerDepthBackedSections: familyEvidence.length,
      recoveredDescendants,
      textDescendants,
      actionFacts,
      componentFacts,
      assetFacts,
      blockers: ready ? [] : familyBlockers,
      ...(ready ? { boundedSliceCandidate: family } : {}),
    };
  });
}

function decideProviderDepthConsumption(input: {
  readyFamily?: ProviderDepthFamilyReadiness;
  validEvidenceCount: number;
  ignoredEvidenceCount: number;
  blockers: ProviderDepthSourceConsumptionBlocker[];
}): ProviderDepthSourceConsumptionSummary['decision'] {
  if (input.readyFamily) {
    return {
      outcome: 'go-generator-slice',
      boundedSliceCandidate: input.readyFamily.family,
      rationale: `${input.readyFamily.family} provider-depth evidence has source-backed text, component, child, and layout-depth facts for a bounded downstream slice.`,
    };
  }

  if (input.validEvidenceCount === 0) {
    const blockerReason = input.blockers[0]?.reason ?? 'provider-depth-insufficient';
    const visualFallback = input.ignoredEvidenceCount > 0 ? ' Visual-region fallback evidence was ignored because it is degraded evidence, not provider-depth semantic source evidence.' : '';
    return {
      outcome: 'provider-data-required',
      rationale: `Provider-depth evidence is unavailable or insufficient (${blockerReason}).${visualFallback}`,
    };
  }

  return {
    outcome: 'no-go-current-route',
    rationale: 'Provider-depth artifacts were consumed, but no family has enough source-backed semantic facts for a bounded generator slice.',
  };
}

function isSemanticProviderDepthEvidence(evidence: ProviderDepthSourceConsumptionEvidence): boolean {
  if (evidence.sourceMode !== 'figma-api') return false;
  if (evidence.artifactProvenance === 'screenshot' || evidence.recoveryMethod === 'visual-region-fallback') return false;
  if (/screenshot|visual|baseline|accepted|threshold/i.test(evidence.rawInputLocator ?? '')) return false;
  if (evidence.status !== 'recovered' && evidence.status !== 'partially-recovered') return false;
  return evidence.directChildCount > 0
    || evidence.textDescendantCount > 0
    || evidence.componentPropertyTextCount > 0
    || evidence.componentDescendantCount > 0
    || evidence.imageFillCount > 0;
}

function normalizeSourceEvidenceFamily(family: string | undefined, evidence: ProviderDepthSourceConsumptionEvidence): SourceEvidenceFamily {
  const familyNames: SourceEvidenceFamily[] = ['header', 'footer', 'hero', 'feature', 'cta', 'faq', 'repeated-content', 'other'];
  if (familyNames.includes(family as SourceEvidenceFamily)) return family as SourceEvidenceFamily;
  return classifySourceEvidenceFamily({ id: evidence.recoveredNodeId, name: evidence.requestedNodeId, type: evidence.recoveryMethod });
}

function normalizeProviderDepthStatus(status: string | undefined): ProviderDepthRecoveryStatus {
  if (status === 'recovered') return 'recovered';
  if (status === 'partially-recovered') return 'partially-recovered';
  if (status === 'provider-access-required' || status === 'provider-response-omitted-children') return 'provider-blocked';
  if (status === 'unsupported-component-evidence') return 'unsupported';
  if (status === 'unrecoverable-source-gap') return 'unrecoverable';
  if (status === 'component-definition-unavailable') return 'still-unavailable';
  return 'unclassified';
}

function uniqueStrings(values: string[]): string[] {
  return [...new Set(values)];
}

function isString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}
