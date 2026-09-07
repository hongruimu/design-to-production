import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import {
  fetchFigmaSourceArtifacts,
  loadFrozenFigmaSourceArtifacts,
  preserveManualFigmaSourceArtifacts,
  type FigmaSourceArtifacts,
  type FigmaSourceMetadata,
} from '../../source-adapters/src/index.ts';
import {
  createDesignIrFromFigmaNodeTree,
  createDesignIrV0,
  type CreateDesignIrV0Input,
  type DesignIrFontAssetReference,
  type DesignIrSectionInput,
  type DesignIrTokens,
  type DesignIrV0,
} from '../../design-understanding/src/index.ts';
import {
  runProjectGenerationStage,
  type ProjectGenerationProfileName,
  type ProjectGenerationStageResult,
} from '../../project-generator/src/index.ts';
import {
  collectRuntimeFingerprint,
  runEnvironmentPlanningStage,
  type EnvironmentPlanningStageResult,
} from '../../agent-environment/src/index.ts';
import {
  comparePngScreenshots,
  createVerificationReport,
  writeVerificationReport,
  type BrowserEngine,
  type CheckStatus,
  type ScreenshotStatus,
  type VerificationReport,
} from '../../verification-loop/src/index.ts';
import {
  createDeployDryRunManifest,
  writeDeployDryRunManifest,
  type DeploymentProvider,
  type DeployDryRunManifest,
} from '../../deployment-adapters/src/index.ts';
import {
  attachWorkflowEvidenceIdentity,
  createWorkflowEvidenceIdentity,
  createWorkflowRunId,
  type WorkflowEvidenceIdentity,
} from './workflow-run-identity.ts';
import { persistWorkflowSourceEvidence } from './workflow-source-evidence.ts';

export * from './visual-refinement-loop.ts';
export * from './visual-refinement-ledger.ts';
export * from './visual-refinement-ownership.ts';
export * from './visual-refinement-experiment.ts';
export * from './visual-refinement-daily-runner.ts';
export * from './visual-refinement-baseline.ts';
export * from './visual-refinement-baseline-evidence.ts';
export * from './experiment-02-generalization.ts';
export * from './experiment-02-evidence-identity.ts';
export * from './experiment-evidence-types.ts';
export * from './experiment-evidence-contract.ts';
export * from './experiment-evidence-paths.ts';
export * from './experiment-evidence-hashing.ts';
export * from './experiment-evidence-migration.ts';
export * from './experiment-evidence-integrity.ts';
export * from './experiment-evidence-consistency.ts';
export * from './experiment-evidence-identities.ts';
export * from './experiment-evidence-secrets.ts';
export * from './experiment-evidence-archive.ts';
export * from './workflow-run-identity.ts';
export * from './workflow-source-evidence.ts';
export * from './experiment-cached-source.ts';
export * from './experiment-cached-source-operation.ts';
export * from './experiment-cached-source-workflow.ts';
export * from './experiment-candidate-artifacts.ts';
export * from './experiment-candidate-evaluation.ts';
export * from './experiment-candidate-result.ts';
export * from './experiment-candidate-workflow-isolation.ts';
export * from './experiment-cached-source-result.ts';
export * from './experiment-provider-refresh.ts';
export * from './experiment-provider-refresh-operation.ts';
export * from './experiment-provider-refresh-result.ts';
export * from './experiment-provider-refresh-workflow.ts';
export * from './experiment-candidate-gates.ts';
export * from './experiment-candidate-update-eligibility.ts';
export * from './generated-source-baseline-sync-drift-decision.ts';
export * from './experiment-01-baseline-command.ts';
export * from './experiment-clean-checkout-snapshot.ts';
export * from './experiment-clean-checkout-verification.ts';
export * from './experiment-provider-source-artifacts.ts';
export * from './experiment-baseline-update-operation.ts';
export * from './experiment-baseline-update-manifest.ts';
export * from './experiment-baseline-update-files.ts';
export * from './experiment-baseline-update.ts';
export * from './experiment-baseline-update-command.ts';

