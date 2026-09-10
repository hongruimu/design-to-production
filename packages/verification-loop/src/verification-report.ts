import { writeFile } from 'node:fs/promises';

import type {
  VerificationReport,
  VerificationReportInput,
  VisualDiffEvidence,
} from './types.ts';
import {
  DEFAULT_DEVICE_SCALE_FACTOR,
  DEFAULT_MAX_MISMATCH_RATIO,
  DEFAULT_PIXELMATCH_THRESHOLD,
  DEFAULT_RENDER_SCALE,
} from './visual-comparison-defaults.ts';

export function createVerificationReport(input: VerificationReportInput): VerificationReport {
  const visualDiff = normalizeVisualDiff(input);
  const blockers = collectBlockers(input, visualDiff);

  return {
    schemaVersion: 'verification-loop.report.v0',
    generatedAt: input.generatedAt ?? new Date().toISOString(),
    ...(input.evidenceIdentity ? { evidenceIdentity: { ...input.evidenceIdentity } } : {}),
    projectPath: input.projectPath,
    routePath: input.routePath,
    checks: {
      build: {
        command: input.build.command,
        status: input.build.status,
        logPath: input.build.logPath ?? null,
      },
      browserRender: {
        engine: input.browserRender.engine,
        status: input.browserRender.status,
        url: input.browserRender.url,
      },
      screenshot: {
        status: input.screenshot.status,
        path: input.screenshot.path,
      },
      visualDiff,
    },
    manualFollowUps: input.manualFollowUps ?? [],
    summary: {
      readyForDeploymentHandoff: blockers.length === 0,
      blockers,
    },
  };
}

export async function writeVerificationReport(
  report: VerificationReport,
  outputPath: string
): Promise<void> {
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

function normalizeVisualDiff(input: VerificationReportInput): VisualDiffEvidence {
  const reviewGate = input.visualDiff.reviewGate ?? input.visualDiff.status === 'needs-review';

  return {
    status: input.visualDiff.status,
    baselinePath: input.visualDiff.baselinePath ?? null,
    baselineSha256: input.visualDiff.baselineSha256 ?? null,
    screenshotPath: input.visualDiff.screenshotPath ?? input.screenshot.path,
    screenshotSha256: input.visualDiff.screenshotSha256 ?? null,
    diffPath: input.visualDiff.diffPath ?? null,
    diffSha256: input.visualDiff.diffSha256 ?? null,
    baselineDimensions: input.visualDiff.baselineDimensions ?? null,
    screenshotDimensions: input.visualDiff.screenshotDimensions ?? null,
    logicalViewport: input.visualDiff.logicalViewport ?? null,
    comparedDimensions: input.visualDiff.comparedDimensions ?? null,
    renderScale: input.visualDiff.renderScale ?? DEFAULT_RENDER_SCALE,
    deviceScaleFactor:
      input.visualDiff.deviceScaleFactor ?? DEFAULT_DEVICE_SCALE_FACTOR,
    pixelmatchThreshold:
      input.visualDiff.pixelmatchThreshold ?? DEFAULT_PIXELMATCH_THRESHOLD,
    knownDifferences: input.visualDiff.knownDifferences,
    mismatchPixels: input.visualDiff.mismatchPixels ?? null,
    mismatchRatio: input.visualDiff.mismatchRatio ?? null,
    comparablePixels: input.visualDiff.comparablePixels ?? null,
    ignoredBaselineTransparentPixels:
      input.visualDiff.ignoredBaselineTransparentPixels ?? null,
    maxMismatchRatio:
      input.visualDiff.maxMismatchRatio ?? DEFAULT_MAX_MISMATCH_RATIO,
    blockers: input.visualDiff.blockers ?? [],
    reviewGate,
  };
}

function collectBlockers(
  input: VerificationReportInput,
  visualDiff: VisualDiffEvidence
): string[] {
  const blockers: string[] = [];

  if (input.build.status !== 'passed') {
    blockers.push('Build has not passed.');
  }

  if (input.browserRender.status !== 'passed') {
    blockers.push('Browser render has not passed.');
  }

  if (input.screenshot.status !== 'captured' || !input.screenshot.path) {
    blockers.push('Screenshot has not been captured.');
  }

  if (visualDiff.status === 'failed') {
    blockers.push(...(visualDiff.blockers.length > 0 ? visualDiff.blockers : ['Visual diff failed.']));
  }

  if (visualDiff.status === 'not-run' && (visualDiff.baselinePath || visualDiff.blockers.length > 0)) {
    blockers.push(
      ...(visualDiff.blockers.length > 0 ? visualDiff.blockers : ['Visual diff has not run.'])
    );
  }

  if (visualDiff.reviewGate) {
    blockers.push(...(visualDiff.blockers.length > 0 ? [] : ['Visual diff needs review.']));
  }

  return blockers;
}
