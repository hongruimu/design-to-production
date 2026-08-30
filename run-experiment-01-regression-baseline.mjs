import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

import {
  runExperiment01BaselineCommand,
  runExperiment01RegressionBaseline,
} from './packages/delivery-runner/src/index.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const evaluationPath = process.env.EXPERIMENT_01_BASELINE_EVALUATION_PATH?.trim() || undefined;
const workspaceRoot = process.env.EXPERIMENT_01_BASELINE_WORKSPACE_ROOT || repoRoot;
const manifestPath = process.env.EXPERIMENT_01_BASELINE_MANIFEST_PATH
  || 'examples/experiment-01-cruip-simple-light/evidence/accepted/baseline-manifest.json';
const mode = parseMode(process.env.EXPERIMENT_01_BASELINE_MODE);

try {
  const result = evaluationPath
    ? await runExperiment01RegressionBaseline({
        evaluationPath,
        mode,
        updateReason: process.env.EXPERIMENT_01_BASELINE_UPDATE_REASON,
      })
    : await runExperiment01BaselineCommand({
        workspaceRoot,
        manifestPath,
      });

  console.log(JSON.stringify(result, null, 2));

  if (result.status !== 'passed') {
    process.exitCode = 1;
  }
} catch (error) {
  console.error(JSON.stringify({
    schemaVersion: 'delivery-runner.experiment-baseline-execution-error.v1',
    status: 'failed',
    failedPhase: 'workflow-readiness',
    failures: [{
      phase: 'workflow-readiness',
      reason: error instanceof Error ? error.message : String(error),
    }],
  }, null, 2));
  process.exitCode = 1;
}

function parseMode(value) {
  if (!value) return undefined;
  if (value === 'check' || value === 'update') return value;

  throw new Error(`Expected EXPERIMENT_01_BASELINE_MODE to be "check" or "update", received: ${value}`);
}
