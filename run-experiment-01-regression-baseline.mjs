import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

import { runExperiment01RegressionBaseline } from './packages/delivery-runner/src/index.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experimentRoot = path.join(repoRoot, 'examples/experiment-01-cruip-simple-light');
const artifactRoot = process.env.EXPERIMENT_01_ARTIFACT_ROOT || path.join(experimentRoot, 'artifacts');
const evaluationPath = process.env.EXPERIMENT_01_BASELINE_EVALUATION_PATH
  || path.join(artifactRoot, 'visual-refinement-loop', 'evaluation.json');
const scanEvidenceFiles = process.env.EXPERIMENT_01_BASELINE_SCAN_EVIDENCE === '0'
  || process.env.EXPERIMENT_01_BASELINE_SCAN_EVIDENCE === 'false'
  ? false
  : true;
const mode = parseMode(process.env.EXPERIMENT_01_BASELINE_MODE);

const result = await runExperiment01RegressionBaseline({
  evaluationPath,
  scanEvidenceFiles,
  mode,
  updateReason: process.env.EXPERIMENT_01_BASELINE_UPDATE_REASON,
});

console.log(JSON.stringify(result, null, 2));

if (result.status !== 'passed') {
  process.exitCode = 1;
}

function parseMode(value) {
  if (!value) return undefined;
  if (value === 'check' || value === 'update') return value;

  throw new Error(`Expected EXPERIMENT_01_BASELINE_MODE to be "check" or "update", received: ${value}`);
}
