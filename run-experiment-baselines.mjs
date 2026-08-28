import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

import {
  runExperimentBaselineSuite,
} from './packages/delivery-runner/src/experiment-baseline-suite.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experiment01ArtifactRoot = process.env.EXPERIMENT_01_ARTIFACT_ROOT
  || path.join(repoRoot, 'examples/experiment-01-cruip-simple-light/artifacts');
const experiment01EvaluationPath = process.env.EXPERIMENT_01_BASELINE_EVALUATION_PATH
  || path.join(experiment01ArtifactRoot, 'visual-refinement-loop', 'evaluation.json');
const experiment02WorkspaceRoot = process.env.EXPERIMENT_02_BASELINE_WORKSPACE_ROOT || repoRoot;
const experiment02ManifestPath = process.env.EXPERIMENT_02_BASELINE_MANIFEST_PATH
  || 'examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json';

const result = await runExperimentBaselineSuite({
  experiment01EvaluationPath,
  experiment02WorkspaceRoot,
  experiment02ManifestPath,
});

console.log(JSON.stringify(result, null, 2));

if (result.status !== 'passed') {
  process.exitCode = 1;
}
