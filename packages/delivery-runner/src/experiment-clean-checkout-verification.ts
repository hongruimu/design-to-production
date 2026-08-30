export interface ExperimentCleanCheckoutVerificationStep {
  id:
    | 'install-verification-dependencies'
    | 'clean-checkout-contract-tests'
    | 'baseline-all'
    | 'experiment-01-cached-source';
  command: string;
  args: string[];
  cwd: string;
  env: Record<string, string>;
}

export interface ExperimentCleanCheckoutVerificationPlan {
  snapshotRoot: string;
  runId: string;
  steps: ExperimentCleanCheckoutVerificationStep[];
}

export interface ExperimentCleanCheckoutVerificationResult {
  schemaVersion: 'delivery-runner.experiment-clean-checkout-verification.v2';
  status: 'passed';
  snapshotRoot: string;
  snapshotFileCount: number;
  runId: string;
  steps: Array<{
    id: ExperimentCleanCheckoutVerificationStep['id'];
    exitCode: number;
  }>;
  acceptedEvidence:
    | { status: 'passed' }
    | { status: 'skipped'; reason: string };
  candidate: {
    runManifestPath: string;
    comparisonReportPath: string;
    updateEligibility: 'eligible';
  } | null;
}

const acceptedManifestPaths = [
  'examples/experiment-01-cruip-simple-light/evidence/accepted/baseline-manifest.json',
  'examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json',
] as const;

export function createExperimentCleanCheckoutVerificationPlan(input: {
  snapshotRoot: string;
  runId: string;
  acceptedEvidenceAvailable: boolean;
}): ExperimentCleanCheckoutVerificationPlan {
  const steps: ExperimentCleanCheckoutVerificationStep[] = [
    {
      id: 'install-verification-dependencies',
      command: 'npm',
      args: ['ci', '--prefix', 'packages/verification-loop'],
      cwd: input.snapshotRoot,
      env: {},
    },
    {
      id: 'clean-checkout-contract-tests',
      command: 'npm',
      args: ['run', 'test:clean-checkout'],
      cwd: input.snapshotRoot,
      env: {},
    },
  ];

  if (input.acceptedEvidenceAvailable) {
    steps.push(
      {
        id: 'baseline-all',
        command: 'npm',
        args: ['run', 'baseline:all'],
        cwd: input.snapshotRoot,
        env: {},
      },
      {
        id: 'experiment-01-cached-source',
        command: 'npm',
        args: ['run', 'workflow:experiment-01:reuse-source'],
        cwd: input.snapshotRoot,
        env: { EXPERIMENT_01_RUN_ID: input.runId },
      },
    );
  }

  return {
    snapshotRoot: input.snapshotRoot,
    runId: input.runId,
    steps,
  };
}

export function validateExperimentCleanCheckoutRegeneration(input: {
  commandExitCode: number;
  runManifest: { mode?: unknown; runId?: unknown };
  comparison: { updateEligibility?: { status?: unknown; reasons?: unknown } };
  expectedRunId: string;
}): void {
  if (input.commandExitCode !== 0 && input.commandExitCode !== 1) {
    throw new Error(`Cached-source regeneration exited with unsupported code ${input.commandExitCode}.`);
  }
  if (input.runManifest.mode !== 'cached-source') {
    throw new Error('Clean-checkout regeneration must produce a cached-source run manifest.');
  }
  if (input.runManifest.runId !== input.expectedRunId) {
    throw new Error('Clean-checkout regeneration run id does not match the requested run id.');
  }
  if (input.comparison.updateEligibility?.status !== 'eligible') {
    throw new Error('Clean-checkout regeneration candidate must be update-eligible.');
  }
  if (
    Array.isArray(input.comparison.updateEligibility.reasons)
    && input.comparison.updateEligibility.reasons.length > 0
  ) {
    throw new Error('Clean-checkout regeneration candidate must not record eligibility blockers.');
  }
}

