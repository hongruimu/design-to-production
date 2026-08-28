import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { createExperimentBaselineUpdateFilePlan } from '../src/experiment-baseline-update-files.ts';
import { activateExperimentBaselineUpdateRoots } from '../src/experiment-baseline-update-transaction.ts';
import type { ExperimentBaselineManifest, ExperimentRunManifest } from '../src/experiment-evidence-types.ts';

test('maps candidate artifacts to accepted locators and retains cached provider source', () => {
  const accepted = manifest();
  const candidate = runManifest('cached-source');
  const plan = createExperimentBaselineUpdateFilePlan({
    workspaceRoot: '/workspace',
    acceptedRoot: '/workspace/examples/example/evidence/accepted',
    candidateRoot: '/workspace/examples/example/artifacts/candidates/candidate-run',
    generatedProjectRoot: '/workspace/examples/example/generated/app',
    acceptedManifest: accepted,
    candidateRunManifest: candidate,
  });

  assert.equal(plan.artifacts.find((artifact) => artifact.id === 'reports-delivery-report-json')?.locator,
    'examples/example/evidence/accepted/reports/delivery-report.json');
  assert.equal(plan.artifacts.some((artifact) => artifact.id === 'source-figma-node-tree-json'), true);
  assert.equal(plan.generatedSource?.targetPath, '/workspace/examples/example/generated/app');
});

test('maps new provider source artifacts below accepted source and drops obsolete provider assets', () => {
  const accepted = manifest();
  const candidate = runManifest('provider-refresh');
  candidate.artifacts.splice(1, 0, {
    id: 'source-assets-1-3-png',
    kind: 'file',
    classification: 'regenerable',
    storage: 'regenerable',
    locator: 'examples/example/artifacts/candidates/candidate-run/source/assets/1-3.png',
    sizeBytes: 12,
    sha256: 'e'.repeat(64),
  });

  const plan = createExperimentBaselineUpdateFilePlan({
    workspaceRoot: '/workspace',
    acceptedRoot: '/workspace/examples/example/evidence/accepted',
    candidateRoot: '/workspace/examples/example/artifacts/candidates/candidate-run',
    generatedProjectRoot: '/workspace/examples/example/generated/app',
    acceptedManifest: accepted,
    candidateRunManifest: candidate,
  });

  assert.equal(plan.artifacts.some((artifact) => artifact.id === 'source-assets-old-png'), false);
  assert.equal(plan.artifacts.find((artifact) => artifact.id === 'source-assets-1-3-png')?.locator,
    'examples/example/evidence/accepted/source/assets/1-3.png');
});

test('restores both roots when activation fails after accepted evidence is swapped', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'baseline-update-rollback-'));
  const acceptedRoot = path.join(root, 'accepted');
  const stagingRoot = path.join(root, '.accepted-staging');
  const backupRoot = path.join(root, '.accepted-backup');
  const generatedProjectRoot = path.join(root, 'generated');
  const generatedStagingRoot = path.join(root, '.generated-staging');
  const generatedBackupRoot = path.join(root, '.generated-backup');
  let renameCount = 0;

  try {
    for (const [directory, content] of [
      [acceptedRoot, 'old accepted'],
      [stagingRoot, 'new accepted'],
      [generatedProjectRoot, 'old generated'],
      [generatedStagingRoot, 'new generated'],
    ]) {
      await mkdir(directory, { recursive: true });
      await writeFile(path.join(directory, 'marker.txt'), `${content}\n`, 'utf8');
    }

    await assert.rejects(
      activateExperimentBaselineUpdateRoots({
        acceptedRoot,
        stagingRoot,
        backupRoot,
        generatedProjectRoot,
        generatedStagingRoot,
        generatedBackupRoot,
        renamePath: async (from, to) => {
          renameCount += 1;
          if (renameCount === 4) {
            throw new Error('injected generated activation failure');
          }
          await rename(from, to);
        },
      }),
      /injected generated activation failure/i
    );

    assert.equal(await readFile(path.join(acceptedRoot, 'marker.txt'), 'utf8'), 'old accepted\n');
    assert.equal(await readFile(path.join(generatedProjectRoot, 'marker.txt'), 'utf8'), 'old generated\n');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

function manifest(): ExperimentBaselineManifest {
  return {
    schemaVersion: 'delivery-runner.experiment-baseline.v1',
    experimentId: 'experiment-example',
    requirementId: 'REQ-EXAMPLE',
    acceptedAt: '2026-08-27T00:00:00.000Z',
    acceptedRunId: 'accepted-run',
    source: { sourceId: 'source', sourceMode: 'figma-api', sourceArtifactHash: 'a'.repeat(64), baselineHash: 'b'.repeat(64) },
    artifacts: [
      {
        id: 'reports-delivery-report-json', kind: 'file', classification: 'required', storage: 'git', role: 'delivery-report',
        locator: 'examples/example/evidence/accepted/reports/delivery-report.json', sizeBytes: 10, sha256: 'c'.repeat(64),
      },
      {
        id: 'source-figma-node-tree-json', kind: 'file', classification: 'required', storage: 'git',
        locator: 'examples/example/evidence/accepted/source/figma-node-tree.json', sizeBytes: 10, sha256: 'a'.repeat(64),
      },
      {
        id: 'source-assets-old-png', kind: 'file', classification: 'required', storage: 'git',
        locator: 'examples/example/evidence/accepted/source/assets/old.png', sizeBytes: 10, sha256: 'd'.repeat(64),
      },
      generatedArtifact('examples/example/generated/app'),
    ],
    gates: {},
    updatePolicy: { requiresExplicitReason: true, preservePreviousManifest: true },
    updateHistory: [],
  };
}

function runManifest(mode: 'cached-source' | 'provider-refresh'): ExperimentRunManifest {
  return {
    schemaVersion: 'delivery-runner.experiment-run.v1',
    runId: 'candidate-run',
    experimentId: 'experiment-example',
    requirementId: 'REQ-EXAMPLE',
    generatedAt: '2026-08-28T00:00:00.000Z',
    mode,
    source: { sourceId: 'source', sourceMode: 'figma-api', sourceArtifactHash: 'a'.repeat(64), baselineHash: 'b'.repeat(64) },
    artifacts: [
      {
        id: 'reports-delivery-report-json', kind: 'file', classification: 'regenerable', storage: 'regenerable', role: 'delivery-report',
        locator: 'examples/example/artifacts/candidates/candidate-run/artifacts/delivery-report.json', sizeBytes: 11, sha256: 'f'.repeat(64),
      },
      generatedArtifact('examples/example/artifacts/candidates/candidate-run/generated/app'),
    ],
  };
}

function generatedArtifact(locator: string) {
  return {
    id: 'generated-source-tree',
    kind: 'directory' as const,
    classification: 'regenerable' as const,
    storage: 'regenerable' as const,
    role: 'generated-source' as const,
    locator,
    sizeBytes: 20,
    sha256: '9'.repeat(64),
    tree: {
      algorithm: 'sha256-relative-path-file-digest-v1' as const,
      fileCount: 1,
      excludedDirectoryNames: ['.next', 'node_modules'],
    },
  };
}
