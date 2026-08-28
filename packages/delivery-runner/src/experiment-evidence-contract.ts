import {
  EXPERIMENT_BASELINE_SCHEMA_VERSION,
  EXPERIMENT_RUN_SCHEMA_VERSION,
  type CreateExperimentBaselineManifestInput,
  type CreateExperimentRunManifestInput,
  type ExperimentArtifactRecord,
  type ExperimentBaselineManifest,
  type ExperimentBaselineUpdateRecord,
  type ExperimentCoverageGates,
  type ExperimentEvidenceStage,
  type ExperimentIdentityResolutionPolicy,
  type ExperimentRunManifest,
  type ExperimentRuntimeFingerprint,
} from './experiment-evidence-types.ts';

const durableStorage = new Set<ExperimentArtifactRecord['storage']>(['git', 'git-lfs', 'external']);
const supportedArtifactClassifications = new Set<ExperimentArtifactRecord['classification']>([
  'required',
  'optional',
  'regenerable',
  'local-only',
]);
const supportedRunModes = new Set<CreateExperimentRunManifestInput['mode']>([
  'archive-check',
  'cached-source',
  'provider-refresh',
]);
const sha256Pattern = /^[a-f0-9]{64}$/i;

export function createExperimentRunManifest(
  input: CreateExperimentRunManifestInput
): ExperimentRunManifest {
  validateIdentity('runId', input.runId);
  validateIdentity('experimentId', input.experimentId);
  validateIdentity('requirementId', input.requirementId);
  validateTimestamp('generatedAt', input.generatedAt);
  validateRunMode(input.mode);
  validateSource(input.source);
  validateIdentityResolution(input.identityResolution);
  validateRuntimeFingerprint(input.runtimeFingerprint);
  validateExperimentArtifacts(input.artifacts);

  return {
    schemaVersion: EXPERIMENT_RUN_SCHEMA_VERSION,
    ...input,
    artifacts: input.artifacts.map((artifact) => ({ ...artifact })),
  };
}

const supportedIdentityStages = new Set<ExperimentEvidenceStage>([
  'source',
  'design-ir',
  'environment',
  'verification',
  'delivery',
  'responsive',
  'evaluation',
]);

function validateIdentityResolution(policy: ExperimentIdentityResolutionPolicy | undefined): void {
  if (!policy) {
    return;
  }

  if (policy.mode !== 'manifest-attested-v0') {
    throw new Error(`Unsupported identity resolution mode: ${String(policy.mode)}.`);
  }
  validateIdentity('identity resolution reason', policy.reason);

  if (policy.stages.length === 0) {
    throw new Error('Identity resolution must declare at least one legacy evidence stage.');
  }

  const stages = new Set<ExperimentEvidenceStage>();
  for (const stage of policy.stages) {
    if (!supportedIdentityStages.has(stage)) {
      throw new Error(`Unsupported identity resolution stage: ${String(stage)}.`);
    }
    if (stages.has(stage)) {
      throw new Error(`Identity resolution stage ${stage} is duplicated.`);
    }
    stages.add(stage);
  }
}

export function createExperimentBaselineManifest(
  input: CreateExperimentBaselineManifestInput
): ExperimentBaselineManifest {
  validateIdentity('experimentId', input.experimentId);
  validateIdentity('requirementId', input.requirementId);
  validateIdentity('acceptedRunId', input.acceptedRunId);
  validateTimestamp('acceptedAt', input.acceptedAt);
  validateSource(input.source);
  validateRuntimeFingerprint(input.runtimeFingerprint);
  validateExperimentArtifacts(input.artifacts);
  validateCoverageGates(input.gates);
  validateUpdateHistory(input.updateHistory);

  if (!input.updatePolicy.requiresExplicitReason) {
    throw new Error('Baseline update policy must require an explicit reason.');
  }

  if (!input.updatePolicy.preservePreviousManifest) {
    throw new Error('Baseline update policy must preserve the previous manifest.');
  }

  return {
    schemaVersion: EXPERIMENT_BASELINE_SCHEMA_VERSION,
    ...input,
    artifacts: input.artifacts.map((artifact) => ({ ...artifact })),
  };
}

