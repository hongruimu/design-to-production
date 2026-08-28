import { stat } from 'node:fs/promises';
import path from 'node:path';

import { sha256File } from './experiment-evidence-hashing.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentArtifactRole,
} from './experiment-evidence-types.ts';
import { createGeneratedSourceTreeArtifact } from './experiment-generated-source.ts';

export interface ExperimentCandidateFile {
  id: string;
  role: ExperimentArtifactRole;
  path: string;
}

export async function createExperimentCandidateArtifacts(input: {
  workspaceRoot: string;
  candidateRoot: string;
  generatedSourceRoot: string;
  files: ExperimentCandidateFile[];
}): Promise<ExperimentArtifactRecord[]> {
  assertInsideCandidateRoot(input.candidateRoot, input.generatedSourceRoot, 'Generated source');

  const fileArtifacts = await Promise.all(input.files.map(async (file) => {
    assertInsideCandidateRoot(input.candidateRoot, file.path, `Candidate artifact ${file.id}`);
    const measurement = await stat(file.path);

    if (!measurement.isFile()) {
      throw new Error(`Candidate artifact ${file.id} must be a file.`);
    }

    return {
      id: file.id,
      kind: 'file' as const,
      classification: 'regenerable' as const,
      storage: 'regenerable' as const,
      role: file.role,
      locator: normalizeWorkspaceRelativePath(input.workspaceRoot, file.path),
      sizeBytes: measurement.size,
      sha256: await sha256File(file.path),
    };
  }));
  const generatedSourceArtifact = await createGeneratedSourceTreeArtifact({
    workspaceRoot: input.workspaceRoot,
    generatedSourceRoot: input.generatedSourceRoot,
  });

  return [...fileArtifacts, generatedSourceArtifact];
}

function assertInsideCandidateRoot(candidateRoot: string, candidatePath: string, label: string): void {
  const relativePath = path.relative(path.resolve(candidateRoot), path.resolve(candidatePath));

  if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${path.sep}`)) {
    throw new Error(`${label} must be inside candidate root.`);
  }
}
