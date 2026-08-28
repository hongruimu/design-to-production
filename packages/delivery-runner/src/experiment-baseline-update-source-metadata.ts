import path from 'node:path';

import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';

export function rewriteExperimentProviderSourceMetadata(input: {
  metadata: Record<string, unknown>;
  workspaceRoot: string;
  candidateRoot: string;
  acceptedRoot: string;
}): Record<string, unknown> {
  const metadata = structuredClone(input.metadata);
  const artifacts = record(metadata.artifacts);
  if (!artifacts) {
    throw new Error('Provider source metadata has no artifacts object.');
  }
  const entries = [artifacts.nodeTree, artifacts.pngBaseline, artifacts.svg]
    .filter((value) => value !== undefined)
    .concat(Array.isArray(artifacts.nodeAssets) ? artifacts.nodeAssets : []);
  const candidateSourceRoot = path.join(input.candidateRoot, 'source');

  for (const value of entries) {
    const artifact = record(value);
    if (!artifact || artifact.status === 'failed') {
      continue;
    }
    const locator = typeof artifact.locator === 'string' ? artifact.locator : undefined;
    if (!locator) {
      throw new Error('Provider source metadata artifact has no portable locator.');
    }
    const sourcePath = path.resolve(
      input.workspaceRoot,
      normalizeWorkspaceRelativePath(input.workspaceRoot, locator)
    );
    assertInside(candidateSourceRoot, sourcePath);
    const acceptedPath = path.join(
      input.acceptedRoot,
      'source',
      path.relative(candidateSourceRoot, sourcePath)
    );
    const acceptedLocator = normalizeWorkspaceRelativePath(input.workspaceRoot, acceptedPath);
    artifact.locator = acceptedLocator;
    artifact.path = acceptedLocator;
  }

  return metadata;
}

function assertInside(root: string, target: string): void {
  const relative = path.relative(path.resolve(root), path.resolve(target));
  if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error('Provider source metadata artifact must be inside candidate source root.');
  }
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}
