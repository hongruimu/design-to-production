import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  fetchFigmaSourceArtifacts,
  preserveManualFigmaSourceArtifacts,
} from '../src/index.ts';
import {
  normalizeWorkspaceRelativeArtifactPath,
  resolveArtifactWorkspaceRoot,
} from '../src/artifact-references.ts';

test('defaults canonical references to the repository workspace for nested artifact roots', () => {
  const repositoryRoot = path.resolve(import.meta.dirname, '../../..');
  const artifactRoot = path.join(repositoryRoot, 'examples', 'experiment-01', 'artifacts');

  assert.equal(resolveArtifactWorkspaceRoot(artifactRoot), repositoryRoot);
});

test('rejects Windows absolute artifact references as non-portable on every host platform', () => {
  assert.throws(
    () => normalizeWorkspaceRelativeArtifactPath('/workspace', 'C:\\users\\example\\artifact.png'),
    /outside workspace root|absolute/i
  );
});

test('API-backed Figma metadata records workspace-relative canonical artifact locators', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'source-adapters-portable-api-'));

  try {
    const artifactRoot = path.join(workspaceRoot, 'artifacts');
    const result = await fetchFigmaSourceArtifacts(
      {
        fileKey: 'AbC123',
        nodeId: '1:2',
        sourceId: 'cruip-simple-light',
        changeId: 'experiment-01-cruip-simple-light',
        workspaceRoot,
        artifactRoot,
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

    assert.equal(
      result.metadata.artifacts.nodeTree.locator,
      'artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json'
    );
    assert.equal(
      result.metadata.artifacts.pngBaseline.locator,
      'artifacts/experiment-01-cruip-simple-light/source/figma-frame.png'
    );
    assert.equal(
      result.metadata.artifacts.svg?.locator,
      'artifacts/experiment-01-cruip-simple-light/source/figma-frame.svg'
    );
    assert.equal(
      result.metadata.artifacts.nodeAssets[0].status === 'exported'
        ? result.metadata.artifacts.nodeAssets[0].locator
        : null,
      'artifacts/experiment-01-cruip-simple-light/source/assets/10-20.png'
    );
    assert.equal(result.metadata.artifacts.nodeTree.diagnosticPath, result.nodeTreePath);
    assert.equal(result.metadata.artifacts.pngBaseline.diagnosticPath, result.baselineImagePath);
    assert.equal(result.metadata.artifacts.svg?.diagnosticPath, result.svgPath);
    assert.equal(result.metadata.artifacts.nodeTree.path, result.nodeTreePath);
    assert.ok(path.isAbsolute(result.nodeTreePath));
    assert.doesNotMatch(JSON.stringify(result.metadata.artifacts.nodeTree.locator), /\\/);

    const serializedMetadata = JSON.parse(await readFile(result.metadataPath, 'utf8'));
    assert.equal(
      serializedMetadata.artifacts.nodeTree.locator,
      'artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json'
    );
    assert.equal(serializedMetadata.artifacts.nodeTree.path, serializedMetadata.artifacts.nodeTree.locator);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('manual fallback metadata records the same portable artifact locators', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'source-adapters-portable-fallback-'));

  try {
    const sourceRoot = path.join(workspaceRoot, 'manual-source');
    const artifactRoot = path.join(workspaceRoot, 'artifacts');
    const nodeTreePath = path.join(sourceRoot, 'node-tree.json');
    const baselineImagePath = path.join(sourceRoot, 'frame.png');
    const svgPath = path.join(sourceRoot, 'frame.svg');
    await mkdir(sourceRoot, { recursive: true });
    await writeFile(nodeTreePath, '{"manual":true}', 'utf8');
    await writeFile(baselineImagePath, new Uint8Array([1, 2, 3]));
    await writeFile(svgPath, '<svg />', 'utf8');

    const result = await preserveManualFigmaSourceArtifacts({
      sourceId: 'cruip-simple-light',
      changeId: 'experiment-01-cruip-simple-light',
      workspaceRoot,
      artifactRoot,
      nodeTreePath,
      baselineImagePath,
      svgPath,
      fileKey: 'AbC123',
      nodeId: '1:2',
      capturedAt: '2026-08-28T00:00:00.000Z',
    });
    const serializedMetadata = JSON.parse(await readFile(result.metadataPath, 'utf8'));

    assert.deepEqual(
      {
        nodeTree: result.metadata.artifacts.nodeTree.locator,
        baseline: result.metadata.artifacts.pngBaseline.locator,
        svg: result.metadata.artifacts.svg?.locator,
      },
      {
        nodeTree: 'artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
        baseline: 'artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
        svg: 'artifacts/experiment-01-cruip-simple-light/source/figma-frame.svg',
      }
    );
    assert.equal(result.metadata.artifacts.nodeTree.diagnosticPath, result.nodeTreePath);
    assert.equal(result.metadata.artifacts.pngBaseline.diagnosticPath, result.baselineImagePath);
    assert.equal(result.metadata.artifacts.svg?.diagnosticPath, result.svgPath);
    assert.equal(serializedMetadata.artifacts.nodeTree.path, serializedMetadata.artifacts.nodeTree.locator);
    assert.equal(serializedMetadata.artifacts.pngBaseline.path, serializedMetadata.artifacts.pngBaseline.locator);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});
