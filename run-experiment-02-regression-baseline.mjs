import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

import {
  EXPERIMENT_02_BASELINE_RESULT_SCHEMA_VERSION,
  runExperiment02BaselineCommand,
} from './packages/delivery-runner/src/experiment-02-baseline-command.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = process.env.EXPERIMENT_02_BASELINE_WORKSPACE_ROOT || repoRoot;
const manifestPath = process.env.EXPERIMENT_02_BASELINE_MANIFEST_PATH
  || 'examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json';

try {
  const result = await runExperiment02BaselineCommand({
    workspaceRoot,
    manifestPath,
  });

  console.log(JSON.stringify(result, null, 2));

  if (result.status !== 'passed') {
    process.exitCode = 1;
  }
} catch (error) {
  console.error(JSON.stringify({
    schemaVersion: EXPERIMENT_02_BASELINE_RESULT_SCHEMA_VERSION,
    status: 'failed',
    failedPhase: 'workflow-readiness',
    failures: [{
      phase: 'workflow-readiness',
      reason: error instanceof Error ? error.message : String(error),
    }],
  }, null, 2));
  process.exitCode = 1;
}
