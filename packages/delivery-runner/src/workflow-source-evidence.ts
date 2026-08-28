import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import {
  createPortableFigmaSourceMetadataSnapshot,
  type FigmaSourceArtifacts,
} from '../../source-adapters/src/index.ts';
import { attachWorkflowEvidenceIdentity, type WorkflowEvidenceIdentity } from './workflow-run-identity.ts';

export interface PersistWorkflowSourceEvidenceInput {
  sourceMode: 'figma-api' | 'manual-fallback' | 'reuse';
  deliveryReportPath: string;
  sourceArtifacts: FigmaSourceArtifacts;
  evidenceIdentity: WorkflowEvidenceIdentity;
}

export async function persistWorkflowSourceEvidence(
  input: PersistWorkflowSourceEvidenceInput
): Promise<FigmaSourceArtifacts> {
  const metadata = attachWorkflowEvidenceIdentity(
    input.sourceArtifacts.metadata,
    input.evidenceIdentity
  );
  const metadataPath = input.sourceMode === 'reuse'
    ? path.join(
        path.dirname(input.deliveryReportPath),
        'runs',
        encodeURIComponent(input.evidenceIdentity.runId),
        'source-metadata.json'
      )
    : input.sourceArtifacts.metadataPath;

  await mkdir(path.dirname(metadataPath), { recursive: true });
  const portableMetadata = createPortableFigmaSourceMetadataSnapshot(metadata);
  await writeFile(metadataPath, `${JSON.stringify(portableMetadata, null, 2)}\n`, 'utf8');

  return {
    ...input.sourceArtifacts,
    metadataPath,
    metadata,
  };
}