export interface SourceArtifactLink {
  sourceId: string;
  sourceKind: string;
  sourceMode?: string;
  originalPath: string;
  rawPath: string;
  nodeTreePath?: string;
  baselineImagePath?: string;
  metadataPath: string;
  sha256: string;
  baselineSha256?: string;
  capturedAt: string;
}

export interface DesignIrLink {
  path: string;
  schemaVersion: string;
  pageName: string;
  sectionCount?: number;
  coverage?: DesignIrV0['coverage'];
}

export interface GeneratedProjectLink {
  path: string;
  framework: string;
  buildCommand: string;
  generationProfile?: string;
  generatedSectionCount?: number;
  assetCount?: number;
  brokenAssetRequestCount?: number;
}

export interface EnvironmentReportLink {
  path: string;
  installCommand: string;
  buildCommand: string;
  runCommand: string;
  browserEngine: string;
}

export interface VerificationReportLink {
  path: string;
  build: {
    command: string;
    status: string;
    logPath: string | null;
  };
  browser: {
    status: string;
    url: string;
    engine: string;
  };
  screenshot: {
    status: string;
    path: string | null;
  };
  visualDiff: {
    status: string;
    baselinePath?: string | null;
    screenshotPath?: string | null;
    diffPath?: string | null;
    mismatchPixels?: number | null;
    mismatchRatio?: number | null;
    maxMismatchRatio?: number;
    knownDifferences: string[];
    blockers?: string[];
    reviewGate?: boolean;
  };
  manualFollowUps: string[];
}

export interface DeploymentHandoffLink {
  path: string;
  provider: string;
  mode: string;
  artifactPath: string;
  expectedUrl: string;
}

export interface GenerationQualityEvidence {
  sourceMode: string | null;
  designIrSectionCount: number | null;
  generatedSectionCount: number | null;
  assetCount: number | null;
  brokenAssetRequestCount: number | null;
  mismatchRatio: number | null;
  coverage: DesignIrV0['coverage'] | null;
  knownDifferences: string[];
  blockers: string[];
  reviewGate: boolean;
}

export interface CreateDeliveryReportInput {
  requirementId: string;
  changeId: string;
  generatedAt?: string;
  evidenceIdentity?: WorkflowEvidenceIdentity;
  sourceArtifact: SourceArtifactLink;
  designIr: DesignIrLink;
  generatedProject: GeneratedProjectLink;
  environmentReport: EnvironmentReportLink;
  verificationReport: VerificationReportLink;
  deploymentHandoff: DeploymentHandoffLink;
}

export interface LocalDeliveryWorkflowInput {
  runId?: string;
  requirementId: string;
  changeId: string;
  artifactRoot: string;
  generatedAt?: string;
  source: LocalDeliveryWorkflowSourceInput;
  design: {
    outputPath: string;
    fromSourceNodeTree?: boolean;
    page: CreateDesignIrV0Input['page'];
    sections?: DesignIrSectionInput[];
    tokens?: Partial<DesignIrTokens>;
    fontAssets?: DesignIrFontAssetReference[];
  };
  project: {
    name: string;
    outputDirectory: string;
    generationProfile?: ProjectGenerationProfileName;
  };
  environment: {
    reportPath: string;
    previewUrl: string;
  };
  build?: {
    status: CheckStatus;
    logPath?: string | null;
  };
  verification: {
    routePath: string;
    screenshotPath: string;
    reuseScreenshotPath?: string;
    diffPath: string;
    reportPath: string;
    maxMismatchRatio?: number;
  };
  deployment: {
    provider: DeploymentProvider;
    expectedUrl: string;
    manifestPath: string;
  };
  deliveryReportPath: string;
  stages?: {
    runBuild?: (stage: LocalDeliveryBuildStageInput) => Promise<LocalDeliveryBuildStageResult>;
    captureScreenshot?: (stage: LocalDeliveryScreenshotStageInput) => Promise<LocalDeliveryScreenshotStageResult>;
  };
}

