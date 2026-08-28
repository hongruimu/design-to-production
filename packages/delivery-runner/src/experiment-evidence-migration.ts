import { createExperimentBaselineManifest } from './experiment-evidence-contract.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentCoverageGates,
} from './experiment-evidence-types.ts';

export interface LegacyEvidenceProjectionInput {
  runId: string;
  experimentId: string;
  requirementId: string;
  acceptedAt: string;
  sourceMetadata: {
    sourceMode: string;
    source: { id: string };
    artifacts: {
      nodeTree?: { sha256?: string };
      pngBaseline?: { sha256?: string };
    };
  };
  environmentReport?: {
    build?: { logPath?: string | null };
    runtime?: { logPath?: string | null };
  };
  deliveryReport: {
    buildEvidence?: { logPath?: string | null };
    designIr?: {
      coverage?: ExperimentCoverageGates;
    };
    visualReview?: {
      status?: string;
      mismatchRatio?: number;
      maxMismatchRatio?: number;
    };
  };
  verificationReport?: {
    checks?: {
      build?: { logPath?: string | null };
      runtime?: { logPath?: string | null };
    };
  };
  responsiveReport?: {
    targets?: Array<{
      id: string;
      role: string;
      width: number;
      height: number;
      horizontalOverflow: boolean | null;
    }>;
  };
  evaluation?: {
    status?: string;
    finalAcceptance?: string;
    ownerPhase?: string;
    decision?: { action?: string };
    maintainability?: {
      fullPageScreenshotSubstitution: boolean;
      handEditedGeneratedBusinessCode: boolean;
      missingAssetPlaceholderCount: number;
      sourceArtifactsTraceable: boolean;
    };
  };
  artifacts: ExperimentArtifactRecord[];
}

export interface LegacyEvidenceProjectionResult {
  manifest: ExperimentBaselineManifest;
  portableArchiveReady: boolean;
  issues: string[];
}

export function projectLegacyEvidenceToCandidateBaseline(
  input: LegacyEvidenceProjectionInput
): LegacyEvidenceProjectionResult {
  const issues: string[] = [];
  const sourceArtifactHash = input.sourceMetadata.artifacts.nodeTree?.sha256;
  const baselineHash = input.sourceMetadata.artifacts.pngBaseline?.sha256;
  const visualReview = input.deliveryReport.visualReview;
  const coverage = input.deliveryReport.designIr?.coverage ?? {};
  const referencedBuildLogs = uniqueLogReferences([
    input.environmentReport?.build?.logPath,
    input.deliveryReport.buildEvidence?.logPath,
    input.verificationReport?.checks?.build?.logPath,
  ]);
  const referencedRuntimeLogs = uniqueLogReferences([
    input.environmentReport?.runtime?.logPath,
    input.verificationReport?.checks?.runtime?.logPath,
  ]);

  if (!sourceArtifactHash) {
    issues.push('Legacy source metadata does not record the node-tree sha256.');
  }
  if (!baselineHash) {
    issues.push('Legacy source metadata does not record the baseline sha256.');
  }
  if (!visualReview?.status || visualReview.mismatchRatio === undefined || visualReview.maxMismatchRatio === undefined) {
    issues.push('Legacy delivery report does not record complete visual acceptance evidence.');
  }
  for (const referencedBuildLog of referencedBuildLogs) {
    if (!hasMatchingLogArtifact(input.artifacts, 'build-log', referencedBuildLog)) {
      issues.push('Legacy evidence references a build log that is not declared in the candidate artifact inventory.');
    }
  }
  for (const referencedRuntimeLog of referencedRuntimeLogs) {
    if (!hasMatchingLogArtifact(input.artifacts, 'runtime-log', referencedRuntimeLog)) {
      issues.push('Legacy evidence references a runtime log that is not declared in the candidate artifact inventory.');
    }
  }

  const manifest = createExperimentBaselineManifest({
    experimentId: input.experimentId,
    requirementId: input.requirementId,
    acceptedAt: input.acceptedAt,
    acceptedRunId: input.runId,
    source: {
      sourceId: input.sourceMetadata.source.id,
      sourceMode: input.sourceMetadata.sourceMode,
      ...(sourceArtifactHash ? { sourceArtifactHash } : {}),
      ...(baselineHash ? { baselineHash } : {}),
    },
    identityResolution: {
      mode: 'manifest-attested-v0',
      stages: [
        'source',
        'design-ir',
        'environment',
        'verification',
        'delivery',
        'responsive',
        'evaluation',
      ],
      reason: 'Accepted v0 reports predate embedded workflow identity; verified artifact hashes bind them to this manifest.',
    },
    artifacts: input.artifacts,
    gates: {
      ...coverage,
      ...(input.responsiveReport?.targets
        ? { responsive: input.responsiveReport.targets.map((target) => ({ ...target })) }
        : {}),
      ...(input.evaluation?.maintainability
        ? { maintainability: { ...input.evaluation.maintainability } }
        : {}),
      ...(visualReview?.status && visualReview.mismatchRatio !== undefined && visualReview.maxMismatchRatio !== undefined
        ? {
            visual: {
              status: visualReview.status,
              mismatchRatio: visualReview.mismatchRatio,
              maxMismatchRatio: visualReview.maxMismatchRatio,
            },
          }
        : {}),
      ...(input.evaluation?.status && input.evaluation.finalAcceptance && input.evaluation.decision?.action
        ? {
            acceptance: {
              status: input.evaluation.status,
              finalAcceptance: input.evaluation.finalAcceptance,
              decision: input.evaluation.decision.action,
              ...(input.evaluation.ownerPhase ? { ownerPhase: input.evaluation.ownerPhase } : {}),
            },
          }
        : {}),
    },
    updatePolicy: {
      requiresExplicitReason: true,
      preservePreviousManifest: true,
    },
    updateHistory: [],
  });

  return {
    manifest,
    portableArchiveReady: issues.length === 0,
    issues,
  };
}

function uniqueLogReferences(values: Array<string | null | undefined>): string[] {
  return [...new Set(values.filter((value): value is string => Boolean(value)))];
}

function hasMatchingLogArtifact(
  artifacts: ExperimentArtifactRecord[],
  role: 'build-log' | 'runtime-log',
  referencedPath: string
): boolean {
  const portableReference = referencedPath.replaceAll('\\', '/');

  return artifacts.some((artifact) => {
    if (artifact.role !== role || !artifact.locator) {
      return false;
    }

    const portableLocator = artifact.locator.replaceAll('\\', '/');
    return portableReference === portableLocator
      || portableReference.endsWith(`/${portableLocator}`);
  });
}
