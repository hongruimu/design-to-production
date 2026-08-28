import { readFile } from 'node:fs/promises';

import type { ExperimentArtifactIntegrityOutcome } from './experiment-evidence-integrity.ts';
import type { ExperimentArtifactRole } from './experiment-evidence-types.ts';

export interface Experiment02BaselineEvidence {
  delivery: Record<string, unknown>;
  responsive: Record<string, unknown>;
  evaluation: Record<string, unknown>;
}

export async function readExperiment02BaselineEvidence(
  artifacts: ExperimentArtifactIntegrityOutcome[]
): Promise<Experiment02BaselineEvidence> {
  return {
    delivery: await readRoleJson(artifacts, 'delivery-report'),
    responsive: await readRoleJson(artifacts, 'responsive-report'),
    evaluation: await readRoleJson(artifacts, 'evaluation-report'),
  };
}

async function readRoleJson(
  artifacts: ExperimentArtifactIntegrityOutcome[],
  role: ExperimentArtifactRole
): Promise<Record<string, unknown>> {
  const artifact = artifacts.find((candidate) => (
    candidate.role === role
    && candidate.status === 'verified'
    && candidate.resolvedPath
  ));

  if (!artifact?.resolvedPath) {
    throw new Error(`Verified Experiment 02 ${role} evidence is unavailable.`);
  }

  const parsed = JSON.parse(await readFile(artifact.resolvedPath, 'utf8')) as unknown;

  if (!isRecord(parsed)) {
    throw new Error(`Experiment 02 ${role} evidence must be a JSON object.`);
  }

  return parsed;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
