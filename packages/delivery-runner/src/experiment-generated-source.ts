import path from 'node:path';

import { measureDirectoryTree } from './experiment-evidence-hashing.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import type { ExperimentArtifactRecord } from './experiment-evidence-types.ts';

export async function createGeneratedSourceTreeArtifact(input: {
  workspaceRoot: string;
  generatedSourceRoot: string;
}): Promise<ExperimentArtifactRecord> {
  const locator = normalizeWorkspaceRelativePath(
    input.workspaceRoot,
    input.generatedSourceRoot
  );
  const measurement = await measureDirectoryTree(path.resolve(input.workspaceRoot, locator));

  return {
    id: 'generated-source-tree',
    kind: 'directory',
    classification: 'regenerable',
    storage: 'regenerable',
    role: 'generated-source',
    locator,
    sizeBytes: measurement.sizeBytes,
    sha256: measurement.sha256,
    tree: {
      algorithm: measurement.algorithm,
      fileCount: measurement.fileCount,
      excludedDirectoryNames: measurement.excludedDirectoryNames,
    },
  };
}
