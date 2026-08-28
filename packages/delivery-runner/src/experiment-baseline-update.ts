import {
  copyFile,
  cp,
  lstat,
  mkdir,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';

import { createExperimentBaselineUpdateFilePlan } from './experiment-baseline-update-files.ts';
import { createExperimentBaselineUpdateManifest } from './experiment-baseline-update-manifest.ts';
import {
  createExperimentBaselineUpdateOperation,
  type ExperimentBaselineUpdateOperation,
} from './experiment-baseline-update-operation.ts';
import type { ExperimentCandidateComparisonReport } from './experiment-candidate-result.ts';
import { createExperimentRunManifest } from './experiment-evidence-contract.ts';
import { measureDirectoryTree, sha256File } from './experiment-evidence-hashing.ts';
import { evaluateExperimentArtifactIntegrity } from './experiment-evidence-integrity.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import { scanExperimentEvidenceSecrets } from './experiment-evidence-secrets.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from './experiment-evidence-types.ts';
import { activateExperimentBaselineUpdateRoots } from './experiment-baseline-update-transaction.ts';
import { rewriteExperimentProviderSourceMetadata } from './experiment-baseline-update-source-metadata.ts';

export interface ExperimentBaselineUpdateResult {
  status: 'updated';
  experimentId: string;
  acceptedRunId: string;
  operation: ExperimentBaselineUpdateOperation;
  acceptedManifestPath: string;
  acceptedRunManifestPath: string;
  previousManifestHistoryPath: string;
}

export async function updateExperimentBaselineFromCandidate(input: {
  workspaceRoot: string;
  acceptedRoot: string;
  candidateRoot: string;
  generatedProjectRoot: string;
  acceptedManifestPath: string;
  acceptedRunManifestPath: string;
  candidateRunManifestPath: string;
  comparisonReportPath: string;
  candidateRunId?: string;
  reason: string;
  updatedAt?: string;
}): Promise<ExperimentBaselineUpdateResult> {
  const workspaceRoot = path.resolve(input.workspaceRoot);
  const acceptedRoot = path.resolve(input.acceptedRoot);
  const candidateRoot = path.resolve(input.candidateRoot);
  const generatedProjectRoot = path.resolve(input.generatedProjectRoot);
  assertInside(workspaceRoot, acceptedRoot, 'Accepted root');
  assertInside(workspaceRoot, candidateRoot, 'Candidate root');
  assertInside(workspaceRoot, generatedProjectRoot, 'Generated project root');
  assertInside(acceptedRoot, input.acceptedManifestPath, 'Accepted baseline manifest');
  assertInside(acceptedRoot, input.acceptedRunManifestPath, 'Accepted run manifest');
  assertInside(candidateRoot, input.candidateRunManifestPath, 'Candidate run manifest');
  assertInside(candidateRoot, input.comparisonReportPath, 'Candidate comparison report');

  const [previousManifestBytes, previousRunManifestBytes, acceptedManifest, acceptedRunManifest, candidateRunManifest, comparison] =
    await Promise.all([
      readFile(input.acceptedManifestPath),
      readFile(input.acceptedRunManifestPath),
      readJson<ExperimentBaselineManifest>(input.acceptedManifestPath),
      readJson<ExperimentRunManifest>(input.acceptedRunManifestPath),
      readJson<ExperimentRunManifest>(input.candidateRunManifestPath),
      readJson<ExperimentCandidateComparisonReport>(input.comparisonReportPath),
    ]);
  const operation = createExperimentBaselineUpdateOperation({
    candidateRunId: input.candidateRunId ?? candidateRunManifest.runId,
    reason: input.reason,
  });

  if (operation.candidateRunId !== candidateRunManifest.runId) {
    throw new Error('Baseline update candidate run id does not match the candidate manifest.');
  }
  if (acceptedRunManifest.runId !== acceptedManifest.acceptedRunId) {
    throw new Error('Accepted run manifest does not match the accepted baseline manifest.');
  }

  const filePlan = createExperimentBaselineUpdateFilePlan({
    workspaceRoot,
    acceptedRoot,
    candidateRoot,
    generatedProjectRoot,
    acceptedManifest,
    candidateRunManifest,
  });
  const safeRunId = encodeURIComponent(candidateRunManifest.runId);
  const stagingRoot = path.join(path.dirname(acceptedRoot), `.${path.basename(acceptedRoot)}.staging-${safeRunId}`);
  const backupRoot = path.join(path.dirname(acceptedRoot), `.${path.basename(acceptedRoot)}.backup-${safeRunId}`);
  const generatedStagingRoot = path.join(
    path.dirname(generatedProjectRoot),
    `.${path.basename(generatedProjectRoot)}.staging-${safeRunId}`
  );
  const generatedBackupRoot = path.join(
    path.dirname(generatedProjectRoot),
    `.${path.basename(generatedProjectRoot)}.backup-${safeRunId}`
  );
  const historyRelative = path.join('history', encodeURIComponent(acceptedManifest.acceptedRunId));
  const historyRoot = path.join(stagingRoot, historyRelative);
  const previousManifestHistoryPath = path.join(
    acceptedRoot,
    historyRelative,
    'baseline-manifest.json'
  );
  const previousManifestLocator = normalizeWorkspaceRelativePath(
    workspaceRoot,
    previousManifestHistoryPath
  );

  await cleanupTemporaryRoots([stagingRoot, backupRoot, generatedStagingRoot, generatedBackupRoot]);

  try {
    await cp(acceptedRoot, stagingRoot, { recursive: true, errorOnExist: true, force: false });
    await removeObsoleteAcceptedFiles({
      workspaceRoot,
      acceptedRoot,
      stagingRoot,
      acceptedManifest,
      proposedArtifacts: filePlan.artifacts,
    });
    await copyCandidateFiles({
      workspaceRoot,
      acceptedRoot,
      stagingRoot,
      candidateRoot,
      candidateRunManifest,
      copies: filePlan.fileCopies,
    });
    await copyDirectoryFiltered(
      filePlan.generatedSource!.sourcePath,
      generatedStagingRoot,
      new Set(filePlan.generatedSource!.excludedDirectoryNames)
    );

    const measuredArtifacts = await measureStagedArtifacts({
      workspaceRoot,
      acceptedRoot,
      stagingRoot,
      generatedProjectRoot,
      generatedStagingRoot,
      artifacts: filePlan.artifacts,
    });
    const updatedAt = input.updatedAt ?? new Date().toISOString();
    const baselineManifest = createExperimentBaselineUpdateManifest({
      acceptedManifest,
      candidateRunManifest,
      comparison,
      reason: operation.reason,
      updatedAt,
      previousManifestBytes,
      previousManifestLocator,
      artifacts: measuredArtifacts,
    });
    const runManifest = createExperimentRunManifest({
      runId: candidateRunManifest.runId,
      experimentId: candidateRunManifest.experimentId,
      requirementId: candidateRunManifest.requirementId,
      generatedAt: candidateRunManifest.generatedAt,
      mode: candidateRunManifest.mode,
      source: { ...candidateRunManifest.source },
      ...(candidateRunManifest.runtimeFingerprint
        ? { runtimeFingerprint: { ...candidateRunManifest.runtimeFingerprint } }
        : {}),
      artifacts: measuredArtifacts,
    });

    await mkdir(historyRoot, { recursive: true });
    await writeFile(path.join(historyRoot, 'baseline-manifest.json'), previousManifestBytes);
    await writeFile(path.join(historyRoot, 'run-manifest.json'), previousRunManifestBytes);
    await writeJson(stagePath(acceptedRoot, stagingRoot, input.acceptedManifestPath), baselineManifest);
    await writeJson(stagePath(acceptedRoot, stagingRoot, input.acceptedRunManifestPath), runManifest);
    await verifyStagedEvidence({
      workspaceRoot,
      acceptedRoot,
      stagingRoot,
      generatedProjectRoot,
      generatedStagingRoot,
      manifest: baselineManifest,
    });
    await activateExperimentBaselineUpdateRoots({
      acceptedRoot,
      stagingRoot,
      backupRoot,
      generatedProjectRoot,
      generatedStagingRoot,
      generatedBackupRoot,
    });

    return {
      status: 'updated',
      experimentId: baselineManifest.experimentId,
      acceptedRunId: baselineManifest.acceptedRunId,
      operation,
      acceptedManifestPath: normalizeWorkspaceRelativePath(workspaceRoot, input.acceptedManifestPath),
      acceptedRunManifestPath: normalizeWorkspaceRelativePath(workspaceRoot, input.acceptedRunManifestPath),
      previousManifestHistoryPath: previousManifestLocator,
    };
  } catch (error) {
    await cleanupTemporaryRoots([stagingRoot, generatedStagingRoot]);
    throw error;
  }
}

async function copyCandidateFiles(input: {
  workspaceRoot: string;
  acceptedRoot: string;
  stagingRoot: string;
  candidateRoot: string;
  candidateRunManifest: ExperimentRunManifest;
  copies: Array<{ artifactId: string; sourcePath: string; targetPath: string }>;
}): Promise<void> {
  const candidateById = new Map(input.candidateRunManifest.artifacts.map((artifact) => [artifact.id, artifact]));
  for (const copy of input.copies) {
    const targetPath = stagePath(input.acceptedRoot, input.stagingRoot, copy.targetPath);
    await mkdir(path.dirname(targetPath), { recursive: true });
    const candidate = candidateById.get(copy.artifactId);
    if (candidate?.role === 'source-metadata' && input.candidateRunManifest.mode === 'provider-refresh') {
      const metadata = rewriteExperimentProviderSourceMetadata({
        metadata: JSON.parse(await readFile(copy.sourcePath, 'utf8')) as Record<string, unknown>,
        workspaceRoot: input.workspaceRoot,
        candidateRoot: input.candidateRoot,
        acceptedRoot: input.acceptedRoot,
      });
      await writeJson(targetPath, metadata);
    } else {
      await copyFile(copy.sourcePath, targetPath);
    }
  }
}

async function measureStagedArtifacts(input: {
  workspaceRoot: string;
  acceptedRoot: string;
  stagingRoot: string;
  generatedProjectRoot: string;
  generatedStagingRoot: string;
  artifacts: ExperimentArtifactRecord[];
}): Promise<ExperimentArtifactRecord[]> {
  return Promise.all(input.artifacts.map(async (artifact) => {
    if (!artifact.locator) {
      return { ...artifact };
    }
    const finalPath = path.resolve(input.workspaceRoot, artifact.locator);
    const stagedPath = finalPath === input.generatedProjectRoot
      ? input.generatedStagingRoot
      : stagePath(input.acceptedRoot, input.stagingRoot, finalPath);

    if (artifact.kind === 'directory') {
      const measurement = await measureDirectoryTree(stagedPath, {
        excludedDirectoryNames: artifact.tree?.excludedDirectoryNames,
      });
      return {
        ...artifact,
        sizeBytes: measurement.sizeBytes,
        sha256: measurement.sha256,
        tree: {
          algorithm: measurement.algorithm,
          fileCount: measurement.fileCount,
          excludedDirectoryNames: measurement.excludedDirectoryNames,
        },
      };
    }

    const measurement = await stat(stagedPath);
    return { ...artifact, sizeBytes: measurement.size, sha256: await sha256File(stagedPath) };
  }));
}

async function verifyStagedEvidence(input: {
  workspaceRoot: string;
  acceptedRoot: string;
  stagingRoot: string;
  generatedProjectRoot: string;
  generatedStagingRoot: string;
  manifest: ExperimentBaselineManifest;
}): Promise<void> {
  const stagedArtifacts = input.manifest.artifacts.map((artifact) => {
    if (!artifact.locator) {
      return artifact;
    }
    const finalPath = path.resolve(input.workspaceRoot, artifact.locator);
    const stagedPath = finalPath === input.generatedProjectRoot
      ? input.generatedStagingRoot
      : stagePath(input.acceptedRoot, input.stagingRoot, finalPath);
    return {
      ...artifact,
      locator: normalizeWorkspaceRelativePath(input.workspaceRoot, stagedPath),
    };
  });
  const integrity = await evaluateExperimentArtifactIntegrity({
    workspaceRoot: input.workspaceRoot,
    artifacts: stagedArtifacts,
  });
  if (integrity.failures.length > 0) {
    throw new Error(integrity.failures[0].reason);
  }
  const secretFailures = await scanExperimentEvidenceSecrets({ artifacts: integrity.artifacts });
  if (secretFailures.length > 0) {
    throw new Error(secretFailures[0].reason);
  }
}

async function removeObsoleteAcceptedFiles(input: {
  workspaceRoot: string;
  acceptedRoot: string;
  stagingRoot: string;
  acceptedManifest: ExperimentBaselineManifest;
  proposedArtifacts: ExperimentArtifactRecord[];
}): Promise<void> {
  const retained = new Set(input.proposedArtifacts.map((artifact) => artifact.locator).filter(Boolean));
  for (const artifact of input.acceptedManifest.artifacts) {
    if (!artifact.locator || retained.has(artifact.locator)) {
      continue;
    }
    const finalPath = path.resolve(input.workspaceRoot, artifact.locator);
    if (isInside(input.acceptedRoot, finalPath)) {
      await rm(stagePath(input.acceptedRoot, input.stagingRoot, finalPath), { recursive: true, force: true });
    }
  }
}

async function copyDirectoryFiltered(
  sourceRoot: string,
  targetRoot: string,
  excludedDirectoryNames: Set<string>
): Promise<void> {
  await mkdir(targetRoot, { recursive: true });
  for (const entry of await readdir(sourceRoot, { withFileTypes: true })) {
    if (entry.isDirectory() && excludedDirectoryNames.has(entry.name)) {
      continue;
    }
    const sourcePath = path.join(sourceRoot, entry.name);
    const targetPath = path.join(targetRoot, entry.name);
    const measurement = await lstat(sourcePath);
    if (measurement.isSymbolicLink()) {
      throw new Error(`Cannot accept symbolic link from generated source: ${sourcePath}`);
    }
    if (measurement.isDirectory()) {
      await copyDirectoryFiltered(sourcePath, targetPath, excludedDirectoryNames);
    } else if (measurement.isFile()) {
      await mkdir(path.dirname(targetPath), { recursive: true });
      await copyFile(sourcePath, targetPath);
    }
  }
}

function stagePath(acceptedRoot: string, stagingRoot: string, finalPath: string): string {
  assertInside(acceptedRoot, finalPath, 'Accepted artifact');
  return path.join(stagingRoot, path.relative(acceptedRoot, path.resolve(finalPath)));
}

async function cleanupTemporaryRoots(paths: string[]): Promise<void> {
  await Promise.all(paths.map((target) => rm(target, { recursive: true, force: true })));
}

async function readJson<T>(filePath: string): Promise<T> {
  return JSON.parse(await readFile(filePath, 'utf8')) as T;
}

async function writeJson(filePath: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function isInside(root: string, target: string): boolean {
  const relative = path.relative(path.resolve(root), path.resolve(target));
  return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

function assertInside(root: string, target: string, label: string): void {
  if (!isInside(root, target)) {
    throw new Error(`${label} must be inside ${root}.`);
  }
}
