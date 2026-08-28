import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import {
  prepareExperimentBaselineUpdateCommand,
  updateExperimentBaselineFromCandidate,
} from './packages/delivery-runner/src/index.ts';

const workspaceRoot = path.dirname(fileURLToPath(import.meta.url));
const experimentId = argumentValue('--experiment');
const candidateRunId = process.env.EXPERIMENT_CANDIDATE_RUN_ID ?? '';
const reason = process.env.EXPERIMENT_BASELINE_UPDATE_REASON ?? '';

if (
  experimentId !== 'experiment-01-cruip-simple-light'
  && experimentId !== 'experiment-02-generalization-challenge'
) {
  throw new Error('Baseline update requires a supported --experiment value.');
}

const prepared = prepareExperimentBaselineUpdateCommand({
  workspaceRoot,
  experimentId,
  candidateRunId,
  reason,
});
const result = await updateExperimentBaselineFromCandidate({
  workspaceRoot,
  acceptedRoot: prepared.acceptedRoot,
  candidateRoot: prepared.candidateRoot,
  generatedProjectRoot: prepared.generatedProjectRoot,
  acceptedManifestPath: prepared.acceptedManifestPath,
  acceptedRunManifestPath: prepared.acceptedRunManifestPath,
  candidateRunManifestPath: prepared.candidateRunManifestPath,
  comparisonReportPath: prepared.comparisonReportPath,
  candidateRunId: prepared.operation.candidateRunId,
  reason: prepared.operation.reason,
});

console.log(JSON.stringify(result, null, 2));

function argumentValue(name) {
  const prefix = `${name}=`;
  const inline = process.argv.find((argument) => argument.startsWith(prefix));
  if (inline) {
    return inline.slice(prefix.length);
  }
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}
