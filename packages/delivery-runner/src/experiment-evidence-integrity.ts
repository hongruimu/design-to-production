import { createHash } from 'node:crypto';
import { lstat, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

import {
  DEFAULT_EXCLUDED_DIRECTORY_NAMES,
  sha256DirectoryTree,
} from './experiment-evidence-hashing.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import type { ExperimentArtifactRecord } from './experiment-evidence-types.ts';

export type ExperimentArtifactIntegrityStatus =
  | 'verified'
  | 'optional-missing'
  | 'skipped'
  | 'failed';

export interface ExperimentArtifactIntegrityOutcome {
  artifactId: string;
  classification: ExperimentArtifactRecord['classification'];
  role?: ExperimentArtifactRecord['role'];
  locator?: string;
  status: ExperimentArtifactIntegrityStatus;
  resolvedPath?: string;
  reason?: string;
}

export interface ExperimentArtifactIntegrityFailure {
  artifactId: string;
  reason: string;
}

export interface EvaluateExperimentArtifactIntegrityInput {
  workspaceRoot: string;
  artifacts: ExperimentArtifactRecord[];
  readFileBytes?: (filePath: string) => Promise<Uint8Array>;
}

export interface ExperimentArtifactIntegrityResult {
  artifacts: ExperimentArtifactIntegrityOutcome[];
  failures: ExperimentArtifactIntegrityFailure[];
}

export async function evaluateExperimentArtifactIntegrity(
  input: EvaluateExperimentArtifactIntegrityInput
): Promise<ExperimentArtifactIntegrityResult> {
  const outcomes: ExperimentArtifactIntegrityOutcome[] = [];
  const failures: ExperimentArtifactIntegrityFailure[] = [];
  const readFileBytes = input.readFileBytes ?? readFile;

  for (const artifact of input.artifacts) {
    const outcome = await evaluateArtifact(input.workspaceRoot, artifact, readFileBytes);
    outcomes.push(outcome);

    if (outcome.status === 'failed') {
      failures.push({
        artifactId: artifact.id,
        reason: outcome.reason ?? `Artifact ${artifact.id} failed integrity verification.`,
      });
    }
  }

  return { artifacts: outcomes, failures };
}

async function evaluateArtifact(
  workspaceRoot: string,
  artifact: ExperimentArtifactRecord,
  readFileBytes: (filePath: string) => Promise<Uint8Array>
): Promise<ExperimentArtifactIntegrityOutcome> {
  if (artifact.classification === 'regenerable' || artifact.classification === 'local-only') {
    return {
      artifactId: artifact.id,
      classification: artifact.classification,
      ...(artifact.role ? { role: artifact.role } : {}),
      ...(artifact.locator ? { locator: artifact.locator } : {}),
      status: 'skipped',
    };
  }

  if (artifact.storage === 'external') {
    return unavailableOutcome(
      artifact,
      `${artifactLabel(artifact)} uses external storage without a configured materializer.`
    );
  }

  if (!artifact.locator) {
    return failedOutcome(artifact, `${artifactLabel(artifact)} has no locator.`);
  }

  let resolvedPath: string;

  try {
    const relativePath = normalizeWorkspaceRelativePath(workspaceRoot, artifact.locator);
    resolvedPath = path.resolve(workspaceRoot, relativePath);
  } catch {
    return failedOutcome(artifact, `${artifactLabel(artifact)} has a non-portable locator.`);
  }

  let artifactStat;

  try {
    artifactStat = await lstat(resolvedPath);
  } catch (error) {
    if (isMissingFileError(error)) {
      return unavailableOutcome(
        artifact,
        `${artifactLabel(artifact)} is missing at ${artifact.locator}.`
      );
    }

    return failedOutcome(artifact, `${artifactLabel(artifact)} is unreadable.`);
  }

  const actualKind = artifactStat.isFile()
    ? 'file'
    : artifactStat.isDirectory()
      ? 'directory'
      : 'other';

  if (actualKind !== artifact.kind) {
    return failedOutcome(
      artifact,
      `${artifactLabel(artifact)} expected ${artifact.kind} but found ${actualKind}.`,
      resolvedPath
    );
  }

  try {
    const actual = artifact.kind === 'file'
      ? await fileIntegrity(resolvedPath, readFileBytes)
      : await directoryIntegrity(resolvedPath);

    if (artifact.sizeBytes === undefined || actual.sizeBytes !== artifact.sizeBytes) {
      return failedOutcome(
        artifact,
        `${artifactLabel(artifact)} size mismatch: expected ${artifact.sizeBytes ?? 'missing'}, received ${actual.sizeBytes}.`,
        resolvedPath
      );
    }

    if (!artifact.sha256 || actual.sha256 !== artifact.sha256.toLowerCase()) {
      return failedOutcome(
        artifact,
        `${artifactLabel(artifact)} SHA-256 mismatch.`,
        resolvedPath
      );
    }

    return {
      artifactId: artifact.id,
      classification: artifact.classification,
      ...(artifact.role ? { role: artifact.role } : {}),
      ...(artifact.locator ? { locator: artifact.locator } : {}),
      status: 'verified',
      resolvedPath,
    };
  } catch {
    return failedOutcome(artifact, `${artifactLabel(artifact)} is unreadable.`, resolvedPath);
  }
}

async function fileIntegrity(
  filePath: string,
  readFileBytes: (filePath: string) => Promise<Uint8Array>
): Promise<{ sizeBytes: number; sha256: string }> {
  const content = await readFileBytes(filePath);

  return {
    sizeBytes: content.byteLength,
    sha256: createHash('sha256').update(content).digest('hex'),
  };
}

async function directoryIntegrity(directoryPath: string): Promise<{ sizeBytes: number; sha256: string }> {
  return {
    sizeBytes: await directorySize(directoryPath),
    sha256: await sha256DirectoryTree(directoryPath),
  };
}

async function directorySize(directoryPath: string): Promise<number> {
  const excludedDirectories = new Set<string>(DEFAULT_EXCLUDED_DIRECTORY_NAMES);
  const entries = await readdir(directoryPath, { withFileTypes: true });
  let sizeBytes = 0;

  for (const entry of entries) {
    if (entry.isDirectory() && excludedDirectories.has(entry.name)) {
      continue;
    }

    const entryPath = path.join(directoryPath, entry.name);
    const entryStat = await lstat(entryPath);

    if (entryStat.isSymbolicLink()) {
      throw new Error(`Cannot inspect symbolic link: ${entryPath}`);
    }

    sizeBytes += entryStat.isDirectory()
      ? await directorySize(entryPath)
      : entryStat.isFile()
        ? entryStat.size
        : 0;
  }

  return sizeBytes;
}

function unavailableOutcome(
  artifact: ExperimentArtifactRecord,
  reason: string
): ExperimentArtifactIntegrityOutcome {
  if (artifact.classification === 'optional') {
    return {
      artifactId: artifact.id,
      classification: artifact.classification,
      ...(artifact.role ? { role: artifact.role } : {}),
      ...(artifact.locator ? { locator: artifact.locator } : {}),
      status: 'optional-missing',
      reason,
    };
  }

  return failedOutcome(artifact, reason);
}

function failedOutcome(
  artifact: ExperimentArtifactRecord,
  reason: string,
  resolvedPath?: string
): ExperimentArtifactIntegrityOutcome {
  return {
    artifactId: artifact.id,
    classification: artifact.classification,
    ...(artifact.role ? { role: artifact.role } : {}),
    ...(artifact.locator ? { locator: artifact.locator } : {}),
    status: 'failed',
    ...(resolvedPath ? { resolvedPath } : {}),
    reason,
  };
}

function artifactLabel(artifact: ExperimentArtifactRecord): string {
  return `${capitalize(artifact.classification)} artifact ${artifact.id}`;
}

function capitalize(value: string): string {
  return `${value.slice(0, 1).toUpperCase()}${value.slice(1)}`;
}

function isMissingFileError(error: unknown): boolean {
  return (error as NodeJS.ErrnoException).code === 'ENOENT';
}