export type LocalDeliveryWorkflowSourceInput =
  | {
      mode: 'figma-api';
      sourceId: string;
      figmaUrl?: string;
      fileKey?: string;
      nodeId?: string;
      includeSvg?: boolean;
      exportNodeIds?: string[];
      autoExportImageFillNodes?: boolean;
      autoExportVectorGroups?: boolean;
      accessToken?: string;
    }
  | {
      mode: 'manual-fallback';
      sourceId: string;
      nodeTreePath: string;
      baselineImagePath: string;
      svgPath?: string;
      fileKey: string;
      nodeId: string;
      figmaUrl?: string;
      warnings?: string[];
    }
  | {
      mode: 'reuse';
      workspaceRoot?: string;
      metadataPath: string;
      sourceId: string;
      fileKey: string;
      nodeId: string;
    };

export interface LocalDeliveryBuildStageInput {
  command: string | null;
  cwd: string;
  logPath: string;
}

export interface LocalDeliveryBuildStageResult {
  status: CheckStatus;
  logPath?: string | null;
}

export interface LocalDeliveryScreenshotStageInput {
  evidenceIdentity: WorkflowEvidenceIdentity;
  url: string;
  outputPath: string;
  viewport: {
    width: number;
    height: number;
  };
  browser: {
    engine: BrowserEngine;
    headless: boolean;
  };
}

export interface LocalDeliveryScreenshotStageResult {
  status: ScreenshotStatus;
  path: string | null;
  deviceScaleFactor?: number;
}

export interface LocalDeliveryWorkflowResult {
  runId: string;
  evidenceIdentity: WorkflowEvidenceIdentity;
  status: 'passed' | 'blocked';
  paths: {
    sourceMetadata: string;
    designIr: string;
    generatedProject: string;
    environmentReport: string;
    screenshot: string | null;
    visualDiff: string | null;
    verificationReport: string;
    deploymentManifest: string;
    deliveryReport: string;
  };
  sourceArtifacts: FigmaSourceArtifacts;
  designIr: DesignIrV0;
  projectGeneration: ProjectGenerationStageResult;
  environmentPlanning: EnvironmentPlanningStageResult;
  verificationReport: VerificationReport;
  deploymentManifest: DeployDryRunManifest;
  deliveryReport: DeliveryReport;
}

export interface DeliveryReport {
  schemaVersion: 'delivery-runner.report.v0';
  generatedAt: string;
  evidenceIdentity?: WorkflowEvidenceIdentity;
  requirementId: string;
  changeId: string;
  sourceArtifact: SourceArtifactLink;
  designIr: DesignIrLink;
  generatedProject: GeneratedProjectLink;
  environmentReport: EnvironmentReportLink;
  buildEvidence: {
    command: string;
    status: string;
    logPath: string | null;
  };
  browserEvidence: {
    status: string;
    url: string;
    engine: string;
    screenshotStatus: string;
    screenshotPath: string | null;
  };
  visualReview: {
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
  };
  generationQuality: GenerationQualityEvidence;
  deploymentHandoff: DeploymentHandoffLink;
  deliveryEndpoint: {
    kind: 'accessible-preview-url' | 'missing';
    url: string | null;
  };
  summary: {
    readyForReview: boolean;
    blockers: string[];
  };
}

export function createDeliveryReport(input: CreateDeliveryReportInput): DeliveryReport {
  const visualReview = createVisualReview(input.verificationReport);
  const blockers = collectBlockers(input);
  const generationQuality = createGenerationQualityEvidence(input, visualReview, blockers);

  return {
    schemaVersion: 'delivery-runner.report.v0',
    generatedAt: input.generatedAt ?? new Date().toISOString(),
    ...(input.evidenceIdentity ? { evidenceIdentity: { ...input.evidenceIdentity } } : {}),
    requirementId: input.requirementId,
    changeId: input.changeId,
    sourceArtifact: input.sourceArtifact,
    designIr: input.designIr,
    generatedProject: input.generatedProject,
    environmentReport: input.environmentReport,
    buildEvidence: {
      command: input.verificationReport.build.command,
      status: input.verificationReport.build.status,
      logPath: input.verificationReport.build.logPath,
    },
    browserEvidence: {
      status: input.verificationReport.browser.status,
      url: input.verificationReport.browser.url,
      engine: input.verificationReport.browser.engine,
      screenshotStatus: input.verificationReport.screenshot.status,
      screenshotPath: input.verificationReport.screenshot.path,
    },
    visualReview: {
      ...visualReview,
    },
    generationQuality,
    deploymentHandoff: input.deploymentHandoff,
    deliveryEndpoint: input.deploymentHandoff.expectedUrl
      ? {
          kind: 'accessible-preview-url',
          url: input.deploymentHandoff.expectedUrl,
        }
      : {
          kind: 'missing',
          url: null,
        },
    summary: {
      readyForReview: blockers.length === 0,
      blockers,
    },
  };
}

