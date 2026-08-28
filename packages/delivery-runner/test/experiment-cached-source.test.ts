import assert from 'node:assert/strict';
import { readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { loadFrozenFigmaSourceArtifacts } from '../../source-adapters/src/index.ts';
import { prepareAcceptedExperimentCachedSource } from '../src/experiment-cached-source.ts';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const experiments = [
  {
    experimentId: 'experiment-01-cruip-simple-light' as const,
    sourceId: 'cruip-simple-light',
  },
  {
    experimentId: 'experiment-02-generalization-challenge' as const,
    sourceId: 'experiment-02-generalization-challenge',
  },
];

for (const experiment of experiments) {
  test(`prepares ${experiment.experimentId} cached source without provider access or accepted evidence writes`, async () => {
    const runId = `test-cached-source-${experiment.experimentId}`;
    const experimentRoot = path.join(repoRoot, 'examples', experiment.experimentId);
    const acceptedRoot = path.join(experimentRoot, 'evidence', 'accepted');
    const candidateRoot = path.join(repoRoot, 'artifacts', 'cached-source-module-tests', runId);
    const acceptedManifestPath = path.join(acceptedRoot, 'baseline-manifest.json');
    const acceptedMetadataPath = path.join(acceptedRoot, 'source', 'metadata.json');
    const acceptedBefore = {
      manifest: await readFile(acceptedManifestPath),
      metadata: await readFile(acceptedMetadataPath),
    };
    const originalFetch = globalThis.fetch;
    const originalToken = process.env.FIGMA_ACCESS_TOKEN;
    let providerRequestCount = 0;

    globalThis.fetch = async () => {
      providerRequestCount += 1;
      throw new Error('cached-source preparation must not access Figma');
    };
    process.env.FIGMA_ACCESS_TOKEN = 'figd_cached_source_must_not_read_this';

    try {
      const prepared = await prepareAcceptedExperimentCachedSource({
        workspaceRoot: repoRoot,
        experimentId: experiment.experimentId,
        runId,
        candidateRoot,
      });

      assert.deepEqual(prepared.operation, {
        mode: 'cached-source',
        providerAccess: 'disabled',
        sourceExecution: 'reuse',
        sourceProvenance: 'provider-backed',
        acceptedEvidenceWrites: false,
      });
      assert.equal(prepared.acceptedRunId.startsWith('legacy-'), true);
      assert.equal(prepared.candidateRoot, candidateRoot);
      assert.equal(prepared.source.mode, 'reuse');
      assert.equal(prepared.source.workspaceRoot, repoRoot);
      assert.equal(prepared.source.sourceId, experiment.sourceId);
      assert.equal(prepared.source.metadataPath, path.join(candidateRoot, 'source', 'metadata.json'));
      assert.equal(providerRequestCount, 0);

      const candidateMetadata = JSON.parse(await readFile(prepared.source.metadataPath, 'utf8'));
      assert.equal(candidateMetadata.sourceMode, 'figma-api');
      assert.match(candidateMetadata.artifacts.nodeTree.path, /^examples\//);
      assert.match(candidateMetadata.artifacts.pngBaseline.path, /^examples\//);
      assert.equal(path.isAbsolute(candidateMetadata.artifacts.nodeTree.path), false);
      assert.equal(path.isAbsolute(candidateMetadata.artifacts.pngBaseline.path), false);

      const frozenSource = await loadFrozenFigmaSourceArtifacts({
        workspaceRoot: prepared.source.workspaceRoot,
        metadataPath: prepared.source.metadataPath,
        expectedSource: {
          sourceId: prepared.source.sourceId,
          fileKey: prepared.source.fileKey,
          nodeId: prepared.source.nodeId,
        },
      });
      assert.equal(frozenSource.metadata.sourceMode, 'figma-api');
      assert.equal(frozenSource.metadata.source.id, experiment.sourceId);
      assert.equal(providerRequestCount, 0);
      assert.deepEqual(await readFile(acceptedManifestPath), acceptedBefore.manifest);
      assert.deepEqual(await readFile(acceptedMetadataPath), acceptedBefore.metadata);
    } finally {
      globalThis.fetch = originalFetch;
      if (originalToken === undefined) {
        delete process.env.FIGMA_ACCESS_TOKEN;
      } else {
        process.env.FIGMA_ACCESS_TOKEN = originalToken;
      }
      await rm(candidateRoot, { recursive: true, force: true });
    }
  });
}

test('rejects an unsupported experiment before creating a candidate run', async () => {
  await assert.rejects(
    prepareAcceptedExperimentCachedSource({
      workspaceRoot: repoRoot,
      experimentId: 'experiment-03-not-configured' as never,
      runId: 'test-unsupported-cached-source',
    }),
    /Unsupported cached-source experiment/
  );
});

test('rejects a candidate root that is not dedicated to the requested run id', async () => {
  const candidateRoot = path.join(repoRoot, 'artifacts', 'cached-source-module-tests', 'shared-output');

  try {
    await assert.rejects(
      prepareAcceptedExperimentCachedSource({
        workspaceRoot: repoRoot,
        experimentId: 'experiment-01-cruip-simple-light',
        runId: 'test-dedicated-run-root',
        candidateRoot,
      }),
      /candidate root must end with the encoded run id/i
    );
  } finally {
    await rm(candidateRoot, { recursive: true, force: true });
  }
});
