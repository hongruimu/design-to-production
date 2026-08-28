import { createHash } from 'node:crypto';
import { lstat, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

export const DEFAULT_EXCLUDED_DIRECTORY_NAMES = ['.git', '.next', 'node_modules'] as const;

export const DIRECTORY_TREE_HASH_ALGORITHM =
  'sha256-relative-path-file-digest-v1' as const;

export interface DirectoryTreeMeasurement {
  algorithm: typeof DIRECTORY_TREE_HASH_ALGORITHM;
  fileCount: number;
  sizeBytes: number;
  sha256: string;
  excludedDirectoryNames: string[];
}

export async function sha256File(filePath: string): Promise<string> {
  return createHash('sha256').update(await readFile(filePath)).digest('hex');
}

export async function sha256DirectoryTree(
  directoryPath: string,
  options: { excludedDirectoryNames?: Iterable<string> } = {}
): Promise<string> {
  return (await measureDirectoryTree(directoryPath, options)).sha256;
}

export async function measureDirectoryTree(
  directoryPath: string,
  options: { excludedDirectoryNames?: Iterable<string> } = {}
): Promise<DirectoryTreeMeasurement> {
  const excludedDirectoryNames = [
    ...(options.excludedDirectoryNames ?? DEFAULT_EXCLUDED_DIRECTORY_NAMES),
  ].sort((left, right) => left.localeCompare(right));
  const entries = await collectTreeEntries(
    directoryPath,
    directoryPath,
    new Set(excludedDirectoryNames)
  );
  const hash = createHash('sha256');

  for (const entry of entries.sort((left, right) => left.relativePath.localeCompare(right.relativePath))) {
    hash.update(entry.relativePath);
    hash.update('\0');
    hash.update(entry.sha256);
    hash.update('\n');
  }

  return {
    algorithm: DIRECTORY_TREE_HASH_ALGORITHM,
    fileCount: entries.length,
    sizeBytes: entries.reduce((total, entry) => total + entry.sizeBytes, 0),
    sha256: hash.digest('hex'),
    excludedDirectoryNames,
  };
}

interface TreeEntry {
  relativePath: string;
  sha256: string;
  sizeBytes: number;
}

async function collectTreeEntries(
  rootPath: string,
  currentPath: string,
  excludedDirectoryNames: Set<string>
): Promise<TreeEntry[]> {
  const directoryEntries = await readdir(currentPath, { withFileTypes: true });
  const collected: TreeEntry[] = [];

  for (const directoryEntry of directoryEntries) {
    if (directoryEntry.isDirectory() && excludedDirectoryNames.has(directoryEntry.name)) {
      continue;
    }

    const entryPath = path.join(currentPath, directoryEntry.name);
    const entryStat = await lstat(entryPath);

    if (entryStat.isSymbolicLink()) {
      throw new Error(`Cannot hash symbolic link in generated source tree: ${entryPath}`);
    }

    if (entryStat.isDirectory()) {
      collected.push(...await collectTreeEntries(rootPath, entryPath, excludedDirectoryNames));
      continue;
    }

    if (entryStat.isFile()) {
      collected.push({
        relativePath: path.relative(rootPath, entryPath).split(path.sep).join('/'),
        sha256: await sha256File(entryPath),
        sizeBytes: entryStat.size,
      });
    }
  }

  return collected;
}
