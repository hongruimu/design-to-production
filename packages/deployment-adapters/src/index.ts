import { writeFile } from 'node:fs/promises';

export type DeploymentProvider = 'vercel' | 'cloudflare-pages' | 'aws-amplify' | 'self-hosted-preview';
export type DeploymentMode = 'dry-run';
export type DeploymentOperation = 'deploy' | 'getDeploymentUrl' | 'rollback' | 'inspect';

export interface VerificationReportLike {
  schemaVersion: string;
  generatedAt: string;
  projectPath: string;
  routePath: string;
  checks: {
    build: {
      command: string;
      status: string;
      logPath: string | null;
    };
    browserRender: {
      engine: string;
      status: string;
      url: string;
    };
    screenshot: {
      status: string;
      path: string | null;
    };
    visualDiff: {
      status: string;
      baselinePath: string | null;
      screenshotPath?: string | null;
      diffPath: string | null;
      mismatchPixels?: number | null;
      mismatchRatio?: number | null;
      maxMismatchRatio?: number;
      knownDifferences: string[];
      blockers?: string[];
      reviewGate?: boolean;
    };
  };
  manualFollowUps: string[];
  summary: {
    readyForDeploymentHandoff: boolean;
    blockers: string[];
  };
}

export interface DeployVisualEvidence {
  status: string;
  baselinePath: string | null;
  screenshotPath: string | null;
  diffPath: string | null;
  mismatchPixels: number | null;
  mismatchRatio: number | null;
  maxMismatchRatio: number;
  knownDifferences: string[];
  manualFollowUps: string[];
  blockers: string[];
  reviewGate: boolean;
}

export interface CreateDeployDryRunManifestInput {
  provider: DeploymentProvider;
  mode: DeploymentMode;
  artifactPath: string;
  buildCommand: string;
  expectedUrl: string;
  verificationReport: VerificationReportLike;
  verificationReportPath?: string;
  generatedAt?: string;
}

export interface DeployDryRunManifest {
  schemaVersion: 'deployment-adapters.deploy-dry-run.v0';
  generatedAt: string;
  provider: DeploymentProvider;
  mode: DeploymentMode;
  artifactPath: string;
  buildCommand: string;
  expectedUrl: string;
  verification: {
    readyForDeploymentHandoff: boolean;
    reportPath: string | null;
    buildStatus: string;
    browserRenderStatus: string;
    screenshotPath: string | null;
    knownVisualDifferences: string[];
    manualFollowUps: string[];
  };
  visualEvidence: DeployVisualEvidence;
  operations: DeploymentOperation[];
  hostingPlatformBuilt: false;
  blockers: string[];
}

export interface DeploymentAdapter {
  provider: DeploymentProvider;
  deploy(input: Omit<CreateDeployDryRunManifestInput, 'provider'>): Promise<DeployDryRunManifest>;
  getDeploymentUrl(manifest: DeployDryRunManifest): Promise<string>;
  rollback(manifest: DeployDryRunManifest): Promise<DeploymentRollbackResult>;
  inspect(manifest: DeployDryRunManifest): Promise<DeployDryRunManifest>;
}

export interface DeploymentRollbackResult {
  provider: DeploymentProvider;
  mode: DeploymentMode;
  status: 'skipped';
  reason: string;
}

const providerNeutralOperations: DeploymentOperation[] = ['deploy', 'getDeploymentUrl', 'rollback', 'inspect'];

export function createDeployDryRunManifest(input: CreateDeployDryRunManifestInput): DeployDryRunManifest {
  const visualEvidence = createVisualEvidence(input.verificationReport);
  const blockers = collectBlockers(input.verificationReport, visualEvidence);

  return {
    schemaVersion: 'deployment-adapters.deploy-dry-run.v0',
    generatedAt: input.generatedAt ?? new Date().toISOString(),
    provider: input.provider,
    mode: input.mode,
    artifactPath: input.artifactPath,
    buildCommand: input.buildCommand,
    expectedUrl: input.expectedUrl,
    verification: {
      readyForDeploymentHandoff: blockers.length === 0,
      reportPath: input.verificationReportPath ?? null,
      buildStatus: input.verificationReport.checks.build.status,
      browserRenderStatus: input.verificationReport.checks.browserRender.status,
      screenshotPath: input.verificationReport.checks.screenshot.path,
      knownVisualDifferences: input.verificationReport.checks.visualDiff.knownDifferences,
      manualFollowUps: input.verificationReport.manualFollowUps,
    },
    visualEvidence,
    operations: [...providerNeutralOperations],
    hostingPlatformBuilt: false,
    blockers,
  };
}

export function createDeploymentAdapter(options: { provider: DeploymentProvider }): DeploymentAdapter {
  return {
    provider: options.provider,
    async deploy(input) {
      return createDeployDryRunManifest({
        ...input,
        provider: options.provider,
      });
    },
    async getDeploymentUrl(manifest) {
      return manifest.expectedUrl;
    },
    async rollback(manifest) {
      return {
        provider: options.provider,
        mode: manifest.mode,
        status: 'skipped',
        reason: 'Dry-run deployments do not create provider state to roll back.',
      };
    },
    async inspect(manifest) {
      return manifest;
    },
  };
}

export async function writeDeployDryRunManifest(manifest: DeployDryRunManifest, outputPath: string): Promise<void> {
  await writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

function createVisualEvidence(report: VerificationReportLike): DeployVisualEvidence {
  const visualDiff = report.checks.visualDiff;

  return {
    status: visualDiff.status,
    baselinePath: visualDiff.baselinePath,
    screenshotPath: visualDiff.screenshotPath ?? report.checks.screenshot.path,
    diffPath: visualDiff.diffPath,
    mismatchPixels: visualDiff.mismatchPixels ?? null,
    mismatchRatio: visualDiff.mismatchRatio ?? null,
    maxMismatchRatio: visualDiff.maxMismatchRatio ?? 0.01,
    knownDifferences: [...visualDiff.knownDifferences],
    manualFollowUps: [...report.manualFollowUps],
    blockers: [...(visualDiff.blockers ?? [])],
    reviewGate: visualDiff.reviewGate ?? visualDiff.status === 'needs-review',
  };
}

function collectBlockers(report: VerificationReportLike, visualEvidence: DeployVisualEvidence): string[] {
  const blockers = [...report.summary.blockers, ...visualEvidence.blockers];

  if (visualEvidence.status === 'failed' && visualEvidence.blockers.length === 0) {
    blockers.push('Visual diff failed.');
  }

  if (visualEvidence.status === 'not-run' && (visualEvidence.baselinePath || visualEvidence.blockers.length > 0)) {
    blockers.push('Visual diff has not run.');
  }

  if (visualEvidence.reviewGate && visualEvidence.blockers.length === 0) {
    blockers.push('Visual diff needs review.');
  }

  return [...new Set(blockers)];
}
