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
