import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import pngjs from 'pngjs';

const { PNG } = pngjs;

export interface EnvironmentReportLike {
  project: {
    path: string;
    packageName: string;
  };
  commands: {
    install: string;
    build: string | null;
    dev: string | null;
    start: string | null;
  };
  browser: {
    available: boolean;
    engine: BrowserEngine;
    headless: boolean;
  };
  availability: {
    build: boolean;
    run: boolean;
    browser: boolean;
  };
}

export type BrowserEngine = 'chromium' | 'firefox' | 'webkit';
export type CheckStatus = 'passed' | 'failed' | 'not-run';
export type ScreenshotStatus = 'captured' | 'missing' | 'failed';
export type VisualDiffStatus = 'passed' | 'needs-review' | 'failed' | 'not-run';

export interface VisualDiffEvidence {
  status: VisualDiffStatus;
  baselinePath: string | null;
  screenshotPath: string | null;
  diffPath: string | null;
  knownDifferences: string[];
  mismatchPixels: number | null;
  mismatchRatio: number | null;
  maxMismatchRatio: number;
  blockers: string[];
  reviewGate: boolean;
}

export interface ComparePngScreenshotsInput {
  baselinePath?: string | null;
  screenshotPath?: string | null;
  diffPath: string;
  maxMismatchRatio?: number;
  pixelmatchThreshold?: number;
}

export interface CreatePlaywrightCheckPlanInput {
  environmentReport: EnvironmentReportLike;
  routePath: string;
  screenshotPath: string;
}

export interface PlaywrightCheckPlan {
  projectPath: string;
  routePath: string;
  screenshotPath: string;
  commands: {
    build: string | null;
    run: string | null;
  };
  browser: {
    engine: BrowserEngine;
    headless: boolean;
  };
}

export interface VerificationReportInput {
  projectPath: string;
  routePath: string;
  generatedAt?: string;
  build: {
    command: string;
    status: CheckStatus;
    logPath?: string;
  };
  browserRender: {
    engine: BrowserEngine;
    status: CheckStatus;
    url: string;
  };
  screenshot: {
    status: ScreenshotStatus;
    path: string | null;
  };
  visualDiff: {
    status: VisualDiffStatus;
    baselinePath?: string | null;
    screenshotPath?: string | null;
    diffPath?: string | null;
    knownDifferences: string[];
    mismatchPixels?: number | null;
    mismatchRatio?: number | null;
    maxMismatchRatio?: number;
    blockers?: string[];
    reviewGate?: boolean;
  };
  manualFollowUps?: string[];
}

export interface VerificationReport {
  schemaVersion: 'verification-loop.report.v0';
  generatedAt: string;
  projectPath: string;
  routePath: string;
  checks: {
    build: {
      command: string;
      status: CheckStatus;
      logPath: string | null;
    };
    browserRender: {
      engine: BrowserEngine;
      status: CheckStatus;
      url: string;
    };
    screenshot: {
      status: ScreenshotStatus;
      path: string | null;
    };
    visualDiff: {
      status: VisualDiffStatus;
      baselinePath: string | null;
      screenshotPath: string | null;
      diffPath: string | null;
      knownDifferences: string[];
      mismatchPixels: number | null;
      mismatchRatio: number | null;
      maxMismatchRatio: number;
      blockers: string[];
      reviewGate: boolean;
    };
  };
  manualFollowUps: string[];
  summary: {
    readyForDeploymentHandoff: boolean;
    blockers: string[];
  };
}

export function createPlaywrightCheckPlan(input: CreatePlaywrightCheckPlanInput): PlaywrightCheckPlan {
  return {
    projectPath: input.environmentReport.project.path,
    routePath: input.routePath,
    screenshotPath: input.screenshotPath,
    commands: {
      build: input.environmentReport.commands.build,
      run: input.environmentReport.commands.dev ?? input.environmentReport.commands.start,
    },
    browser: {
      engine: input.environmentReport.browser.engine,
      headless: input.environmentReport.browser.headless,
    },
  };
}

export function createVerificationReport(input: VerificationReportInput): VerificationReport {
  const visualDiff = normalizeVisualDiff(input);
  const blockers = collectBlockers(input);

  return {
    schemaVersion: 'verification-loop.report.v0',
    generatedAt: input.generatedAt ?? new Date().toISOString(),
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
      visualDiff: {
        ...visualDiff,
      },
    },
    manualFollowUps: input.manualFollowUps ?? [],
    summary: {
      readyForDeploymentHandoff: blockers.length === 0,
      blockers,
    },
  };
}