export async function writeDeliveryReport(report: DeliveryReport, outputPath: string): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

export async function runLocalDeliveryWorkflow(input: LocalDeliveryWorkflowInput): Promise<LocalDeliveryWorkflowResult> {
  const runId = createWorkflowRunId(input.runId);
  let sourceArtifacts = await resolveSourceArtifacts(input);
  const evidenceIdentity = createWorkflowEvidenceIdentity({
    runId,
    sourceId: sourceArtifacts.metadata.source.id,
    sourceArtifactHash: sourceArtifacts.metadata.artifacts.nodeTree.sha256,
    baselineHash: sourceArtifacts.metadata.artifacts.pngBaseline.sha256,
  });
  sourceArtifacts = await persistWorkflowSourceEvidence({
    sourceMode: input.source.mode,
    deliveryReportPath: input.deliveryReportPath,
    sourceArtifacts,
    evidenceIdentity,
  });
  const sourceReference = {
    ...sourceArtifacts.metadata,
    metadataPath: sourceArtifacts.metadataPath,
  };
  const designIr = await createWorkflowDesignIr(input, sourceArtifacts, sourceReference);

  await writeJson(
    input.design.outputPath,
    attachWorkflowEvidenceIdentity(designIr, evidenceIdentity)
  );

  const projectGeneration = await runProjectGenerationStage({
    designIrPath: input.design.outputPath,
    outputDirectory: input.project.outputDirectory,
    projectName: input.project.name,
    generatedAt: input.generatedAt,
    generationProfile: input.project.generationProfile,
  });
  const environmentPlanning = await runEnvironmentPlanningStage({
    projectPath: input.project.outputDirectory,
    reportPath: input.environment.reportPath,
    generatedAt: input.generatedAt,
    previewUrl: input.environment.previewUrl,
  });
  environmentPlanning.report.evidenceIdentity = evidenceIdentity;
  await writeJson(input.environment.reportPath, environmentPlanning.report);
  const buildStage = await runBuildStage(input, environmentPlanning);
  environmentPlanning.report.runtimeFingerprint = await collectRuntimeFingerprint({
    projectPath: input.project.outputDirectory,
  });
  environmentPlanning.report.evidenceIdentity = evidenceIdentity;
  await writeJson(input.environment.reportPath, environmentPlanning.report);
  const screenshotStage = await runScreenshotStage(input, environmentPlanning, designIr, evidenceIdentity);
  const visualDiff = await comparePngScreenshots({
    baselinePath: sourceArtifacts.metadata.artifacts.pngBaseline.path,
    screenshotPath: screenshotStage.path,
    diffPath: input.verification.diffPath,
    logicalViewport: {
      width: designIr.page.width,
      height: designIr.page.height,
    },
    renderScale: sourceArtifacts.metadata.figma.renderScale ?? 1,
    deviceScaleFactor: screenshotStage.deviceScaleFactor ?? 1,
    maxMismatchRatio: input.verification.maxMismatchRatio,
  });
  const verificationReport = attachWorkflowEvidenceIdentity(createVerificationReport({
    projectPath: input.project.outputDirectory,
    routePath: input.verification.routePath,
    generatedAt: input.generatedAt,
    evidenceIdentity,
    build: {
      command: environmentPlanning.stages.build.command ?? '',
      status: buildStage.status,
      logPath: buildStage.logPath ?? undefined,
    },
    browserRender: {
      engine: environmentPlanning.stages.browser.engine,
      status: screenshotStage.status === 'captured' ? 'passed' : 'failed',
      url: input.environment.previewUrl,
    },
    screenshot: screenshotStage,
    visualDiff,
    manualFollowUps: [],
  }), evidenceIdentity);

  await ensureParentDirectory(input.verification.reportPath);
  await writeVerificationReport(verificationReport, input.verification.reportPath);

  const deploymentManifest = createDeployDryRunManifest({
    provider: input.deployment.provider,
    mode: 'dry-run',
    artifactPath: input.project.outputDirectory,
    buildCommand: environmentPlanning.stages.build.command ?? '',
    expectedUrl: input.deployment.expectedUrl,
    verificationReport,
    verificationReportPath: input.verification.reportPath,
    generatedAt: input.generatedAt,
    evidenceIdentity,
  });

  await ensureParentDirectory(input.deployment.manifestPath);
  await writeDeployDryRunManifest(deploymentManifest, input.deployment.manifestPath);

  const deliveryReport = createDeliveryReport({
    requirementId: input.requirementId,
    changeId: input.changeId,
    generatedAt: input.generatedAt,
    evidenceIdentity,
    sourceArtifact: createSourceArtifactLink(sourceArtifacts),
    designIr: {
      path: input.design.outputPath,
      schemaVersion: designIr.schemaVersion,
      pageName: designIr.page.name,
      sectionCount: designIr.sections.length,
      coverage: designIr.coverage,
    },
    generatedProject: {
      path: input.project.outputDirectory,
      framework: projectGeneration.framework,
      buildCommand: environmentPlanning.stages.build.command ?? '',
      generationProfile: projectGeneration.generationProfile.name,
      ...(await inspectGeneratedProjectQuality(input.project.outputDirectory, projectGeneration.generatedFiles)),
    },
    environmentReport: {
      path: input.environment.reportPath,
      installCommand: environmentPlanning.stages.install.command ?? '',
      buildCommand: environmentPlanning.stages.build.command ?? '',
      runCommand: environmentPlanning.stages.run.command ?? '',
      browserEngine: environmentPlanning.stages.browser.engine,
    },
    verificationReport: {
      path: input.verification.reportPath,
      build: verificationReport.checks.build,
      browser: {
        status: verificationReport.checks.browserRender.status,
        url: verificationReport.checks.browserRender.url,
        engine: verificationReport.checks.browserRender.engine,
      },
      screenshot: verificationReport.checks.screenshot,
      visualDiff: verificationReport.checks.visualDiff,
      manualFollowUps: verificationReport.manualFollowUps,
    },
    deploymentHandoff: {
      path: input.deployment.manifestPath,
      provider: deploymentManifest.provider,
      mode: deploymentManifest.mode,
      artifactPath: deploymentManifest.artifactPath,
      expectedUrl: deploymentManifest.expectedUrl,
    },
  });

  await writeDeliveryReport(deliveryReport, input.deliveryReportPath);

  return {
    runId,
    evidenceIdentity,
    status: deliveryReport.summary.readyForReview ? 'passed' : 'blocked',
    paths: {
      sourceMetadata: sourceArtifacts.metadataPath,
      designIr: input.design.outputPath,
      generatedProject: input.project.outputDirectory,
      environmentReport: input.environment.reportPath,
      screenshot: verificationReport.checks.screenshot.path,
      visualDiff: verificationReport.checks.visualDiff.diffPath,
      verificationReport: input.verification.reportPath,
      deploymentManifest: input.deployment.manifestPath,
      deliveryReport: input.deliveryReportPath,
    },
    sourceArtifacts,
    designIr,
    projectGeneration,
    environmentPlanning,
    verificationReport,
    deploymentManifest,
    deliveryReport,
  };
}

