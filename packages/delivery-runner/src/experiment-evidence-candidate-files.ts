import { readFile } from 'node:fs/promises';
import path from 'node:path';

import {
  createLegacyEvidenceCandidate,
  type LegacyEvidenceCandidate,
  type LegacyEvidenceCandidateInput,
} from './experiment-evidence-candidate.ts';
import { createGeneratedSourceTreeArtifact } from './experiment-generated-source.ts';
import type { ExperimentEvidenceInventory } from './experiment-evidence-inventory.ts';
import type { ExperimentRuntimeFingerprint } from './experiment-evidence-types.ts';

type LegacySourceMetadataFile = LegacyEvidenceCandidateInput['sourceMetadata'] & {
  capturedAt?: unknown;
  runId?: unknown;
};

export interface LegacyEvidenceCandidateFileSet {
  requirementId: string;
  inventoryPath: string;
  sourceMetadataPath: string;
  deliveryReportPath: string;
  environmentReportPath?: string;
  verificationReportPath?: string;
  responsiveReportPath?: string;
  evaluationPath?: string;
  generatedSourceRoot?: string;
}

export async function createLegacyEvidenceCandidateFromFiles(input: {
  workspaceRoot: string;
  files: LegacyEvidenceCandidateFileSet;
}): Promise<LegacyEvidenceCandidate> {
  const inventory = await readJson<ExperimentEvidenceInventory>(input.workspaceRoot, input.files.inventoryPath);
  const sourceMetadata = await readJson<LegacySourceMetadataFile>(
    input.workspaceRoot,
    input.files.sourceMetadataPath
  );
  const deliveryReport = await readJson<Record<string, unknown>>(
    input.workspaceRoot,
    input.files.deliveryReportPath
  );
  const environmentReport = input.files.environmentReportPath
    ? await readJson<Record<string, unknown>>(input.workspaceRoot, input.files.environmentReportPath)
    : undefined;
  const verificationReport = input.files.verificationReportPath
    ? await readJson<LegacyEvidenceCandidateInput['verificationReport']>(
        input.workspaceRoot,
        input.files.verificationReportPath
      )
    : undefined;
  const responsiveReport = input.files.responsiveReportPath
    ? await readJson<LegacyEvidenceCandidateInput['responsiveReport']>(
        input.workspaceRoot,
        input.files.responsiveReportPath
      )
    : undefined;
  const rawEvaluation = input.files.evaluationPath
    ? await readJson<unknown>(input.workspaceRoot, input.files.evaluationPath)
    : undefined;
  const generatedSourceArtifact = input.files.generatedSourceRoot
    ? await createGeneratedSourceTreeArtifact({
        workspaceRoot: input.workspaceRoot,
        generatedSourceRoot: input.files.generatedSourceRoot,
      })
    : undefined;
  const acceptedAt = stringValue(deliveryReport.generatedAt) ?? stringValue(sourceMetadata.capturedAt);

  if (!acceptedAt) {
    throw new Error(`Legacy evidence for ${inventory.experimentId} does not record an accepted timestamp.`);
  }

  return createLegacyEvidenceCandidate({
    inventory,
    requirementId: input.files.requirementId,
    acceptedAt,
    legacyRunId: readLegacyRunId(deliveryReport) ?? stringValue(sourceMetadata.runId),
    sourceMetadata,
    ...(environmentReport
      ? {
          environmentReport: environmentReport as LegacyEvidenceCandidateInput['environmentReport'],
        }
      : {}),
    deliveryReport: deliveryReport as LegacyEvidenceCandidateInput['deliveryReport'],
    ...(verificationReport ? { verificationReport } : {}),
    ...(responsiveReport ? { responsiveReport } : {}),
    ...(rawEvaluation ? { evaluation: normalizeLegacyEvaluation(rawEvaluation) } : {}),
    ...(generatedSourceArtifact ? { generatedSourceArtifact } : {}),
    ...(environmentReport && readRuntimeFingerprint(environmentReport)
      ? { runtimeFingerprint: readRuntimeFingerprint(environmentReport) }
      : {}),
  });
}

export function normalizeLegacyEvaluation(
  value: unknown
): LegacyEvidenceCandidateInput['evaluation'] | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  if (typeof value.status === 'string') {
    return {
      status: value.status,
      ...(typeof value.finalAcceptance === 'string'
        ? { finalAcceptance: value.finalAcceptance }
        : {}),
      ...(typeof value.ownerPhase === 'string' ? { ownerPhase: value.ownerPhase } : {}),
      ...(isRecord(value.decision) && typeof value.decision.action === 'string'
        ? { decision: { action: value.decision.action } }
        : {}),
      ...(isMaintainabilityEvidence(value.maintainability)
        ? { maintainability: { ...value.maintainability } }
        : {}),
    };
  }

  if (!isRecord(value.gateEvaluation)) {
    return undefined;
  }

  const gateEvaluation = value.gateEvaluation;
  return {
    ...(typeof gateEvaluation.status === 'string' ? { status: gateEvaluation.status } : {}),
    ...(typeof gateEvaluation.canAdvance === 'boolean'
      ? { finalAcceptance: gateEvaluation.canAdvance ? 'eligible' : 'blocked' }
      : {}),
    ...(isRecord(gateEvaluation.decision) && typeof gateEvaluation.decision.action === 'string'
      ? { decision: { action: gateEvaluation.decision.action } }
      : {}),
  };
}

function isMaintainabilityEvidence(value: unknown): value is NonNullable<
  NonNullable<LegacyEvidenceCandidateInput['evaluation']>['maintainability']
> {
  return isRecord(value)
    && typeof value.fullPageScreenshotSubstitution === 'boolean'
    && typeof value.handEditedGeneratedBusinessCode === 'boolean'
    && Number.isSafeInteger(value.missingAssetPlaceholderCount)
    && typeof value.sourceArtifactsTraceable === 'boolean';
}

async function readJson<T>(workspaceRoot: string, relativePath: string): Promise<T> {
  return JSON.parse(await readFile(path.resolve(workspaceRoot, relativePath), 'utf8')) as T;
}

function readLegacyRunId(deliveryReport: Record<string, unknown>): string | undefined {
  if (typeof deliveryReport.runId === 'string') {
    return deliveryReport.runId;
  }
  if (isRecord(deliveryReport.evidenceIdentity)) {
    return stringValue(deliveryReport.evidenceIdentity.runId);
  }
  return undefined;
}

function readRuntimeFingerprint(
  environmentReport: Record<string, unknown>
): ExperimentRuntimeFingerprint | undefined {
  const candidate = isRecord(environmentReport.runtimeFingerprint)
    ? environmentReport.runtimeFingerprint
    : undefined;

  if (!candidate || typeof candidate.nodeVersion !== 'string') {
    return undefined;
  }

  return candidate as unknown as ExperimentRuntimeFingerprint;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function stringValue(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined;
}
