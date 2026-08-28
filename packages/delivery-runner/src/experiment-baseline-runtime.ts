import { readFile } from 'node:fs/promises';
import path from 'node:path';

import {
  evaluateExperimentArchiveIntegrity,
  type ExperimentArchiveIntegrityResult,
} from './experiment-evidence-archive.ts';
import { createExperimentBaselineManifest } from './experiment-evidence-contract.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import {
  EXPERIMENT_BASELINE_SCHEMA_VERSION,
  type CreateExperimentBaselineManifestInput,
  type ExperimentBaselineManifest,
} from './experiment-evidence-types.ts';

export interface ExperimentBaselineArchiveEvaluation {
  status: ExperimentArchiveIntegrityResult['status'];
  manifestPath: string;
  manifest: ExperimentBaselineManifest;
  archive: ExperimentArchiveIntegrityResult;
}

export async function loadExperimentBaselineManifest(input: {
  workspaceRoot: string;
  manifestPath: string;
}): Promise<ExperimentBaselineManifest> {
  const manifestPath = normalizeWorkspaceRelativePath(
    input.workspaceRoot,
    input.manifestPath
  );
  const parsed = await readJson(path.resolve(input.workspaceRoot, manifestPath), manifestPath);

  if (
    !isRecord(parsed)
    || parsed.schemaVersion !== EXPERIMENT_BASELINE_SCHEMA_VERSION
  ) {
    throw new Error(
      `Unsupported experiment baseline schema in ${manifestPath}; expected ${EXPERIMENT_BASELINE_SCHEMA_VERSION}.`
    );
  }

  return createExperimentBaselineManifest(
    parsed as unknown as CreateExperimentBaselineManifestInput
  );
}

export async function evaluateExperimentBaselineArchive(input: {
  workspaceRoot: string;
  manifestPath: string;
  readFileBytes?: (filePath: string) => Promise<Uint8Array>;
}): Promise<ExperimentBaselineArchiveEvaluation> {
  const manifestPath = normalizeWorkspaceRelativePath(
    input.workspaceRoot,
    input.manifestPath
  );
  const manifest = await loadExperimentBaselineManifest({
    workspaceRoot: input.workspaceRoot,
    manifestPath,
  });
  const archive = await evaluateExperimentArchiveIntegrity({
    workspaceRoot: input.workspaceRoot,
    manifest,
    ...(input.readFileBytes ? { readFileBytes: input.readFileBytes } : {}),
  });

  return {
    status: archive.status,
    manifestPath,
    manifest,
    archive,
  };
}

async function readJson(filePath: string, manifestPath: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(filePath, 'utf8')) as unknown;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`Could not read experiment baseline manifest ${manifestPath}: ${reason}`);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
