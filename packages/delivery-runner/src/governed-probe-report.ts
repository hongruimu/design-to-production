import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import type { GovernedProbeManifest } from './governed-probe-manifest.ts';
import type { GovernedProbeDependencyPreflightResult } from './governed-probe-preflight.ts';

export const GOVERNED_PROBE_REPORT_SCHEMA_VERSION =
  'delivery-runner.governed-probe-report.v0' as const;

export type GovernedProbeStatus =
  | 'passed'
  | 'invalid-manifest'
  | 'dependency-action-required'
  | 'unsupported-intervention-mode'
  | 'failed';

export interface GovernedProbeSourceDiffClassification {
  status: 'control' | 'expected-capability-drift' | 'metadata-path-drift' | 'dependency-lock-drift' | 'semantic-unrelated-drift' | 'unclassified';
  details: string[];
}

export interface GovernedProbeReport {
  schemaVersion: typeof GOVERNED_PROBE_REPORT_SCHEMA_VERSION;
  status: GovernedProbeStatus;
  generatedAt: string;
  manifest: GovernedProbeManifest | null;
  dependency: GovernedProbeDependencyPreflightResult | null;
  intervention: {
    mode: string;
    applied: boolean;
    status: 'applied' | 'not-applicable' | 'unsupported';
    changedFiles?: string[];
  };
  sourceDiffClassification: GovernedProbeSourceDiffClassification;
  visualDiff: null | {
    status: string;
    reportPath?: string;
    screenshotPath?: string;
    diffPath?: string;
    mismatchRatio?: number | null;
    maxMismatchRatio?: number | null;
  };
  allowedClaims: string[];
  forbiddenClaims: string[];
  blockers: string[];
}

export async function writeGovernedProbeReport(input: {
  artifactRoot: string;
  report: GovernedProbeReport;
}): Promise<string> {
  const reportsRoot = path.join(input.artifactRoot, 'reports');
  const reportPath = path.join(reportsRoot, 'probe-report.json');
  const sourceDiffPath = path.join(reportsRoot, 'source-diff-classification.json');
  await mkdir(reportsRoot, { recursive: true });
  await writeFile(reportPath, `${JSON.stringify(input.report, null, 2)}\n`, 'utf8');
  await writeFile(sourceDiffPath, `${JSON.stringify({
    schemaVersion: 'delivery-runner.governed-probe-source-diff-classification.v0',
    generatedAt: input.report.generatedAt,
    probeId: input.report.manifest?.probeId ?? null,
    changeId: input.report.manifest?.changeId ?? null,
    phaseId: input.report.manifest?.phaseId ?? null,
    candidateCapability: input.report.manifest?.candidateCapability ?? null,
    interventionMode: input.report.intervention.mode,
    changedFiles: input.report.intervention.changedFiles ?? [],
    classification: input.report.sourceDiffClassification,
    allowedClaims: input.report.allowedClaims,
    forbiddenClaims: input.report.forbiddenClaims,
    blockers: input.report.blockers,
  }, null, 2)}\n`, 'utf8');
  return reportPath;
}
