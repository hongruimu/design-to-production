import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import pngjs from 'pngjs';

import { sha256 } from './artifact-hash.ts';
import type {
  ComparePngScreenshotsInput,
  ImageDimensions,
  VisualDiffEvidence,
  VisualDiffStatus,
} from './types.ts';
import {
  DEFAULT_DEVICE_SCALE_FACTOR,
  DEFAULT_MAX_MISMATCH_RATIO,
  DEFAULT_PIXELMATCH_THRESHOLD,
  DEFAULT_RENDER_SCALE,
} from './visual-comparison-defaults.ts';

const { PNG } = pngjs;

interface VisualComparisonContext {
  baselinePath: string | null;
  baselineSha256: string | null;
  screenshotPath: string | null;
  screenshotSha256: string | null;
  baselineDimensions: ImageDimensions | null;
  screenshotDimensions: ImageDimensions | null;
  logicalViewport: ImageDimensions | null;
  comparedDimensions: ImageDimensions | null;
  renderScale: number;
  deviceScaleFactor: number;
  pixelmatchThreshold: number;
  maxMismatchRatio: number;
}

export async function comparePngScreenshots(
  input: ComparePngScreenshotsInput
): Promise<VisualDiffEvidence> {
  const context: VisualComparisonContext = {
    baselinePath: input.baselinePath ?? null,
    baselineSha256: null,
    screenshotPath: input.screenshotPath ?? null,
    screenshotSha256: null,
    baselineDimensions: null,
    screenshotDimensions: null,
    logicalViewport: input.logicalViewport ?? null,
    comparedDimensions: null,
    renderScale: input.renderScale ?? DEFAULT_RENDER_SCALE,
    deviceScaleFactor: input.deviceScaleFactor ?? DEFAULT_DEVICE_SCALE_FACTOR,
    pixelmatchThreshold: input.pixelmatchThreshold ?? DEFAULT_PIXELMATCH_THRESHOLD,
    maxMismatchRatio: input.maxMismatchRatio ?? DEFAULT_MAX_MISMATCH_RATIO,
  };

  if (!context.baselinePath) {
    return blockedVisualDiff(
      context,
      'not-run',
      'No Figma baseline is available for visual comparison.'
    );
  }

  if (!context.screenshotPath) {
    return blockedVisualDiff(
      context,
      'failed',
      'Generated screenshot is missing for visual comparison.'
    );
  }

  try {
    const baselineBuffer = await readFile(context.baselinePath);
    const screenshotBuffer = await readFile(context.screenshotPath);
    context.baselineSha256 = sha256(baselineBuffer);
    context.screenshotSha256 = sha256(screenshotBuffer);

    const baseline = PNG.sync.read(baselineBuffer);
    const screenshot = PNG.sync.read(screenshotBuffer);
    context.baselineDimensions = { width: baseline.width, height: baseline.height };
    context.screenshotDimensions = { width: screenshot.width, height: screenshot.height };

    if (baseline.width !== screenshot.width || baseline.height !== screenshot.height) {
      return blockedVisualDiff(
        context,
        'failed',
        `Baseline and screenshot dimensions differ: ${baseline.width}x${baseline.height} vs ${screenshot.width}x${screenshot.height}.`
      );
    }

    context.comparedDimensions = { width: baseline.width, height: baseline.height };
    context.logicalViewport ??= deriveLogicalViewport(
      context.comparedDimensions,
      context.renderScale
    );

    const transparentMask = maskBaselineTransparentPixels(baseline, screenshot);
    const diff = new PNG({ width: baseline.width, height: baseline.height });
    const mismatchPixels = pixelmatch(
      baseline.data,
      screenshot.data,
      diff.data,
      baseline.width,
      baseline.height,
      { threshold: context.pixelmatchThreshold }
    );
    const totalPixels = baseline.width * baseline.height;
    const comparablePixels = totalPixels - transparentMask.ignoredBaselineTransparentPixels;
    const mismatchRatio = comparablePixels > 0 ? mismatchPixels / comparablePixels : 0;
    const status: VisualDiffStatus = mismatchRatio <= context.maxMismatchRatio
      ? 'passed'
      : 'needs-review';
    const knownDifferences = status === 'needs-review'
      ? [
          `Visual mismatch ratio ${formatRatio(mismatchRatio)} exceeds threshold ${formatRatio(context.maxMismatchRatio)}.`,
        ]
      : [];
    const diffBuffer = PNG.sync.write(diff);

    await mkdir(path.dirname(input.diffPath), { recursive: true });
    await writeFile(input.diffPath, diffBuffer);

    return {
      status,
      baselinePath: context.baselinePath,
      baselineSha256: context.baselineSha256,
      screenshotPath: context.screenshotPath,
      screenshotSha256: context.screenshotSha256,
      diffPath: input.diffPath,
      diffSha256: sha256(diffBuffer),
      baselineDimensions: context.baselineDimensions,
      screenshotDimensions: context.screenshotDimensions,
      logicalViewport: context.logicalViewport,
      comparedDimensions: context.comparedDimensions,
      renderScale: context.renderScale,
      deviceScaleFactor: context.deviceScaleFactor,
      pixelmatchThreshold: context.pixelmatchThreshold,
      knownDifferences,
      mismatchPixels,
      mismatchRatio,
      comparablePixels,
      ignoredBaselineTransparentPixels: transparentMask.ignoredBaselineTransparentPixels,
      maxMismatchRatio: context.maxMismatchRatio,
      blockers: [],
      reviewGate: status === 'needs-review',
    };
  } catch (error) {
    return blockedVisualDiff(
      context,
      'failed',
      `Visual comparison failed: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

function blockedVisualDiff(
  context: VisualComparisonContext,
  status: 'failed' | 'not-run',
  blocker: string
): VisualDiffEvidence {
  return {
    status,
    baselinePath: context.baselinePath,
    baselineSha256: context.baselineSha256,
    screenshotPath: context.screenshotPath,
    screenshotSha256: context.screenshotSha256,
    diffPath: null,
    diffSha256: null,
    baselineDimensions: context.baselineDimensions,
    screenshotDimensions: context.screenshotDimensions,
    logicalViewport: context.logicalViewport,
    comparedDimensions: context.comparedDimensions,
    renderScale: context.renderScale,
    deviceScaleFactor: context.deviceScaleFactor,
    pixelmatchThreshold: context.pixelmatchThreshold,
    knownDifferences: [],
    mismatchPixels: null,
    mismatchRatio: null,
    comparablePixels: null,
    ignoredBaselineTransparentPixels: null,
    maxMismatchRatio: context.maxMismatchRatio,
    blockers: [blocker],
    reviewGate: true,
  };
}

function maskBaselineTransparentPixels(
  baseline: InstanceType<typeof PNG>,
  screenshot: InstanceType<typeof PNG>
): { ignoredBaselineTransparentPixels: number } {
  let ignoredBaselineTransparentPixels = 0;

  for (let offset = 0; offset < baseline.data.length; offset += 4) {
    if (baseline.data[offset + 3] !== 0) {
      continue;
    }

    ignoredBaselineTransparentPixels += 1;
    screenshot.data[offset] = baseline.data[offset];
    screenshot.data[offset + 1] = baseline.data[offset + 1];
    screenshot.data[offset + 2] = baseline.data[offset + 2];
    screenshot.data[offset + 3] = baseline.data[offset + 3];
  }

  return { ignoredBaselineTransparentPixels };
}

function deriveLogicalViewport(
  comparedDimensions: ImageDimensions,
  renderScale: number
): ImageDimensions {
  return {
    width: comparedDimensions.width / renderScale,
    height: comparedDimensions.height / renderScale,
  };
}

function formatRatio(value: number): string {
  return Number.isInteger(value)
    ? String(value)
    : value.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
}
