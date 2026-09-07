import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

import {
  evaluateExperimentCandidateGates,
  type ExperimentCandidateGateEvaluation,
} from './experiment-candidate-evaluation.ts';
import { projectExperimentCandidateGates } from './experiment-candidate-gates.ts';
import {
  evaluateExperimentCandidateUpdateEligibility,
  type ExperimentCandidateUpdateEligibility,
} from './experiment-candidate-update-eligibility.ts';
import {
  createExperimentCandidateArtifacts,
  type ExperimentCandidateFile,
} from './experiment-candidate-artifacts.ts';
import { loadExperimentBaselineManifest } from './experiment-baseline-runtime.ts';
import { createExperimentRunManifest } from './experiment-evidence-contract.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import {
  compareGeneratedSourceTrees,
  createGeneratedSourceComparatorUnavailableReport,
  type GeneratedSourceComparatorEvidence,
} from './generated-source-comparator.ts';
import { applyGeneratedSourceBaselineSyncDriftDecision } from './generated-source-baseline-sync-drift-decision.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentEvidenceSourceIdentity,
  ExperimentCoverageGates,
  ExperimentRunManifest,
  ExperimentRunMode,
  ExperimentRuntimeFingerprint,
} from './experiment-evidence-types.ts';

export const EXPERIMENT_CANDIDATE_COMPARISON_SCHEMA_VERSION =
  'delivery-runner.experiment-candidate-comparison.v2' as const;

export interface ExperimentCandidateReportPaths {
  deliveryReportPath: string;
  verificationReportPath: string;
  environmentReportPath: string;
  evaluationReportPath: string;
  responsiveReportPath?: string;
  baselineSyncDriftDecisionPath?: string;
}

export interface ExperimentCandidateComparisonReport extends ExperimentCandidateGateEvaluation {
  schemaVersion: typeof EXPERIMENT_CANDIDATE_COMPARISON_SCHEMA_VERSION;
  experimentId: string;
  runId: string;
  acceptedRunId: string;
  acceptedManifestPath: string;
  candidateRunManifestPath: string;
  candidateGates: ExperimentCoverageGates;
  updateEligibility: ExperimentCandidateUpdateEligibility;
  generatedSourceComparator?: GeneratedSourceComparatorEvidence;
}

export interface ExperimentCandidateResult {
  runManifest: ExperimentRunManifest;
  evaluation: ExperimentCandidateGateEvaluation;
  runManifestPath: string;
  comparisonReportPath: string;
}

export interface WriteExperimentCandidateResultInput {
  workspaceRoot: string;
  candidateRoot: string;
  acceptedManifestPath: string;
  runId: string;
  generatedAt: string;
  mode: Extract<ExperimentRunMode, 'cached-source' | 'provider-refresh'>;
  generatedSourceRoot: string;
  reports: ExperimentCandidateReportPaths;
  files: ExperimentCandidateFile[];
}

export async function writeExperimentCandidateResult(
  input: WriteExperimentCandidateResultInput
): Promise<ExperimentCandidateResult> {
  const manifest = await loadExperimentBaselineManifest({
    workspaceRoot: input.workspaceRoot,
    manifestPath: input.acceptedManifestPath,
  });
  const [deliveryReport, verificationReport, environmentReport, evaluationReport, responsiveReport] =
    await Promise.all([
      readJson(input.reports.deliveryReportPath),
      readJson(input.reports.verificationReportPath),
      readJson(input.reports.environmentReportPath),
      readJson(input.reports.evaluationReportPath),
      input.reports.responsiveReportPath
        ? readJson(input.reports.responsiveReportPath)
        : Promise.resolve(undefined),
    ]);
  const artifacts = await createExperimentCandidateArtifacts({
    workspaceRoot: input.workspaceRoot,
    candidateRoot: input.candidateRoot,
    generatedSourceRoot: input.generatedSourceRoot,
    files: input.files,
  });
  const runtimeFingerprint = readRuntimeFingerprint(environmentReport);
  const runManifest = createExperimentRunManifest({
    runId: input.runId,
    experimentId: manifest.experimentId,
    requirementId: manifest.requirementId,
    generatedAt: input.generatedAt,
    mode: input.mode,
    source: readCandidateSourceIdentity(deliveryReport),
    ...(runtimeFingerprint ? { runtimeFingerprint } : {}),
    artifacts,
  });
  const baselineSyncDriftDecision = await readOptionalJson(
    input.reports.baselineSyncDriftDecisionPath
      ?? path.join(input.candidateRoot, 'reports', 'generated-source-baseline-sync-drift-decision.json')
  );
  const baseGeneratedSourceComparator = await maybeCompareGeneratedSourceTrees({
    workspaceRoot: input.workspaceRoot,
    acceptedGeneratedSource: manifest.artifacts.find((artifact) => artifact.role === 'generated-source'),
    candidateGeneratedSource: artifacts.find((artifact) => artifact.role === 'generated-source'),
    candidateGeneratedSourceRoot: input.generatedSourceRoot,
    generatedAt: input.generatedAt,
  });
  const generatedSourceComparator = baseGeneratedSourceComparator && baselineSyncDriftDecision
    ? applyGeneratedSourceBaselineSyncDriftDecision({
        workspaceRoot: input.workspaceRoot,
        comparator: baseGeneratedSourceComparator,
        decision: baselineSyncDriftDecision,
        runManifest,
        generationProfile: readGenerationProfile(deliveryReport),
      })
    : baseGeneratedSourceComparator;
  const evaluation = evaluateExperimentCandidateGates({
    manifest,
    runManifest,
    deliveryReport,
    verificationReport,
    ...(responsiveReport ? { responsiveReport } : {}),
    evaluationReport,
    ...(generatedSourceComparator ? { generatedSourceComparatorReport: generatedSourceComparator } : {}),
  });
  const candidateGates = projectExperimentCandidateGates({
    deliveryReport,
    ...(responsiveReport ? { responsiveReport } : {}),
    evaluationReport,
  });
  const updateEligibility = evaluateExperimentCandidateUpdateEligibility({
    manifest,
    runManifest,
    deliveryReport,
    verificationReport,
    ...(responsiveReport ? { responsiveReport } : {}),
    evaluationReport,
    evaluation,
  });
  const runManifestPath = path.join(input.candidateRoot, 'run-manifest.json');
  const comparisonReportPath = path.join(
    input.candidateRoot,
    'reports',
    'baseline-comparison.json'
  );
  const comparisonReport: ExperimentCandidateComparisonReport = {
    schemaVersion: EXPERIMENT_CANDIDATE_COMPARISON_SCHEMA_VERSION,
    experimentId: manifest.experimentId,
    runId: input.runId,
    acceptedRunId: manifest.acceptedRunId,
    acceptedManifestPath: input.acceptedManifestPath,
    candidateRunManifestPath: runManifestPath,
    candidateGates,
    updateEligibility,
    ...(generatedSourceComparator ? { generatedSourceComparator } : {}),
    ...evaluation,
  };

  await writeJsonExclusive(runManifestPath, runManifest);
  await writeJsonExclusive(comparisonReportPath, comparisonReport);

  return {
    runManifest,
    evaluation,
    runManifestPath,
    comparisonReportPath,
  };
}

