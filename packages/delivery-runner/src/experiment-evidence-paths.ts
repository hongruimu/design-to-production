import path from 'node:path';

export function normalizeWorkspaceRelativePath(workspaceRoot: string, candidatePath: string): string {
  const normalizedRoot = path.resolve(workspaceRoot);
  const portableCandidate = candidatePath.replaceAll('\\', '/');
  const absoluteCandidate = path.isAbsolute(portableCandidate)
    ? path.resolve(portableCandidate)
    : path.resolve(normalizedRoot, portableCandidate);
  const relativePath = path.relative(normalizedRoot, absoluteCandidate);

  if (relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) {
    throw new Error(`Artifact path is outside workspace root: ${candidatePath}`);
  }

  if (!relativePath || relativePath === '.') {
    throw new Error('Artifact path must identify a file or directory below the workspace root.');
  }

  return relativePath.split(path.sep).join('/');
}
