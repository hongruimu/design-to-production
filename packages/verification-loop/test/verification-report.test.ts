import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import pngjs from 'pngjs';

import {
  comparePngScreenshots,
  createVerificationReport,
  createPlaywrightCheckPlan,
  writeVerificationReport,
} from '../src/index.ts';

const { PNG } = pngjs;

const environmentReport = {
  schemaVersion: 'agent-environment.report.v0',
  generatedAt: '2026-08-20T00:00:00.000Z',
  project: {
    path: '/workspace/generated/cruip-simple-light',
    packageName: 'cruip-simple-light',
  },
  packageManager: 'npm',
  commands: {
    install: 'npm install',
    build: 'npm run build',
    dev: 'npm run dev',
    start: 'npm run start',
  },
  runtime: {
    node: {
      minimumVersion: '>=24.0.0',
    },
  },
  isolation: {
    type: 'docker',
    image: 'node:24-bookworm',
  },
  browser: {
    available: true,
    engine: 'chromium',
    headless: true,
  },
  availability: {
    install: true,
    build: true,
    run: true,
    browser: true,
  },
  issues: [],
} as const;

test('creates a Playwright check plan from environment evidence', () => {
  const plan = createPlaywrightCheckPlan({
    environmentReport,
    routePath: '/',
    screenshotPath: '/workspace/artifacts/screenshots/home.png',
  });

  assert.equal(plan.browser.engine, 'chromium');
  assert.equal(plan.browser.headless, true);
  assert.equal(plan.commands.build, 'npm run build');
  assert.equal(plan.commands.run, 'npm run dev');
  assert.equal(plan.routePath, '/');
  assert.equal(plan.screenshotPath, '/workspace/artifacts/screenshots/home.png');
});

test('creates a verification report with separate build, render, screenshot, and visual diff evidence', () => {
  const report = createVerificationReport({
    projectPath: '/workspace/generated/cruip-simple-light',
    routePath: '/',
    generatedAt: '2026-08-20T00:00:00.000Z',
    build: {
      command: 'npm run build',
      status: 'passed',
      logPath: '/workspace/artifacts/build.log',
    },
    browserRender: {
      engine: 'chromium',
      status: 'passed',
      url: 'http://127.0.0.1:3000/',
    },
    screenshot: {
      status: 'captured',
      path: '/workspace/artifacts/screenshots/home.png',
    },
    visualDiff: {
      status: 'needs-review',
      baselinePath: '/workspace/artifacts/baseline/home.png',
      diffPath: '/workspace/artifacts/diff/home.png',
      knownDifferences: ['Hero illustration uses placeholder artwork.'],
    },
    manualFollowUps: ['Replace placeholder dashboard image with exported design asset.'],
  });

  assert.equal(report.schemaVersion, 'verification-loop.report.v0');
  assert.equal(report.checks.build.status, 'passed');
  assert.equal(report.checks.browserRender.status, 'passed');
  assert.equal(report.checks.screenshot.status, 'captured');
  assert.equal(report.checks.screenshot.path, '/workspace/artifacts/screenshots/home.png');
  assert.equal(report.checks.visualDiff.status, 'needs-review');
  assert.equal(report.checks.visualDiff.reviewGate, true);
  assert.deepEqual(report.checks.visualDiff.blockers, []);
  assert.deepEqual(report.checks.visualDiff.knownDifferences, ['Hero illustration uses placeholder artwork.']);
  assert.deepEqual(report.manualFollowUps, ['Replace placeholder dashboard image with exported design asset.']);
  assert.equal(report.summary.readyForDeploymentHandoff, false);
  assert.match(report.summary.blockers.join('\n'), /Visual diff needs review/);
});