function validateCoverageGates(gates: ExperimentCoverageGates): void {
  if (gates.maintainability) {
    validateBoolean(
      'maintainability full-page screenshot substitution',
      gates.maintainability.fullPageScreenshotSubstitution
    );
    validateBoolean(
      'maintainability hand-edited generated business code',
      gates.maintainability.handEditedGeneratedBusinessCode
    );
    if (
      !Number.isSafeInteger(gates.maintainability.missingAssetPlaceholderCount)
      || gates.maintainability.missingAssetPlaceholderCount < 0
    ) {
      throw new Error('Maintainability missing asset placeholder count must be a non-negative integer.');
    }
    validateBoolean(
      'maintainability source artifacts traceable',
      gates.maintainability.sourceArtifactsTraceable
    );
  }

  validateOptionalIdentity('acceptance owner phase', gates.acceptance?.ownerPhase);
}

function validateBoolean(label: string, value: boolean): void {
  if (typeof value !== 'boolean') {
    throw new Error(`${label} must be a boolean.`);
  }
}

export function validateExperimentArtifacts(artifacts: ExperimentArtifactRecord[]): void {
  const ids = new Set<string>();

  for (const artifact of artifacts) {
    validateIdentity('artifact id', artifact.id);

    if (!supportedArtifactClassifications.has(artifact.classification)) {
      throw new Error(`Unsupported artifact classification: ${String(artifact.classification)}.`);
    }

    if (ids.has(artifact.id)) {
      throw new Error(`Artifact id ${artifact.id} is duplicated.`);
    }
    ids.add(artifact.id);

    if (
      (artifact.role === 'build-log' || artifact.role === 'runtime-log')
      && artifact.classification !== 'required'
      && artifact.classification !== 'optional'
    ) {
      throw new Error(
        `${artifact.role} artifact ${artifact.id} must be classified as required or optional.`
      );
    }

    if (artifact.classification === 'required') {
      if (!durableStorage.has(artifact.storage)) {
        throw new Error(`Required artifact ${artifact.id} must use durable storage.`);
      }
      validateLocator(artifact);
      validateSize(artifact, true);
      validateSha256(artifact, true);
      continue;
    }

    if (artifact.classification === 'optional') {
      if (!durableStorage.has(artifact.storage)) {
        throw new Error(`Optional artifact ${artifact.id} must use durable storage.`);
      }
      validateLocator(artifact);
      validateSize(artifact, true);
      validateSha256(artifact, true);
      continue;
    }

    if (artifact.classification === 'regenerable') {
      if (artifact.storage !== 'regenerable') {
        throw new Error(`Regenerable artifact ${artifact.id} must use regenerable storage.`);
      }
      validateLocator(artifact);
      validateSha256(artifact, true);
      validateSize(artifact, false);
      validateGeneratedSourceTree(artifact);
      continue;
    }

    if (artifact.storage !== 'local-only') {
      throw new Error(`Local-only artifact ${artifact.id} must use local-only storage.`);
    }

    if (artifact.sizeBytes !== undefined || artifact.sha256 !== undefined) {
      throw new Error(`Local-only artifact ${artifact.id} must not define accepted size or hash evidence.`);
    }
  }
}

function validateGeneratedSourceTree(artifact: ExperimentArtifactRecord): void {
  if (artifact.role !== 'generated-source') {
    return;
  }
  if (artifact.kind !== 'directory') {
    throw new Error(`Generated-source artifact ${artifact.id} must be a directory.`);
  }
  if (!artifact.tree) {
    throw new Error(`Generated-source artifact ${artifact.id} must record tree metadata.`);
  }
  if (artifact.tree.algorithm !== 'sha256-relative-path-file-digest-v1') {
    throw new Error(`Generated-source artifact ${artifact.id} uses an unsupported tree algorithm.`);
  }
  if (!Number.isSafeInteger(artifact.tree.fileCount) || artifact.tree.fileCount < 0) {
    throw new Error(`Generated-source artifact ${artifact.id} must record a valid file count.`);
  }
  if (
    artifact.tree.excludedDirectoryNames.length === 0
    || artifact.tree.excludedDirectoryNames.some((name) => !name.trim() || name.includes('/'))
  ) {
    throw new Error(`Generated-source artifact ${artifact.id} must record valid excluded directories.`);
  }
}

function validateRunMode(mode: CreateExperimentRunManifestInput['mode']): void {
  if (!supportedRunModes.has(mode)) {
    throw new Error(`Unsupported run mode: ${String(mode)}.`);
  }
}

function validateSource(source: CreateExperimentRunManifestInput['source']): void {
  validateIdentity('source.sourceId', source.sourceId);
  validateIdentity('source.sourceMode', source.sourceMode);

  if (source.sourceArtifactHash !== undefined && !sha256Pattern.test(source.sourceArtifactHash)) {
    throw new Error('source.sourceArtifactHash must be a valid sha256.');
  }

  if (source.baselineHash !== undefined && !sha256Pattern.test(source.baselineHash)) {
    throw new Error('source.baselineHash must be a valid sha256.');
  }
}

