import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

import type { LocalDeliveryWorkflowInput } from '../src/index.ts';
import { prepareAcceptedExperimentCachedSource } from '../src/experiment-cached-source.ts';
import { runExperimentCachedSourceWorkflow } from '../src/experiment-cached-source-workflow.ts';

const repoRoot = path.resolve(import.meta.dirname, '../../..');

const experiments = [
  'experiment-01-cruip-simple-light',
  'experiment-02-generalization-challenge',
] as const;

for (const experimentId of experiments) {
  test(`isolates ${experimentId} cached-source regeneration outputs from accepted evidence`, async () => {
    const runId = `test-isolated-${experimentId}`;
    const candidateRoot = path.join(repoRoot, 'artifacts', 'cached-source-workflow-tests', runId);
    const acceptedRoot = path.join(repoRoot, 'examples', experimentId, 'evidence', 'accepted');
    const acceptedBefore = await snapshotFileContents(acceptedRoot);

    try {
      const prepared = await prepareAcceptedExperimentCachedSource({
        workspaceRoot: repoRoot,
        experimentId,
        runId,
        candidateRoot,
      });
      const workflowInput = createWorkflowInput(prepared);
      let receivedInput: LocalDeliveryWorkflowInput | null = null;

      const result = await runExperimentCachedSourceWorkflow({
        prepared,
        workflowInput,
        execute: async (received) => {
          receivedInput = received;
          await writeCandidateOutputs(received);
          return { status: 'passed', runId: received.runId };
        },
      });

      assert.equal(result.status, 'passed');
      assert.equal(result.runId, runId);
      assert.equal(receivedInput?.source.mode, 'reuse');
      assert.equal(receivedInput?.runId, runId);
      assert.equal(await isInside(candidateRoot, receivedInput?.deliveryReportPath ?? ''), true);
      assert.deepEqual(await snapshotFileContents(acceptedRoot), acceptedBefore);
    } finally {
      await rm(candidateRoot, { recursive: true, force: true });
    }
  });
}

test('rejects cached-source workflow output paths outside the candidate run before execution', async () => {
  const runId = 'test-reject-escaped-output';
  const candidateRoot = path.join(repoRoot, 'artifacts', 'cached-source-workflow-tests', runId);
  let executed = false;

  try {
    const prepared = await prepareAcceptedExperimentCachedSource({
      workspaceRoot: repoRoot,
      experimentId: 'experiment-01-cruip-simple-light',
      runId,
      candidateRoot,
    });
    const workflowInput = createWorkflowInput(prepared);

    await assert.rejects(
      runExperimentCachedSourceWorkflow({
        prepared,
        workflowInput,
        additionalOutputPaths: [{
          label: 'evaluation path',
          path: prepared.acceptedMetadataPath,
        }],
        execute: async () => {
          executed = true;
          return { status: 'passed' };
        },
      }),
      /evaluation path must be inside cached-source candidate root/i
    );
    assert.equal(executed, false);
  } finally {
    await rm(candidateRoot, { recursive: true, force: true });
  }
});

function createWorkflowInput(
  prepared: Awaited<ReturnType<typeof prepareAcceptedExperimentCachedSource>>
): LocalDeliveryWorkflowInput {
  const artifactRoot = prepared.artifactRoot;

  return {
    requirementId: 'REQ-CACHED-SOURCE-TEST',
    changeId: prepared.experimentId,
    runId: prepared.runId,
    artifactRoot,
    source: prepared.source,
    design: {
      outputPath: path.join(artifactRoot, 'design-ir.json'),
      page: { id: 'page', name: 'Page', width: 1440, height: 900 },
      sections: [],
      tokens: { colors: {}, typography: {}, spacing: {}, radii: {} },
    },
    project: {
      name: prepared.experimentId,
      outputDirectory: prepared.generatedProjectRoot,
    },
    environment: {
      reportPath: path.join(artifactRoot, 'environment-report.json'),
      previewUrl: 'http://127.0.0.1:3999/',
    },
    verification: {
      routePath: '/',
      screenshotPath: path.join(artifactRoot, 'screenshots', 'home.png'),
      diffPath: path.join(artifactRoot, 'diff', 'home.png'),
      reportPath: path.join(artifactRoot, 'verification-report.json'),
    },
    deployment: {
      provider: 'self-hosted-preview',
      expectedUrl: 'http://127.0.0.1:3999/',
      manifestPath: path.join(artifactRoot, 'deploy-dry-run.json'),
    },
    deliveryReportPath: path.join(artifactRoot, 'delivery-report.json'),
  };
}

async function writeCandidateOutputs(input: LocalDeliveryWorkflowInput): Promise<void> {
  const filePaths = [
    input.design.outputPath,
    input.environment.reportPath,
    input.verification.screenshotPath,
    input.verification.diffPath,
    input.verification.reportPath,
    input.deployment.manifestPath,
    input.deliveryReportPath,
  ];

  await mkdir(input.project.outputDirectory, { recursive: true });
  await writeFile(path.join(input.project.outputDirectory, 'generated.txt'), 'candidate\n');
  for (const filePath of filePaths) {
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, 'candidate\n');
  }
}

async function snapshotFileContents(root: string): Promise<Record<string, string>> {
  const snapshot: Record<string, string> = {};
  await collectFiles(root, root, snapshot);
  return snapshot;
}

async function collectFiles(
  root: string,
  current: string,
  snapshot: Record<string, string>
): Promise<void> {
  const entries = await readdir(current, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = path.join(current, entry.name);
    if (entry.isDirectory()) {
      await collectFiles(root, entryPath, snapshot);
    } else if (entry.isFile()) {
      const contents = await readFile(entryPath);
      snapshot[path.relative(root, entryPath)] = createHash('sha256').update(contents).digest('hex');
    }
  }
}

async function isInside(root: string, candidate: string): Promise<boolean> {
  const relativePath = path.relative(path.resolve(root), path.resolve(candidate));
  return relativePath !== '' && relativePath !== '..' && !relativePath.startsWith(`..${path.sep}`);
}
