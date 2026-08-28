import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { materializeExperimentAcceptedEvidenceFromFiles } from './packages/delivery-runner/src/experiment-evidence-materialization-files.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experiments = [
  'experiment-01-cruip-simple-light',
  'experiment-02-generalization-challenge',
];
const results = [];

for (const experimentId of experiments) {
  const acceptedRoot = `examples/${experimentId}/evidence/accepted`;
  const candidateRoot = `examples/${experimentId}/evidence/candidates/migration-v1`;
  const result = await materializeExperimentAcceptedEvidenceFromFiles({
    workspaceRoot: repoRoot,
    files: {
      inventoryPath: `${acceptedRoot}/artifact-inventory.json`,
      candidateBaselineManifestPath: `${candidateRoot}/baseline-manifest.json`,
      candidateRunManifestPath: `${candidateRoot}/run-manifest.json`,
      acceptedBaselineManifestPath: `${acceptedRoot}/baseline-manifest.json`,
      acceptedRunManifestPath: `${acceptedRoot}/run-manifest.json`,
    },
  });

  results.push({
    experimentId: result.experimentId,
    acceptedRunId: result.acceptedRunId,
    copiedFiles: result.copied.length,
    verifiedRequiredFiles: result.integrity.filter(
      (artifact) => artifact.classification === 'required' && artifact.status === 'verified'
    ).length,
    optionalMissing: result.optionalMissing,
    unresolved: result.unresolved,
    baselineManifestPath: result.baselineManifestPath,
    runManifestPath: result.runManifestPath,
  });
}

console.log(JSON.stringify({
  schemaVersion: 'delivery-runner.experiment-evidence-materialization-run.v1',
  status: 'materialized',
  results,
}, null, 2));
