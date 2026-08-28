import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  fetchFigmaSourceArtifacts,
  loadFrozenFigmaSourceArtifacts,
  type FigmaSourceArtifacts,
} from '../src/index.ts';

const expectedSource = {
  sourceId: 'cruip-simple-light',
  fileKey: 'AbC123',
  nodeId: '1:2',
};

test('loads complete frozen provider source only after identity and hash validation', async () => {
  const fixture = await createFrozenSourceFixture();

  try {
    const loaded = await loadFrozenFigmaSourceArtifacts({
      workspaceRoot: fixture.workspaceRoot,
      metadataPath: fixture.artifacts.metadataPath,
      expectedSource,
    });

    assert.equal(loaded.metadata.sourceMode, 'figma-api');
    assert.equal(loaded.nodeTreePath, fixture.artifacts.nodeTreePath);
    assert.equal(loaded.baselineImagePath, fixture.artifacts.baselineImagePath);
    assert.equal(loaded.svgPath, fixture.artifacts.svgPath);
    assert.deepEqual(
      loaded.metadata.artifacts.nodeAssets.map((asset) => asset.status),
      ['exported']
    );
  } finally {
    await fixture.cleanup();
  }
});

test('loads relocated frozen source from portable locators instead of stale diagnostic paths', async () => {
  const fixture = await createFrozenSourceFixture();

  try {
    const metadata = JSON.parse(await readFile(fixture.artifacts.metadataPath, 'utf8'));
    metadata.artifacts.nodeTree.path = '/previous-machine/source/figma-node-tree.json';
    metadata.artifacts.pngBaseline.path = '/previous-machine/source/figma-frame.png';
    metadata.artifacts.svg.path = '/previous-machine/source/figma-frame.svg';
    metadata.artifacts.nodeAssets[0].path = '/previous-machine/source/assets/10-20.png';
    await writeFile(fixture.artifacts.metadataPath, `${JSON.stringify(metadata, null, 2)}\n`, 'utf8');

    const loaded = await loadFrozenFigmaSourceArtifacts({
      workspaceRoot: fixture.workspaceRoot,
      metadataPath: path.relative(fixture.workspaceRoot, fixture.artifacts.metadataPath),
      expectedSource,
    });

    assert.equal(loaded.metadataPath, fixture.artifacts.metadataPath);
    assert.equal(loaded.metadata.artifacts.nodeTree.path, fixture.nodeTreePath);
    assert.equal(loaded.metadata.artifacts.pngBaseline.path, fixture.baselineImagePath);
    assert.equal(loaded.metadata.artifacts.svg.path, fixture.artifacts.svgPath);
    assert.equal(loaded.metadata.artifacts.nodeAssets[0].path, fixture.assetPath);
  } finally {
    await fixture.cleanup();
  }
});

test('rejects missing or modified frozen node trees, baselines, and required exported assets', async (context) => {
  const cases = [
    { name: 'missing node tree', artifact: 'nodeTreePath', mutate: removeArtifact },
    { name: 'modified node tree', artifact: 'nodeTreePath', mutate: modifyArtifact },
    { name: 'missing baseline', artifact: 'baselineImagePath', mutate: removeArtifact },
    { name: 'modified baseline', artifact: 'baselineImagePath', mutate: modifyArtifact },
    { name: 'missing required exported asset', artifact: 'assetPath', mutate: removeArtifact },
    { name: 'modified required exported asset', artifact: 'assetPath', mutate: modifyArtifact },
  ] as const;

  for (const testCase of cases) {
    await context.test(testCase.name, async () => {
      const fixture = await createFrozenSourceFixture();

      try {
        await testCase.mutate(fixture[testCase.artifact]);

        await assert.rejects(
          loadFrozenFigmaSourceArtifacts({
            workspaceRoot: fixture.workspaceRoot,
            metadataPath: fixture.artifacts.metadataPath,
            expectedSource,
          }),
          /source completeness/i
        );
      } finally {
        await fixture.cleanup();
      }
    });
  }
});

test('rejects frozen source whose recorded provider identity differs from the requested source', async () => {
  const fixture = await createFrozenSourceFixture();

  try {
    await assert.rejects(
      loadFrozenFigmaSourceArtifacts({
        workspaceRoot: fixture.workspaceRoot,
        metadataPath: fixture.artifacts.metadataPath,
        expectedSource: {
          ...expectedSource,
          fileKey: 'DifferentFile',
        },
      }),
      /source completeness.*identity/i
    );
  } finally {
    await fixture.cleanup();
  }
});

test('rejects frozen source metadata containing a failed required node export', async () => {
  const fixture = await createFrozenSourceFixture();

  try {
    const metadata = JSON.parse(await readFile(fixture.artifacts.metadataPath, 'utf8'));
    metadata.artifacts.nodeAssets[0] = {
      status: 'failed',
      evidence: 'provider-backed-unavailable',
      nodeId: '10:20',
      source: {
        fileKey: 'AbC123',
        nodeId: '10:20',
        sourceUrl: null,
      },
      format: 'png',
      reason: 'provider export unavailable',
    };
    await writeFile(fixture.artifacts.metadataPath, `${JSON.stringify(metadata, null, 2)}\n`, 'utf8');

    await assert.rejects(
      loadFrozenFigmaSourceArtifacts({
        workspaceRoot: fixture.workspaceRoot,
        metadataPath: fixture.artifacts.metadataPath,
        expectedSource,
      }),
      /source completeness.*required.*10:20/i
    );
  } finally {
    await fixture.cleanup();
  }
});

async function createFrozenSourceFixture(): Promise<{
  workspaceRoot: string;
  artifacts: FigmaSourceArtifacts;
  nodeTreePath: string;
  baselineImagePath: string;
  assetPath: string;
  cleanup(): Promise<void>;
}> {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'source-adapters-frozen-'));
  const artifacts = await fetchFigmaSourceArtifacts(
    {
      fileKey: 'AbC123',
      nodeId: '1:2',
      sourceId: 'cruip-simple-light',
      changeId: 'experiment-01-cruip-simple-light',
      workspaceRoot,
      artifactRoot: path.join(workspaceRoot, 'artifacts'),
      includeSvg: true,
      exportNodeIds: ['10:20'],
      accessToken: 'secret-token',
      capturedAt: '2026-08-28T00:00:00.000Z',
    },
    {
      async getNodeTree() {
        return { nodes: { '1:2': { document: { id: '1:2', type: 'FRAME' } } } };
      },
      async getRenderedImage(reference, options) {
        if (options.format === 'svg') {
          return '<svg viewBox="0 0 1 1" />';
        }

        return reference.nodeId === '10:20'
          ? new Uint8Array([10, 20])
          : new Uint8Array([137, 80, 78, 71]);
      },
    }
  );
  const exportedAsset = artifacts.metadata.artifacts.nodeAssets[0];
  assert.equal(exportedAsset.status, 'exported');

  return {
    workspaceRoot,
    artifacts,
    nodeTreePath: artifacts.nodeTreePath,
    baselineImagePath: artifacts.baselineImagePath,
    assetPath: exportedAsset.path,
    cleanup: () => rm(workspaceRoot, { recursive: true, force: true }),
  };
}

async function removeArtifact(filePath: string): Promise<void> {
  await unlink(filePath);
}

async function modifyArtifact(filePath: string): Promise<void> {
  const content = await readFile(filePath);
  const modified = Buffer.from(content);
  modified[0] = modified[0] === 0 ? 1 : modified[0] - 1;
  await writeFile(filePath, modified);
}
