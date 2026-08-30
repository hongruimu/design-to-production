import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

import {
  runExperimentBaselineSuite,
} from './packages/delivery-runner/src/experiment-baseline-suite.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experiment01EvaluationPath = process.env.EXPERIMENT_01_BASELINE_EVALUATION_PATH?.trim()
  || undefined;
const experiment01WorkspaceRoot = process.env.EXPERIMENT_01_BASELINE_WORKSPACE_ROOT || repoRoot;
const experiment01ManifestPath = process.env.EXPERIMENT_01_BASELINE_MANIFEST_PATH
  || 'examples/experiment-01-cruip-simple-light/evidence/accepted/baseline-manifest.json';
const experiment02WorkspaceRoot = process.env.EXPERIMENT_02_BASELINE_WORKSPACE_ROOT || repoRoot;
const experiment02ManifestPath = process.env.EXPERIMENT_02_BASELINE_MANIFEST_PATH
  || 'examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json';

const result = await runExperimentBaselineSuite({
  experiment01EvaluationPath,
  experiment01WorkspaceRoot,
  experiment01ManifestPath,
  experiment02WorkspaceRoot,
  experiment02ManifestPath,
});

console.log(JSON.stringify(result, null, 2));

if (result.status !== 'passed') {
  process.exitCode = 1;
}
