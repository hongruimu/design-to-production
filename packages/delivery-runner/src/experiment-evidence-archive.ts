import {
  evaluateExperimentEvidenceConsistency,
  requiredExperimentEvidenceStages,
} from './experiment-evidence-consistency.ts';
import { readExperimentEvidenceIdentities } from './experiment-evidence-identities.ts';
import {
  evaluateExperimentArtifactIntegrity,
  type ExperimentArtifactIntegrityOutcome,
} from './experiment-evidence-integrity.ts';
import { scanExperimentEvidenceSecrets } from './experiment-evidence-secrets.ts';
import type { ExperimentBaselineManifest } from './experiment-evidence-types.ts';

export interface ExperimentArchiveFailure {
  kind: 'integrity' | 'identity' | 'secret';
  reason: string;
  artifactId?: string;
  stage?: import('./experiment-evidence-consistency.ts').ExperimentEvidenceStage;
}

export interface ExperimentArchiveIntegrityResult {
  status: 'passed' | 'failed';
  ownerPhase: 'workflow-readiness';
  artifacts: ExperimentArtifactIntegrityOutcome[];
  failures: ExperimentArchiveFailure[];
}

export async function evaluateExperimentArchiveIntegrity(input: {
  workspaceRoot: string;
  manifest: ExperimentBaselineManifest;
  readFileBytes?: (filePath: string) => Promise<Uint8Array>;
}): Promise<ExperimentArchiveIntegrityResult> {
  const integrity = await evaluateExperimentArtifactIntegrity({
    workspaceRoot: input.workspaceRoot,
    artifacts: input.manifest.artifacts,
    ...(input.readFileBytes ? { readFileBytes: input.readFileBytes } : {}),
  });
  const identityEvidence = await readExperimentEvidenceIdentities({
    artifacts: integrity.artifacts,
    ...(input.readFileBytes ? { readFileBytes: input.readFileBytes } : {}),
  });
  const identityFailures = evaluateExperimentEvidenceConsistency({
    acceptedRunId: input.manifest.acceptedRunId,
    source: input.manifest.source,
    records: identityEvidence.records,
    requiredStages: requiredExperimentEvidenceStages({
      responsiveEvidenceExpected: Boolean(
        input.manifest.gates.responsive
        || input.manifest.artifacts.some((artifact) => artifact.role === 'responsive-report')
      ),
    }),
    ...(input.manifest.identityResolution
      ? { identityResolution: input.manifest.identityResolution }
      : {}),
  });
  const secretFailures = await scanExperimentEvidenceSecrets({
    artifacts: integrity.artifacts,
    ...(input.readFileBytes ? { readFileBytes: input.readFileBytes } : {}),
  });
  const failures: ExperimentArchiveFailure[] = [
    ...integrity.failures.map((failure) => ({
      kind: 'integrity' as const,
      artifactId: failure.artifactId,
      reason: failure.reason,
    })),
    ...identityFailures.map((failure) => ({
      kind: 'identity' as const,
      stage: failure.stage,
      reason: failure.reason,
    })),
    ...identityEvidence.failures.map((failure) => ({
      kind: 'identity' as const,
      artifactId: failure.artifactId,
      stage: failure.stage,
      reason: failure.reason,
    })),
    ...secretFailures.map((failure) => ({
      kind: 'secret' as const,
      artifactId: failure.artifactId,
      reason: failure.reason,
    })),
  ];

  return {
    status: failures.length === 0 ? 'passed' : 'failed',
    ownerPhase: 'workflow-readiness',
    artifacts: integrity.artifacts,
    failures,
  };
}
