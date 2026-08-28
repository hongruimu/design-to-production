import { readFile } from 'node:fs/promises';
import path from 'node:path';

import {
  materializeExperimentAcceptedEvidence,
  type ExperimentAcceptedEvidenceMaterializationResult,
} from './experiment-evidence-materialization.ts';
import type { ExperimentEvidenceInventory } from './experiment-evidence-inventory.ts';
import type {
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from './experiment-evidence-types.ts';

export interface ExperimentAcceptedEvidenceMaterializationFileSet {
  inventoryPath: string;
  candidateBaselineManifestPath: string;
  candidateRunManifestPath: string;
  acceptedBaselineManifestPath: string;
  acceptedRunManifestPath: string;
}

export async function materializeExperimentAcceptedEvidenceFromFiles(input: {
  workspaceRoot: string;
  files: ExperimentAcceptedEvidenceMaterializationFileSet;
}): Promise<ExperimentAcceptedEvidenceMaterializationResult> {
  const [inventory, baselineManifest, runManifest] = await Promise.all([
    readJson<ExperimentEvidenceInventory>(input.workspaceRoot, input.files.inventoryPath),
    readJson<ExperimentBaselineManifest>(input.workspaceRoot, input.files.candidateBaselineManifestPath),
    readJson<ExperimentRunManifest>(input.workspaceRoot, input.files.candidateRunManifestPath),
  ]);

  return materializeExperimentAcceptedEvidence({
    workspaceRoot: input.workspaceRoot,
    inventory,
    baselineManifest,
    runManifest,
    acceptedBaselineManifestPath: input.files.acceptedBaselineManifestPath,
    acceptedRunManifestPath: input.files.acceptedRunManifestPath,
  });
}

async function readJson<T>(workspaceRoot: string, locator: string): Promise<T> {
  const filePath = path.resolve(workspaceRoot, locator);
  return JSON.parse(await readFile(filePath, 'utf8')) as T;
}
