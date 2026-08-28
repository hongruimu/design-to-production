export const EXPERIMENT_RUN_SCHEMA_VERSION = 'delivery-runner.experiment-run.v1' as const;
export const EXPERIMENT_BASELINE_SCHEMA_VERSION = 'delivery-runner.experiment-baseline.v1' as const;

export type ExperimentRunMode = 'archive-check' | 'cached-source' | 'provider-refresh';

export type ExperimentArtifactClassification = 'required' | 'optional' | 'regenerable' | 'local-only';

export type ExperimentArtifactStorage = 'git' | 'git-lfs' | 'external' | 'regenerable' | 'local-only';

export type ExperimentArtifactRole =
  | 'source-metadata'
  | 'design-ir'
  | 'generated-source'
  | 'environment-report'
  | 'build-log'
  | 'runtime-log'
  | 'baseline-image'
  | 'screenshot'
  | 'visual-diff'
  | 'verification-report'
  | 'delivery-report'
  | 'responsive-report'
  | 'evaluation-report'
  | 'deployment-report'
  | 'other';

export interface ExperimentGeneratedSourceTreeMetadata {
  algorithm: 'sha256-relative-path-file-digest-v1';
  fileCount: number;
  excludedDirectoryNames: string[];
}

export interface ExperimentArtifactRecord {
  id: string;
  kind: 'file' | 'directory';
  classification: ExperimentArtifactClassification;
  storage: ExperimentArtifactStorage;
  role?: ExperimentArtifactRole;
  locator?: string;
  sizeBytes?: number;
  sha256?: string;
  tree?: ExperimentGeneratedSourceTreeMetadata;
}

export interface ExperimentEvidenceSourceIdentity {
  sourceId: string;
  sourceMode: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
}

export type ExperimentEvidenceStage =
  | 'source'
  | 'design-ir'
  | 'environment'
  | 'verification'
  | 'delivery'
  | 'responsive'
  | 'evaluation';

export interface ExperimentIdentityResolutionPolicy {
  mode: 'manifest-attested-v0';
  stages: ExperimentEvidenceStage[];
  reason: string;
}

export interface ExperimentRuntimeFingerprint {
  nodeVersion: string;
  npmVersion?: string;
  playwrightVersion?: string;
  chromiumVersion?: string;
  lockfileSha256?: string;
  projectManifestSha256?: string;
}

export interface ExperimentCoverageGates {
  sections?: {
    discovered: number;
    classified: number;
    ambiguous: number;
    sourceBackedNodeIds?: string[];
  };
  text?: {
    total: number;
    mapped: number;
    unmapped: number;
    unmappedNodeIds?: string[];
  };
  assets?: {
    candidates: number;
    referenced: number;
    exported: number;
    failed: number;
    deferred: number;
  };
  ambiguities?: {
    count: number;
    nodeIds: string[];
    reasons: string[];
  };
  responsive?: Array<{
    id: string;
    role: string;
    width: number;
    height: number;
    horizontalOverflow: boolean | null;
    deviceScaleFactor?: number;
    renderStatus?: string;
    documentWidth?: number;
  }>;
  maintainability?: {
    fullPageScreenshotSubstitution: boolean;
    handEditedGeneratedBusinessCode: boolean;
    missingAssetPlaceholderCount: number;
    sourceArtifactsTraceable: boolean;
  };
  visual?: {
    status: string;
    mismatchRatio: number;
    maxMismatchRatio: number;
  };
  acceptance?: {
    status: string;
    finalAcceptance: string;
    decision: string;
    ownerPhase?: string;
  };
}

export interface ExperimentRunManifest {
  schemaVersion: typeof EXPERIMENT_RUN_SCHEMA_VERSION;
  runId: string;
  experimentId: string;
  requirementId: string;
  generatedAt: string;
  mode: ExperimentRunMode;
  source: ExperimentEvidenceSourceIdentity;
  runtimeFingerprint?: ExperimentRuntimeFingerprint;
  artifacts: ExperimentArtifactRecord[];
}

export type CreateExperimentRunManifestInput = Omit<ExperimentRunManifest, 'schemaVersion'>;

export interface ExperimentBaselineUpdatePolicy {
  requiresExplicitReason: boolean;
  preservePreviousManifest: boolean;
}

export interface ExperimentBaselineUpdateRecord {
  updatedAt: string;
  reason: string;
  previousAcceptedRunId: string;
  acceptedRunId: string;
  previousGates: ExperimentCoverageGates;
  acceptedGates: ExperimentCoverageGates;
  previousManifestSha256?: string;
  previousManifestLocator?: string;
}

export interface ExperimentBaselineManifest {
  schemaVersion: typeof EXPERIMENT_BASELINE_SCHEMA_VERSION;
  experimentId: string;
  requirementId: string;
  acceptedAt: string;
  acceptedRunId: string;
  source: ExperimentEvidenceSourceIdentity;
  identityResolution?: ExperimentIdentityResolutionPolicy;
  runtimeFingerprint?: ExperimentRuntimeFingerprint;
  artifacts: ExperimentArtifactRecord[];
  gates: ExperimentCoverageGates;
  updatePolicy: ExperimentBaselineUpdatePolicy;
  updateHistory: ExperimentBaselineUpdateRecord[];
}

export type CreateExperimentBaselineManifestInput = Omit<ExperimentBaselineManifest, 'schemaVersion'>;