async function createWorkflowDesignIr(
  input: LocalDeliveryWorkflowInput,
  sourceArtifacts: FigmaSourceArtifacts,
  sourceReference: FigmaSourceMetadata & { metadataPath: string }
): Promise<DesignIrV0> {
  if (input.design.fromSourceNodeTree) {
    const nodeTree = JSON.parse(await readFile(sourceArtifacts.nodeTreePath, 'utf8'));

    return withSourceFontAssets(createDesignIrFromFigmaNodeTree({
      sourceArtifact: sourceReference,
      nodeTree,
    }), input.design.fontAssets);
  }

  return withSourceFontAssets(createDesignIrV0({
    sourceArtifact: sourceReference,
    page: input.design.page,
    sections: input.design.sections,
    tokens: input.design.tokens,
  }), input.design.fontAssets);
}

function withSourceFontAssets(designIr: DesignIrV0, fontAssets: DesignIrFontAssetReference[] | undefined): DesignIrV0 {
  return fontAssets?.length
    ? {
        ...designIr,
        sourceArtifact: {
          ...designIr.sourceArtifact,
          fontAssets,
        },
      }
    : designIr;
}

async function resolveSourceArtifacts(input: LocalDeliveryWorkflowInput): Promise<FigmaSourceArtifacts> {
  if (input.source.mode === 'figma-api') {
    return fetchFigmaSourceArtifacts({
      sourceId: input.source.sourceId,
      changeId: input.changeId,
      artifactRoot: input.artifactRoot,
      figmaUrl: input.source.figmaUrl,
      fileKey: input.source.fileKey,
      nodeId: input.source.nodeId,
      includeSvg: input.source.includeSvg,
      exportNodeIds: input.source.exportNodeIds,
      autoExportImageFillNodes: input.source.autoExportImageFillNodes,
      autoExportVectorGroups: input.source.autoExportVectorGroups,
      accessToken: input.source.accessToken,
      capturedAt: input.generatedAt,
    });
  }

  if (input.source.mode === 'manual-fallback') {
    return preserveManualFigmaSourceArtifacts({
      sourceId: input.source.sourceId,
      changeId: input.changeId,
      artifactRoot: input.artifactRoot,
      nodeTreePath: input.source.nodeTreePath,
      baselineImagePath: input.source.baselineImagePath,
      svgPath: input.source.svgPath,
      fileKey: input.source.fileKey,
      nodeId: input.source.nodeId,
      figmaUrl: input.source.figmaUrl,
      capturedAt: input.generatedAt,
      warnings: input.source.warnings,
    });
  }

  return loadFrozenFigmaSourceArtifacts({
    workspaceRoot: input.source.workspaceRoot,
    metadataPath: input.source.metadataPath,
    expectedSource: {
      sourceId: input.source.sourceId,
      fileKey: input.source.fileKey,
      nodeId: input.source.nodeId,
    },
  });
}

