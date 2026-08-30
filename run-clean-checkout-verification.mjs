import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import { runExperimentCleanCheckoutVerification } from './packages/delivery-runner/src/experiment-clean-checkout-verification.ts';

const workspaceRoot = path.dirname(fileURLToPath(import.meta.url));
const requestedSnapshotRoot = process.env.CLEAN_CHECKOUT_ROOT?.trim();
const snapshotRoot = requestedSnapshotRoot
  ? path.resolve(requestedSnapshotRoot)
  : await mkdtemp(path.join(tmpdir(), 'design-to-production-clean-checkout-'));
const runId = process.env.CLEAN_CHECKOUT_RUN_ID?.trim()
  || `clean-checkout-exp01-${Date.now()}`;
const keepSnapshot = process.env.CLEAN_CHECKOUT_KEEP === '1';
let completed = false;

try {
  const result = await runExperimentCleanCheckoutVerification({
    workspaceRoot,
    snapshotRoot,
    runId,
  });
  completed = true;
  console.log(JSON.stringify({
    ...result,
    snapshotRetained: keepSnapshot,
  }, null, 2));
} finally {
  if (completed && !keepSnapshot && !requestedSnapshotRoot) {
    await rm(snapshotRoot, { recursive: true, force: true });
  } else if (!completed || keepSnapshot) {
    console.error(`Clean-checkout snapshot retained at ${snapshotRoot}`);
  }
}
