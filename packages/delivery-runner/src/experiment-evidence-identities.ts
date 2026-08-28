import { readFile } from 'node:fs/promises';

import type {
  ExperimentEvidenceIdentityRecord,
  ExperimentEvidenceStage,
} from './experiment-evidence-consistency.ts';
import type { ExperimentArtifactIntegrityOutcome } from './experiment-evidence-integrity.ts';
import type { ExperimentArtifactRole } from './experiment-evidence-types.ts';

const stageByRole: Partial<Record<ExperimentArtifactRole, ExperimentEvidenceStage>> = {
  'source-metadata': 'source',
  'design-ir': 'design-ir',
  'environment-report': 'environment',
  'verification-report': 'verification',
  'delivery-report': 'delivery',
  'responsive-report': 'responsive',
  'evaluation-report': 'evaluation',
};

export interface ExperimentEvidenceIdentityReadFailure {
  artifactId: string;
  stage: ExperimentEvidenceStage;
  reason: string;
}

export async function readExperimentEvidenceIdentities(input: {
  artifacts: ExperimentArtifactIntegrityOutcome[];
  readFileBytes?: (filePath: string) => Promise<Uint8Array>;
}): Promise<{
  records: ExperimentEvidenceIdentityRecord[];
  failures: ExperimentEvidenceIdentityReadFailure[];
}> {
  const readFileBytes = input.readFileBytes ?? readFile;
  const records: ExperimentEvidenceIdentityRecord[] = [];
  const failures: ExperimentEvidenceIdentityReadFailure[] = [];

  for (const artifact of input.artifacts) {
    const stage = artifact.role ? stageByRole[artifact.role] : undefined;

    if (!stage || artifact.status !== 'verified' || !artifact.resolvedPath) {
      continue;
    }

    try {
      const parsed = JSON.parse(
        Buffer.from(await readFileBytes(artifact.resolvedPath)).toString('utf8')
      ) as Record<string, unknown>;
      const evidenceIdentity = isRecord(parsed.evidenceIdentity) ? parsed.evidenceIdentity : parsed;
      const source = isRecord(evidenceIdentity.source) ? evidenceIdentity.source : evidenceIdentity;

      records.push({
        stage,
        runId: stringValue(evidenceIdentity.runId),
        sourceId: stringValue(source.sourceId),
        sourceArtifactHash: stringValue(source.sourceArtifactHash),
        baselineHash: stringValue(source.baselineHash),
      });
    } catch {
      failures.push({
        artifactId: artifact.artifactId,
        stage,
        reason: `Identity evidence for ${stage} could not be read as JSON.`,
      });
    }
  }

  return { records, failures };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function stringValue(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}
