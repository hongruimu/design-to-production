import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { collectExperimentProviderSourceCandidateFiles } from '../src/experiment-provider-source-artifacts.ts';
import { rewriteExperimentProviderSourceMetadata } from '../src/experiment-baseline-update-source-metadata.ts';

test('collects every provider source artifact from portable metadata', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'provider-source-artifacts-'));
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const sourceRoot = path.join(candidateRoot, 'source');
  const metadataPath = path.join(sourceRoot, 'metadata.json');

  try {
    const files = {
      nodeTree: await writeArtifact(path.join(sourceRoot, 'figma-node-tree.json'), '{}\n'),
      pngBaseline: await writeArtifact(path.join(sourceRoot, 'figma-frame.png'), 'png'),
      svg: await writeArtifact(path.join(sourceRoot, 'figma-frame.svg'), '<svg/>'),
      asset: await writeArtifact(path.join(sourceRoot, 'assets', '1-2.png'), 'asset'),
    };
    await writeFile(metadataPath, `${JSON.stringify({
      schemaVersion: 'source-adapters.figma-source.v0',
      sourceMode: 'figma-api',
      artifacts: {
        nodeTree: portable(workspaceRoot, files.nodeTree),
        pngBaseline: portable(workspaceRoot, files.pngBaseline),
        svg: portable(workspaceRoot, files.svg),
        nodeAssets: [{
          ...portable(workspaceRoot, files.asset),
          status: 'exported',
          nodeId: '1:2',
        }],
      },
    }, null, 2)}\n`, 'utf8');

    const result = await collectExperimentProviderSourceCandidateFiles({
      workspaceRoot,
      candidateRoot,
      metadataPath,
    });

    assert.deepEqual(result.map((file) => [file.id, file.role, path.relative(candidateRoot, file.path)]), [
      ['source-metadata-json', 'source-metadata', 'source/metadata.json'],
      ['source-figma-node-tree-json', 'other', 'source/figma-node-tree.json'],
      ['source-figma-frame-png', 'baseline-image', 'source/figma-frame.png'],
      ['source-figma-frame-svg', 'other', 'source/figma-frame.svg'],
      ['source-assets-1-2-png', 'other', 'source/assets/1-2.png'],
    ]);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects provider source locators outside the candidate root', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'provider-source-escape-'));
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const metadataPath = path.join(candidateRoot, 'source', 'metadata.json');
  const outsidePath = await writeArtifact(path.join(workspaceRoot, 'outside.json'), '{}\n');

  try {
    await mkdir(path.dirname(metadataPath), { recursive: true });
    await writeFile(metadataPath, `${JSON.stringify({
      schemaVersion: 'source-adapters.figma-source.v0',
      sourceMode: 'figma-api',
      artifacts: {
        nodeTree: portable(workspaceRoot, outsidePath),
        pngBaseline: portable(workspaceRoot, outsidePath),
        nodeAssets: [],
      },
    })}\n`, 'utf8');

    await assert.rejects(
      collectExperimentProviderSourceCandidateFiles({ workspaceRoot, candidateRoot, metadataPath }),
      /must be inside candidate root/i
    );
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects provider source metadata whose hash does not match the file', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'provider-source-hash-'));
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const sourceRoot = path.join(candidateRoot, 'source');
  const metadataPath = path.join(sourceRoot, 'metadata.json');
  const nodeTree = await writeArtifact(path.join(sourceRoot, 'figma-node-tree.json'), '{}\n');
  const baseline = await writeArtifact(path.join(sourceRoot, 'figma-frame.png'), 'png');

  try {
    await writeFile(metadataPath, `${JSON.stringify({
      schemaVersion: 'source-adapters.figma-source.v0',
      sourceMode: 'figma-api',
      artifacts: {
        nodeTree: { ...portable(workspaceRoot, nodeTree), sha256: 'f'.repeat(64) },
        pngBaseline: portable(workspaceRoot, baseline),
        nodeAssets: [],
      },
    })}\n`, 'utf8');

    await assert.rejects(
      collectExperimentProviderSourceCandidateFiles({ workspaceRoot, candidateRoot, metadataPath }),
      /hash does not match/i
    );
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rewrites provider metadata locators from candidate source to accepted source', () => {
  const metadata = rewriteExperimentProviderSourceMetadata({
    metadata: {
      artifacts: {
        nodeTree: { locator: 'examples/example/artifacts/candidates/run-1/source/figma-node-tree.json' },
        pngBaseline: { locator: 'examples/example/artifacts/candidates/run-1/source/figma-frame.png' },
        nodeAssets: [{
          status: 'exported',
          locator: 'examples/example/artifacts/candidates/run-1/source/assets/1-2.png',
        }],
      },
    },
    workspaceRoot: '/workspace',
    candidateRoot: '/workspace/examples/example/artifacts/candidates/run-1',
    acceptedRoot: '/workspace/examples/example/evidence/accepted',
  });

  assert.equal(
    (metadata.artifacts as any).nodeTree.locator,
    'examples/example/evidence/accepted/source/figma-node-tree.json'
  );
  assert.equal((metadata.artifacts as any).nodeTree.path, (metadata.artifacts as any).nodeTree.locator);
  assert.equal(
    (metadata.artifacts as any).nodeAssets[0].locator,
    'examples/example/evidence/accepted/source/assets/1-2.png'
  );
});

async function writeArtifact(filePath: string, content: string): Promise<{
  path: string;
  sizeBytes: number;
  sha256: string;
}> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content, 'utf8');
  return {
    path: filePath,
    sizeBytes: Buffer.byteLength(content),
    sha256: createHash('sha256').update(content).digest('hex'),
  };
}

function portable(workspaceRoot: string, artifact: Awaited<ReturnType<typeof writeArtifact>>) {
  return {
    path: path.relative(workspaceRoot, artifact.path).split(path.sep).join('/'),
    locator: path.relative(workspaceRoot, artifact.path).split(path.sep).join('/'),
    sizeBytes: artifact.sizeBytes,
    sha256: artifact.sha256,
  };
}
