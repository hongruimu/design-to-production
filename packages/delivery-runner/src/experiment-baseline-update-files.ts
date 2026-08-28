import path from 'node:path';

import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from './experiment-evidence-types.ts';

export interface ExperimentBaselineUpdateFileCopy {
  artifactId: string;
  sourcePath: string;
  targetPath: string;
}

export interface ExperimentBaselineUpdateGeneratedSource {
  sourcePath: string;
  targetPath: string;
  excludedDirectoryNames: string[];
}

export interface ExperimentBaselineUpdateFilePlan {
  artifacts: ExperimentArtifactRecord[];
  fileCopies: ExperimentBaselineUpdateFileCopy[];
  generatedSource?: ExperimentBaselineUpdateGeneratedSource;
}

export function createExperimentBaselineUpdateFilePlan(input: {
  workspaceRoot: string;
  acceptedRoot: string;
  candidateRoot: string;
  generatedProjectRoot: string;
  acceptedManifest: ExperimentBaselineManifest;
  candidateRunManifest: ExperimentRunManifest;
}): ExperimentBaselineUpdateFilePlan {
  const workspaceRoot = path.resolve(input.workspaceRoot);
  const acceptedRoot = path.resolve(input.acceptedRoot);
  const candidateRoot = path.resolve(input.candidateRoot);
  const generatedProjectRoot = path.resolve(input.generatedProjectRoot);
  assertBelow(workspaceRoot, acceptedRoot, 'Accepted root');
  assertBelow(workspaceRoot, candidateRoot, 'Candidate root');
  assertBelow(workspaceRoot, generatedProjectRoot, 'Generated project root');

  const acceptedById = new Map(input.acceptedManifest.artifacts.map((artifact) => [artifact.id, artifact]));
  const candidateIds = new Set(input.candidateRunManifest.artifacts.map((artifact) => artifact.id));
  const artifacts: ExperimentArtifactRecord[] = [];
  const fileCopies: ExperimentBaselineUpdateFileCopy[] = [];
  let generatedSource: ExperimentBaselineUpdateGeneratedSource | undefined;

  for (const candidate of input.candidateRunManifest.artifacts) {
    const sourcePath = resolveCandidateArtifact(workspaceRoot, candidateRoot, candidate);
    const existing = acceptedById.get(candidate.id);

    if (candidate.kind === 'directory') {
      if (candidate.role !== 'generated-source' || !candidate.tree) {
        throw new Error(`Candidate directory artifact ${candidate.id} is not supported for baseline update.`);
      }
      const locator = existing?.locator
        ?? normalizeWorkspaceRelativePath(workspaceRoot, generatedProjectRoot);
      if (path.resolve(workspaceRoot, locator) !== generatedProjectRoot) {
        throw new Error('Generated-source accepted locator does not match the configured generated project root.');
      }
      artifacts.push({
        ...candidate,
        classification: 'regenerable',
        storage: 'regenerable',
        locator,
      });
      generatedSource = {
        sourcePath,
        targetPath: generatedProjectRoot,
        excludedDirectoryNames: [...candidate.tree.excludedDirectoryNames],
      };
      continue;
    }

    const locator = existing?.locator
      ?? providerSourceAcceptedLocator({
        workspaceRoot,
        acceptedRoot,
        candidateRoot,
        candidate,
        mode: input.candidateRunManifest.mode,
      });
    const targetPath = path.resolve(workspaceRoot, locator);
    assertBelow(acceptedRoot, targetPath, `Accepted artifact ${candidate.id}`);
    artifacts.push({
      ...candidate,
      classification: existing?.classification === 'optional' ? 'optional' : 'required',
      storage: existing?.storage === 'external' || existing?.storage === 'git-lfs'
        ? existing.storage
        : 'git',
      locator,
    });
    fileCopies.push({ artifactId: candidate.id, sourcePath, targetPath });
  }

  const retainAcceptedSource = input.candidateRunManifest.mode === 'cached-source';
  for (const accepted of input.acceptedManifest.artifacts) {
    if (candidateIds.has(accepted.id)) {
      continue;
    }
    const locator = accepted.locator;
    const retain = locator && (
      (retainAcceptedSource && isBelowLocator(workspaceRoot, path.join(acceptedRoot, 'source'), locator))
      || isBelowLocator(workspaceRoot, path.join(acceptedRoot, 'source', 'fonts'), locator)
    );
    if (retain) {
      artifacts.push({ ...accepted });
    }
  }

  if (!generatedSource) {
    throw new Error('Baseline update candidate must include generated-source evidence.');
  }

  return { artifacts, fileCopies, generatedSource };
}

function resolveCandidateArtifact(
  workspaceRoot: string,
  candidateRoot: string,
  artifact: ExperimentArtifactRecord
): string {
  if (!artifact.locator) {
    throw new Error(`Candidate artifact ${artifact.id} has no locator.`);
  }
  const artifactPath = path.resolve(
    workspaceRoot,
    normalizeWorkspaceRelativePath(workspaceRoot, artifact.locator)
  );
  assertBelow(candidateRoot, artifactPath, `Candidate artifact ${artifact.id}`);
  return artifactPath;
}

function providerSourceAcceptedLocator(input: {
  workspaceRoot: string;
  acceptedRoot: string;
  candidateRoot: string;
  candidate: ExperimentArtifactRecord;
  mode: ExperimentRunManifest['mode'];
}): string {
  if (input.mode === 'cached-source') {
    throw new Error(`Candidate artifact ${input.candidate.id} has no accepted destination.`);
  }
  const sourceRoot = path.join(input.candidateRoot, 'source');
  const candidatePath = path.resolve(input.workspaceRoot, input.candidate.locator!);
  assertBelow(sourceRoot, candidatePath, `New provider artifact ${input.candidate.id}`);
  return normalizeWorkspaceRelativePath(
    input.workspaceRoot,
    path.join(input.acceptedRoot, 'source', path.relative(sourceRoot, candidatePath))
  );
}

function isBelowLocator(workspaceRoot: string, root: string, locator: string): boolean {
  try {
    const target = path.resolve(workspaceRoot, normalizeWorkspaceRelativePath(workspaceRoot, locator));
    const relative = path.relative(path.resolve(root), target);
    return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`);
  } catch {
    return false;
  }
}

function assertBelow(root: string, target: string, label: string): void {
  const relative = path.relative(path.resolve(root), path.resolve(target));
  if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error(`${label} must be inside ${root}.`);
  }
}