function validateRuntimeFingerprint(runtimeFingerprint: ExperimentRuntimeFingerprint | undefined): void {
  if (!runtimeFingerprint) {
    return;
  }

  validateIdentity('runtime fingerprint node version', runtimeFingerprint.nodeVersion);
  validateOptionalIdentity('runtime fingerprint npm version', runtimeFingerprint.npmVersion);
  validateOptionalIdentity('runtime fingerprint Playwright version', runtimeFingerprint.playwrightVersion);
  validateOptionalIdentity('runtime fingerprint Chromium version', runtimeFingerprint.chromiumVersion);
  validateOptionalSha256('runtime fingerprint lockfile hash', runtimeFingerprint.lockfileSha256);
  validateOptionalSha256(
    'runtime fingerprint project manifest hash',
    runtimeFingerprint.projectManifestSha256
  );
}

function validateUpdateHistory(updateHistory: ExperimentBaselineUpdateRecord[]): void {
  for (const entry of updateHistory) {
    validateTimestamp('baseline update timestamp', entry.updatedAt);
    validateIdentity('baseline update reason', entry.reason);
    validateIdentity('baseline update previous run id', entry.previousAcceptedRunId);
    validateIdentity('baseline update accepted run id', entry.acceptedRunId);
    validateOptionalSha256('baseline update previous manifest hash', entry.previousManifestSha256);
    validateOptionalPortableLocator(
      'baseline update previous manifest locator',
      entry.previousManifestLocator
    );
  }
}

function validateOptionalPortableLocator(label: string, value: string | undefined): void {
  if (value === undefined) {
    return;
  }
  if (
    !value.trim()
    || value.startsWith('/')
    || /^[a-zA-Z]:[\\/]/.test(value)
    || value.includes('\\')
    || value.split('/').some((segment) => !segment || segment === '.' || segment === '..')
  ) {
    throw new Error(`${label} must be workspace-relative.`);
  }
}

function validateIdentity(label: string, value: string): void {
  if (!value.trim()) {
    throw new Error(`${label} must not be empty.`);
  }
}

function validateOptionalIdentity(label: string, value: string | undefined): void {
  if (value !== undefined) {
    validateIdentity(label, value);
  }
}

function validateOptionalSha256(label: string, value: string | undefined): void {
  if (value !== undefined && !sha256Pattern.test(value)) {
    throw new Error(`${label} must be a valid sha256.`);
  }
}

function validateTimestamp(label: string, value: string): void {
  if (!value.trim() || Number.isNaN(Date.parse(value))) {
    throw new Error(`${label} must be a valid timestamp.`);
  }
}

function validateLocator(artifact: ExperimentArtifactRecord): void {
  const locator = artifact.locator?.trim();

  if (!locator) {
    throw new Error(`${artifact.classification} artifact ${artifact.id} must record a locator.`);
  }

  if (artifact.storage === 'external') {
    return;
  }

  const pathSegments = locator.split('/');
  const isPortableWorkspacePath = !locator.startsWith('/')
    && !/^[a-zA-Z]:[\\/]/.test(locator)
    && !locator.includes('\\')
    && pathSegments.every((segment) => segment !== '' && segment !== '.' && segment !== '..');

  if (!isPortableWorkspacePath) {
    throw new Error(
      `${artifact.classification} artifact ${artifact.id} must record a portable workspace-relative locator.`
    );
  }
}

function validateSize(artifact: ExperimentArtifactRecord, required: boolean): void {
  if (artifact.sizeBytes === undefined) {
    if (required) {
      throw new Error(`${artifact.classification} artifact ${artifact.id} must record a valid size.`);
    }
    return;
  }

  if (!Number.isSafeInteger(artifact.sizeBytes) || artifact.sizeBytes < 0) {
    throw new Error(`${artifact.classification} artifact ${artifact.id} must record a valid size.`);
  }
}

function validateSha256(artifact: ExperimentArtifactRecord, required: boolean): void {
  if (artifact.sha256 === undefined) {
    if (required) {
      throw new Error(`${artifact.classification} artifact ${artifact.id} must record a valid sha256.`);
    }
    return;
  }

  if (!sha256Pattern.test(artifact.sha256)) {
    throw new Error(`${artifact.classification} artifact ${artifact.id} must record a valid sha256.`);
  }
}