async function runBuildStage(
  input: LocalDeliveryWorkflowInput,
  environmentPlanning: EnvironmentPlanningStageResult
): Promise<LocalDeliveryBuildStageResult> {
  const stageInput: LocalDeliveryBuildStageInput = {
    command: environmentPlanning.stages.build.command,
    cwd: environmentPlanning.stages.build.cwd,
    logPath: path.join(input.artifactRoot, input.changeId, 'build.log'),
  };

  if (input.stages?.runBuild) {
    return input.stages.runBuild(stageInput);
  }

  if (input.build) {
    return {
      status: input.build.status,
      logPath: input.build.logPath ?? stageInput.logPath,
    };
  }

  return {
    status: 'not-run',
    logPath: stageInput.logPath,
  };
}

async function runScreenshotStage(
  input: LocalDeliveryWorkflowInput,
  environmentPlanning: EnvironmentPlanningStageResult,
  designIr: DesignIrV0,
  evidenceIdentity: WorkflowEvidenceIdentity
): Promise<LocalDeliveryScreenshotStageResult> {
  const stageInput: LocalDeliveryScreenshotStageInput = {
    evidenceIdentity,
    url: input.environment.previewUrl,
    outputPath: input.verification.screenshotPath,
    viewport: {
      width: designIr.page.width,
      height: designIr.page.height,
    },
    browser: {
      engine: environmentPlanning.stages.browser.engine,
      headless: environmentPlanning.stages.browser.headless,
    },
  };

  if (input.stages?.captureScreenshot) {
    await ensureParentDirectory(input.verification.screenshotPath);
    return input.stages.captureScreenshot(stageInput);
  }

  if (input.verification.reuseScreenshotPath) {
    await ensureParentDirectory(input.verification.screenshotPath);
    await copyFile(input.verification.reuseScreenshotPath, input.verification.screenshotPath);

    return {
      status: 'captured',
      path: input.verification.screenshotPath,
    };
  }

  return {
    status: 'missing',
    path: null,
  };
}

