import path from 'node:path';

import type { ExperimentRunManifest } from './experiment-evidence-types.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import {
  GENERATED_SOURCE_FORBIDDEN_CLAIMS,
  type GeneratedSourceDriftClassification,
  type GeneratedSourceDriftDecision,
  type GeneratedSourceDriftItem,
} from './generated-source-drift.ts';
import type {
  GeneratedSourceComparatorEvidence,
  GeneratedSourceComparatorReport,
} from './generated-source-comparator.ts';

export const GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION =
  'delivery-runner.generated-source-baseline-sync-drift-decision.v1' as const;

export interface GeneratedSourceBaselineSyncDriftDecisionItem {
  path: string;
  classification: GeneratedSourceDriftClassification;
  semanticRisk?: GeneratedSourceDriftItem['semanticRisk'];
  owner: string;
  evidence: string[];
}

export interface GeneratedSourceBaselineSyncDriftDecision {
  schemaVersion: typeof GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION;
  capability: string;
  status: 'non-blocking' | 'blocking' | 'missing-evidence';
  experimentId: string;
  runId: string;
  generationProfile: 'font-metrics-baseline-candidate';
  acceptedRoot: string;
  candidateRoot: string;
  visualEvidence: {
    status: 'passed' | 'failed' | 'missing';
    paths: string[];
  };
  dependencyEvidence: {
    status: 'passed' | 'failed' | 'missing';
    paths: string[];
  };
  items: GeneratedSourceBaselineSyncDriftDecisionItem[];
  allowedClaims: string[];
  forbiddenClaims: string[];
}

export interface ApplyGeneratedSourceBaselineSyncDriftDecisionInput {
  workspaceRoot: string;
  comparator: GeneratedSourceComparatorEvidence;
  decision: unknown;
  runManifest: ExperimentRunManifest;
  generationProfile?: string;
}

export interface GeneratedSourceBaselineSyncDriftDecisionSummary {
  schemaVersion: typeof GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION;
  capability: 'font-metrics-fallback';
  status: 'non-blocking';
  applied: true;
  runId: string;
  experimentId: string;
  generationProfile: 'font-metrics-baseline-candidate';
}

const ALLOWED_NON_BLOCKING_CLASSES = new Set<GeneratedSourceDriftClassification>([
  'expected-capability-drift',
  'metadata-path-drift',
  'dependency-drift',
  'format-only-drift',
]);

type ParsedGeneratedSourceBaselineSyncDriftDecision = Omit<
  GeneratedSourceBaselineSyncDriftDecision,
  'generationProfile'
> & {
  generationProfile: GeneratedSourceBaselineSyncDriftDecision['generationProfile'] | '';
};

export function applyGeneratedSourceBaselineSyncDriftDecision(
  input: ApplyGeneratedSourceBaselineSyncDriftDecisionInput
): GeneratedSourceComparatorEvidence {
  if (!isGeneratedSourceComparatorReport(input.comparator)) {
    return input.comparator;
  }

  const decision = readDecision(input.decision);
  if (!decision) {
    return input.comparator;
  }

  validateDecision({
    workspaceRoot: input.workspaceRoot,
    comparator: input.comparator,
    decision,
    runManifest: input.runManifest,
    generationProfile: input.generationProfile,
  });

  const items = decision.items.map(toNonBlockingDriftItem);
  return {
    ...input.comparator,
    diff: {
      ...input.comparator.diff,
      items: input.comparator.diff.items.map((item) => {
        const override = items.find((candidate) => candidate.path === item.path);
        return override
          ? {
              ...item,
              classification: override.classification,
              blocking: false,
              evidence: override.evidence,
              owner: override.owner,
            }
          : item;
      }),
    },
    generatedSourceDrift: {
      status: 'non-blocking',
      items,
      reasons: [],
      allowedClaims: ['Scoped Font Metrics baseline-sync drift decision is non-blocking for this candidate only.'],
      forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
    },
    baselineSyncDriftDecision: {
      schemaVersion: decision.schemaVersion,
      capability: decision.capability,
      status: decision.status,
      applied: true,
      runId: decision.runId,
      experimentId: decision.experimentId,
      generationProfile: decision.generationProfile,
    },
  } as GeneratedSourceComparatorEvidence;
}

