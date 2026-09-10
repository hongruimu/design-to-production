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
  comparablePixels?: number | null;
  ignoredBaselineTransparentPixels?: number | null;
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
    comparablePixels?: number | null;
    ignoredBaselineTransparentPixels?: number | null;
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

export type RegionResidualConfidence = 'high' | 'medium' | 'low' | 'unclassified';

export type RegionResidualCandidateCapability =
  | 'Layout Stack'
  | 'Typography'
  | 'Asset and Vector Handling'
  | 'Token and Theme Emission'
  | 'Responsive Constraints'
  | 'Verification Scaling'
  | 'Source or Design IR Gap'
  | 'Unclassified';

export interface RegionResidualBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface RegionResidualCandidateHint {
  capability: RegionResidualCandidateCapability;
  evidence: string;
  confidence: RegionResidualConfidence;
  source: string;
}

export interface RegionResidualAttributionInput {
  targetScreenshotPath: string;
  generatedScreenshotPath: string;
  visualDiffReportPath?: string | null;
  designIrPath?: string | null;
  boundsSourcePath?: string | null;
  outputPath?: string | null;
  renderScale?: number;
  threshold?: number;
  command?: string;
  timestamp?: string;
  artifactIdentity?: VerificationEvidenceIdentity;
}

export interface RegionResidualAttributionInputs {
  targetScreenshotPath: string;
  generatedScreenshotPath: string;
  visualDiffReportPath: string | null;
  designIrPath: string | null;
  boundsSourcePath: string | null;
  viewport: ImageDimensions | null;
  renderScale: number;
  threshold: number;
  command: string | null;
  timestamp: string;
}

export interface RegionResidualAttributionEntry {
  id: string;
  name: string;
  kind: string | null;
  logicalBounds: RegionResidualBounds;
  screenshotBounds: RegionResidualBounds;
  mismatchPixels: number;
  areaPixels: number;
  mismatchRatio: number;
  boundingBox: RegionResidualBounds | null;
  confidence: RegionResidualConfidence;
  evidencePaths: string[];
  candidateHints: RegionResidualCandidateHint[];
}

export interface ComponentResidualAttributionEntry {
  id: string;
  sourceId: string;
  role: string | null;
  ownerRegionId: string;
  logicalBounds: RegionResidualBounds;
  screenshotBounds: RegionResidualBounds;
  coordinateSpace: 'page' | 'section-local';
  mismatchPixels: number;
  areaPixels: number;
  mismatchRatio: number;
  boundingBox: RegionResidualBounds | null;
  confidence: RegionResidualConfidence;
  evidencePaths: string[];
  candidateHints: RegionResidualCandidateHint[];
}

export interface RegionResidualUnclassifiedEntry {
  reason:
    | 'missing-design-ir'
    | 'missing-sections'
    | 'missing-section-bounds'
    | 'missing-component-bounds'
    | 'ambiguous-component-bounds'
    | 'unsupported-image-dimensions'
    | 'unattributed-mismatch-pixels';
  sourceId?: string;
  ownerRegionId?: string;
  missingInput?: string;
  mismatchPixels?: number;
  areaPixels?: number;
  confidenceImpact: RegionResidualConfidence;
  requiredFollowUp: string;
}

export interface RegionResidualAttributionReport {
  schemaVersion: 'verification-loop.region-residual-attribution.v0';
  generatedAt: string;
  artifactIdentity?: VerificationEvidenceIdentity;
  inputs: RegionResidualAttributionInputs;
  regions: RegionResidualAttributionEntry[];
  components: ComponentResidualAttributionEntry[];
  unclassified: RegionResidualUnclassifiedEntry[];
  candidateHints: RegionResidualCandidateHint[];
  summary: {
    totalMismatchPixels: number;
    attributedRegionMismatchPixels: number;
    unattributedMismatchPixels: number;
    topResidualRegions: string[];
    blockingUnknowns: string[];
    canFeedCapabilityScoring: boolean;
    allowedClaims: string[];
    forbiddenClaims: string[];
  };
}