export async function comparePngScreenshots(input: ComparePngScreenshotsInput): Promise<VisualDiffEvidence> {
  const maxMismatchRatio = input.maxMismatchRatio ?? 0.01;
  const pixelmatchThreshold = input.pixelmatchThreshold ?? 0.15;
  const baselinePath = input.baselinePath ?? null;
  const screenshotPath = input.screenshotPath ?? null;

  if (!baselinePath) {
    return blockedVisualDiff({
      status: 'not-run',
      baselinePath,
      screenshotPath,
      diffPath: null,
      maxMismatchRatio,
      blocker: 'No Figma baseline is available for visual comparison.',
    });
  }

  if (!screenshotPath) {
    return blockedVisualDiff({
      status: 'failed',
      baselinePath,
      screenshotPath,
      diffPath: null,
      maxMismatchRatio,
      blocker: 'Generated screenshot is missing for visual comparison.',
    });
  }

  try {
    const baseline = PNG.sync.read(await readFile(baselinePath));
    const screenshot = PNG.sync.read(await readFile(screenshotPath));

    if (baseline.width !== screenshot.width || baseline.height !== screenshot.height) {
      return blockedVisualDiff({
        status: 'failed',
        baselinePath,
        screenshotPath,
        diffPath: null,
        maxMismatchRatio,
        blocker: `Baseline and screenshot dimensions differ: ${baseline.width}x${baseline.height} vs ${screenshot.width}x${screenshot.height}.`,
      });
    }

    const diff = new PNG({ width: baseline.width, height: baseline.height });
    const mismatchPixels = pixelmatch(
      baseline.data,
      screenshot.data,
      diff.data,
      baseline.width,
      baseline.height,
      { threshold: pixelmatchThreshold }
    );
    const mismatchRatio = mismatchPixels / (baseline.width * baseline.height);
    const status: VisualDiffStatus = mismatchRatio <= maxMismatchRatio ? 'passed' : 'needs-review';
    const knownDifferences = status === 'needs-review'
      ? [`Visual mismatch ratio ${formatRatio(mismatchRatio)} exceeds threshold ${formatRatio(maxMismatchRatio)}.`]
      : [];

    await mkdir(path.dirname(input.diffPath), { recursive: true });
    await writeFile(input.diffPath, PNG.sync.write(diff));

    return {
      status,
      baselinePath,
      screenshotPath,
      diffPath: input.diffPath,
      knownDifferences,
      mismatchPixels,
      mismatchRatio,
      maxMismatchRatio,
      blockers: [],
      reviewGate: status === 'needs-review',
    };
  } catch (error) {
    return blockedVisualDiff({
      status: 'failed',
      baselinePath,
      screenshotPath,
      diffPath: null,
      maxMismatchRatio,
      blocker: `Visual comparison failed: ${error instanceof Error ? error.message : String(error)}`,
    });
  }
}

export async function writeVerificationReport(report: VerificationReport, outputPath: string): Promise<void> {
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

function normalizeVisualDiff(input: VerificationReportInput): VisualDiffEvidence {
  const reviewGate = input.visualDiff.reviewGate ?? input.visualDiff.status === 'needs-review';
  const blockers = input.visualDiff.blockers ?? [];

  return {
    status: input.visualDiff.status,
    baselinePath: input.visualDiff.baselinePath ?? null,
    screenshotPath: input.visualDiff.screenshotPath ?? input.screenshot.path,
    diffPath: input.visualDiff.diffPath ?? null,
    knownDifferences: input.visualDiff.knownDifferences,
    mismatchPixels: input.visualDiff.mismatchPixels ?? null,
    mismatchRatio: input.visualDiff.mismatchRatio ?? null,
    maxMismatchRatio: input.visualDiff.maxMismatchRatio ?? 0.01,
    blockers,
    reviewGate,
  };
}

function collectBlockers(input: VerificationReportInput): string[] {
  const blockers: string[] = [];
  const visualDiff = normalizeVisualDiff(input);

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
    blockers.push(...(visualDiff.blockers.length > 0 ? visualDiff.blockers : ['Visual diff has not run.']));
  }

  if (visualDiff.reviewGate) {
    blockers.push(...(visualDiff.blockers.length > 0 ? [] : ['Visual diff needs review.']));
  }

  return blockers;
}

function blockedVisualDiff(input: {
  status: 'failed' | 'not-run';
  baselinePath: string | null;
  screenshotPath: string | null;
  diffPath: string | null;
  maxMismatchRatio: number;
  blocker: string;
}): VisualDiffEvidence {
  return {
    status: input.status,
    baselinePath: input.baselinePath,
    screenshotPath: input.screenshotPath,
    diffPath: input.diffPath,
    knownDifferences: [],
    mismatchPixels: null,
    mismatchRatio: null,
    maxMismatchRatio: input.maxMismatchRatio,
    blockers: [input.blocker],
    reviewGate: true,
  };
}

function formatRatio(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
}