test('does not mark deployment handoff ready without fresh browser screenshot evidence', () => {
  const report = createVerificationReport({
    projectPath: '/workspace/generated/cruip-simple-light',
    routePath: '/',
    build: {
      command: 'npm run build',
      status: 'passed',
    },
    browserRender: {
      engine: 'chromium',
      status: 'not-run',
      url: 'http://127.0.0.1:3000/',
    },
    screenshot: {
      status: 'missing',
      path: null,
    },
    visualDiff: {
      status: 'not-run',
      knownDifferences: [],
    },
  });

  assert.equal(report.summary.readyForDeploymentHandoff, false);
  assert.match(report.summary.blockers.join('\n'), /Browser render has not passed/);
  assert.match(report.summary.blockers.join('\n'), /Screenshot has not been captured/);
});

test('writes verification report JSON', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-'));

  try {
    const report = createVerificationReport({
      projectPath: workspace,
      routePath: '/',
      build: { command: 'npm run build', status: 'passed' },
      browserRender: { engine: 'chromium', status: 'passed', url: 'http://127.0.0.1:3000/' },
      screenshot: { status: 'captured', path: path.join(workspace, 'home.png') },
      visualDiff: { status: 'not-run', knownDifferences: [] },
    });
    const outputPath = path.join(workspace, 'verification-report.json');
    await writeVerificationReport(report, outputPath);

    const saved = JSON.parse(await readFile(outputPath, 'utf8'));
    assert.equal(saved.schemaVersion, 'verification-loop.report.v0');
    assert.equal(saved.checks.screenshot.path, path.join(workspace, 'home.png'));
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('compares baseline and screenshot PNGs as passed when mismatch is within threshold', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-'));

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
      maxMismatchRatio: 0.01,
    });

    assert.equal(visualDiff.status, 'passed');
    assert.equal(visualDiff.baselinePath, baselinePath);
    assert.equal(visualDiff.screenshotPath, screenshotPath);
    assert.equal(visualDiff.diffPath, diffPath);
    assert.equal(visualDiff.mismatchPixels, 0);
    assert.equal(visualDiff.mismatchRatio, 0);
    assert.equal(visualDiff.maxMismatchRatio, 0.01);
    assert.equal(visualDiff.reviewGate, false);
    assert.deepEqual(visualDiff.blockers, []);
    assert.equal((await readFile(diffPath)).subarray(1, 4).toString('utf8'), 'PNG');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('uses the calibrated pixelmatch threshold unless an explicit threshold is provided', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-'));

  try {
    const baselinePath = path.join(workspace, 'baseline.png');
    const screenshotPath = path.join(workspace, 'screenshot.png');
    await writePng(baselinePath, [gray(128), white(), white(), white()]);
    await writePng(screenshotPath, [gray(155), white(), white(), white()]);

    const calibrated = await comparePngScreenshots({
      baselinePath,
      screenshotPath,
      diffPath: path.join(workspace, 'calibrated-diff.png'),
    });
    const strict = await comparePngScreenshots({
      baselinePath,
      screenshotPath,
      diffPath: path.join(workspace, 'strict-diff.png'),
      pixelmatchThreshold: 0.1,
    });

    assert.equal(calibrated.mismatchPixels, 0);
    assert.equal(strict.mismatchPixels, 1);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('compares baseline and screenshot PNGs as needs-review when mismatch exceeds threshold', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-'));

  try {
    const baselinePath = path.join(workspace, 'baseline.png');
    const screenshotPath = path.join(workspace, 'screenshot.png');
    const diffPath = path.join(workspace, 'diff.png');
    await writePng(baselinePath, [red(), green(), blue(), white()]);
    await writePng(screenshotPath, [black(), green(), blue(), white()]);

    const visualDiff = await comparePngScreenshots({
      baselinePath,
      screenshotPath,
      diffPath,
      maxMismatchRatio: 0.01,
    });

    assert.equal(visualDiff.status, 'needs-review');
    assert.equal(visualDiff.mismatchPixels, 1);
    assert.equal(visualDiff.mismatchRatio, 0.25);
    assert.equal(visualDiff.reviewGate, true);
    assert.match(visualDiff.knownDifferences.join('\n'), /exceeds threshold/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('records visual blockers when baseline comparison cannot run', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-'));

  try {
    const screenshotPath = path.join(workspace, 'screenshot.png');
    await writePng(screenshotPath, [red(), green(), blue(), white()]);

    const noBaseline = await comparePngScreenshots({
      baselinePath: null,
      screenshotPath,
      diffPath: path.join(workspace, 'missing-baseline-diff.png'),
    });
    assert.equal(noBaseline.status, 'not-run');
    assert.match(noBaseline.blockers.join('\n'), /No Figma baseline/);
    assert.equal(noBaseline.reviewGate, true);

    const missingScreenshot = await comparePngScreenshots({
      baselinePath: screenshotPath,
      screenshotPath: null,
      diffPath: path.join(workspace, 'missing-screenshot-diff.png'),
    });
    assert.equal(missingScreenshot.status, 'failed');
    assert.match(missingScreenshot.blockers.join('\n'), /Generated screenshot is missing/);
    assert.equal(missingScreenshot.reviewGate, true);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('records both image dimensions when visual comparison fails on size mismatch', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'verification-loop-dimensions-'));

  try {
    const baselinePath = path.join(workspace, 'baseline.png');
    const screenshotPath = path.join(workspace, 'screenshot.png');
    await writePng(baselinePath, [red(), green(), blue(), white()]);
    await writePng(screenshotPath, [red()], 1, 1);

    const visualDiff = await comparePngScreenshots({
      baselinePath,
      screenshotPath,
      diffPath: path.join(workspace, 'diff.png'),
    });

    assert.equal(visualDiff.status, 'failed');
    assert.deepEqual(visualDiff.baselineDimensions, { width: 2, height: 2 });
    assert.deepEqual(visualDiff.screenshotDimensions, { width: 1, height: 1 });
    assert.equal(visualDiff.comparedDimensions, null);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('keeps visual diff blockers separate while preventing deployment handoff readiness', () => {
  const report = createVerificationReport({
    projectPath: '/workspace/generated/cruip-simple-light',
    routePath: '/',
    build: { command: 'npm run build', status: 'passed' },
    browserRender: { engine: 'chromium', status: 'passed', url: 'http://127.0.0.1:3000/' },
    screenshot: { status: 'captured', path: '/workspace/artifacts/screenshots/home.png' },
    visualDiff: {
      status: 'failed',
      baselinePath: '/workspace/artifacts/source/figma-frame.png',
      screenshotPath: '/workspace/artifacts/screenshots/home.png',
      diffPath: null,
      knownDifferences: [],
      blockers: ['Generated screenshot is missing.'],
      reviewGate: true,
    },
  });

  assert.equal(report.checks.build.status, 'passed');
  assert.equal(report.checks.browserRender.status, 'passed');
  assert.equal(report.checks.screenshot.status, 'captured');
  assert.equal(report.checks.visualDiff.status, 'failed');
  assert.deepEqual(report.checks.visualDiff.blockers, ['Generated screenshot is missing.']);
  assert.equal(report.summary.readyForDeploymentHandoff, false);
  assert.match(report.summary.blockers.join('\n'), /Generated screenshot is missing/);
});

async function writePng(
  outputPath: string,
  pixels: Array<[number, number, number, number]>,
  width = 2,
  height = 2
): Promise<void> {
  const image = new PNG({ width, height });

  pixels.forEach((pixel, pixelIndex) => {
    const offset = pixelIndex * 4;
    image.data[offset] = pixel[0];
    image.data[offset + 1] = pixel[1];
    image.data[offset + 2] = pixel[2];
    image.data[offset + 3] = pixel[3];
  });

  await writeFile(outputPath, PNG.sync.write(image));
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

function black(): [number, number, number, number] {
  return [0, 0, 0, 255];
}

function gray(value: number): [number, number, number, number] {
  return [value, value, value, 255];
}
