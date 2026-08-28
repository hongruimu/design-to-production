import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export interface PortableArtifactRecord {
  path: string;
  locator: string;
  diagnosticPath?: string;
  sizeBytes: number;
  sha256: string;
}

export function resolveArtifactWorkspaceRoot(artifactRoot: string, workspaceRoot?: string): string {
  if (workspaceRoot) {
    return path.resolve(workspaceRoot);
  }

  const resolvedArtifactRoot = path.resolve(artifactRoot);
  return findNearestWorkspaceRoot(resolvedArtifactRoot) ?? path.dirname(resolvedArtifactRoot);
}

export function normalizeWorkspaceRelativeArtifactPath(workspaceRoot: string, candidatePath: string): string {
  if (/^[a-zA-Z]:[\\/]/.test(candidatePath) && path.sep !== '\\') {
    throw new Error(`Figma artifact path uses an absolute path outside workspace root: ${candidatePath}`);
  }

  const normalizedRoot = path.resolve(workspaceRoot);
  const absoluteCandidate = path.isAbsolute(candidatePath)
    ? path.resolve(candidatePath)
    : path.resolve(normalizedRoot, candidatePath.replaceAll('\\', path.sep));
  const relativePath = path.relative(normalizedRoot, absoluteCandidate);

  if (!relativePath || relativePath === '.') {
    throw new Error('Figma artifact path must identify a file below the workspace root.');
  }

  if (relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) {
    throw new Error(`Figma artifact path is outside workspace root: ${candidatePath}`);
  }

  return relativePath.split(path.sep).join('/');
}

function findNearestWorkspaceRoot(startPath: string): string | null {
  let currentPath = startPath;

  while (true) {
    if (existsSync(path.join(currentPath, '.git')) || existsSync(path.join(currentPath, 'package-lock.json'))) {
      return currentPath;
    }

    const parentPath = path.dirname(currentPath);
    if (parentPath === currentPath) {
      return null;
    }

    currentPath = parentPath;
  }
}

export async function createPortableArtifactRecord(
  outputPath: string,
  workspaceRoot: string
): Promise<PortableArtifactRecord> {
  const absolutePath = path.resolve(outputPath);
  const content = await readFile(absolutePath);

  return {
    path: absolutePath,
    locator: normalizeWorkspaceRelativeArtifactPath(workspaceRoot, absolutePath),
    diagnosticPath: absolutePath,
    sizeBytes: content.byteLength,
    sha256: createHash('sha256').update(content).digest('hex'),
  };
}
