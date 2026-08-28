export type BrowserEngine = 'chromium' | 'firefox' | 'webkit';
export type CheckStatus = 'passed' | 'failed' | 'not-run';
export type ScreenshotStatus = 'captured' | 'missing' | 'failed';
export type VisualDiffStatus = 'passed' | 'needs-review' | 'failed' | 'not-run';

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface VerificationEvidenceIdentity {
  runId: string;
  sourceId: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
}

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

export interface VisualDiffEvidence {
  status: VisualDiffStatus;
  baselinePath: string | null;
  baselineSha256: string | null;
  screenshotPath: string | null;
  screenshotSha256: string | null;
  diffPath: string | null;
  diffSha256: string | null;
  baselineDimensions: ImageDimensions | null;
  screenshotDimensions: ImageDimensions | null;
  logicalViewport: ImageDimensions | null;
  comparedDimensions: ImageDimensions | null;
  renderScale: number;
  deviceScaleFactor: number;
  pixelmatchThreshold: number;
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
  logicalViewport?: ImageDimensions | null;
  renderScale?: number;
  deviceScaleFactor?: number;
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
  evidenceIdentity?: VerificationEvidenceIdentity;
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
    baselineSha256?: string | null;
    screenshotPath?: string | null;
    screenshotSha256?: string | null;
    diffPath?: string | null;
    diffSha256?: string | null;
    baselineDimensions?: ImageDimensions | null;
    screenshotDimensions?: ImageDimensions | null;
    logicalViewport?: ImageDimensions | null;
    comparedDimensions?: ImageDimensions | null;
    renderScale?: number;
    deviceScaleFactor?: number;
    pixelmatchThreshold?: number;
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
  evidenceIdentity?: VerificationEvidenceIdentity;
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
    visualDiff: VisualDiffEvidence;
  };
  manualFollowUps: string[];
  summary: {
    readyForDeploymentHandoff: boolean;
    blockers: string[];
  };
}
