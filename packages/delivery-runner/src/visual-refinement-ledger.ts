import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import type { VisualRefinementDecision, VisualRefinementPhase, VisualRefinementTarget } from './visual-refinement-loop.ts';

export const VISUAL_REFINEMENT_LEDGER_SCHEMA_VERSION = 'delivery-runner.visual-refinement-ledger.v0' as const;

export interface VisualRefinementLedgerTestRun {
  command: string;
  status: 'passed' | 'failed' | 'not-run';
}

export interface VisualRefinementLedgerSourceSummary {
  sourceMode: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
}

export interface VisualRefinementLedgerMismatchSummary {
  before?: number | null;
  after?: number | null;
}

export interface VisualRefinementLedgerEvidencePaths {
  sourceMetadataPath?: string;
  designIrPath?: string;
  generatedProjectPath?: string;
  environmentReportPath?: string;
  screenshotPath?: string;
  diffPath?: string;
  verificationReportPath?: string;
  deliveryReportPath?: string;
  deployDryRunPath?: string;
}

export interface VisualRefinementNegativeProbeEvidence {
  hypothesis: string;
  result: string;
  enabledByDefault: false;
  [key: string]: unknown;
}

export interface VisualRefinementIterationLedgerEntry {
  schemaVersion: typeof VISUAL_REFINEMENT_LEDGER_SCHEMA_VERSION;
  target: VisualRefinementTarget;
  phase: VisualRefinementPhase;
  iteration: number;
  timestamp: string;
  source: VisualRefinementLedgerSourceSummary;
  mismatch: VisualRefinementLedgerMismatchSummary;
  dominantVisualGap: string;
  ownerPackage: string;
  filesChanged: string[];
  testsRun: VisualRefinementLedgerTestRun[];
  decision: VisualRefinementDecision;
  evidencePaths: VisualRefinementLedgerEvidencePaths;
  negativeProbe?: VisualRefinementNegativeProbeEvidence;
}

export type VisualRefinementIterationLedgerEntryInput = Omit<VisualRefinementIterationLedgerEntry, 'schemaVersion'>;

export interface WriteVisualRefinementIterationLedgerEntryInput {
  artifactRoot: string;
  entry: VisualRefinementIterationLedgerEntryInput;
}

export interface WriteVisualRefinementIterationLedgerEntryResult {
  path: string;
  entry: VisualRefinementIterationLedgerEntry;
}

export async function writeVisualRefinementIterationLedgerEntry(
  input: WriteVisualRefinementIterationLedgerEntryInput
): Promise<WriteVisualRefinementIterationLedgerEntryResult> {
  const entry = createVisualRefinementIterationLedgerEntry(input.entry);
  const outputPath = path.join(
    input.artifactRoot,
    'visual-refinement-loop',
    'iterations',
    `${entry.phase}-iteration-${String(entry.iteration).padStart(3, '0')}.json`
  );

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(entry, null, 2)}\n`, 'utf8');

  return {
    path: outputPath,
    entry,
  };
}

export function createVisualRefinementIterationLedgerEntry(
  input: VisualRefinementIterationLedgerEntryInput
): VisualRefinementIterationLedgerEntry {
  return sanitizeLedgerValue({
    schemaVersion: VISUAL_REFINEMENT_LEDGER_SCHEMA_VERSION,
    ...input,
  }) as VisualRefinementIterationLedgerEntry;
}

function sanitizeLedgerValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeLedgerValue(item));
  }

  if (!value || typeof value !== 'object') {
    return value;
  }

  const sanitized: Record<string, unknown> = {};

  for (const [key, nestedValue] of Object.entries(value)) {
    if (isSecretKey(key)) {
      continue;
    }

    sanitized[key] = sanitizeLedgerValue(nestedValue);
  }

  return sanitized;
}

function isSecretKey(key: string): boolean {
  return /(?:access[-_]?token|authorization|api[-_]?key|secret|password|bearer|token)$/i.test(key);
}
