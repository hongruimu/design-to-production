import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  fetchFigmaSourceArtifacts,
  parseFigmaReference,
  preserveManualFigmaSourceArtifacts,
  preserveSourceArtifact,
} from '../src/index.ts';

test('preserves a raw source artifact with stable metadata and traceable paths', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    const inputPath = path.join(workspace, 'Cruip Simple Light.frame.json');
    const artifactRoot = path.join(workspace, 'artifacts');
    const content = JSON.stringify({ frame: 'Cruip Simple Light', nodes: [{ id: 'hero' }] }, null, 2);
    await writeFile(inputPath, content, 'utf8');

    const result = await preserveSourceArtifact({
      sourcePath: inputPath,
      artifactRoot,
      sourceKind: 'figma-node-tree',
      sourceId: 'cruip-simple-light',
      capturedAt: '2026-08-20T00:00:00.000Z',
    });

    assert.equal(result.metadata.schemaVersion, 'source-adapters.artifact.v0');
    assert.equal(result.metadata.source.kind, 'figma-node-tree');
    assert.equal(result.metadata.source.id, 'cruip-simple-light');
    assert.equal(result.metadata.source.originalPath, inputPath);
    assert.equal(result.metadata.artifact.rawPath, result.rawArtifactPath);
    assert.equal(result.metadata.artifact.metadataPath, result.metadataPath);
    assert.equal(result.metadata.artifact.sizeBytes, Buffer.byteLength(content));
    assert.match(result.metadata.artifact.sha256, /^[a-f0-9]{64}$/);
    assert.equal(result.metadata.capturedAt, '2026-08-20T00:00:00.000Z');

    const preserved = await readFile(result.rawArtifactPath, 'utf8');
    const metadata = JSON.parse(await readFile(result.metadataPath, 'utf8'));

    assert.equal(preserved, content);
    assert.deepEqual(metadata, result.metadata);
    assert.equal(path.relative(artifactRoot, result.rawArtifactPath), 'raw/cruip-simple-light.json');
    assert.equal(path.relative(artifactRoot, result.metadataPath), 'metadata/cruip-simple-light.json');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rejects unsafe source ids before writing artifacts', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    const inputPath = path.join(workspace, 'frame.json');
    const artifactRoot = path.join(workspace, 'artifacts');
    await writeFile(inputPath, '{}', 'utf8');

    await assert.rejects(
      preserveSourceArtifact({
        sourcePath: inputPath,
        artifactRoot,
        sourceKind: 'figma-node-tree',
        sourceId: '../escape',
      }),
      /sourceId must contain only/
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('parses Figma URLs and direct file/node references', () => {
  const figmaUrl = 'https://www.figma.com/design/AbC123/Cruip-Simple-Light?node-id=1-2&t=abc';

  assert.deepEqual(
    parseFigmaReference({
      figmaUrl,
      sourceId: 'cruip-simple-light',
      changeId: 'experiment-01-cruip-simple-light',
      artifactRoot: '/tmp/artifacts',
    }),
    {
      fileKey: 'AbC123',
      nodeId: '1:2',
      sourceUrl: figmaUrl,
    }
  );

  assert.deepEqual(
    parseFigmaReference({
      fileKey: 'FileKey456',
      nodeId: '3:4',
      sourceId: 'cruip-simple-light',
      changeId: 'experiment-01-cruip-simple-light',
      artifactRoot: '/tmp/artifacts',
    }),
    {
      fileKey: 'FileKey456',
      nodeId: '3:4',
      sourceUrl: null,
    }
  );

  assert.throws(
    () => parseFigmaReference({
      figmaUrl: 'https://www.figma.com/design/AbC123/Cruip-Simple-Light',
      sourceId: 'cruip-simple-light',
      changeId: 'experiment-01-cruip-simple-light',
      artifactRoot: '/tmp/artifacts',
    }),
    /Figma reference requires/
  );
});

test('fetches Figma artifacts with stable metadata, hashes, optional SVG, and no secrets', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    const figmaUrl = 'https://www.figma.com/file/AbC123/Cruip-Simple-Light?node-id=1-2';
    const artifactRoot = path.join(workspace, 'artifacts');
    const apiCalls: string[] = [];
    const fakeClient = {
      async getNodeTree() {
        apiCalls.push('node-tree');
        return { name: 'Cruip Simple Light', document: { id: '1:2' }, version: '42' };
      },
      async getRenderedImage(_reference: unknown, options: { format: 'png' | 'svg' }) {
        apiCalls.push(options.format);
        return options.format === 'png' ? new Uint8Array([137, 80, 78, 71]) : '<svg viewBox="0 0 1 1" />';
      },
    };

    const result = await fetchFigmaSourceArtifacts(
      {
        figmaUrl,
        sourceId: 'cruip-simple-light',
        changeId: 'experiment-01-cruip-simple-light',
        artifactRoot,
        includeSvg: true,
        accessToken: 'secret-token',
        capturedAt: '2026-08-21T00:00:00.000Z',
      },
      fakeClient
    );

    assert.deepEqual(apiCalls, ['node-tree', 'png', 'svg']);
    assert.equal(path.relative(artifactRoot, result.nodeTreePath), 'experiment-01-cruip-simple-light/source/figma-node-tree.json');
    assert.equal(path.relative(artifactRoot, result.baselineImagePath), 'experiment-01-cruip-simple-light/source/figma-frame.png');
    assert.equal(path.relative(artifactRoot, result.svgPath ?? ''), 'experiment-01-cruip-simple-light/source/figma-frame.svg');
    assert.equal(path.relative(artifactRoot, result.metadataPath), 'experiment-01-cruip-simple-light/source/metadata.json');
    assert.equal(result.metadata.schemaVersion, 'source-adapters.figma-source.v0');
    assert.equal(result.metadata.sourceMode, 'figma-api');
    assert.equal(result.metadata.source.id, 'cruip-simple-light');
    assert.equal(result.metadata.figma.fileKey, 'AbC123');
    assert.equal(result.metadata.figma.nodeId, '1:2');
    assert.equal(result.metadata.figma.sourceUrl, figmaUrl);
    assert.equal(result.metadata.capturedAt, '2026-08-21T00:00:00.000Z');
    assert.match(result.metadata.artifacts.nodeTree.sha256, /^[a-f0-9]{64}$/);
    assert.match(result.metadata.artifacts.pngBaseline.sha256, /^[a-f0-9]{64}$/);
    assert.match(result.metadata.artifacts.svg?.sha256 ?? '', /^[a-f0-9]{64}$/);

    const metadataJson = await readFile(result.metadataPath, 'utf8');
    assert.doesNotMatch(metadataJson, /secret-token/);
    assert.deepEqual(JSON.parse(metadataJson), result.metadata);
    assert.deepEqual(JSON.parse(await readFile(result.nodeTreePath, 'utf8')), {
      name: 'Cruip Simple Light',
      document: { id: '1:2' },
      version: '42',
    });
    assert.equal(await readFile(result.baselineImagePath, 'hex'), '89504e47');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('fixture covers generation-relevant Figma node-tree fields', async () => {
  const fixturePath = path.join(import.meta.dirname, 'fixtures', 'figma-rich-node-tree.json');
  const fixture = JSON.parse(await readFile(fixturePath, 'utf8'));
  const document = fixture.nodes['201:2'].document;
  const terminalCard = document.children.find((node: { id: string }) => node.id === 'terminal-card');

  assert.equal(document.type, 'FRAME');
  assert.ok(Array.isArray(document.children));
  assert.ok(document.children.some((node: { type: string; characters?: string }) => node.type === 'TEXT' && node.characters));
  assert.ok(document.fills.length > 0);
  assert.ok(document.absoluteBoundingBox.width > 0);
  assert.ok(document.effects.length > 0);
  assert.ok(document.constraints.horizontal);
  assert.equal(terminalCard.cornerRadius ?? 0, 0);
  assert.equal(terminalCard.fills[0].imageRef, 'terminal-image-ref');
  assert.equal(terminalCard.componentId, 'terminal-component');
});

test('records API node-tree generation evidence without reducing source structure', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    const fixturePath = path.join(import.meta.dirname, 'fixtures', 'figma-rich-node-tree.json');
    const richNodeTree = JSON.parse(await readFile(fixturePath, 'utf8'));
    const artifactRoot = path.join(workspace, 'artifacts');

    const result = await fetchFigmaSourceArtifacts(
      {
        fileKey: 'AbC123',
        nodeId: '201:2',
        sourceId: 'cruip-simple-light',
        changeId: 'experiment-01-cruip-simple-light',
        artifactRoot,
        accessToken: 'secret-token',
        capturedAt: '2026-08-21T00:00:00.000Z',
      },
      {
        async getNodeTree() {
          return richNodeTree;
        },
        async getRenderedImage() {
          return new Uint8Array([137, 80, 78, 71]);
        },
      }
    );

    const preservedNodeTree = JSON.parse(await readFile(result.nodeTreePath, 'utf8'));

    assert.deepEqual(preservedNodeTree.nodes['201:2'].document.children, richNodeTree.nodes['201:2'].document.children);
    assert.equal(result.metadata.generation.confidence, 'api-node-tree');
    assert.ok(result.metadata.generation.nodeCount >= 4);
    assert.ok(result.metadata.generation.textNodeCount >= 2);
    assert.equal(result.metadata.generation.imageReferenceCount, 1);
    assert.equal(result.metadata.generation.componentReferenceCount, 1);
    assert.deepEqual(result.metadata.generation.preservedNodeTreeFields.sort(), [
      'absoluteBoundingBox',
      'children',
      'componentMetadata',
      'constraints',
      'cornerRadius',
      'effects',
      'fills',
      'imageReferences',
      'text',
    ]);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('exports selected Figma node assets with provider-backed metadata', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    const artifactRoot = path.join(workspace, 'artifacts');
    const renderedNodes: string[] = [];

    const result = await fetchFigmaSourceArtifacts(
      {
        fileKey: 'AbC123',
        nodeId: '1:2',
        sourceId: 'cruip-simple-light',
        changeId: 'experiment-01-cruip-simple-light',
        artifactRoot,
        accessToken: 'secret-token',
        capturedAt: '2026-08-25T00:00:00.000Z',
        exportNodeIds: ['10:20', '30-40'],
      },
      {
        async getNodeTree() {
          return { name: 'Cruip Simple Light', document: { id: '1:2' }, version: '42' };
        },
        async getRenderedImage(reference, options) {
          renderedNodes.push(`${reference.nodeId}:${options.format}`);
          return reference.nodeId === '10:20' ? new Uint8Array([10, 20]) : new Uint8Array([30, 40]);
        },
      }
    );

    assert.deepEqual(renderedNodes, ['1:2:png', '10:20:png', '30:40:png']);
    assert.equal(result.metadata.artifacts.nodeAssets.length, 2);
    assert.equal(result.metadata.artifacts.nodeAssets[0].status, 'exported');
    assert.equal(result.metadata.artifacts.nodeAssets[0].evidence, 'provider-backed');
    assert.equal(result.metadata.artifacts.nodeAssets[0].nodeId, '10:20');
    assert.equal(result.metadata.artifacts.nodeAssets[0].source.fileKey, 'AbC123');
    assert.equal(result.metadata.artifacts.nodeAssets[0].source.nodeId, '10:20');
    assert.equal(result.metadata.artifacts.nodeAssets[0].format, 'png');
    assert.equal(result.metadata.artifacts.nodeAssets[0].sizeBytes, 2);
    assert.match(result.metadata.artifacts.nodeAssets[0].sha256, /^[a-f0-9]{64}$/);
    assert.equal(
      path.relative(artifactRoot, result.metadata.artifacts.nodeAssets[0].path),
      'experiment-01-cruip-simple-light/source/assets/10-20.png'
    );
    assert.equal(await readFile(result.metadata.artifacts.nodeAssets[0].path, 'hex'), '0a14');

    const metadataJson = await readFile(result.metadataPath, 'utf8');
    assert.doesNotMatch(metadataJson, /secret-token/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('records selected Figma node asset export failures without fake assets or secrets', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    const result = await fetchFigmaSourceArtifacts(
      {
        fileKey: 'AbC123',
        nodeId: '1:2',
        sourceId: 'cruip-simple-light',
        changeId: 'experiment-01-cruip-simple-light',
        artifactRoot: path.join(workspace, 'artifacts'),
        accessToken: 'secret-token',
        capturedAt: '2026-08-25T00:00:00.000Z',
        exportNodeIds: ['10:20'],
      },
      {
        async getNodeTree() {
          return { name: 'Cruip Simple Light', document: { id: '1:2' }, version: '42' };
        },
        async getRenderedImage(reference) {
          if (reference.nodeId === '10:20') {
            throw new Error('Figma rejected secret-token for unsupported node');
          }

          return new Uint8Array([137, 80, 78, 71]);
        },
      }
    );

    assert.equal(result.metadata.artifacts.nodeAssets.length, 1);
    assert.deepEqual(result.metadata.artifacts.nodeAssets[0], {
      status: 'failed',
      evidence: 'provider-backed-unavailable',
      nodeId: '10:20',
      source: {
        fileKey: 'AbC123',
        nodeId: '10:20',
        sourceUrl: null,
      },
      format: 'png',
      reason: 'Figma rejected [REDACTED] for unsupported node',
    });
    assert.match(result.metadata.warnings.join('\n'), /Failed to export Figma node 10:20/);
    assert.doesNotMatch(JSON.stringify(result.metadata), /secret-token/);
    assert.doesNotMatch(JSON.stringify(result.metadata), /placeholder\.svg/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('redacts Figma access tokens from ingestion failures', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    await assert.rejects(
      fetchFigmaSourceArtifacts(
        {
          fileKey: 'AbC123',
          nodeId: '1:2',
          sourceId: 'cruip-simple-light',
          changeId: 'experiment-01-cruip-simple-light',
          artifactRoot: path.join(workspace, 'artifacts'),
          accessToken: 'secret-token',
        },
        {
          async getNodeTree() {
            throw new Error('Figma rejected secret-token');
          },
          async getRenderedImage() {
            return new Uint8Array();
          },
        }
      ),
      (error) => {
        assert.ok(error instanceof Error);
        assert.match(error.message, /\[REDACTED\]/);
        assert.doesNotMatch(error.message, /secret-token/);
        return true;
      }
    );

    await assert.rejects(
      fetchFigmaSourceArtifacts({
        fileKey: 'AbC123',
        nodeId: '1:2',
        sourceId: 'cruip-simple-light',
        changeId: 'experiment-01-cruip-simple-light',
        artifactRoot: path.join(workspace, 'artifacts'),
        accessToken: '',
      }),
      /FIGMA_ACCESS_TOKEN is required/
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('preserves manual Figma artifacts as explicit fallback evidence', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'source-adapters-'));

  try {
    const sourceRoot = path.join(workspace, 'manual-source');
    const artifactRoot = path.join(workspace, 'artifacts');
    const nodeTreePath = path.join(sourceRoot, 'node-tree.json');
    const baselineImagePath = path.join(sourceRoot, 'frame.png');
    await mkdir(sourceRoot, { recursive: true });
    await writeFile(nodeTreePath, '{"manual":true}', 'utf8');
    await writeFile(baselineImagePath, new Uint8Array([1, 2, 3]));

    const result = await preserveManualFigmaSourceArtifacts({
      sourceId: 'cruip-simple-light',
      changeId: 'experiment-01-cruip-simple-light',
      artifactRoot,
      nodeTreePath,
      baselineImagePath,
      fileKey: 'AbC123',
      nodeId: '1:2',
      capturedAt: '2026-08-21T00:00:00.000Z',
    });

    assert.equal(result.metadata.sourceMode, 'manual-fallback');
    assert.equal(result.metadata.generation.confidence, 'manual-fallback');
    assert.match(result.metadata.warnings.join('\n'), /manual fallback/i);
    assert.equal(path.relative(artifactRoot, result.nodeTreePath), 'experiment-01-cruip-simple-light/source/figma-node-tree.json');
    assert.equal(path.relative(artifactRoot, result.baselineImagePath), 'experiment-01-cruip-simple-light/source/figma-frame.png');
    assert.equal(await readFile(result.nodeTreePath, 'utf8'), '{"manual":true}');
    assert.equal(await readFile(result.baselineImagePath, 'hex'), '010203');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});
