import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import pngjs from 'pngjs';

import { createRegionResidualAttributionReport } from '../src/index.ts';

const { PNG } = pngjs;

test('maps residual pixels to scaled regions and component hints', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'region-residual-'));

  try {
    const targetPath = path.join(workspace, 'target.png');
    const generatedPath = path.join(workspace, 'generated.png');
    const visualReportPath = path.join(workspace, 'verification-report.json');
    const designIrPath = path.join(workspace, 'design-ir.json');

    await writePng(targetPath, 4, 4, []);
    await writePng(generatedPath, 4, 4, [
      [0, 0],
      [1, 0],
      [3, 3],
    ]);
    await writeJson(visualReportPath, {
      evidenceIdentity: {
        runId: 'run-1',
        sourceId: 'source-1',
        sourceArtifactHash: 'source-hash',
        baselineHash: 'baseline-hash',
      },
      checks: {
        visualDiff: {
          baselinePath: targetPath,
          screenshotPath: generatedPath,
          diffPath: path.join(workspace, 'diff.png'),
          logicalViewport: { width: 8, height: 8 },
          comparedDimensions: { width: 4, height: 4 },
          renderScale: 0.5,
          pixelmatchThreshold: 0.15,
          mismatchPixels: 3,
          mismatchRatio: 3 / 16,
        },
      },
    });
    await writeJson(designIrPath, {
      page: { id: 'page-1', name: 'Page', width: 8, height: 8 },
      sections: [
        {
          id: 'top',
          name: 'Top',
          kind: 'hero',
          sourceNode: { bounds: { x: 0, y: 0, width: 8, height: 4 } },
          text: [
            {
              id: 'headline',
              role: 'heading',
              sourceBounds: { x: 0, y: 0, width: 4, height: 4 },
            },
          ],
        },
        {
          id: 'bottom',
          name: 'Bottom',
          kind: 'feature-grid',
          sourceNode: { bounds: { x: 0, y: 4, width: 8, height: 4 } },
        },
      ],
    });

    const report = await createRegionResidualAttributionReport({
      targetScreenshotPath: targetPath,
      generatedScreenshotPath: generatedPath,
      visualDiffReportPath: visualReportPath,
      designIrPath,
      command: 'test attribution',
      timestamp: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.schemaVersion, 'verification-loop.region-residual-attribution.v0');
    assert.deepEqual(report.artifactIdentity, {
      runId: 'run-1',
      sourceId: 'source-1',
      sourceArtifactHash: 'source-hash',
      baselineHash: 'baseline-hash',
    });
    assert.equal(report.inputs.renderScale, 0.5);
    assert.equal(report.inputs.threshold, 0.15);
    assert.equal(report.summary.totalMismatchPixels, 3);
    assert.equal(report.summary.attributedRegionMismatchPixels, 3);
    assert.equal(report.summary.unattributedMismatchPixels, 0);
    assert.equal(report.summary.canFeedCapabilityScoring, true);

    assert.deepEqual(
      report.regions.map((region) => ({ id: region.id, mismatchPixels: region.mismatchPixels, areaPixels: region.areaPixels })),
      [
        { id: 'top', mismatchPixels: 2, areaPixels: 8 },
        { id: 'bottom', mismatchPixels: 1, areaPixels: 8 },
      ]
    );
    assert.deepEqual(report.regions[0].screenshotBounds, { x: 0, y: 0, width: 4, height: 2 });
    assert.deepEqual(report.components.map((component) => component.id), ['headline']);
    assert.equal(report.components[0].mismatchPixels, 2);
    assert.equal(report.components[0].candidateHints[0].capability, 'Typography');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('records missing bounds as unclassified instead of guessing ownership', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'region-residual-missing-'));

  try {
    const targetPath = path.join(workspace, 'target.png');
    const generatedPath = path.join(workspace, 'generated.png');
    const designIrPath = path.join(workspace, 'design-ir.json');

    await writePng(targetPath, 2, 2, []);
    await writePng(generatedPath, 2, 2, [[1, 1]]);
    await writeJson(designIrPath, {
      page: { id: 'page-1', name: 'Page', width: 2, height: 2 },
      sections: [
        {
          id: 'section-without-bounds',
          name: 'Unknown Section',
          text: [{ id: 'text-without-bounds', role: 'body' }],
        },
      ],
    });

    const report = await createRegionResidualAttributionReport({
      targetScreenshotPath: targetPath,
      generatedScreenshotPath: generatedPath,
      designIrPath,
      renderScale: 1,
      threshold: 0.15,
      command: 'test attribution',
      timestamp: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.regions.length, 0);
    assert.equal(report.components.length, 0);
    assert.equal(report.summary.totalMismatchPixels, 1);
    assert.equal(report.summary.unattributedMismatchPixels, 1);
    assert.equal(report.summary.canFeedCapabilityScoring, false);
    assert.ok(report.unclassified.some((entry) => entry.reason === 'missing-section-bounds'));
    assert.ok(report.unclassified.some((entry) => entry.reason === 'missing-component-bounds'));
    assert.ok(report.unclassified.some((entry) => entry.reason === 'unattributed-mismatch-pixels'));
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

async function writeJson(filePath: string, value: unknown): Promise<void> {
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

async function writePng(
  filePath: string,
  width: number,
  height: number,
  blackPixels: Array<[number, number]>
): Promise<void> {
  const image = new PNG({ width, height });
  const blackPixelSet = new Set(blackPixels.map(([x, y]) => `${x},${y}`));

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const offset = (width * y + x) * 4;
      const value = blackPixelSet.has(`${x},${y}`) ? 0 : 255;
      image.data[offset] = value;
      image.data[offset + 1] = value;
      image.data[offset + 2] = value;
      image.data[offset + 3] = 255;
    }
  }

  await writeFile(filePath, PNG.sync.write(image));
}