async function maybeCompareGeneratedSourceTrees(input: {
  workspaceRoot: string;
  acceptedGeneratedSource?: ExperimentArtifactRecord;
  candidateGeneratedSource?: ExperimentArtifactRecord;
  candidateGeneratedSourceRoot: string;
  generatedAt: string;
}): Promise<GeneratedSourceComparatorEvidence | undefined> {
  const acceptedLocator = input.acceptedGeneratedSource?.locator;
  if (!acceptedLocator) {
    return undefined;
  }

  if (input.acceptedGeneratedSource?.sha256 === input.candidateGeneratedSource?.sha256) {
    return undefined;
  }

  const acceptedRoot = path.resolve(
    input.workspaceRoot,
    normalizeWorkspaceRelativePath(input.workspaceRoot, acceptedLocator)
  );
  const missingInputs = [
    ...(!await isDirectory(acceptedRoot) ? [`accepted generated-source root ${acceptedRoot}`] : []),
    ...(!await isDirectory(input.candidateGeneratedSourceRoot)
      ? [`candidate generated-source root ${input.candidateGeneratedSourceRoot}`]
      : []),
  ];
  if (missingInputs.length > 0) {
    return createGeneratedSourceComparatorUnavailableReport({
      generatedAt: input.generatedAt,
      acceptedRoot,
      candidateRoot: input.candidateGeneratedSourceRoot,
      missingInputs,
      recoveryCommand: 'materialize accepted and candidate generated-source artifacts, then rerun the candidate workflow',
    });
  }

  return compareGeneratedSourceTrees({
    acceptedRoot,
    candidateRoot: input.candidateGeneratedSourceRoot,
    generatedAt: input.generatedAt,
  });
}

async function isDirectory(filePath: string): Promise<boolean> {
  try {
    return (await stat(filePath)).isDirectory();
  } catch {
    return false;
  }
}

async function readJson(filePath: string): Promise<unknown> {
  return JSON.parse(await readFile(filePath, 'utf8')) as unknown;
}

async function readOptionalJson(filePath: string): Promise<unknown | undefined> {
  try {
    return await readJson(filePath);
  } catch (error) {
    if (record(error)?.code === 'ENOENT') {
      return undefined;
    }
    throw error;
  }
}

function readGenerationProfile(deliveryReport: unknown): string | undefined {
  return optionalString(nestedRecord(deliveryReport, 'generatedProject')?.generationProfile);
}

function readCandidateSourceIdentity(deliveryReport: unknown): ExperimentEvidenceSourceIdentity {
  const sourceArtifact = nestedRecord(deliveryReport, 'sourceArtifact');
  const sourceId = requiredString(sourceArtifact?.sourceId, 'candidate source id');
  const sourceMode = requiredString(sourceArtifact?.sourceMode, 'candidate source mode');
  const sourceArtifactHash = optionalString(sourceArtifact?.sha256);
  const baselineHash = optionalString(sourceArtifact?.baselineSha256);

  return {
    sourceId,
    sourceMode,
    ...(sourceArtifactHash ? { sourceArtifactHash } : {}),
    ...(baselineHash ? { baselineHash } : {}),
  };
}

function readRuntimeFingerprint(value: unknown): ExperimentRuntimeFingerprint | undefined {
  const report = record(value);
  const fingerprint = record(report?.runtimeFingerprint);

  return typeof fingerprint?.nodeVersion === 'string'
    ? fingerprint as unknown as ExperimentRuntimeFingerprint
    : undefined;
}

async function writeJsonExclusive(filePath: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, {
    encoding: 'utf8',
    flag: 'wx',
  });
}

function nestedRecord(value: unknown, ...keys: string[]): Record<string, unknown> | undefined {
  let current = record(value);
  for (const key of keys) {
    current = record(current?.[key]);
  }
  return current;
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}

function requiredString(value: unknown, label: string): string {
  const normalized = optionalString(value);
  if (!normalized) {
    throw new Error(`${label} is required in the candidate delivery report.`);
  }
  return normalized;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined;
}
