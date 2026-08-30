import { execFile } from 'node:child_process';
import { copyFile, lstat, mkdir, readlink, symlink } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export interface MaterializeGitVisibleSnapshotInput {
  workspaceRoot: string;
  snapshotRoot: string;
}

export interface MaterializeGitVisibleSnapshotResult {
  files: string[];
}

export async function materializeGitVisibleSnapshot(
  input: MaterializeGitVisibleSnapshotInput
): Promise<MaterializeGitVisibleSnapshotResult> {
  const { stdout } = await execFileAsync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
    { cwd: input.workspaceRoot, encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 }
  );
  const files = Buffer.from(stdout)
    .toString('utf8')
    .split('\0')
    .filter(Boolean)
    .map(validateRelativePath)
    .sort();

  for (const relativePath of files) {
    const sourcePath = path.join(input.workspaceRoot, relativePath);
    const targetPath = path.join(input.snapshotRoot, relativePath);
    const sourceStats = await lstat(sourcePath);

    await mkdir(path.dirname(targetPath), { recursive: true });
    if (sourceStats.isSymbolicLink()) {
      await symlink(await readlink(sourcePath), targetPath);
    } else if (sourceStats.isFile()) {
      await copyFile(sourcePath, targetPath);
    }
  }

  return { files };
}

function validateRelativePath(value: string): string {
  const normalized = value.split(path.sep).join('/');
  if (
    !normalized
    || normalized.startsWith('/')
    || normalized.split('/').some((segment) => !segment || segment === '.' || segment === '..')
  ) {
    throw new Error(`Git-visible snapshot path must be repository-relative: ${value}`);
  }
  return normalized;
}
