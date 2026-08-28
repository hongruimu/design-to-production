import { copyFile, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

import {
  evaluateExperimentArtifactIntegrity,
  type ExperimentArtifactIntegrityOutcome,
} from './experiment-evidence-integrity.ts';
import type {
  ExperimentEvidenceInventory,
  ExperimentEvidenceInventoryEntry,
  ExperimentEvidenceUnresolvedRule,
} from './experiment-evidence-inventory.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from './experiment-evidence-types.ts';

export interface MaterializeExperimentAcceptedEvidenceInput {
  workspaceRoot: string;
  inventory: ExperimentEvidenceInventory;
  baselineManifest: ExperimentBaselineManifest;
  runManifest: ExperimentRunManifest;
  acceptedBaselineManifestPath: string;
  acceptedRunManifestPath: string;
}

export interface MaterializedExperimentEvidenceFile {
  sourceLocator: string;
  acceptedLocator: string;
  classification: 'required' | 'optional';
  sizeBytes: number;
  sha256: string;
}

export interface ExperimentAcceptedEvidenceMaterializationResult {
  status: 'materialized';
  experimentId: string;
  acceptedRunId: string;
  copied: MaterializedExperimentEvidenceFile[];
  optionalMissing: string[];
  unresolved: ExperimentEvidenceUnresolvedRule[];
  integrity: ExperimentArtifactIntegrityOutcome[];
  baselineManifestPath: string;
  runManifestPath: string;
}

type MaterializableInventoryEntry = ExperimentEvidenceInventoryEntry & {
  acceptedLocator: string;
  classification: 'required' | 'optional';
  sha256: string;
};

export async function materializeExperimentAcceptedEvidence(
  input: MaterializeExperimentAcceptedEvidenceInput
): Promise<ExperimentAcceptedEvidenceMaterializationResult> {
  validateManifestIdentity(input);

  const durableEntries = input.inventory.entries
    .filter(isDurableEntry)
    .map(requireDurableMetadata);
  validateDurableManifestEntries(durableEntries, input.baselineManifest.artifacts);
  validateDurableManifestEntries(durableEntries, input.runManifest.artifacts);
  validateAcceptedManifestPath(input, input.acceptedBaselineManifestPath);
  validateAcceptedManifestPath(input, input.acceptedRunManifestPath);

  const unresolvedRequired = input.inventory.unresolvedRules.filter(
    (rule) => rule.classification === 'required'
  );
  if (unresolvedRequired.length > 0) {
    throw new Error(
      `Required artifact ${unresolvedRequired[0].sourceLocator} is unresolved: ${unresolvedRequired[0].reason}`
    );
  }

  const sourceIntegrity = await evaluateExperimentArtifactIntegrity({
    workspaceRoot: input.workspaceRoot,
    artifacts: durableEntries.map(toSourceArtifact),
  });
  if (sourceIntegrity.failures.length > 0) {
    throw new Error(sourceIntegrity.failures[0].reason);
  }

  const optionalMissing = sourceIntegrity.artifacts
    .filter((artifact) => artifact.status === 'optional-missing')
    .map((artifact) => artifact.locator!)
    .concat(
      input.inventory.unresolvedRules
        .filter((rule) => rule.classification === 'optional')
        .map((rule) => rule.sourceLocator)
    );
  const verifiedSourceLocators = new Set(
    sourceIntegrity.artifacts
      .filter((artifact) => artifact.status === 'verified')
      .map((artifact) => artifact.locator)
  );
  const copied: MaterializedExperimentEvidenceFile[] = [];

  for (const entry of durableEntries) {
    if (!verifiedSourceLocators.has(entry.sourceLocator)) {
      continue;
    }

    await copyFileAtomically(
      input.workspaceRoot,
      entry.sourceLocator,
      entry.acceptedLocator!
    );
    copied.push({
      sourceLocator: entry.sourceLocator,
      acceptedLocator: entry.acceptedLocator!,
      classification: entry.classification,
      sizeBytes: entry.sizeBytes,
      sha256: entry.sha256!,
    });
  }

  const acceptedIntegrity = await evaluateExperimentArtifactIntegrity({
    workspaceRoot: input.workspaceRoot,
    artifacts: input.baselineManifest.artifacts,
  });
  if (acceptedIntegrity.failures.length > 0) {
    throw new Error(acceptedIntegrity.failures[0].reason);
  }

  await writeJsonAtomically(
    input.workspaceRoot,
    input.acceptedBaselineManifestPath,
    input.baselineManifest
  );
  await writeJsonAtomically(
    input.workspaceRoot,
    input.acceptedRunManifestPath,
    input.runManifest
  );

  return {
    status: 'materialized',
    experimentId: input.inventory.experimentId,
    acceptedRunId: input.baselineManifest.acceptedRunId,
    copied,
    optionalMissing: [...new Set(optionalMissing)],
    unresolved: input.inventory.unresolvedRules.map((rule) => ({ ...rule })),
    integrity: acceptedIntegrity.artifacts,
    baselineManifestPath: normalizeWorkspaceRelativePath(
      input.workspaceRoot,
      input.acceptedBaselineManifestPath
    ),
    runManifestPath: normalizeWorkspaceRelativePath(
      input.workspaceRoot,
      input.acceptedRunManifestPath
    ),
  };
}

function validateManifestIdentity(input: MaterializeExperimentAcceptedEvidenceInput): void {
  if (
    input.inventory.experimentId !== input.baselineManifest.experimentId
    || input.inventory.experimentId !== input.runManifest.experimentId
  ) {
    throw new Error('Inventory, baseline manifest, and run manifest must use the same experiment id.');
  }
  if (
    input.baselineManifest.acceptedRunId !== input.runManifest.runId
    || input.baselineManifest.requirementId !== input.runManifest.requirementId
  ) {
    throw new Error('Baseline manifest and run manifest identities do not match.');
  }
}

function validateDurableManifestEntries(
  durableEntries: MaterializableInventoryEntry[],
  artifacts: ExperimentArtifactRecord[]
): void {
  const artifactsByLocator = new Map(artifacts.map((artifact) => [artifact.locator, artifact]));
  const inventoryByLocator = new Map(
    durableEntries.map((entry) => [entry.acceptedLocator, entry])
  );

  for (const artifact of artifacts.filter(isDurableArtifact)) {
    if (!artifact.locator || !inventoryByLocator.has(artifact.locator)) {
      throw new Error(
        `${artifact.classification} artifact ${artifact.id} is not declared in the reviewed inventory.`
      );
    }
  }

  for (const entry of durableEntries) {
    const artifact = artifactsByLocator.get(entry.acceptedLocator);
    if (
      !artifact
      || artifact.kind !== entry.kind
      || artifact.classification !== entry.classification
      || artifact.storage !== entry.storage
      || artifact.sizeBytes !== entry.sizeBytes
      || artifact.sha256 !== entry.sha256
    ) {
      throw new Error(
        `${entry.classification} artifact ${entry.sourceLocator} does not match its manifest entry.`
      );
    }
  }
}

function isDurableArtifact(artifact: ExperimentArtifactRecord): boolean {
  return artifact.classification === 'required' || artifact.classification === 'optional';
}

function validateAcceptedManifestPath(
  input: MaterializeExperimentAcceptedEvidenceInput,
  manifestPath: string
): void {
  const portablePath = normalizeWorkspaceRelativePath(input.workspaceRoot, manifestPath);
  const acceptedRoot = `${input.inventory.experimentRoot}/evidence/accepted/`;

  if (!portablePath.startsWith(acceptedRoot)) {
    throw new Error(`Accepted manifest path must be inside ${acceptedRoot}`);
  }
}

function isDurableEntry(
  entry: ExperimentEvidenceInventoryEntry
): entry is ExperimentEvidenceInventoryEntry & {
  classification: 'required' | 'optional';
} {
  return entry.classification === 'required' || entry.classification === 'optional';
}

function requireDurableMetadata(
  entry: ExperimentEvidenceInventoryEntry & { classification: 'required' | 'optional' }
): MaterializableInventoryEntry {
  if (!entry.acceptedLocator || !entry.sha256) {
    throw new Error(`${entry.classification} artifact ${entry.sourceLocator} has incomplete durable metadata.`);
  }

  return entry as MaterializableInventoryEntry;
}

function toSourceArtifact(entry: MaterializableInventoryEntry): ExperimentArtifactRecord {
  return {
    id: entry.sourceLocator,
    kind: entry.kind,
    classification: entry.classification,
    storage: entry.storage,
    ...(entry.role ? { role: entry.role } : {}),
    locator: entry.sourceLocator,
    sizeBytes: entry.sizeBytes,
    sha256: entry.sha256,
  };
}

async function copyFileAtomically(
  workspaceRoot: string,
  sourceLocator: string,
  acceptedLocator: string
): Promise<void> {
  const sourcePath = resolveWorkspacePath(workspaceRoot, sourceLocator);
  const acceptedPath = resolveWorkspacePath(workspaceRoot, acceptedLocator);
  const temporaryPath = `${acceptedPath}.tmp-${process.pid}`;

  await mkdir(path.dirname(acceptedPath), { recursive: true });
  await rm(temporaryPath, { force: true });

  try {
    await copyFile(sourcePath, temporaryPath);
    await rename(temporaryPath, acceptedPath);
  } finally {
    await rm(temporaryPath, { force: true });
  }
}

async function writeJsonAtomically(
  workspaceRoot: string,
  locator: string,
  value: unknown
): Promise<void> {
  const targetPath = resolveWorkspacePath(workspaceRoot, locator);
  const temporaryPath = `${targetPath}.tmp-${process.pid}`;

  await mkdir(path.dirname(targetPath), { recursive: true });
  await rm(temporaryPath, { force: true });

  try {
    await writeFile(temporaryPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
    await rename(temporaryPath, targetPath);
  } finally {
    await rm(temporaryPath, { force: true });
  }
}

function resolveWorkspacePath(workspaceRoot: string, locator: string): string {
  return path.resolve(workspaceRoot, normalizeWorkspaceRelativePath(workspaceRoot, locator));
}
