import { lstat, rename, rm } from 'node:fs/promises';

export interface ExperimentBaselineUpdateRootSwap {
  acceptedRoot: string;
  stagingRoot: string;
  backupRoot: string;
  generatedProjectRoot: string;
  generatedStagingRoot: string;
  generatedBackupRoot: string;
  renamePath?: (from: string, to: string) => Promise<void>;
}

export async function activateExperimentBaselineUpdateRoots(
  input: ExperimentBaselineUpdateRootSwap
): Promise<void> {
  const renamePath = input.renamePath ?? rename;
  let acceptedBackedUp = false;
  let acceptedActivated = false;
  let generatedBackedUp = false;
  let generatedActivated = false;

  try {
    await renamePath(input.acceptedRoot, input.backupRoot);
    acceptedBackedUp = true;
    await renamePath(input.stagingRoot, input.acceptedRoot);
    acceptedActivated = true;
    if (await pathExists(input.generatedProjectRoot)) {
      await renamePath(input.generatedProjectRoot, input.generatedBackupRoot);
      generatedBackedUp = true;
    }
    await renamePath(input.generatedStagingRoot, input.generatedProjectRoot);
    generatedActivated = true;
    await Promise.all([
      rm(input.backupRoot, { recursive: true, force: true }),
      rm(input.generatedBackupRoot, { recursive: true, force: true }),
    ]);
  } catch (error) {
    if (generatedActivated) {
      await rm(input.generatedProjectRoot, { recursive: true, force: true });
    }
    if (generatedBackedUp) {
      await renamePath(input.generatedBackupRoot, input.generatedProjectRoot);
    }
    if (acceptedActivated) {
      await rm(input.acceptedRoot, { recursive: true, force: true });
    }
    if (acceptedBackedUp) {
      await renamePath(input.backupRoot, input.acceptedRoot);
    }
    throw error;
  }
}

async function pathExists(target: string): Promise<boolean> {
  try {
    await lstat(target);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return false;
    }
    throw error;
  }
}