function createSourceArtifactLink(sourceArtifacts: FigmaSourceArtifacts): SourceArtifactLink {
  const metadata = sourceArtifacts.metadata;

  return {
    sourceId: metadata.source.id,
    sourceKind: metadata.source.type,
    sourceMode: metadata.sourceMode,
    originalPath: metadata.figma.sourceUrl ?? '',
    rawPath: metadata.artifacts.nodeTree.path,
    nodeTreePath: metadata.artifacts.nodeTree.path,
    baselineImagePath: metadata.artifacts.pngBaseline.path,
    metadataPath: sourceArtifacts.metadataPath,
    sha256: metadata.artifacts.nodeTree.sha256,
    baselineSha256: metadata.artifacts.pngBaseline.sha256,
    capturedAt: metadata.capturedAt,
  };
}

async function writeJson(outputPath: string, value: unknown): Promise<void> {
  await ensureParentDirectory(outputPath);
  await writeFile(outputPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

async function ensureParentDirectory(outputPath: string): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
}

function collectBlockers(input: CreateDeliveryReportInput): string[] {
  const blockers: string[] = [];
  const visualReview = createVisualReview(input.verificationReport);

  if (input.verificationReport.build.status !== 'passed') {
    blockers.push('Build evidence has not passed.');
  }

  if (input.verificationReport.browser.status !== 'passed') {
    blockers.push('Browser evidence has not passed.');
  }

  if (input.verificationReport.screenshot.status !== 'captured' || !input.verificationReport.screenshot.path) {
    blockers.push('Screenshot evidence is missing.');
  }

  if (!input.deploymentHandoff.expectedUrl) {
    blockers.push('Deployment expected URL is missing.');
  }

  if (visualReview.status === 'failed') {
    blockers.push(...(visualReview.blockers.length > 0 ? visualReview.blockers : ['Visual diff failed.']));
  }

  if (visualReview.status === 'not-run' && (visualReview.baselinePath || visualReview.blockers.length > 0)) {
    blockers.push(...(visualReview.blockers.length > 0 ? visualReview.blockers : ['Visual diff has not run.']));
  }

  if (visualReview.reviewGate && visualReview.blockers.length === 0) {
    blockers.push('Visual diff needs review.');
  }

  return [...new Set(blockers)];
}

function createVisualReview(verificationReport: VerificationReportLink): DeliveryReport['visualReview'] {
  const visualDiff = verificationReport.visualDiff;

  return {
    status: visualDiff.status,
    baselinePath: visualDiff.baselinePath ?? null,
    screenshotPath: visualDiff.screenshotPath ?? verificationReport.screenshot.path,
    diffPath: visualDiff.diffPath ?? null,
    mismatchPixels: visualDiff.mismatchPixels ?? null,
    mismatchRatio: visualDiff.mismatchRatio ?? null,
    maxMismatchRatio: visualDiff.maxMismatchRatio ?? 0.01,
    knownDifferences: visualDiff.knownDifferences,
    manualFollowUps: verificationReport.manualFollowUps,
    blockers: visualDiff.blockers ?? [],
    reviewGate: visualDiff.reviewGate ?? visualDiff.status === 'needs-review',
  };
}

function createGenerationQualityEvidence(
  input: CreateDeliveryReportInput,
  visualReview: DeliveryReport['visualReview'],
  blockers: string[]
): GenerationQualityEvidence {
  const knownDifferences = createGenerationQualityKnownDifferences(input, visualReview);

  return {
    sourceMode: input.sourceArtifact.sourceMode ?? null,
    designIrSectionCount: input.designIr.sectionCount ?? null,
    generatedSectionCount: input.generatedProject.generatedSectionCount ?? null,
    assetCount: input.generatedProject.assetCount ?? null,
    brokenAssetRequestCount: input.generatedProject.brokenAssetRequestCount ?? null,
    mismatchRatio: visualReview.mismatchRatio,
    coverage: input.designIr.coverage ?? null,
    knownDifferences,
    blockers,
    reviewGate: visualReview.reviewGate,
  };
}

function createGenerationQualityKnownDifferences(
  input: CreateDeliveryReportInput,
  visualReview: DeliveryReport['visualReview']
): string[] {
  const generationQualityTarget = 0.25;
  const knownDifferences = [...visualReview.knownDifferences];

  if (visualReview.mismatchRatio !== null && visualReview.mismatchRatio > generationQualityTarget) {
    knownDifferences.push(
      `Generation-quality mismatch ratio ${formatRatio(visualReview.mismatchRatio)} exceeds first milestone target ${formatRatio(generationQualityTarget)}.`
    );

    if (input.sourceArtifact.sourceMode === 'manual-fallback') {
      knownDifferences.push('Manual fallback source evidence is lower confidence than provider API node-tree and asset export evidence.');
    }

    const assetCoverage = input.designIr.coverage?.assets;
    const assetCandidateCount = assetCoverage?.candidates ?? input.generatedProject.assetCount ?? 0;

    if (assetCandidateCount > 0) {
      const providerExportedCount = assetCoverage?.exported ?? 0;
      const fallbackLocalCount = Math.max(0, assetCandidateCount - providerExportedCount);

      knownDifferences.push(
        `${assetCandidateCount} Figma visual asset candidates detected; ${providerExportedCount} provider-exported, ${fallbackLocalCount} fallback/local visual references remain.`
      );
    }

    const ambiguousNodeIds = input.designIr.coverage?.ambiguities.nodeIds ?? [];

    if (ambiguousNodeIds.length > 0) {
      knownDifferences.push(`Deferred complex visual regions remain ambiguous: ${ambiguousNodeIds.join(', ')}.`);
    }

    if ((input.designIr.coverage?.assets.failed ?? 0) > 0) {
      knownDifferences.push(`${input.designIr.coverage?.assets.failed} provider-exported Figma asset export failed.`);
    }

    if ((input.designIr.coverage?.assets.deferred ?? 0) > 0) {
      knownDifferences.push(`${input.designIr.coverage?.assets.deferred} complex visual asset candidate remains deferred.`);
    }

    if (isProviderAssetCoverageComplete(input)) {
      knownDifferences.push('Remaining visual mismatch is layout-dominant; inspect section bounds, typography, and positioned visual regions.');
    }
  }

  return [...new Set(knownDifferences)];
}

function isProviderAssetCoverageComplete(input: CreateDeliveryReportInput): boolean {
  const assetCoverage = input.designIr.coverage?.assets;

  return input.sourceArtifact.sourceMode === 'figma-api'
    && (assetCoverage?.exported ?? 0) > 0
    && (assetCoverage?.failed ?? 0) === 0
    && (assetCoverage?.deferred ?? 0) === 0
    && (input.generatedProject.brokenAssetRequestCount ?? 0) === 0;
}

async function inspectGeneratedProjectQuality(
  outputDirectory: string,
  generatedFiles: string[]
): Promise<Pick<GeneratedProjectLink, 'generatedSectionCount' | 'assetCount' | 'brokenAssetRequestCount'>> {
  const pagePath = path.join(outputDirectory, 'app', 'page.tsx');
  const page = await readFile(pagePath, 'utf8');

  return {
    generatedSectionCount: countGeneratedSections(page),
    assetCount: generatedFiles.filter((filePath) => filePath.startsWith('public/assets/design-ir/')).length,
    brokenAssetRequestCount: countMatches(page, /\/placeholder\.svg/g),
  };
}

function countGeneratedSections(page: string): number {
  return countMatches(page, /<(?:section|header|footer)\s+className="section\b/g);
}

function countMatches(value: string, pattern: RegExp): number {
  return value.match(pattern)?.length ?? 0;
}

function formatRatio(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
}
