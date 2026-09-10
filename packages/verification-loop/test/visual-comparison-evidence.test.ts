import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import pngjs from 'pngjs';

import { comparePngScreenshots, createVerificationReport } from '../src/index.ts';

const { PNG } = pngjs;

test('records visual artifact identities and comparison parameters', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-evidence-'));

  try {
    const baselinePath = path.join(workspace, 'baseline.png');
    const screenshotPath = path.join(workspace, 'screenshot.png');
    const diffPath = path.join(workspace, 'diff.png');
    await writePng(baselinePath, [red(), green(), blue(), white()]);
    await writePng(screenshotPath, [red(), green(), blue(), white()]);

    const visualDiff = await comparePngScreenshots({
      baselinePath,
      screenshotPath,
      diffPath,
      logicalViewport: { width: 1440, height: 5344 },
      renderScale: 0.5,
      deviceScaleFactor: 0.5,
    });

    assert.equal(visualDiff.baselineSha256, await sha256File(baselinePath));
    assert.equal(visualDiff.screenshotSha256, await sha256File(screenshotPath));
    assert.equal(visualDiff.diffSha256, await sha256File(diffPath));
    assert.deepEqual(visualDiff.logicalViewport, { width: 1440, height: 5344 });
    assert.deepEqual(visualDiff.comparedDimensions, { width: 2, height: 2 });
    assert.equal(visualDiff.renderScale, 0.5);
    assert.equal(visualDiff.deviceScaleFactor, 0.5);
    assert.equal(visualDiff.pixelmatchThreshold, 0.15);
    assert.equal(visualDiff.maxMismatchRatio, 0.01);
    assert.equal(visualDiff.mismatchPixels, 0);
    assert.equal(visualDiff.mismatchRatio, 0);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('ignores fully transparent baseline pixels in visual mismatch ratio', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-transparent-baseline-'));

  try {
    const baselinePath = path.join(workspace, 'baseline.png');
    const screenshotPath = path.join(workspace, 'screenshot.png');
    const diffPath = path.join(workspace, 'diff.png');
    await writePng(baselinePath, [transparent(), red(), green(), blue()]);
    await writePng(screenshotPath, [white(), red(), green(), blue()]);

    const visualDiff = await comparePngScreenshots({
      baselinePath,
      screenshotPath,
      diffPath,
      maxMismatchRatio: 0.01,
    });

    assert.equal(visualDiff.status, 'passed');
    assert.equal(visualDiff.ignoredBaselineTransparentPixels, 1);
    assert.equal(visualDiff.comparablePixels, 3);
    assert.equal(visualDiff.mismatchPixels, 0);
    assert.equal(visualDiff.mismatchRatio, 0);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('preserves calibrated Experiment 02 visual evidence in verification reports', () => {
  const report = createVerificationReport({
    projectPath: '/workspace/generated/landwind',
    routePath: '/',
    generatedAt: '2026-08-28T00:00:00.000Z',
    build: { command: 'npm run build', status: 'passed' },
    browserRender: {
      engine: 'chromium',
      status: 'passed',
      url: 'http://127.0.0.1:3000/',
    },
    screenshot: {
      status: 'captured',
      path: '/workspace/artifacts/screenshots/desktop.png',
    },
    visualDiff: {
      status: 'passed',
      baselinePath: '/workspace/artifacts/source/figma-frame.png',
      baselineSha256: 'a'.repeat(64),
      screenshotPath: '/workspace/artifacts/screenshots/desktop.png',
      screenshotSha256: 'b'.repeat(64),
      diffPath: '/workspace/artifacts/diff/desktop.png',
      diffSha256: 'c'.repeat(64),
      logicalViewport: { width: 1440, height: 5344 },
      comparedDimensions: { width: 720, height: 2672 },
      renderScale: 0.5,
      deviceScaleFactor: 0.5,
      pixelmatchThreshold: 0.15,
      maxMismatchRatio: 0.01,
      mismatchPixels: 17534,
      mismatchRatio: 0.009114063539587491,
      knownDifferences: [],
    },
  });

  assert.equal(report.checks.visualDiff.baselineSha256, 'a'.repeat(64));
  assert.equal(report.checks.visualDiff.screenshotSha256, 'b'.repeat(64));
  assert.equal(report.checks.visualDiff.diffSha256, 'c'.repeat(64));
  assert.deepEqual(report.checks.visualDiff.logicalViewport, { width: 1440, height: 5344 });
  assert.deepEqual(report.checks.visualDiff.comparedDimensions, { width: 720, height: 2672 });
  assert.equal(report.checks.visualDiff.renderScale, 0.5);
  assert.equal(report.checks.visualDiff.deviceScaleFactor, 0.5);
  assert.equal(report.checks.visualDiff.pixelmatchThreshold, 0.15);
  assert.equal(report.checks.visualDiff.maxMismatchRatio, 0.01);
  assert.equal(report.checks.visualDiff.mismatchPixels, 17534);
  assert.equal(report.checks.visualDiff.mismatchRatio, 0.009114063539587491);
});

async function writePng(
  outputPath: string,
  pixels: Array<[number, number, number, number]>
): Promise<void> {
  const image = new PNG({ width: 2, height: 2 });

  pixels.forEach((pixel, pixelIndex) => {
    const offset = pixelIndex * 4;
    image.data[offset] = pixel[0];
    image.data[offset + 1] = pixel[1];
    image.data[offset + 2] = pixel[2];
    image.data[offset + 3] = pixel[3];
  });

  await writeFile(outputPath, PNG.sync.write(image));
}

async function sha256File(filePath: string): Promise<string> {
  return createHash('sha256').update(await readFile(filePath)).digest('hex');
}

function red(): [number, number, number, number] {
  return [255, 0, 0, 255];
}

function green(): [number, number, number, number] {
  return [0, 255, 0, 255];
}

function blue(): [number, number, number, number] {
  return [0, 0, 255, 255];
}

function white(): [number, number, number, number] {
  return [255, 255, 255, 255];
}

function transparent(): [number, number, number, number] {
  return [0, 0, 0, 0];
}
