import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

import { runExperiment01VisualRefinementDailyRunner } from './packages/delivery-runner/src/index.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experimentRoot = path.join(repoRoot, 'examples/experiment-01-cruip-simple-light');
const artifactRoot = process.env.EXPERIMENT_01_ARTIFACT_ROOT || path.join(experimentRoot, 'artifacts');
const deliveryReportPath = process.env.EXPERIMENT_01_DELIVERY_REPORT_PATH || path.join(artifactRoot, 'delivery-report.json');
const evaluationOutputPath = process.env.VISUAL_REFINEMENT_LOOP_OUTPUT_PATH
  || path.join(artifactRoot, 'visual-refinement-loop', 'evaluation.json');
const previousMismatchRatio = parseOptionalNumber(process.env.VISUAL_REFINEMENT_PREVIOUS_MISMATCH_RATIO);
const iteration = parseOptionalInteger(process.env.VISUAL_REFINEMENT_ITERATION);
const writeLedger = process.env.VISUAL_REFINEMENT_WRITE_LEDGER === '1'
  || process.env.VISUAL_REFINEMENT_WRITE_LEDGER === 'true';

const handoff = await runExperiment01VisualRefinementDailyRunner({
  deliveryReportPath,
  evaluationOutputPath,
  previousMismatchRatio,
  iteration,
  ledger: writeLedger
    ? {
        artifactRoot,
        previousMismatchRatio,
      }
    : undefined,
});

console.log(JSON.stringify(handoff, null, 2));

function parseOptionalNumber(value) {
  if (!value) return undefined;

  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    throw new Error(`Expected numeric VISUAL_REFINEMENT_PREVIOUS_MISMATCH_RATIO, received: ${value}`);
  }

  return parsed;
}

function parseOptionalInteger(value) {
  if (!value) return undefined;

  const parsed = Number(value);
  if (!Number.isInteger(parsed)) {
    throw new Error(`Expected integer VISUAL_REFINEMENT_ITERATION, received: ${value}`);
  }

  return parsed;
}
