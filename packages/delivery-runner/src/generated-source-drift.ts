export type GeneratedSourceDriftClassification =
  | 'expected-capability-drift'
  | 'metadata-path-drift'
  | 'dependency-drift'
  | 'format-only-drift'
  | 'semantic-output-drift'
  | 'unclassified';

export type GeneratedSourceDriftStatus = 'none' | 'non-blocking' | 'blocking' | 'missing-evidence';

export interface GeneratedSourceDriftItem {
  path: string;
  classification: GeneratedSourceDriftClassification;
  semanticRisk: 'none' | 'low' | 'output' | 'unknown';
  blocking: boolean;
  evidence: string[];
  owner: string;
  nextAction?: string;
  allowedClaims: string[];
  forbiddenClaims: string[];
}

export interface GeneratedSourceDriftDecision {
  status: GeneratedSourceDriftStatus;
  items: GeneratedSourceDriftItem[];
  reasons: string[];
  allowedClaims: string[];
  forbiddenClaims: string[];
}

const GENERATED_SOURCE_DRIFT_CLASSES = new Set<GeneratedSourceDriftClassification>([
  'expected-capability-drift',
  'metadata-path-drift',
  'dependency-drift',
  'format-only-drift',
  'semantic-output-drift',
  'unclassified',
]);

const NON_BLOCKING_DRIFT_CLASSES = new Set<GeneratedSourceDriftClassification>([
  'expected-capability-drift',
  'metadata-path-drift',
  'dependency-drift',
  'format-only-drift',
]);

export const GENERATED_SOURCE_IMPLEMENTATION_ALLOWED_CLAIMS = [
  'Candidate implementation may complete within the verified runtime, responsive, maintainability, and visual scope.',
] as const;

export const GENERATED_SOURCE_FORBIDDEN_CLAIMS = [
  'Stable mismatch reduction is not proven by generated-source drift classification.',
  'Capability promotion is not proven by generated-source drift classification.',
  'Accepted baseline replacement is not allowed without a separate baseline-sync decision.',
  'Global generator improvement is not proven by generated-source drift classification.',
] as const;

export function readGeneratedSourceDriftDecision(...sources: unknown[]): GeneratedSourceDriftDecision | undefined {
  for (const source of sources) {
    const report = readReport(source);
    if (report) {
      return report;
    }
  }
  return undefined;
}

export function missingGeneratedSourceDriftDecision(reason: string): GeneratedSourceDriftDecision {
  return {
    status: 'missing-evidence',
    items: [],
    reasons: [reason],
    allowedClaims: [],
    forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
  };
}

export function noGeneratedSourceDriftDecision(): GeneratedSourceDriftDecision {
  return {
    status: 'none',
    items: [],
    reasons: [],
    allowedClaims: ['Generated source matches the accepted generated-source baseline.'],
    forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
  };
}

function readReport(source: unknown): GeneratedSourceDriftDecision | undefined {
  const container = record(source);
  const report = record(container?.generatedSourceDrift) ?? record(container?.generated_source_drift);
  const rawItems = Array.isArray(report?.items) ? report.items : undefined;
  if (!rawItems) {
    return undefined;
  }

  if (rawItems.length === 0) {
    if (report?.status === 'none') {
      return noGeneratedSourceDriftDecision();
    }
    if (report?.status === 'missing-evidence') {
      const reasons = readStringArray(report.reasons);
      return missingGeneratedSourceDriftDecision(
        reasons[0] ?? 'Generated-source drift evidence is missing.'
      );
    }
    return missingGeneratedSourceDriftDecision('Generated-source drift evidence must include at least one item.');
  }

  const items = rawItems.map(readItem);
  const blockingItems = items.filter((item) => item.blocking);
  const reasons = blockingItems.map((item) => (
    `${item.path} is ${item.classification}; ${item.nextAction ?? 'classify or split before candidate completion'}.`
  ));

  return {
    status: blockingItems.length > 0 ? 'blocking' : 'non-blocking',
    items,
    reasons,
    allowedClaims: blockingItems.length > 0 ? [] : [...GENERATED_SOURCE_IMPLEMENTATION_ALLOWED_CLAIMS],
    forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
  };
}

function readItem(value: unknown): GeneratedSourceDriftItem {
  const item = record(value);
  const classification = readClassification(item?.classification);
  const evidence = readStringArray(item?.evidence);
  const owner = readString(item?.owner);
  const missingEvidence = evidence.length === 0;
  const missingOwner = !owner;
  const blocking = !NON_BLOCKING_DRIFT_CLASSES.has(classification)
    || missingEvidence
    || missingOwner;
  const nextAction = readString(item?.nextAction)
    ?? (missingEvidence
      ? 'add generated-source drift evidence before candidate completion'
      : undefined)
    ?? (missingOwner
      ? 'assign generated-source drift owner before candidate completion'
      : undefined);

  return {
    path: readString(item?.path) ?? 'unknown-generated-source-path',
    classification,
    semanticRisk: readSemanticRisk(item?.semanticRisk, classification),
    blocking,
    evidence,
    owner: owner ?? 'unassigned',
    ...(nextAction ? { nextAction } : {}),
    allowedClaims: blocking ? [] : [...GENERATED_SOURCE_IMPLEMENTATION_ALLOWED_CLAIMS],
    forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
  };
}

function readClassification(value: unknown): GeneratedSourceDriftClassification {
  return typeof value === 'string' && GENERATED_SOURCE_DRIFT_CLASSES.has(value as GeneratedSourceDriftClassification)
    ? value as GeneratedSourceDriftClassification
    : 'unclassified';
}

function readSemanticRisk(
  value: unknown,
  classification: GeneratedSourceDriftClassification
): GeneratedSourceDriftItem['semanticRisk'] {
  if (value === 'none' || value === 'low' || value === 'output' || value === 'unknown') {
    return value;
  }
  if (classification === 'semantic-output-drift') {
    return 'output';
  }
  if (classification === 'unclassified') {
    return 'unknown';
  }
  return 'low';
}

function readStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0)
    : [];
}

function readString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value : undefined;
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}