export async function runExperimentCleanCheckoutVerification(input: {
  workspaceRoot: string;
  snapshotRoot: string;
  runId: string;
  materializeSnapshot?: (input: {
    workspaceRoot: string;
    snapshotRoot: string;
  }) => Promise<MaterializeGitVisibleSnapshotResult>;
  executeStep?: (step: ExperimentCleanCheckoutVerificationStep) => Promise<number>;
}): Promise<ExperimentCleanCheckoutVerificationResult> {
  const materializeSnapshot = input.materializeSnapshot ?? materializeGitVisibleSnapshot;
  const executeStep = input.executeStep ?? executeVerificationStep;
  const snapshot = await materializeSnapshot({
    workspaceRoot: input.workspaceRoot,
    snapshotRoot: input.snapshotRoot,
  });
  const acceptedEvidenceAvailable = acceptedManifestPaths.every((manifestPath) =>
    snapshot.files.includes(manifestPath)
  );
  const plan = createExperimentCleanCheckoutVerificationPlan({
    snapshotRoot: input.snapshotRoot,
    runId: input.runId,
    acceptedEvidenceAvailable,
  });
  const steps: ExperimentCleanCheckoutVerificationResult['steps'] = [];

  for (const step of plan.steps) {
    const exitCode = await executeStep(step);
    steps.push({ id: step.id, exitCode });
    if (step.id !== 'experiment-01-cached-source' && exitCode !== 0) {
      throw new Error(`Clean-checkout verification step ${step.id} exited with code ${exitCode}.`);
    }
  }

  if (!acceptedEvidenceAvailable) {
    return {
      schemaVersion: 'delivery-runner.experiment-clean-checkout-verification.v2',
      status: 'passed',
      snapshotRoot: input.snapshotRoot,
      snapshotFileCount: snapshot.files.length,
      runId: input.runId,
      steps,
      acceptedEvidence: {
        status: 'skipped',
        reason: 'Accepted experiment evidence is local-only and is not present in the Git-visible snapshot.',
      },
      candidate: null,
    };
  }

  const candidateRoot = path.join(
    input.snapshotRoot,
    'examples/experiment-01-cruip-simple-light/artifacts/candidates',
    input.runId
  );
  const runManifestPath = path.join(candidateRoot, 'run-manifest.json');
  const comparisonReportPath = path.join(candidateRoot, 'reports/baseline-comparison.json');
  const [runManifest, comparison] = await Promise.all([
    readJson(runManifestPath),
    readJson(comparisonReportPath),
  ]);
  const regenerationStep = steps.find((step) => step.id === 'experiment-01-cached-source');

  validateExperimentCleanCheckoutRegeneration({
    commandExitCode: regenerationStep?.exitCode ?? -1,
    runManifest,
    comparison,
    expectedRunId: input.runId,
  });

  return {
    schemaVersion: 'delivery-runner.experiment-clean-checkout-verification.v2',
    status: 'passed',
    snapshotRoot: input.snapshotRoot,
    snapshotFileCount: snapshot.files.length,
    runId: input.runId,
    steps,
    acceptedEvidence: { status: 'passed' },
    candidate: {
      runManifestPath,
      comparisonReportPath,
      updateEligibility: 'eligible',
    },
  };
}

async function executeVerificationStep(
  step: ExperimentCleanCheckoutVerificationStep
): Promise<number> {
  const env: Record<string, string | undefined> = { ...process.env, ...step.env };
  delete env.FIGMA_ACCESS_TOKEN;

  return new Promise((resolve, reject) => {
    const child = spawn(step.command, step.args, {
      cwd: step.cwd,
      env,
      stdio: 'inherit',
    });
    child.once('error', reject);
    child.once('exit', (code) => resolve(code ?? 1));
  });
}

async function readJson(filePath: string): Promise<Record<string, unknown>> {
  return JSON.parse(await readFile(filePath, 'utf8')) as Record<string, unknown>;
}
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import {
  materializeGitVisibleSnapshot,
  type MaterializeGitVisibleSnapshotResult,
} from './experiment-clean-checkout-snapshot.ts';