export function hasAppliedBaselineSyncDriftDecision(
  comparator: unknown
): boolean {
  const marker = record(comparator)?.baselineSyncDriftDecision;
  return record(marker)?.schemaVersion === GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION
    && record(marker)?.capability === 'font-metrics-fallback'
    && record(marker)?.status === 'non-blocking'
    && record(marker)?.generationProfile === 'font-metrics-baseline-candidate'
    && record(marker)?.applied === true;
}

function validateDecision(input: {
  workspaceRoot: string;
  comparator: GeneratedSourceComparatorReport;
  decision: ParsedGeneratedSourceBaselineSyncDriftDecision;
  runManifest: ExperimentRunManifest;
  generationProfile?: string;
}): void {
  const { decision, runManifest, comparator } = input;
  const errors: string[] = [];
  if (decision.capability !== 'font-metrics-fallback') {
    errors.push('decision capability must be font-metrics-fallback');
  }
  if (decision.status !== 'non-blocking') {
    errors.push('decision status must be non-blocking');
  }
  if (decision.experimentId !== runManifest.experimentId) {
    errors.push('decision experiment id does not match candidate run manifest');
  }
  if (decision.runId !== runManifest.runId) {
    errors.push('decision run id does not match candidate run manifest');
  }
  if (input.generationProfile !== 'font-metrics-baseline-candidate') {
    errors.push('candidate generation profile must be font-metrics-baseline-candidate');
  }
  if (decision.generationProfile !== input.generationProfile) {
    errors.push('decision generation profile does not match candidate generation profile');
  }
  compareRoot(errors, 'accepted root', input.workspaceRoot, decision.acceptedRoot, comparator.comparedRoots.acceptedRoot);
  compareRoot(errors, 'candidate root', input.workspaceRoot, decision.candidateRoot, comparator.comparedRoots.candidateRoot);
  if (decision.visualEvidence.status !== 'passed' || decision.visualEvidence.paths.length === 0) {
    errors.push('passed visual evidence paths are required');
  }
  if (decision.dependencyEvidence.status !== 'passed' || decision.dependencyEvidence.paths.length === 0) {
    errors.push('passed dependency evidence paths are required');
  }
  if (!decision.forbiddenClaims.some((claim) => /accepted baseline replacement/i.test(claim))) {
    errors.push('forbidden claims must preserve accepted baseline replacement boundary');
  }

  const decisionByPath = new Map(decision.items.map((item) => [item.path, item]));
  for (const diffItem of comparator.diff.items) {
    const item = decisionByPath.get(diffItem.path);
    if (!item) {
      errors.push(`decision does not cover changed path ${diffItem.path}`);
      continue;
    }
    if (!ALLOWED_NON_BLOCKING_CLASSES.has(item.classification)) {
      errors.push(`decision classifies ${diffItem.path} as blocking ${item.classification}`);
    }
    if (!item.owner.trim()) {
      errors.push(`decision item ${diffItem.path} is missing owner`);
    }
    if (item.evidence.length === 0) {
      errors.push(`decision item ${diffItem.path} is missing evidence`);
    }
  }

  for (const item of decision.items) {
    if (!comparator.diff.items.some((diffItem) => diffItem.path === item.path)) {
      errors.push(`decision covers unchanged path ${item.path}`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Generated-source baseline-sync drift decision is invalid: ${errors.join('; ')}.`);
  }
}

function toNonBlockingDriftItem(
  item: GeneratedSourceBaselineSyncDriftDecisionItem
): GeneratedSourceDriftItem {
  return {
    path: item.path,
    classification: item.classification,
    semanticRisk: item.semanticRisk ?? (item.classification === 'expected-capability-drift' ? 'output' : 'low'),
    blocking: false,
    evidence: [...item.evidence],
    owner: item.owner,
    allowedClaims: ['Scoped Font Metrics baseline-sync drift decision is non-blocking for this candidate only.'],
    forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
  };
}

function compareRoot(
  errors: string[],
  label: string,
  workspaceRoot: string,
  decisionRoot: string,
  comparatorRoot: string
): void {
  const resolvedDecisionRoot = path.resolve(workspaceRoot, normalizeWorkspaceRelativePath(workspaceRoot, decisionRoot));
  if (resolvedDecisionRoot !== path.resolve(comparatorRoot)) {
    errors.push(`decision ${label} does not match comparator ${label}`);
  }
}

function readDecision(value: unknown): ParsedGeneratedSourceBaselineSyncDriftDecision | undefined {
  const source = record(value);
  if (!source) {
    return undefined;
  }
  if (source.schemaVersion !== GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION) {
    return undefined;
  }
  const items = Array.isArray(source.items)
    ? source.items.map(readItem)
    : [];
  return {
    schemaVersion: GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION,
    capability: readString(source.capability),
    status: readStatus(source.status),
    experimentId: readString(source.experimentId),
    runId: readString(source.runId),
    generationProfile: readGenerationProfile(source.generationProfile),
    acceptedRoot: readString(source.acceptedRoot),
    candidateRoot: readString(source.candidateRoot),
    visualEvidence: readEvidence(source.visualEvidence),
    dependencyEvidence: readEvidence(source.dependencyEvidence),
    items,
    allowedClaims: readStringArray(source.allowedClaims),
    forbiddenClaims: readStringArray(source.forbiddenClaims),
  };
}

function readItem(value: unknown): GeneratedSourceBaselineSyncDriftDecisionItem {
  const source = record(value);
  return {
    path: readString(source?.path),
    classification: readClassification(source?.classification),
    semanticRisk: readSemanticRisk(source?.semanticRisk),
    owner: readString(source?.owner),
    evidence: readStringArray(source?.evidence),
  };
}

function readEvidence(value: unknown): GeneratedSourceBaselineSyncDriftDecision['visualEvidence'] {
  const source = record(value);
  return {
    status: source?.status === 'passed' || source?.status === 'failed' ? source.status : 'missing',
    paths: readStringArray(source?.paths),
  };
}

function readGenerationProfile(value: unknown): GeneratedSourceBaselineSyncDriftDecision['generationProfile'] | '' {
  return value === 'font-metrics-baseline-candidate' ? value : '';
}

function readStatus(value: unknown): GeneratedSourceBaselineSyncDriftDecision['status'] {
  if (value === 'non-blocking' || value === 'blocking' || value === 'missing-evidence') {
    return value;
  }
  return 'missing-evidence';
}

function readClassification(value: unknown): GeneratedSourceDriftClassification {
  if (
    value === 'expected-capability-drift'
    || value === 'metadata-path-drift'
    || value === 'dependency-drift'
    || value === 'format-only-drift'
    || value === 'semantic-output-drift'
    || value === 'unclassified'
  ) {
    return value;
  }
  return 'unclassified';
}

function readSemanticRisk(value: unknown): GeneratedSourceDriftItem['semanticRisk'] | undefined {
  return value === 'none' || value === 'low' || value === 'output' || value === 'unknown'
    ? value
    : undefined;
}

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function readStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0)
    : [];
}

function isGeneratedSourceComparatorReport(
  comparator: GeneratedSourceComparatorEvidence
): comparator is GeneratedSourceComparatorReport {
  return Array.isArray(record(comparator)?.diff && record(record(comparator)?.diff)?.items)
    && typeof record(comparator)?.comparedRoots === 'object'
    && record(comparator)?.generatedSourceDrift !== undefined;
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}
