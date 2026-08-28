import {
  createExperimentBaselineManifest,
  createExperimentRunManifest,
} from './experiment-evidence-contract.ts';
import type {
  ExperimentEvidenceInventory,
  ExperimentEvidenceInventoryEntry,
} from './experiment-evidence-inventory.ts';
import {
  projectLegacyEvidenceToCandidateBaseline,
  type LegacyEvidenceProjectionInput,
} from './experiment-evidence-migration.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentRunManifest,
  ExperimentRuntimeFingerprint,
} from './experiment-evidence-types.ts';

export const EXPERIMENT_EVIDENCE_CANDIDATE_REPORT_SCHEMA_VERSION =
  'delivery-runner.experiment-evidence-candidate-report.v1' as const;

export interface LegacyEvidenceCandidateInput {
  inventory: ExperimentEvidenceInventory;
  requirementId: string;
  acceptedAt: string;
  legacyRunId?: string;
  sourceMetadata: LegacyEvidenceProjectionInput['sourceMetadata'];
  environmentReport?: LegacyEvidenceProjectionInput['environmentReport'];
  deliveryReport: LegacyEvidenceProjectionInput['deliveryReport'];
  verificationReport?: LegacyEvidenceProjectionInput['verificationReport'];
  responsiveReport?: LegacyEvidenceProjectionInput['responsiveReport'];
  evaluation?: LegacyEvidenceProjectionInput['evaluation'];
  runtimeFingerprint?: ExperimentRuntimeFingerprint;
  generatedSourceArtifact?: ExperimentArtifactRecord;
}

export interface ExperimentEvidenceCandidateMigrationReport {
  schemaVersion: typeof EXPERIMENT_EVIDENCE_CANDIDATE_REPORT_SCHEMA_VERSION;
  experimentId: string;
  runId: string;
  status: 'candidate';
  portableArchiveReady: false;
  unresolved: string[];
}

export interface LegacyEvidenceCandidate {
  runManifest: ExperimentRunManifest;
  baselineManifest: ExperimentBaselineManifest;
  migrationReport: ExperimentEvidenceCandidateMigrationReport;
}

export function createLegacyEvidenceCandidate(
  input: LegacyEvidenceCandidateInput
): LegacyEvidenceCandidate {
  const sourceArtifactHash = input.sourceMetadata.artifacts.nodeTree?.sha256;
  const runId = createLegacyMigrationRunId(
    input.inventory.experimentId,
    input.acceptedAt,
    sourceArtifactHash
  );
  const candidateArtifacts = input.inventory.entries
    .filter((entry) => entry.classification !== 'local-only')
    .filter((entry) => entry.classification !== 'regenerable' || !input.generatedSourceArtifact)
    .map(toCandidateArtifactRecord)
    .concat(input.generatedSourceArtifact ? [input.generatedSourceArtifact] : []);
  const legacyArtifacts = input.inventory.entries
    .filter((entry) => entry.classification !== 'local-only')
    .map(toLegacyArtifactRecord);
  const projection = projectLegacyEvidenceToCandidateBaseline({
    runId,
    experimentId: input.inventory.experimentId,
    requirementId: input.requirementId,
    acceptedAt: input.acceptedAt,
    sourceMetadata: input.sourceMetadata,
    ...(input.environmentReport ? { environmentReport: input.environmentReport } : {}),
    deliveryReport: input.deliveryReport,
    ...(input.verificationReport ? { verificationReport: input.verificationReport } : {}),
    ...(input.responsiveReport ? { responsiveReport: input.responsiveReport } : {}),
    ...(input.evaluation ? { evaluation: input.evaluation } : {}),
    artifacts: legacyArtifacts,
  });
  const baselineManifest = createExperimentBaselineManifest({
    experimentId: projection.manifest.experimentId,
    requirementId: projection.manifest.requirementId,
    acceptedAt: projection.manifest.acceptedAt,
    acceptedRunId: projection.manifest.acceptedRunId,
    source: projection.manifest.source,
    ...(projection.manifest.identityResolution
      ? { identityResolution: projection.manifest.identityResolution }
      : {}),
    ...(input.runtimeFingerprint ? { runtimeFingerprint: input.runtimeFingerprint } : {}),
    artifacts: candidateArtifacts,
    gates: projection.manifest.gates,
    updatePolicy: projection.manifest.updatePolicy,
    updateHistory: projection.manifest.updateHistory,
  });
  const runManifest = createExperimentRunManifest({
    runId,
    experimentId: input.inventory.experimentId,
    requirementId: input.requirementId,
    generatedAt: input.acceptedAt,
    mode: input.sourceMetadata.sourceMode === 'figma-api' ? 'provider-refresh' : 'cached-source',
    source: baselineManifest.source,
    ...(input.runtimeFingerprint ? { runtimeFingerprint: input.runtimeFingerprint } : {}),
    artifacts: candidateArtifacts,
  });
  const unresolved = [
    ...projection.issues,
    ...(input.legacyRunId
      ? []
      : [`Legacy evidence does not record a run identity; assigned candidate identity ${runId}.`]),
    ...(input.runtimeFingerprint
      ? []
      : ['Legacy evidence does not record a complete runtime fingerprint.']),
    ...input.inventory.unresolvedRules.map((rule) => (
      `${rule.classification} artifact ${rule.sourceLocator} is unresolved: ${rule.reason}`
    )),
    'Accepted evidence has not been materialized and hash-verified at its target locators.',
  ];

  return {
    runManifest,
    baselineManifest,
    migrationReport: {
      schemaVersion: EXPERIMENT_EVIDENCE_CANDIDATE_REPORT_SCHEMA_VERSION,
      experimentId: input.inventory.experimentId,
      runId,
      status: 'candidate',
      portableArchiveReady: false,
      unresolved: [...new Set(unresolved)],
    },
  };
}

export function createLegacyMigrationRunId(
  experimentId: string,
  acceptedAt: string,
  sourceArtifactHash?: string
): string {
  const timestamp = new Date(acceptedAt).toISOString().replace(/[-:.]/g, '');
  const sourceSuffix = sourceArtifactHash?.slice(0, 12) ?? 'missing-source';
  return `legacy-${experimentId}-${timestamp}-${sourceSuffix}`;
}

function toCandidateArtifactRecord(entry: ExperimentEvidenceInventoryEntry): ExperimentArtifactRecord {
  const locator = entry.acceptedLocator ?? entry.sourceLocator;

  return {
    id: artifactIdFromLocator(locator),
    kind: entry.kind,
    classification: entry.classification,
    storage: entry.storage,
    ...(inferArtifactRole(entry) ? { role: inferArtifactRole(entry) } : {}),
    locator,
    sizeBytes: entry.sizeBytes,
    sha256: entry.sha256,
  };
}

function toLegacyArtifactRecord(entry: ExperimentEvidenceInventoryEntry): ExperimentArtifactRecord {
  return {
    ...toCandidateArtifactRecord(entry),
    locator: entry.sourceLocator,
  };
}

function inferArtifactRole(entry: ExperimentEvidenceInventoryEntry): ExperimentArtifactRecord['role'] {
  if (entry.role) {
    return entry.role;
  }
  if (entry.sourceLocator.endsWith('/source/metadata.json')) {
    return 'source-metadata';
  }
  if (entry.sourceLocator.endsWith('/source/figma-frame.png')) {
    return 'baseline-image';
  }
  return undefined;
}

function artifactIdFromLocator(locator: string): string {
  return locator
    .replace(/^examples\/[^/]+\/(?:evidence\/accepted\/)?/, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}
