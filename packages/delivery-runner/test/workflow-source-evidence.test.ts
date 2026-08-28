import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { persistWorkflowSourceEvidence } from '../src/workflow-source-evidence.ts';

test('writes reuse run identity to a separate source evidence file without mutating the frozen snapshot', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'delivery-source-evidence-'));
  const frozenMetadataPath = path.join(workspace, 'accepted', 'metadata.json');
  const deliveryReportPath = path.join(workspace, 'candidate', 'delivery-report.json');
  const metadata = {
    schemaVersion: 'source-adapters.figma-source.v0',
    capturedAt: '2026-08-28T00:00:00.000Z',
    sourceMode: 'figma-api',
    source: { id: 'landwind', type: 'figma-api' },
    figma: { fileKey: 'AbC123', nodeId: '1:2', sourceUrl: null },
    artifacts: { nodeTree: {}, pngBaseline: {}, nodeAssets: [] },
    generation: {},
    warnings: [],
  };
  const originalContents = `${JSON.stringify(metadata, null, 2)}\n`;

  try {
    await mkdir(path.dirname(frozenMetadataPath), { recursive: true });
    await writeFile(frozenMetadataPath, originalContents, { encoding: 'utf8', flag: 'wx' });
    const result = await persistWorkflowSourceEvidence({
      sourceMode: 'reuse',
      deliveryReportPath,
      sourceArtifacts: {
        nodeTreePath: '/workspace/node-tree.json',
        baselineImagePath: '/workspace/baseline.png',
        metadataPath: frozenMetadataPath,
        metadata,
      },
      evidenceIdentity: {
        runId: 'run-exp02-001',
        sourceId: 'landwind',
        sourceArtifactHash: 'a'.repeat(64),
        baselineHash: 'b'.repeat(64),
      },
    });

    assert.equal(await readFile(frozenMetadataPath, 'utf8'), originalContents);
    assert.notEqual(result.metadataPath, frozenMetadataPath);
    assert.deepEqual(
      JSON.parse(await readFile(result.metadataPath, 'utf8')).evidenceIdentity,
      result.metadata.evidenceIdentity
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});
