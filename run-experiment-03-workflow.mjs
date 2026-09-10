import { createHash } from 'node:crypto';
import { execFile, spawn } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { access, mkdir, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import { createDesignIrFromFigmaNodeTree } from './packages/design-understanding/src/index.ts';
import { generateNextJsProject, writeGeneratedProject } from './packages/project-generator/src/index.ts';
import { comparePngScreenshots } from './packages/verification-loop/src/index.ts';

const execFileAsync = promisify(execFile);

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experimentRoot = path.join(repoRoot, 'examples/experiment-03-synkra');
const definitionPath = process.env.EXPERIMENT_03_DEFINITION_PATH || path.join(experimentRoot, 'experiment.json');
const providerRefresh = process.argv.includes('--provider-refresh');
const reuseSource = process.argv.includes('--reuse-source');
const prepareSourceOnly = process.argv.includes('--prepare-source-only');
const consumeSource = process.argv.includes('--consume-source');
const generateVisualEvidence = process.argv.includes('--generate-visual-evidence');
const generatedAt = new Date().toISOString();
const runId = process.env.EXPERIMENT_03_RUN_ID?.trim() || `experiment-03-${generatedAt.replace(/[:.]/g, '-')}`;
const sourcePreparationChangeId = 'experiment-03-provider-source-preparation';
const sourcePreparationReportPath = path.join(experimentRoot, 'artifacts', 'source-preparation-report.json');
const designIrArtifactRoot = path.join(experimentRoot, 'artifacts', 'design-ir');
const generationEvidenceChangeId = 'experiment-03-multipage-generation-visual-evidence';
const generationEvidenceRoot = path.join(experimentRoot, 'artifacts', generationEvidenceChangeId);
const generatedProjectRoot = path.join(experimentRoot, 'generated', 'app');

if ([providerRefresh, reuseSource, consumeSource, generateVisualEvidence].filter(Boolean).length > 1) {
  throw new Error('--provider-refresh, --reuse-source, --consume-source, and --generate-visual-evidence are mutually exclusive.');
}

const definition = JSON.parse(await readFile(definitionPath, 'utf8'));
const contract = validateExperimentContract(definition);

if (contract.blockers.length > 0) {
  writeOutput({
    status: 'source-details-required',
    sourceExecution: sourceExecutionMode(),
    missingFields: contract.missingFields,
    blockers: contract.blockers,
    nextRequiredOperatorInput: definition.nextRequiredOperatorInput ?? null,
  });
  process.exitCode = 1;
} else if (providerRefresh) {
  await runProviderRefresh(definition, contract);
} else if (consumeSource) {
  await runSourceConsumption(definition, contract);
} else if (generateVisualEvidence) {
  await runMultipageGenerationVisualEvidence(definition, contract);
} else {
  await runReuseOrStatus(definition, contract, reuseSource ? 'reuse' : 'status');
}

async function runProviderRefresh(definition, contract) {
  const accessToken = process.env.FIGMA_ACCESS_TOKEN?.trim() || '';
  if (!accessToken) {
    writeOutput({
      status: 'provider-credentials-required',
      sourceExecution: 'provider-refresh',
      missingFields: [],
      blockers: ['FIGMA_ACCESS_TOKEN is required for Experiment 03 provider source preparation.'],
      operatorCommand: createProviderRefreshCommand(),
      nextRequiredOperatorInput: {
        description: 'Run the provider-refresh command locally with FIGMA_ACCESS_TOKEN set, then share the log/output for inspection.',
        requiredFields: ['FIGMA_ACCESS_TOKEN'],
      },
    });
    process.exitCode = 1;
    return;
  }

  try {
    const sourceArtifacts = await prepareFigmaSourceArtifacts(definition, accessToken);
    const report = await createSourcePreparationReport({
      definition,
      contract,
      mode: 'provider-refresh',
      sourceArtifacts,
      providerAttempted: true,
    });
    await writeJson(sourcePreparationReportPath, report);
    writeOutput({
      status: report.status,
      sourceExecution: 'provider-refresh',
      missingFields: [],
      blockers: report.blockers,
      paths: report.paths,
      reportPath: relativePath(sourcePreparationReportPath),
      readyForSourceConsumption: report.status === 'source-prepared',
    });
    process.exitCode = report.status === 'source-prepared' ? 0 : 1;
  } catch (error) {
    writeOutput({
      status: 'source-preparation-failed',
      sourceExecution: 'provider-refresh',
      missingFields: [],
      blockers: [redactSecret(error instanceof Error ? error.message : String(error), accessToken)],
      operatorCommand: createProviderRefreshCommand(),
    });
    process.exitCode = 1;
  }
}

async function runReuseOrStatus(definition, contract, mode) {
  const validation = await validateExistingSourcePreparation(definition, contract);
  const report = {
    schemaVersion: 'experiment-03.source-preparation-status.v0',
    generatedAt,
    runId,
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    mode,
    status: validation.blockers.length === 0 ? 'source-prepared' : 'source-artifacts-required',
    paths: {
      definitionPath: relativePath(definitionPath),
      sourcePreparationReportPath: relativePath(sourcePreparationReportPath),
      artifactRoot: definition.paths.artifactRoot,
    },
    contract: contract.summary,
    validation,
    blockers: validation.blockers,
    allowedClaims: allowedClaims(),
    forbiddenClaims: forbiddenClaims(),
  };

  writeOutput({
    status: report.status,
    sourceExecution: mode,
    missingFields: [],
    blockers: report.blockers,
    paths: report.paths,
    readyForSourceConsumption: report.status === 'source-prepared',
    nextRequiredOperatorInput: report.status === 'source-prepared'
      ? { description: 'Experiment 03 source artifacts are ready for the next source-consumption change.', requiredFields: [] }
      : {
          description: 'Prepare Experiment 03 provider source artifacts before source consumption.',
          requiredFields: [
            'Run npm run workflow:experiment-03:provider-refresh with FIGMA_ACCESS_TOKEN set',
            'Or restore a previously valid examples/experiment-03-synkra/artifacts/source-preparation-report.json and referenced artifacts',
          ],
        },
  });
  process.exitCode = report.status === 'source-prepared' ? 0 : 1;
}

async function runSourceConsumption(definition, contract) {
  const validation = await validateExistingSourcePreparation(definition, contract);
  const sourcePreparationReport = await readOptionalJson(sourcePreparationReportPath);

  if (validation.blockers.length > 0 || !sourcePreparationReport) {
    const report = createBlockedSourceConsumptionReport({ definition, contract, validation });
    const reportPath = path.join(designIrArtifactRoot, 'source-consumption-report.json');
    await writeJson(reportPath, report);
    writeOutput({
      schemaVersion: 'experiment-03.design-ir-source-consumption-output.v0',
      status: report.status,
      sourceExecution: 'consume-source',
      missingFields: [],
      blockers: report.blockers,
      paths: report.paths,
      reportPath: relativePath(reportPath),
      readyForDesignIrConsumption: false,
    });
    process.exitCode = 1;
    return;
  }

  const nodeTreePath = path.resolve(repoRoot, sourcePreparationReport.artifacts.nodeTreePath);
  const metadataPath = path.resolve(repoRoot, sourcePreparationReport.artifacts.sourceMetadataPath);
  const nodeTree = JSON.parse(await readFile(nodeTreePath, 'utf8'));
  const sourceMetadata = JSON.parse(await readFile(metadataPath, 'utf8'));
  const pageTargets = collectPageTargets(definition);
  const pageReports = [];
  const blockers = [];

  for (const page of pageTargets) {
    const viewportReports = [];
    for (const target of page.viewportTargets) {
      try {
        const sourceArtifact = createCanonicalFigmaSourceArtifact({
          definition,
          sourceMetadata,
          sourcePreparationReport,
          nodeId: target.figmaNodeId,
        });
        const designIr = createDesignIrFromFigmaNodeTree({ sourceArtifact, nodeTree });
        const outputPath = path.join(designIrArtifactRoot, 'pages', `${page.id}-${target.viewportId}.json`);
        await writeJson(outputPath, {
          schemaVersion: 'experiment-03.page-design-ir-artifact.v0',
          generatedAt,
          runId,
          experimentId: definition.experimentId,
          pageId: page.id,
          route: page.route,
          viewportId: target.viewportId,
          figmaNodeId: target.figmaNodeId,
          expectedSize: {
            width: target.width,
            height: target.height,
          },
          designIr,
          allowedClaims: sourceConsumptionAllowedClaims(),
          forbiddenClaims: sourceConsumptionForbiddenClaims(),
        });
        viewportReports.push({
          viewportId: target.viewportId,
          figmaNodeId: target.figmaNodeId,
          route: page.route,
          status: 'design-ir-written',
          path: relativePath(outputPath),
          page: designIr.page,
          coverage: designIr.coverage,
        });
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        blockers.push(`Failed to create Design IR for ${page.id}/${target.viewportId}: ${reason}`);
        viewportReports.push({
          viewportId: target.viewportId,
          figmaNodeId: target.figmaNodeId,
          route: page.route,
          status: 'design-ir-blocked',
          reason,
        });
      }
    }
    pageReports.push({
      pageId: page.id,
      name: page.name,
      route: page.route,
      selectionStatus: page.selectionStatus,
      status: viewportReports.every((target) => target.status === 'design-ir-written') ? 'covered' : 'blocked',
      viewportTargets: viewportReports,
    });
  }

  const designSystemEvidence = createDesignSystemEvidence({
    definition,
    sourcePreparationReport,
    nodeTree,
    pageReports,
  });
  await writeDesignSystemReports(definition, designSystemEvidence);

  const expectedPageCount = definition.challengeFocus.expectedPages.length;
  const expectedViewportTargetCount = definition.visualAcceptance.targets.reduce((sum, target) => sum + target.viewportTargets.length, 0);
  const writtenViewportTargetCount = pageReports.reduce((sum, page) => sum + page.viewportTargets.filter((target) => target.status === 'design-ir-written').length, 0);
  const designSystemReportPaths = Object.values(definition.designSystemEvidence.requiredReports);
  const coverageBlockers = [
    ...(pageReports.length === expectedPageCount ? [] : [`Expected ${expectedPageCount} pages, covered ${pageReports.length}.`]),
    ...(writtenViewportTargetCount === expectedViewportTargetCount ? [] : [`Expected ${expectedViewportTargetCount} viewport Design IR artifacts, wrote ${writtenViewportTargetCount}.`]),
    ...(designSystemEvidence.unclassifiedFindings.findings.length > 0 ? [] : ['Expected explicit unclassified findings, found none.']),
  ];
  const reportBlockers = [...blockers, ...coverageBlockers];
  const reportPath = path.join(designIrArtifactRoot, 'source-consumption-report.json');
  const report = {
    schemaVersion: 'experiment-03.design-ir-source-consumption-report.v0',
    generatedAt,
    runId,
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    mode: 'consume-source',
    status: reportBlockers.length === 0 ? 'design-ir-source-consumed' : 'design-ir-source-consumption-blocked',
    paths: {
      definitionPath: relativePath(definitionPath),
      sourcePreparationReportPath: relativePath(sourcePreparationReportPath),
      designIrArtifactRoot: relativePath(designIrArtifactRoot),
      sourceConsumptionReportPath: relativePath(reportPath),
      designSystemReports: designSystemReportPaths,
    },
    sourcePreparation: {
      status: sourcePreparationReport.status,
      reportPath: relativePath(sourcePreparationReportPath),
      nodeTreePath: sourcePreparationReport.artifacts.nodeTreePath,
      sourceMetadataPath: sourcePreparationReport.artifacts.sourceMetadataPath,
      nodeAssetCount: sourcePreparationReport.artifacts.nodeAssets.length,
    },
    coverage: {
      expectedPageCount,
      coveredPageCount: pageReports.filter((page) => page.status === 'covered').length,
      expectedViewportTargetCount,
      writtenViewportTargetCount,
      designSystemFrameCount: Object.keys(definition.designSystemEvidence.sourceFrames).length,
      designSystemReportCount: designSystemReportPaths.length,
      unclassifiedFindingCount: designSystemEvidence.unclassifiedFindings.findings.length,
    },
    pages: pageReports,
    designSystemEvidence: {
      status: 'partial-with-unclassified',
      reports: designSystemReportPaths,
      surfaceCount: definition.designSystemEvidence.surfaces.length,
      sourceFrames: definition.designSystemEvidence.sourceFrames,
    },
    validation,
    blockers: reportBlockers,
    allowedClaims: sourceConsumptionAllowedClaims(),
    forbiddenClaims: sourceConsumptionForbiddenClaims(),
  };
  await writeJson(reportPath, report);

  writeOutput({
    schemaVersion: 'experiment-03.design-ir-source-consumption-output.v0',
    status: report.status,
    sourceExecution: 'consume-source',
    missingFields: [],
    blockers: report.blockers,
    paths: report.paths,
    reportPath: relativePath(reportPath),
    readyForDesignIrConsumption: report.status === 'design-ir-source-consumed',
  });
  process.exitCode = report.status === 'design-ir-source-consumed' ? 0 : 1;
}

async function runMultipageGenerationVisualEvidence(definition, contract) {
  const sourceValidation = await validateExistingSourcePreparation(definition, contract);
  const sourceConsumptionReportPath = path.join(designIrArtifactRoot, 'source-consumption-report.json');
  const sourcePreparationReport = await readOptionalJson(sourcePreparationReportPath);
  const sourceConsumptionReport = await readOptionalJson(sourceConsumptionReportPath);
  const blockers = [
    ...sourceValidation.blockers,
    ...(!sourcePreparationReport ? [`Source preparation report is missing: ${relativePath(sourcePreparationReportPath)}`] : []),
    ...(!sourceConsumptionReport ? [`Source-consumption report is missing: ${relativePath(sourceConsumptionReportPath)}`] : []),
    ...(sourceConsumptionReport && sourceConsumptionReport.status !== 'design-ir-source-consumed'
      ? [`Source-consumption report status is ${sourceConsumptionReport.status}, expected design-ir-source-consumed.`]
      : []),
  ];

  const reportPath = path.join(generationEvidenceRoot, 'generation-visual-evidence-report.json');
  if (blockers.length > 0 || !sourcePreparationReport || !sourceConsumptionReport) {
    const report = createBlockedGenerationVisualEvidenceReport({ definition, blockers });
    await writeJson(reportPath, report);
    writeOutput({
      schemaVersion: 'experiment-03.multipage-generation-visual-evidence-output.v0',
      status: report.status,
      sourceExecution: 'generate-visual-evidence',
      missingFields: [],
      blockers: report.blockers,
      paths: report.paths,
      reportPath: relativePath(reportPath),
      readyForArchive: false,
    });
    process.exitCode = 1;
    return;
  }

  const sourceMetadata = JSON.parse(await readFile(path.resolve(repoRoot, sourcePreparationReport.artifacts.sourceMetadataPath), 'utf8'));
  const renderScale = sourceMetadata.figma?.renderScale ?? 1;
  const generationProfile = process.env.EXPERIMENT_03_PROJECT_GENERATION_PROFILE?.trim()
    || process.env.EXPERIMENT_PROJECT_GENERATION_PROFILE?.trim()
    || undefined;
  const visualTargets = collectVisualTargets(definition, sourcePreparationReport);
  const generationResult = await generateMultipageProject({
    definition,
    generationProfile,
  });
  const installLogPath = path.join(generationEvidenceRoot, 'logs', 'npm-install.log');
  const buildLogPath = path.join(generationEvidenceRoot, 'logs', 'npm-run-build.log');
  const installResult = generationResult.blockers.length === 0
    ? await runCommandToLog('npm', ['install'], { cwd: generatedProjectRoot, logPath: installLogPath })
    : {
        status: 'not-run',
        command: 'npm install',
        logPath: relativePath(installLogPath),
        error: 'Install skipped because project generation reported blockers.',
      };
  const buildResult = installResult.status === 'passed'
    ? await runCommandToLog('npm', ['run', 'build'], { cwd: generatedProjectRoot, logPath: buildLogPath })
    : {
        status: 'not-run',
        command: 'npm run build',
        logPath: relativePath(buildLogPath),
        error: 'Build skipped because npm install failed.',
      };
  const evidenceMatrix = buildResult.status === 'passed'
    ? await captureAndCompareVisualTargets({
        definition,
        visualTargets,
        renderScale,
      })
    : visualTargets.map((target) => createBlockedVisualTargetEvidence(target, 'Build did not pass; browser render and visual diff were not run.'));

  const visualBlockers = evidenceMatrix.flatMap((target) => target.blockers);
  const generatedSourceManifestPath = path.join(generationEvidenceRoot, 'generated-source-manifest.json');
  const generatedSourceManifest = await createGeneratedSourceManifest(generatedProjectRoot);
  const contentCoverage = await createGeneratedContentCoverageSummary(definition);
  await writeJson(generatedSourceManifestPath, generatedSourceManifest);

  const reportBlockers = [
    ...blockers,
    ...generationResult.blockers,
    ...(installResult.status === 'passed' ? [] : [`npm install failed. See ${installResult.logPath}.`]),
    ...(buildResult.status === 'passed' ? [] : [`npm run build did not pass. See ${buildResult.logPath}.`]),
    ...visualBlockers,
  ];
  const report = {
    schemaVersion: 'experiment-03.multipage-generation-visual-evidence-report.v0',
    generatedAt,
    runId,
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    status: reportBlockers.length === 0 ? 'visual-evidence-passed' : 'visual-evidence-blocked',
    mode: 'generate-visual-evidence',
    generationProfile: generationResult.generationProfile,
    paths: {
      definitionPath: relativePath(definitionPath),
      sourcePreparationReportPath: relativePath(sourcePreparationReportPath),
      sourceConsumptionReportPath: relativePath(sourceConsumptionReportPath),
      generatedProjectRoot: relativePath(generatedProjectRoot),
      generatedSourceManifestPath: relativePath(generatedSourceManifestPath),
      reportPath: relativePath(reportPath),
    },
    sourceInputs: {
      sourcePreparationStatus: sourcePreparationReport.status,
      sourceConsumptionStatus: sourceConsumptionReport.status,
      sourceNodeAssetCount: sourcePreparationReport.artifacts.nodeAssets.length,
      designIrPageArtifactCount: sourceConsumptionReport.coverage?.writtenViewportTargetCount ?? null,
    },
    generatedProject: generationResult,
    runtime: {
      install: installResult,
      build: buildResult,
    },
    visualMatrix: {
      targetCount: visualTargets.length,
      passedCount: evidenceMatrix.filter((target) => target.visualDiff.status === 'passed').length,
      blockedCount: evidenceMatrix.filter((target) => target.blockers.length > 0).length,
      targets: evidenceMatrix,
    },
    contentCoverage,
    generatedSourceDrift: {
      status: 'candidate-output-recorded',
      classification: 'expected-experiment-03-generated-output',
      manifestPath: relativePath(generatedSourceManifestPath),
      blockers: [],
    },
    designSystemReuseEvidence: {
      status: 'source-consumption-evidence-reused',
      reports: Object.values(definition.designSystemEvidence.requiredReports),
      note: 'Design System/reuse evidence is recorded separately from page-level visual mismatch; this report does not prove complete Design System extraction.',
    },
    blockers: reportBlockers,
    allowedClaims: generationVisualAllowedClaims(),
    forbiddenClaims: generationVisualForbiddenClaims(),
  };
  await writeJson(reportPath, report);

  writeOutput({
    schemaVersion: 'experiment-03.multipage-generation-visual-evidence-output.v0',
    status: report.status,
    sourceExecution: 'generate-visual-evidence',
    missingFields: [],
    blockers: report.blockers,
    paths: report.paths,
    reportPath: relativePath(reportPath),
    readyForArchive: report.status === 'visual-evidence-passed',
  });
  process.exitCode = report.status === 'visual-evidence-passed' ? 0 : 1;
}

function createBlockedGenerationVisualEvidenceReport({ definition, blockers }) {
  return {
    schemaVersion: 'experiment-03.multipage-generation-visual-evidence-report.v0',
    generatedAt,
    runId,
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    status: 'visual-evidence-blocked',
    mode: 'generate-visual-evidence',
    paths: {
      definitionPath: relativePath(definitionPath),
      sourcePreparationReportPath: relativePath(sourcePreparationReportPath),
      sourceConsumptionReportPath: relativePath(path.join(designIrArtifactRoot, 'source-consumption-report.json')),
      generatedProjectRoot: relativePath(generatedProjectRoot),
      reportPath: relativePath(path.join(generationEvidenceRoot, 'generation-visual-evidence-report.json')),
    },
    sourceInputs: {
      sourcePreparationStatus: 'blocked-or-missing',
      sourceConsumptionStatus: 'blocked-or-missing',
    },
    generatedProject: null,
    runtime: {
      install: { status: 'not-run', command: 'npm install', logPath: null, error: 'Prerequisite evidence did not pass.' },
      build: { status: 'not-run', command: 'npm run build', logPath: null, error: 'Prerequisite evidence did not pass.' },
    },
    visualMatrix: {
      targetCount: 0,
      passedCount: 0,
      blockedCount: 0,
      targets: [],
    },
    generatedSourceDrift: {
      status: 'not-run',
      classification: 'blocked-before-generation',
      manifestPath: null,
      blockers,
    },
    blockers,
    allowedClaims: generationVisualAllowedClaims(),
    forbiddenClaims: generationVisualForbiddenClaims(),
  };
}

function collectVisualTargets(definition, sourcePreparationReport) {
  const pagesById = new Map(definition.challengeFocus.expectedPages.map((page) => [page.id, page]));
  const assetsByNodeId = new Map((sourcePreparationReport.artifacts?.nodeAssets ?? [])
    .filter((asset) => asset.status === 'exported')
    .map((asset) => [normalizeNodeId(asset.nodeId), asset]));

  return definition.visualAcceptance.targets.flatMap((pageTarget) => {
    const page = pagesById.get(pageTarget.pageId);
    return (pageTarget.viewportTargets ?? []).map((viewportTarget) => {
      const normalizedNodeId = normalizeNodeId(viewportTarget.figmaNodeId);
      const targetAsset = assetsByNodeId.get(normalizedNodeId);
      const targetScreenshotPath = targetAsset?.path ?? targetAsset?.locator ?? null;
      const screenshotStem = `${pageTarget.pageId}-${viewportTarget.viewportId}`;
      return {
        pageId: pageTarget.pageId,
        pageName: page?.name ?? pageTarget.pageId,
        route: page?.route ?? pageTarget.route ?? '/',
        browserRoute: browserRouteFor(page?.route ?? pageTarget.route ?? '/'),
        viewportId: viewportTarget.viewportId,
        figmaNodeId: normalizedNodeId,
        width: viewportTarget.width,
        height: viewportTarget.height,
        maxMismatchRatio: viewportTarget.maxMismatchRatio,
        targetScreenshotPath,
        generatedScreenshotPath: path.join(generationEvidenceRoot, 'screenshots', `${screenshotStem}.png`),
        diffPath: path.join(generationEvidenceRoot, 'diffs', `${screenshotStem}.png`),
        visualReportPath: path.join(generationEvidenceRoot, 'visual-diffs', `${screenshotStem}.json`),
      };
    });
  });
}

async function generateMultipageProject({ definition, generationProfile }) {
  const blockers = [];
  const routes = [];
  const generatedFiles = [];
  const sharedFiles = new Map();
  const globalCssBlocks = [];
  let mergedGenerationProfile = null;
  let mergedLayoutStackReport = null;
  let mergedTypographyReport = null;
  let mergedResponsiveConstraintsReport = null;

  const dependencyState = await preserveGeneratedDependencyState(generatedProjectRoot);
  await rm(generatedProjectRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });

  for (const page of definition.challengeFocus.expectedPages) {
    const variants = [];
    const variantArtifacts = [];
    for (const viewportId of ['desktop', 'mobile']) {
      const artifactPath = path.join(designIrArtifactRoot, 'pages', `${page.id}-${viewportId}.json`);
      const artifact = await readOptionalJson(artifactPath);
      if (!artifact) {
        blockers.push(`Design IR artifact is missing for ${page.id}/${viewportId}: ${relativePath(artifactPath)}`);
        continue;
      }
      variantArtifacts.push({ viewportId, artifactPath, artifact });
    }

    for (const { viewportId, artifactPath, artifact } of variantArtifacts) {
      try {
        const project = generateNextJsProject({
          designIr: artifact.designIr,
          projectName: 'experiment-03-synkra-generated',
          generationProfile,
        });
        mergedGenerationProfile ??= project.generationProfile;
        mergedLayoutStackReport ??= project.layoutStackReport;
        mergedTypographyReport ??= project.typographyReport;
        mergedResponsiveConstraintsReport ??= project.responsiveConstraintsReport;

        for (const file of project.files) {
          if (file.path === 'app/page.tsx') {
            const componentName = `${pascalCase(page.id)}${pascalCase(viewportId)}Variant`;
            variants.push({
              viewportId,
              artifactPath: relativePath(artifactPath),
              componentName,
              contents: renderVariantComponent(file.contents ?? '', componentName),
            });
          } else if (file.path === 'app/globals.css') {
            globalCssBlocks.push(`/* ${page.id}/${viewportId} */\n${file.contents ?? ''}`);
          } else if (!sharedFiles.has(file.path)) {
            sharedFiles.set(file.path, file);
          }
        }
      } catch (error) {
        blockers.push(`Project generation failed for ${page.id}/${viewportId}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }

    const routeFilePath = appRouteFilePath(page.route);
    if (variants.length === 0) {
      blockers.push(`No generated page variant exists for route ${page.route}.`);
      continue;
    }

    sharedFiles.set(routeFilePath, {
      path: routeFilePath,
      contents: renderRoutePage({ page, variants }),
    });
    routes.push({
      pageId: page.id,
      route: page.route,
      browserRoute: browserRouteFor(page.route),
      routeFilePath,
      variants: variants.map(({ viewportId, artifactPath, componentName }) => ({ viewportId, artifactPath, componentName })),
    });
  }

  const globalsPath = 'app/globals.css';
  if (globalCssBlocks.length > 0) {
    sharedFiles.set(globalsPath, {
      path: globalsPath,
      contents: `${globalCssBlocks.join('\n\n')}\n\n${renderViewportVariantCss()}\n`,
    });
  }

  const project = {
    framework: 'nextjs',
    projectName: 'experiment-03-synkra-generated',
    files: [...sharedFiles.values()],
    layoutStackReport: mergedLayoutStackReport ?? { status: 'not-run', appliedSections: [], unsupportedSections: [], findings: [] },
    typographyReport: mergedTypographyReport ?? { status: 'not-run', fontFamilies: [], fontWeights: [], appliedTextCount: 0, unresolvedTextCount: 0, findings: [] },
    responsiveConstraintsReport: mergedResponsiveConstraintsReport ?? { status: 'not-run', appliedRules: [], unsupportedSections: [], findings: [] },
    generationProfile: mergedGenerationProfile ?? null,
  };
  await writeGeneratedProject(project, generatedProjectRoot);
  await restoreGeneratedDependencyState(generatedProjectRoot, dependencyState);

  for (const file of project.files) {
    generatedFiles.push(relativePath(path.join(generatedProjectRoot, file.path)));
  }

  return {
    status: blockers.length === 0 ? 'passed' : 'blocked',
    generatedAt,
    projectName: project.projectName,
    generatedProjectRoot: relativePath(generatedProjectRoot),
    generationProfile: project.generationProfile,
    routes,
    generatedFiles,
    layoutStackReport: project.layoutStackReport,
    typographyReport: project.typographyReport,
    responsiveConstraintsReport: project.responsiveConstraintsReport,
    blockers,
  };
}

async function preserveGeneratedDependencyState(projectRoot) {
  const cacheRoot = path.join(path.dirname(projectRoot), '.dependency-cache', `${Date.now()}-${process.pid}`);
  const packageJsonPath = path.join(projectRoot, 'package.json');
  const previousPackageJson = await readOptionalText(packageJsonPath);
  const preserved = [];

  for (const entry of ['node_modules', 'package-lock.json', 'npm-shrinkwrap.json']) {
    const sourcePath = path.join(projectRoot, entry);
    if (!(await pathExists(sourcePath))) {
      continue;
    }

    await mkdir(cacheRoot, { recursive: true });
    const cachePath = path.join(cacheRoot, entry);
    await rm(cachePath, { recursive: true, force: true });
    await rename(sourcePath, cachePath);
    preserved.push({ entry, cachePath });
  }

  return { cacheRoot, previousPackageJson, preserved };
}

async function restoreGeneratedDependencyState(projectRoot, dependencyState) {
  if (dependencyState.preserved.length === 0) {
    return;
  }

  const nextPackageJson = await readOptionalText(path.join(projectRoot, 'package.json'));
  if (dependencyState.previousPackageJson !== nextPackageJson) {
    await rm(dependencyState.cacheRoot, { recursive: true, force: true });
    return;
  }

  for (const { entry, cachePath } of dependencyState.preserved) {
    const destinationPath = path.join(projectRoot, entry);
    await rm(destinationPath, { recursive: true, force: true });
    await rename(cachePath, destinationPath);
  }

  await rm(dependencyState.cacheRoot, { recursive: true, force: true });
}

async function readOptionalText(filePath) {
  try {
    return await readFile(filePath, 'utf8');
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return null;
    }
    throw error;
  }
}

async function pathExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return false;
    }
    throw error;
  }
}

function renderVariantComponent(contents, componentName) {
  const withoutSourceArtifact = contents.replace(/^const sourceArtifact = [\s\S]*?\n};\n\nexport default function Home\(\)/, `function ${componentName}()`);
  if (withoutSourceArtifact === contents) {
    throw new Error('Generated page format is unsupported; expected sourceArtifact followed by export default function Home().');
  }
  return withoutSourceArtifact;
}

function renderRoutePage({ page, variants }) {
  const desktopVariant = variants.find((variant) => variant.viewportId === 'desktop') ?? variants[0];
  const mobileVariant = variants.find((variant) => variant.viewportId === 'mobile') ?? desktopVariant;
  return `${desktopVariant.contents}\n\n${mobileVariant === desktopVariant ? '' : `${mobileVariant.contents}\n\n`}export default function Page() {\n  return (\n    <>\n      <div className="viewport-variant viewport-variant-desktop" data-page-id="${page.id}" data-viewport-variant="desktop">\n        <${desktopVariant.componentName} />\n      </div>\n      <div className="viewport-variant viewport-variant-mobile" data-page-id="${page.id}" data-viewport-variant="mobile">\n        <${mobileVariant.componentName} />\n      </div>\n    </>\n  );\n}\n`;
}

function renderViewportVariantCss() {
  return `.viewport-variant-mobile {\n  display: none;\n}\n\n@media (max-width: 767px) {\n  .viewport-variant-desktop {\n    display: none;\n  }\n\n  .viewport-variant-mobile {\n    display: block;\n  }\n}\n`;
}

function appRouteFilePath(route) {
  if (!route || route === '/') {
    return 'app/page.tsx';
  }
  const segments = route.split('/').filter(Boolean);
  return path.posix.join('app', ...segments, 'page.tsx');
}

function browserRouteFor(route) {
  if (!route || route === '/') {
    return '/';
  }
  return route.replace(/\[([^\]]+)\]/g, (_, name) => sampleRouteSegment(name));
}

function sampleRouteSegment(name) {
  if (name === 'slug') {
    return 'synkra-sample-post';
  }
  return `sample-${name}`;
}

async function runCommandToLog(command, args, { cwd, logPath, timeoutMs = 180000 }) {
  await mkdir(path.dirname(logPath), { recursive: true });
  const logStream = createWriteStream(logPath, { flags: 'w' });
  const startedAt = new Date().toISOString();
  logStream.write(`$ ${command} ${args.join(' ')}\n`);
  logStream.write(`cwd: ${cwd}\nstartedAt: ${startedAt}\n\n`);

  const exitCode = await new Promise((resolve) => {
    const child = spawn(command, args, { cwd, env: process.env });
    let resolved = false;
    const finish = (code) => {
      if (resolved) {
        return;
      }
      resolved = true;
      clearTimeout(timeout);
      resolve(code);
    };
    const timeout = setTimeout(() => {
      logStream.write(`\n[timeout] ${command} ${args.join(' ')} exceeded ${timeoutMs}ms\n`);
      child.kill('SIGTERM');
      setTimeout(() => {
        if (child.exitCode === null && child.signalCode === null) {
          child.kill('SIGKILL');
        }
      }, 5000).unref();
      finish(-1);
    }, timeoutMs);
    child.stdout.on('data', (chunk) => logStream.write(chunk));
    child.stderr.on('data', (chunk) => logStream.write(chunk));
    child.on('error', (error) => {
      logStream.write(`\n[spawn error] ${error.message}\n`);
      finish(-1);
    });
    child.on('close', finish);
  });
  const completedAt = new Date().toISOString();
  logStream.write(`\ncompletedAt: ${completedAt}\nexitCode: ${exitCode}\n`);
  await new Promise((resolve) => logStream.end(resolve));

  return {
    status: exitCode === 0 ? 'passed' : 'failed',
    command: `${command} ${args.join(' ')}`,
    cwd: relativePath(cwd),
    logPath: relativePath(logPath),
    startedAt,
    completedAt,
    exitCode,
  };
}

async function captureAndCompareVisualTargets({ visualTargets, renderScale }) {
  const port = Number(process.env.EXPERIMENT_03_PREVIEW_PORT || '4373');
  const host = '127.0.0.1';
  const baseUrl = `http://${host}:${port}`;
  const serverLogPath = path.join(generationEvidenceRoot, 'logs', 'npm-run-start.log');
  await mkdir(path.dirname(serverLogPath), { recursive: true });
  const serverLog = createWriteStream(serverLogPath, { flags: 'w' });
  const server = spawn('npm', ['run', 'start', '--', '-H', host, '-p', String(port)], {
    cwd: generatedProjectRoot,
    env: process.env,
  });
  server.stdout.on('data', (chunk) => serverLog.write(chunk));
  server.stderr.on('data', (chunk) => serverLog.write(chunk));

  try {
    await waitFor(baseUrl, 90000);
    const evidence = [];
    for (const target of visualTargets) {
      evidence.push(await captureAndCompareVisualTarget({ target, baseUrl, renderScale, serverLogPath }));
    }
    return evidence;
  } catch (error) {
    const reason = `Browser server failed before visual matrix completion: ${error instanceof Error ? error.message : String(error)}.`;
    return visualTargets.map((target) => createBlockedVisualTargetEvidence(target, reason, { serverLogPath }));
  } finally {
    await terminate(server);
    await new Promise((resolve) => serverLog.end(resolve));
  }
}

async function captureAndCompareVisualTarget({ target, baseUrl, renderScale, serverLogPath }) {
  if (!target.targetScreenshotPath) {
    return createBlockedVisualTargetEvidence(target, `Provider-backed target screenshot is missing for ${target.pageId}/${target.viewportId}.`, { serverLogPath });
  }

  await mkdir(path.dirname(target.generatedScreenshotPath), { recursive: true });
  await mkdir(path.dirname(target.visualReportPath), { recursive: true });
  const targetUrl = new URL(target.browserRoute, baseUrl).toString();
  const baselineDimensions = await readPngDimensions(path.resolve(repoRoot, target.targetScreenshotPath));
  const effectiveViewport = {
    width: Math.round(baselineDimensions.width / renderScale),
    height: Math.round(baselineDimensions.height / renderScale),
  };
  const command = `${process.execPath} --input-type=module -e <playwright-capture>`;
  const startedAt = new Date().toISOString();
  let browserRender;
  try {
    browserRender = await captureBrowserScreenshot({
      cwd: generatedProjectRoot,
      url: targetUrl,
      screenshotPath: target.generatedScreenshotPath,
      viewport: effectiveViewport,
      deviceScaleFactor: renderScale,
    });
  } catch (error) {
    return createBlockedVisualTargetEvidence(target, `Browser screenshot failed: ${error instanceof Error ? error.message : String(error)}`, {
      command,
      url: targetUrl,
      serverLogPath,
      startedAt,
    });
  }

  const visualDiff = await comparePngScreenshots({
    baselinePath: path.resolve(repoRoot, target.targetScreenshotPath),
    screenshotPath: target.generatedScreenshotPath,
    diffPath: target.diffPath,
    logicalViewport: effectiveViewport,
    renderScale,
    deviceScaleFactor: renderScale,
    maxMismatchRatio: target.maxMismatchRatio,
  });
  const completedAt = new Date().toISOString();
  const blockers = [
    ...browserRender.blockers,
    ...visualDiff.blockers,
    ...(visualDiff.status === 'passed' ? [] : visualDiff.knownDifferences),
  ];
  const evidence = {
    pageId: target.pageId,
    pageName: target.pageName,
    route: target.route,
    browserRoute: target.browserRoute,
    url: targetUrl,
    viewportId: target.viewportId,
    figmaNodeId: target.figmaNodeId,
    configuredViewport: { width: target.width, height: target.height },
    effectiveViewport,
    renderScale,
    deviceScaleFactor: renderScale,
    command,
    startedAt,
    completedAt,
    targetScreenshotPath: relativePath(path.resolve(repoRoot, target.targetScreenshotPath)),
    generatedScreenshotPath: relativePath(target.generatedScreenshotPath),
    diffPath: visualDiff.diffPath ? relativePath(visualDiff.diffPath) : null,
    visualReportPath: relativePath(target.visualReportPath),
    browserRender,
    visualDiff: normalizeVisualDiffEvidence(visualDiff),
    status: blockers.length === 0 ? 'passed' : 'blocked',
    blockers,
  };
  await writeJson(target.visualReportPath, evidence);
  return evidence;
}

async function captureBrowserScreenshot({ cwd, url, screenshotPath, viewport, deviceScaleFactor }) {
  const code = `
    import { chromium } from 'playwright';
    const browser = await chromium.launch();
    try {
      const viewport = JSON.parse(process.env.PREVIEW_VIEWPORT);
      const page = await browser.newPage({
        viewport,
        deviceScaleFactor: Number(process.env.DEVICE_SCALE_FACTOR || '1'),
      });
      const response = await page.goto(process.env.PREVIEW_URL, { waitUntil: 'networkidle' });
      if (!response || !response.ok()) {
        throw new Error('Preview returned HTTP ' + (response ? response.status() : 'no-response'));
      }
      const documentWidth = await page.evaluate(() => Math.max(
        document.documentElement.scrollWidth,
        document.body?.scrollWidth ?? 0
      ));
      const documentHeight = await page.evaluate(() => Math.max(
        document.documentElement.scrollHeight,
        document.body?.scrollHeight ?? 0
      ));
      await page.screenshot({ path: process.env.SCREENSHOT_PATH, fullPage: false });
      console.log(JSON.stringify({
        status: 'captured',
        documentWidth,
        documentHeight,
        horizontalOverflow: documentWidth > viewport.width + 1,
        blockers: documentWidth > viewport.width + 1 ? ['Rendered document has horizontal overflow.'] : [],
      }));
    } finally {
      await browser.close();
    }
  `;
  const { stdout } = await execFileAsync(process.execPath, ['--input-type=module', '-e', code], {
    cwd,
    env: {
      ...process.env,
      PREVIEW_URL: url,
      SCREENSHOT_PATH: screenshotPath,
      PREVIEW_VIEWPORT: JSON.stringify(viewport),
      DEVICE_SCALE_FACTOR: String(deviceScaleFactor),
    },
  });
  return JSON.parse(stdout.trim());
}

function createBlockedVisualTargetEvidence(target, reason, details = {}) {
  return {
    pageId: target.pageId,
    pageName: target.pageName,
    route: target.route,
    browserRoute: target.browserRoute,
    url: details.url ?? null,
    viewportId: target.viewportId,
    figmaNodeId: target.figmaNodeId,
    configuredViewport: { width: target.width, height: target.height },
    effectiveViewport: null,
    renderScale: null,
    deviceScaleFactor: null,
    command: details.command ?? null,
    startedAt: details.startedAt ?? generatedAt,
    completedAt: new Date().toISOString(),
    targetScreenshotPath: target.targetScreenshotPath ? relativePath(path.resolve(repoRoot, target.targetScreenshotPath)) : null,
    generatedScreenshotPath: relativePath(target.generatedScreenshotPath),
    diffPath: null,
    visualReportPath: relativePath(target.visualReportPath),
    serverLogPath: details.serverLogPath ? relativePath(details.serverLogPath) : null,
    browserRender: {
      status: 'not-run',
      blockers: [reason],
    },
    visualDiff: {
      status: 'not-run',
      baselinePath: target.targetScreenshotPath ? relativePath(path.resolve(repoRoot, target.targetScreenshotPath)) : null,
      screenshotPath: null,
      diffPath: null,
      mismatchRatio: null,
      maxMismatchRatio: target.maxMismatchRatio,
      blockers: [reason],
      reviewGate: true,
    },
    status: 'blocked',
    blockers: [reason],
  };
}

async function readPngDimensions(filePath) {
  const buffer = await readFile(filePath);
  if (buffer.length < 24 || buffer.toString('ascii', 1, 4) !== 'PNG') {
    throw new Error(`Target screenshot is not a PNG: ${relativePath(filePath)}`);
  }
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

async function createGeneratedContentCoverageSummary(definition) {
  const targets = [];

  for (const page of definition.challengeFocus.expectedPages) {
    for (const viewportId of ['desktop', 'mobile']) {
      const artifactPath = path.join(designIrArtifactRoot, 'pages', `${page.id}-${viewportId}.json`);
      const artifact = await readOptionalJson(artifactPath);
      const sections = artifact?.designIr?.sections ?? [];
      const nestedContent = sections.flatMap((section) => section.nestedContent ?? []);
      const visualRegionFallbacks = sections.flatMap((section) => section.visualRegionFallbacks ?? []);

      targets.push({
        pageId: page.id,
        viewportId,
        artifactPath: relativePath(artifactPath),
        status: artifact ? 'measured' : 'missing-artifact',
        sections: sections.length,
        textNodes: sections.reduce((count, section) => count + (section.text?.length ?? 0), 0),
        buttons: sections.reduce((count, section) => count + (section.buttons?.length ?? 0), 0),
        nestedContent: nestedContent.length,
        nestedText: nestedContent.filter((node) => node.kind === 'text').length,
        nestedButtonLike: nestedContent.filter((node) => node.kind === 'button-like').length,
        sectionsWithNestedContent: sections.filter((section) => (section.nestedContent ?? []).length > 0).length,
        visualRegionFallbacks: visualRegionFallbacks.length,
        sectionsWithVisualRegionFallbacks: sections.filter((section) => (section.visualRegionFallbacks ?? []).length > 0).length,
      });
    }
  }

  return {
    schemaVersion: 'experiment-03.generated-content-coverage-summary.v0',
    generatedAt,
    baselineReference: '.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md',
    baselineSummary: {
      textNodesPerPageArtifact: 'typically 1 before this slice',
      nestedContentPerPageArtifact: 0,
      note: 'Baseline values are the blocked residual-attribution evidence for selecting this follow-up slice, not accepted baselines.',
    },
    total: {
      targets: targets.length,
      sections: targets.reduce((count, target) => count + target.sections, 0),
      textNodes: targets.reduce((count, target) => count + target.textNodes, 0),
      buttons: targets.reduce((count, target) => count + target.buttons, 0),
      nestedContent: targets.reduce((count, target) => count + target.nestedContent, 0),
      nestedText: targets.reduce((count, target) => count + target.nestedText, 0),
      nestedButtonLike: targets.reduce((count, target) => count + target.nestedButtonLike, 0),
      visualRegionFallbacks: targets.reduce((count, target) => count + target.visualRegionFallbacks, 0),
      sectionsWithVisualRegionFallbacks: targets.reduce((count, target) => count + target.sectionsWithVisualRegionFallbacks, 0),
    },
    targets,
  };
}

function normalizeVisualDiffEvidence(visualDiff) {
  return {
    ...visualDiff,
    baselinePath: visualDiff.baselinePath ? relativePath(visualDiff.baselinePath) : null,
    screenshotPath: visualDiff.screenshotPath ? relativePath(visualDiff.screenshotPath) : null,
    diffPath: visualDiff.diffPath ? relativePath(visualDiff.diffPath) : null,
  };
}

async function createGeneratedSourceManifest(root) {
  const entries = [];
  await collectGeneratedSourceManifestEntries(root, root, entries);
  entries.sort((left, right) => left.path.localeCompare(right.path));
  const digest = createHash('sha256');
  for (const entry of entries) {
    digest.update(`${entry.path}\0${entry.sizeBytes}\0${entry.sha256}\n`);
  }
  return {
    schemaVersion: 'experiment-03.generated-source-manifest.v0',
    generatedAt,
    runId,
    root: relativePath(root),
    ignoredDirectories: ['.next', 'node_modules'],
    fileCount: entries.length,
    sha256: digest.digest('hex'),
    files: entries,
  };
}

async function collectGeneratedSourceManifestEntries(root, currentDirectory, entries) {
  let directoryEntries;
  try {
    directoryEntries = await readdir(currentDirectory, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of directoryEntries) {
    if (entry.name === '.next' || entry.name === 'node_modules') {
      continue;
    }
    const entryPath = path.join(currentDirectory, entry.name);
    if (entry.isDirectory()) {
      await collectGeneratedSourceManifestEntries(root, entryPath, entries);
    } else if (entry.isFile()) {
      const fileStat = await stat(entryPath);
      entries.push({
        path: path.relative(root, entryPath).split(path.sep).join('/'),
        sizeBytes: fileStat.size,
        sha256: await sha256File(entryPath),
      });
    }
  }
}

async function waitFor(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return;
      }
    } catch {
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function terminate(child) {
  if (child.exitCode !== null || child.signalCode !== null) {
    return;
  }
  const closed = new Promise((resolve) => child.once('close', resolve));
  child.kill('SIGTERM');
  const result = await Promise.race([
    closed.then(() => 'closed'),
    new Promise((resolve) => setTimeout(() => resolve('timeout'), 5000)),
  ]);
  if (result === 'timeout' && child.exitCode === null && child.signalCode === null) {
    child.kill('SIGKILL');
    await closed;
  }
}

function generationVisualAllowedClaims() {
  return [
    'Experiment 03 multi-page generated-output workflow exists.',
    'Experiment 03 generated project, build, browser render, screenshot, and visual diff evidence exist only when this report status is visual-evidence-passed.',
    'Visual evidence is scoped to configured Experiment 03 pages and viewports.',
  ];
}

function generationVisualForbiddenClaims() {
  return [
    'Experiment 03 final acceptance is complete.',
    'Stable visual mismatch reduction has been proven.',
    'Any generator capability was promoted.',
    'Accepted baselines were created or replaced.',
    'The generator is globally improved for arbitrary design files.',
  ];
}

function pascalCase(value) {
  return String(value)
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join('') || 'Generated';
}

async function prepareFigmaSourceArtifacts(definition, accessToken) {
  const requiredNodeIds = collectRequiredProviderNodeIds(definition);
  const artifactDirectory = path.join(repoRoot, definition.paths.artifactRoot, sourcePreparationChangeId, 'source');
  const renderDirectory = path.join(artifactDirectory, 'renders');
  await mkdir(renderDirectory, { recursive: true });

  const nodeTreePath = path.join(artifactDirectory, 'figma-selected-nodes.json');
  const metadataPath = path.join(artifactDirectory, 'metadata.json');
  const renderScale = Number(process.env.EXPERIMENT_03_FIGMA_RENDER_SCALE || '0.5');
  if (!Number.isFinite(renderScale) || renderScale <= 0 || renderScale > 4) {
    throw new Error('EXPERIMENT_03_FIGMA_RENDER_SCALE must be a positive number no greater than 4.');
  }

  const nodeTree = await fetchFigmaJson(
    `https://api.figma.com/v1/files/${encodeURIComponent(definition.source.fileKey)}/nodes?ids=${encodeURIComponent(requiredNodeIds.join(','))}&depth=2`,
    accessToken,
    'Figma selected node metadata fetch failed'
  );
  await writeJson(nodeTreePath, nodeTree);

  const renderedImages = await fetchRenderedImages({
    fileKey: definition.source.fileKey,
    nodeIds: requiredNodeIds,
    accessToken,
    scale: renderScale,
  });

  const nodeAssets = [];
  const warnings = [];
  for (const nodeId of requiredNodeIds) {
    const renderedImage = renderedImages[nodeId];
    if (!renderedImage) {
      nodeAssets.push({
        status: 'failed',
        evidence: 'provider-backed-unavailable',
        nodeId,
        format: 'png',
        source: nodeSource(definition, nodeId),
        reason: 'Figma image render response did not include a URL for the selected node',
      });
      continue;
    }

    try {
      const assetPath = path.join(renderDirectory, `${assetFileStem(nodeId)}.png`);
      const imageResponse = await fetch(renderedImage);
      await assertOkResponse(imageResponse, 'Figma rendered image download failed');
      await writeFile(assetPath, Buffer.from(await imageResponse.arrayBuffer()));
      nodeAssets.push({
        ...(await createArtifactRecord(assetPath)),
        status: 'exported',
        evidence: 'provider-backed',
        nodeId,
        format: 'png',
        source: nodeSource(definition, nodeId),
      });
    } catch (error) {
      const reason = redactSecret(error instanceof Error ? error.message : String(error), accessToken);
      warnings.push(`Failed to download Figma node ${nodeId}: ${reason}`);
      nodeAssets.push({
        status: 'failed',
        evidence: 'provider-backed-unavailable',
        nodeId,
        format: 'png',
        source: nodeSource(definition, nodeId),
        reason,
      });
    }
  }

  const nodeTreeRecord = await createArtifactRecord(nodeTreePath);
  const baselineAsset = nodeAssets.find((asset) => asset.status === 'exported' && normalizeNodeId(asset.nodeId) === normalizeNodeId(definition.source.nodeId));
  const metadata = {
    schemaVersion: 'experiment-03.figma-source-metadata.v0',
    capturedAt: generatedAt,
    runId,
    sourceMode: 'figma-api',
    source: {
      id: definition.source.sourceId,
      type: 'figma-api',
    },
    figma: {
      fileKey: definition.source.fileKey,
      nodeId: definition.source.nodeId,
      sourceUrl: definition.source.figmaUrl,
      renderScale,
    },
    artifacts: {
      nodeTree: nodeTreeRecord,
      pngBaseline: baselineAsset ?? null,
      nodeAssets,
    },
    warnings,
  };
  await writeJson(metadataPath, metadata);

  return {
    nodeTreePath,
    baselineImagePath: baselineAsset ? path.resolve(repoRoot, baselineAsset.locator) : null,
    metadataPath,
    metadata,
  };
}

async function fetchRenderedImages({ fileKey, nodeIds, accessToken, scale }) {
  const renderedImages = {};
  for (let index = 0; index < nodeIds.length; index += 20) {
    const batchNodeIds = nodeIds.slice(index, index + 20);
    const query = new URLSearchParams({ ids: batchNodeIds.join(','), format: 'png', scale: String(scale) });
    const response = await fetch(
      `https://api.figma.com/v1/images/${encodeURIComponent(fileKey)}?${query}`,
      { headers: figmaHeaders(accessToken) }
    );
    await assertOkResponse(response, 'Figma image render request failed');
    const payload = await response.json();
    for (const nodeId of batchNodeIds) {
      renderedImages[nodeId] = payload.images?.[nodeId] ?? null;
    }
  }
  return renderedImages;
}

async function fetchFigmaJson(url, accessToken, failureMessage) {
  const response = await fetch(url, { headers: figmaHeaders(accessToken) });
  await assertOkResponse(response, failureMessage);
  return response.json();
}

async function assertOkResponse(response, failureMessage) {
  if (!response.ok) {
    throw new Error(`${failureMessage}: ${response.status} ${response.statusText}`);
  }
}

function figmaHeaders(accessToken) {
  return {
    'X-Figma-Token': accessToken,
  };
}

async function createArtifactRecord(outputPath) {
  const content = await readFile(outputPath);
  const absolutePath = path.resolve(outputPath);
  const locator = relativePath(absolutePath);
  return {
    path: locator,
    locator,
    diagnosticPath: absolutePath,
    sizeBytes: content.byteLength,
    sha256: createHash('sha256').update(content).digest('hex'),
  };
}

function nodeSource(definition, nodeId) {
  return {
    fileKey: definition.source.fileKey,
    nodeId,
    sourceUrl: definition.source.figmaUrl,
  };
}

function assetFileStem(nodeId) {
  return nodeId.replace(/[^a-zA-Z0-9._-]+/g, '-');
}

async function createSourcePreparationReport({ definition, contract, mode, sourceArtifacts, providerAttempted }) {
  const metadata = sourceArtifacts.metadata;
  const exportedAssets = metadata.artifacts.nodeAssets.filter((asset) => asset.status === 'exported');
  const failedAssets = metadata.artifacts.nodeAssets.filter((asset) => asset.status === 'failed');
  const requiredNodeIds = collectRequiredProviderNodeIds(definition);
  const exportedNodeIds = new Set(exportedAssets.map((asset) => normalizeNodeId(asset.nodeId)));
  const missingExports = requiredNodeIds.filter((nodeId) => !exportedNodeIds.has(normalizeNodeId(nodeId)));
  const blockers = [
    ...failedAssets.map((asset) => `Figma node export failed for ${asset.nodeId}: ${asset.reason}`),
    ...missingExports.map((nodeId) => `Required Figma node ${nodeId} was not exported.`),
  ];

  return {
    schemaVersion: 'experiment-03.source-preparation-report.v0',
    generatedAt,
    runId,
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    mode,
    status: blockers.length === 0 ? 'source-prepared' : 'source-preparation-blocked',
    providerAttempted,
    source: {
      fileKey: definition.source.fileKey,
      rootNodeId: definition.source.nodeId,
      sourceNodeIds: definition.source.nodeIds,
      figmaUrl: definition.source.figmaUrl,
    },
    pages: collectPageMappings(definition),
    designSystemFrames: definition.designSystemEvidence?.sourceFrames ?? {},
    contract: contract.summary,
    artifacts: {
      sourceMetadataPath: relativePath(sourceArtifacts.metadataPath),
      nodeTreePath: relativePath(sourceArtifacts.nodeTreePath),
      baselineImagePath: relativePath(sourceArtifacts.baselineImagePath),
      nodeAssets: metadata.artifacts.nodeAssets,
    },
    generation: metadata.generation,
    warnings: metadata.warnings,
    blockers,
    allowedClaims: allowedClaims(),
    forbiddenClaims: forbiddenClaims(),
  };
}

async function validateExistingSourcePreparation(definition, contract) {
  const blockers = [];
  const warnings = [];
  let report = null;

  try {
    report = JSON.parse(await readFile(sourcePreparationReportPath, 'utf8'));
  } catch {
    return {
      status: 'missing',
      checkedAt: generatedAt,
      blockers: [`Source preparation report is missing: ${relativePath(sourcePreparationReportPath)}`],
      warnings,
    };
  }

  if (report.schemaVersion !== 'experiment-03.source-preparation-report.v0') {
    blockers.push('Source preparation report schemaVersion is invalid.');
  }
  if (report.experimentId !== definition.experimentId) {
    blockers.push('Source preparation report experimentId does not match experiment.json.');
  }
  if (report.source?.fileKey !== definition.source.fileKey) {
    blockers.push('Source preparation report fileKey does not match experiment.json.');
  }
  if (normalizeNodeId(report.source?.rootNodeId ?? '') !== normalizeNodeId(definition.source.nodeId)) {
    blockers.push('Source preparation report rootNodeId does not match experiment.json.');
  }
  if (report.status !== 'source-prepared') {
    blockers.push(`Source preparation report status is ${report.status ?? 'missing'}, expected source-prepared.`);
  }

  const expectedNodeIds = new Set(collectRequiredProviderNodeIds(definition).map(normalizeNodeId));
  const reportedNodeIds = new Set((report.artifacts?.nodeAssets ?? [])
    .filter((asset) => asset.status === 'exported')
    .map((asset) => normalizeNodeId(asset.nodeId)));
  for (const nodeId of expectedNodeIds) {
    if (!reportedNodeIds.has(nodeId)) {
      blockers.push(`Source preparation report is missing exported node asset ${nodeId}.`);
    }
  }

  for (const artifact of collectPortableArtifacts(report)) {
    const artifactPath = path.resolve(repoRoot, artifact.locator ?? artifact.path ?? '');
    const label = artifact.locator ?? artifact.path ?? '<unknown>';
    try {
      const artifactStat = await stat(artifactPath);
      if (!artifactStat.isFile()) {
        blockers.push(`Artifact is not a file: ${label}`);
        continue;
      }
      if (typeof artifact.sizeBytes === 'number' && artifactStat.size !== artifact.sizeBytes) {
        blockers.push(`Artifact size mismatch: ${label}`);
      }
      if (typeof artifact.sha256 === 'string' && artifact.sha256 && await sha256File(artifactPath) !== artifact.sha256) {
        blockers.push(`Artifact hash mismatch: ${label}`);
      }
    } catch {
      blockers.push(`Artifact is missing: ${label}`);
    }
  }

  return {
    status: blockers.length === 0 ? 'passed' : 'blocked',
    checkedAt: generatedAt,
    reportPath: relativePath(sourcePreparationReportPath),
    contract: contract.summary,
    blockers,
    warnings,
  };
}

function validateExperimentContract(definition) {
  const missingFields = collectMissingFields(definition);
  const errors = [];
  const pages = requiredArray(definition.challengeFocus?.expectedPages, 'challengeFocus.expectedPages');
  const sourceNodeIds = requiredArray(definition.source?.nodeIds, 'source.nodeIds').map(normalizeNodeId);
  const sourceNodeIdSet = new Set(sourceNodeIds);
  const visualTargets = requiredArray(definition.visualAcceptance?.targets, 'visualAcceptance.targets');
  const visualTargetPageIds = new Set(visualTargets.map((target) => target.pageId));

  for (const page of pages) {
    if (!page.id) errors.push('Every expected page must have an id.');
    if (!page.route) errors.push(`Page ${page.id ?? '<unknown>'} must have a route.`);
    if (!page.figmaNodeId) errors.push(`Page ${page.id ?? '<unknown>'} must have a figmaNodeId.`);
    if (page.selectionStatus !== 'confirmed') errors.push(`Page ${page.id ?? '<unknown>'} must have selectionStatus confirmed.`);
    if (page.figmaNodeId && !sourceNodeIdSet.has(normalizeNodeId(page.figmaNodeId))) {
      errors.push(`source.nodeIds must include desktop page node ${page.figmaNodeId} for ${page.id}.`);
    }
  }

  for (const page of pages) {
    if (!visualTargetPageIds.has(page.id)) {
      errors.push(`visualAcceptance.targets must include page ${page.id}.`);
    }
  }
  for (const target of visualTargets) {
    const page = pages.find((candidate) => candidate.id === target.pageId);
    if (!page) {
      errors.push(`visualAcceptance target references unknown page ${target.pageId}.`);
      continue;
    }
    if (target.route !== page.route) {
      errors.push(`visualAcceptance target route mismatch for ${target.pageId}.`);
    }
    for (const viewportTarget of requiredArray(target.viewportTargets, `visualAcceptance.targets[${target.pageId}].viewportTargets`)) {
      if (!sourceNodeIdSet.has(normalizeNodeId(viewportTarget.figmaNodeId))) {
        errors.push(`source.nodeIds must include visual target node ${viewportTarget.figmaNodeId} for ${target.pageId}/${viewportTarget.viewportId}.`);
      }
      if (typeof viewportTarget.maxMismatchRatio !== 'number') {
        errors.push(`Visual threshold must be numeric for ${target.pageId}/${viewportTarget.viewportId}.`);
      }
      if (!Number.isFinite(viewportTarget.width) || !Number.isFinite(viewportTarget.height)) {
        errors.push(`Viewport dimensions must be numeric for ${target.pageId}/${viewportTarget.viewportId}.`);
      }
    }
  }

  return {
    missingFields,
    blockers: [
      ...missingFields.map((field) => `Required Experiment 03 field is unresolved: ${field}`),
      ...errors,
    ],
    summary: {
      pageCount: pages.length,
      sourceNodeIdCount: sourceNodeIds.length,
      visualTargetCount: visualTargets.length,
      visualViewportTargetCount: visualTargets.reduce((sum, target) => sum + (target.viewportTargets?.length ?? 0), 0),
      designSystemFrameCount: Object.keys(definition.designSystemEvidence?.sourceFrames ?? {}).length,
    },
  };
}

function collectRequiredProviderNodeIds(definition) {
  const nodeIds = [
    definition.source.nodeId,
    ...(definition.source.nodeIds ?? []),
    ...collectPageMappings(definition).flatMap((page) => [page.desktopNodeId, page.mobileNodeId]),
    ...Object.values(definition.designSystemEvidence?.sourceFrames ?? {}).map((frame) => frame.nodeId),
  ].filter(Boolean).map(normalizeNodeId);
  return [...new Set(nodeIds)];
}

function collectPageTargets(definition) {
  const visualTargetsByPageId = new Map(definition.visualAcceptance.targets.map((target) => [target.pageId, target]));
  return definition.challengeFocus.expectedPages.map((page) => {
    const visualTarget = visualTargetsByPageId.get(page.id);
    return {
      id: page.id,
      name: page.name,
      route: page.route,
      selectionStatus: page.selectionStatus,
      viewportTargets: (visualTarget?.viewportTargets ?? []).map((target) => ({
        viewportId: target.viewportId,
        figmaNodeId: target.figmaNodeId,
        width: target.width,
        height: target.height,
        maxMismatchRatio: target.maxMismatchRatio,
      })),
    };
  });
}

function collectPageMappings(definition) {
  return definition.challengeFocus.expectedPages.map((page) => ({
    id: page.id,
    name: page.name,
    route: page.route,
    role: page.role,
    desktopNodeId: page.desktopFrame?.nodeId ?? page.figmaNodeId,
    desktopSize: page.desktopFrame ? { width: page.desktopFrame.width, height: page.desktopFrame.height } : null,
    mobileNodeId: page.mobileFrame?.nodeId ?? null,
    mobileSize: page.mobileFrame ? { width: page.mobileFrame.width, height: page.mobileFrame.height } : null,
    selectionStatus: page.selectionStatus,
  }));
}

function collectPortableArtifacts(report) {
  return [
    report.artifacts?.sourceMetadataPath ? { locator: report.artifacts.sourceMetadataPath } : null,
    report.artifacts?.nodeTreePath ? { locator: report.artifacts.nodeTreePath } : null,
    report.artifacts?.baselineImagePath ? { locator: report.artifacts.baselineImagePath } : null,
    ...(report.artifacts?.nodeAssets ?? []),
  ].filter(Boolean);
}

function createCanonicalFigmaSourceArtifact({ definition, sourceMetadata, sourcePreparationReport, nodeId }) {
  const normalizedNodeId = normalizeNodeId(nodeId);
  const nodeAsset = sourcePreparationReport.artifacts.nodeAssets.find((asset) => normalizeNodeId(asset.nodeId) === normalizedNodeId);
  if (!nodeAsset || nodeAsset.status !== 'exported') {
    throw new Error(`Missing exported node asset for ${nodeId}.`);
  }

  return {
    schemaVersion: 'source-adapters.figma-source.v0',
    capturedAt: sourceMetadata.capturedAt ?? sourcePreparationReport.generatedAt,
    sourceMode: sourceMetadata.sourceMode ?? 'figma-api',
    source: {
      id: `${definition.experimentId}:${normalizedNodeId}`,
      type: 'figma-api',
    },
    figma: {
      fileKey: definition.source.fileKey,
      nodeId: normalizedNodeId,
      sourceUrl: definition.source.figmaUrl,
      version: sourceMetadata.figma?.version,
      renderScale: sourceMetadata.figma?.renderScale,
    },
    artifacts: {
      nodeTree: {
        path: sourcePreparationReport.artifacts.nodeTreePath,
        sizeBytes: sourceMetadata.artifacts.nodeTree.sizeBytes,
        sha256: sourceMetadata.artifacts.nodeTree.sha256,
      },
      pngBaseline: {
        path: nodeAsset.path ?? nodeAsset.locator,
        sizeBytes: nodeAsset.sizeBytes,
        sha256: nodeAsset.sha256,
      },
      nodeAssets: [nodeAsset],
    },
    warnings: sourceMetadata.warnings ?? [],
    metadataPath: sourcePreparationReport.artifacts.sourceMetadataPath,
  };
}

function createDesignSystemEvidence({ definition, sourcePreparationReport, nodeTree, pageReports }) {
  const allNodes = Object.values(nodeTree.nodes ?? {}).flatMap((entry) => flattenNode(entry.document).map((node) => ({
    ...node,
    rootId: entry.document?.id,
  })));
  const sourceFrameIds = new Set(Object.values(definition.designSystemEvidence.sourceFrames).map((frame) => normalizeNodeId(frame.nodeId)));
  const designSystemNodes = allNodes.filter((node) => sourceFrameIds.has(normalizeNodeId(node.rootId ?? '')));
  const pageNodes = allNodes.filter((node) => !sourceFrameIds.has(normalizeNodeId(node.rootId ?? '')));
  const colorTokens = collectColorEvidence(allNodes);
  const typographyTokens = collectTypographyEvidence(allNodes);
  const spacingTokens = collectSpacingEvidence(allNodes);
  const componentGroups = collectComponentEvidence(allNodes);
  const pageTemplates = collectPageTemplateEvidence(definition, nodeTree);
  const findings = createUnclassifiedFindings({
    definition,
    colorTokens,
    typographyTokens,
    spacingTokens,
    componentGroups,
    pageTemplates,
  });

  return {
    tokens: {
      schemaVersion: 'experiment-03.design-system-tokens-evidence.v0',
      generatedAt,
      runId,
      experimentId: definition.experimentId,
      status: 'partial-with-unclassified',
      sourceFrames: definition.designSystemEvidence.sourceFrames,
      coverage: {
        sourceNodeCount: allNodes.length,
        designSystemNodeCount: designSystemNodes.length,
        pageNodeCount: pageNodes.length,
        colorTokenCandidateCount: colorTokens.length,
        typographyTokenCandidateCount: typographyTokens.length,
        spacingTokenCandidateCount: spacingTokens.length,
      },
      colorTokenCandidates: colorTokens,
      typographyTokenCandidates: typographyTokens,
      spacingTokenCandidates: spacingTokens,
      unclassifiedFindings: findings.filter((finding) => finding.evidenceReport === 'tokens'),
      blockers: [],
      allowedClaims: sourceConsumptionAllowedClaims(),
      forbiddenClaims: sourceConsumptionForbiddenClaims(),
    },
    components: {
      schemaVersion: 'experiment-03.design-system-components-evidence.v0',
      generatedAt,
      runId,
      experimentId: definition.experimentId,
      status: 'partial-with-unclassified',
      sourceFrames: definition.designSystemEvidence.sourceFrames,
      componentCandidates: componentGroups,
      sharedAssets: sourcePreparationReport.artifacts.nodeAssets.map((asset) => ({
        nodeId: asset.nodeId,
        source: asset.source?.nodeId === definition.source.nodeId ? 'primary-root-render' : asset.source?.nodeId ? 'selected-node-render' : 'unknown',
        status: asset.status,
        path: asset.path ?? asset.locator ?? null,
        renderedOutputPath: asset.path ?? asset.locator ?? null,
        reuseCount: pageReports.filter((page) => page.viewportTargets.some((target) => normalizeNodeId(target.figmaNodeId) === normalizeNodeId(asset.nodeId))).length,
      })),
      navigationPatterns: componentGroups.filter((group) => /nav|header|footer/i.test(group.name)),
      unclassifiedFindings: findings.filter((finding) => finding.evidenceReport === 'components'),
      blockers: [],
      allowedClaims: sourceConsumptionAllowedClaims(),
      forbiddenClaims: sourceConsumptionForbiddenClaims(),
    },
    pageTemplates: {
      schemaVersion: 'experiment-03.design-system-page-templates-evidence.v0',
      generatedAt,
      runId,
      experimentId: definition.experimentId,
      status: 'partial-with-unclassified',
      pageTemplates,
      unclassifiedFindings: findings.filter((finding) => finding.evidenceReport === 'pageTemplates'),
      blockers: [],
      allowedClaims: sourceConsumptionAllowedClaims(),
      forbiddenClaims: sourceConsumptionForbiddenClaims(),
    },
    reuseAudit: {
      schemaVersion: 'experiment-03.design-system-reuse-audit.v0',
      generatedAt,
      runId,
      experimentId: definition.experimentId,
      status: 'partial-with-unclassified',
      routeCoverage: pageReports.map((page) => ({
        pageId: page.pageId,
        route: page.route,
        status: page.status,
        viewportCount: page.viewportTargets.length,
        designIrPaths: page.viewportTargets.map((target) => target.path).filter(Boolean),
      })),
      repeatedComponentCandidates: componentGroups.filter((group) => group.reuseCount > 1),
      repeatedSectionCandidates: pageTemplates.flatMap((template) => template.sectionStack.map((section) => section.normalizedName))
        .reduce((groups, name) => {
          const group = groups.find((candidate) => candidate.normalizedName === name);
          if (group) {
            group.reuseCount += 1;
          } else {
            groups.push({ normalizedName: name, reuseCount: 1 });
          }
          return groups;
        }, [])
        .filter((group) => group.reuseCount > 1),
      unclassifiedFindings: findings.filter((finding) => finding.evidenceReport === 'reuseAudit'),
      blockers: [],
      allowedClaims: sourceConsumptionAllowedClaims(),
      forbiddenClaims: sourceConsumptionForbiddenClaims(),
    },
    unclassifiedFindings: {
      schemaVersion: 'experiment-03.design-system-unclassified-findings.v0',
      generatedAt,
      runId,
      experimentId: definition.experimentId,
      status: findings.length > 0 ? 'unclassified-findings-recorded' : 'blocked-no-unclassified-findings',
      findings,
      blockers: findings.length > 0 ? [] : ['Expected explicit unclassified findings for incomplete source-consumption inference.'],
      allowedClaims: sourceConsumptionAllowedClaims(),
      forbiddenClaims: sourceConsumptionForbiddenClaims(),
    },
  };
}

async function writeDesignSystemReports(definition, evidence) {
  const reports = definition.designSystemEvidence.requiredReports;
  await writeJson(path.resolve(repoRoot, reports.tokens), evidence.tokens);
  await writeJson(path.resolve(repoRoot, reports.components), evidence.components);
  await writeJson(path.resolve(repoRoot, reports.pageTemplates), evidence.pageTemplates);
  await writeJson(path.resolve(repoRoot, reports.reuseAudit), evidence.reuseAudit);
  await writeJson(path.resolve(repoRoot, reports.unclassifiedFindings), evidence.unclassifiedFindings);
}

function flattenNode(node) {
  if (!node || typeof node !== 'object') {
    return [];
  }
  return [node, ...(node.children ?? []).flatMap(flattenNode)];
}

function collectColorEvidence(nodes) {
  const usage = new Map();
  for (const node of nodes) {
    for (const color of extractNodeColors(node)) {
      const key = color.hex;
      const existing = usage.get(key) ?? { value: color.hex, alpha: color.alpha, usageCount: 0, exampleNodeIds: [] };
      existing.usageCount += 1;
      if (existing.exampleNodeIds.length < 8 && node.id) existing.exampleNodeIds.push(node.id);
      usage.set(key, existing);
    }
  }
  return [...usage.values()].sort((a, b) => b.usageCount - a.usageCount).slice(0, 40);
}

function collectTypographyEvidence(nodes) {
  const usage = new Map();
  for (const node of nodes) {
    if (node.type !== 'TEXT' || !node.style) continue;
    const style = node.style;
    const key = [style.fontFamily, style.fontSize, style.lineHeightPx ?? style.lineHeight, style.fontWeight].join('|');
    const existing = usage.get(key) ?? {
      fontFamily: style.fontFamily ?? 'unclassified',
      fontSize: style.fontSize ?? null,
      lineHeight: style.lineHeightPx ?? style.lineHeight ?? null,
      fontWeight: style.fontWeight ?? null,
      usageCount: 0,
      exampleNodeIds: [],
    };
    existing.usageCount += 1;
    if (existing.exampleNodeIds.length < 8 && node.id) existing.exampleNodeIds.push(node.id);
    usage.set(key, existing);
  }
  return [...usage.values()].sort((a, b) => b.usageCount - a.usageCount).slice(0, 40);
}

function collectSpacingEvidence(nodes) {
  const values = new Map();
  for (const node of nodes) {
    for (const field of ['itemSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']) {
      if (typeof node[field] !== 'number') continue;
      const key = String(node[field]);
      const existing = values.get(key) ?? { value: node[field], usageCount: 0, fields: {}, exampleNodeIds: [] };
      existing.usageCount += 1;
      existing.fields[field] = (existing.fields[field] ?? 0) + 1;
      if (existing.exampleNodeIds.length < 8 && node.id) existing.exampleNodeIds.push(node.id);
      values.set(key, existing);
    }
  }
  return [...values.values()].sort((a, b) => a.value - b.value).slice(0, 40);
}

function collectComponentEvidence(nodes) {
  const groups = new Map();
  for (const node of nodes) {
    if (!['INSTANCE', 'COMPONENT', 'COMPONENT_SET'].includes(node.type)) continue;
    const key = node.componentId ?? normalizeComponentName(node.name ?? node.id ?? 'unknown-component');
    const existing = groups.get(key) ?? {
      id: key,
      name: node.name ?? key,
      type: node.type,
      reuseCount: 0,
      sourceNodeIds: [],
      variantSignatures: [],
    };
    existing.reuseCount += 1;
    if (node.id) existing.sourceNodeIds.push(node.id);
    const variantSignature = stableStringify(node.componentProperties ?? {});
    if (variantSignature !== '{}' && existing.variantSignatures.length < 8) {
      existing.variantSignatures.push(variantSignature);
    }
    groups.set(key, existing);
  }
  return [...groups.values()].sort((a, b) => b.reuseCount - a.reuseCount).slice(0, 80);
}

function collectPageTemplateEvidence(definition, nodeTree) {
  return definition.challengeFocus.expectedPages.map((page) => {
    const documentNode = nodeTree.nodes?.[normalizeNodeId(page.figmaNodeId)]?.document;
    const sectionStack = (documentNode?.children ?? []).map((child, index) => ({
      index,
      nodeId: child.id,
      name: child.name ?? `section-${index + 1}`,
      normalizedName: normalizeComponentName(child.name ?? `section-${index + 1}`),
      type: child.type,
      bounds: child.absoluteBoundingBox ?? null,
    }));
    return {
      templateName: `${page.id}-source-stack`,
      pageIds: [page.id],
      route: page.route,
      sourceNodeId: page.figmaNodeId,
      status: sectionStack.length > 0 ? 'source-stack-detected' : 'unclassified-empty-stack',
      sectionStack,
      componentSlots: sectionStack.map((section) => ({
        slot: section.normalizedName,
        sourceNodeId: section.nodeId,
        classification: 'unclassified-source-section',
      })),
    };
  });
}

function createUnclassifiedFindings({ definition, colorTokens, typographyTokens, spacingTokens, componentGroups, pageTemplates }) {
  const findings = [
    {
      id: 'semantic-token-naming-unclassified',
      evidenceReport: 'tokens',
      category: 'token-semantics',
      severity: 'expected-limitation',
      reason: 'Provider node data exposes raw color, typography, and spacing candidates, but this source-consumption slice does not prove semantic token names or alias hierarchy.',
      evidence: {
        colorTokenCandidateCount: colorTokens.length,
        typographyTokenCandidateCount: typographyTokens.length,
        spacingTokenCandidateCount: spacingTokens.length,
      },
    },
    {
      id: 'component-identity-unclassified',
      evidenceReport: 'components',
      category: 'component-identity',
      severity: 'expected-limitation',
      reason: 'Component and instance candidates are grouped from source metadata, but canonical reusable component boundaries are not proven without deeper Design System inference.',
      evidence: {
        componentCandidateCount: componentGroups.length,
      },
    },
    {
      id: 'page-template-semantics-unclassified',
      evidenceReport: 'pageTemplates',
      category: 'page-template-semantics',
      severity: 'expected-limitation',
      reason: 'Per-page source stacks are recorded from Figma frame children, but section roles and component slots remain candidate classifications only.',
      evidence: {
        pageTemplateCount: pageTemplates.length,
        expectedPageCount: definition.challengeFocus.expectedPages.length,
      },
    },
    {
      id: 'cross-page-reuse-semantics-unclassified',
      evidenceReport: 'reuseAudit',
      category: 'reuse-semantics',
      severity: 'expected-limitation',
      reason: 'Repeated source names and component IDs can be counted, but this change does not prove implementation-level reuse or generated component architecture.',
      evidence: {
        repeatedComponentCandidateCount: componentGroups.filter((group) => group.reuseCount > 1).length,
      },
    },
    {
      id: 'responsive-intent-unclassified',
      evidenceReport: 'reuseAudit',
      category: 'responsive-intent',
      severity: 'expected-limitation',
      reason: 'Desktop and mobile frames are paired per route, but breakpoint transformation rules and tablet behavior remain unproven until generation and browser evidence exist.',
      evidence: {
        visualTargetCount: definition.visualAcceptance.targets.length,
        viewportTargetCount: definition.visualAcceptance.targets.reduce((sum, target) => sum + target.viewportTargets.length, 0),
      },
    },
  ];
  return findings;
}

function extractNodeColors(node) {
  return [...(node.fills ?? []), ...(node.strokes ?? [])]
    .filter((paint) => paint && paint.type === 'SOLID' && paint.visible !== false && paint.color)
    .map((paint) => ({
      hex: rgbaToHex(paint.color),
      alpha: paint.color.a ?? paint.opacity ?? 1,
    }));
}

function rgbaToHex(color) {
  const channel = (value) => Math.round(Math.max(0, Math.min(1, value ?? 0)) * 255).toString(16).padStart(2, '0');
  return `#${channel(color.r)}${channel(color.g)}${channel(color.b)}`;
}

function normalizeComponentName(name) {
  return String(name).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'unclassified';
}

function stableStringify(value) {
  if (!value || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
}

function createBlockedSourceConsumptionReport({ definition, contract, validation }) {
  return {
    schemaVersion: 'experiment-03.design-ir-source-consumption-report.v0',
    generatedAt,
    runId,
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    mode: 'consume-source',
    status: 'design-ir-source-consumption-blocked',
    paths: {
      definitionPath: relativePath(definitionPath),
      sourcePreparationReportPath: relativePath(sourcePreparationReportPath),
      designIrArtifactRoot: relativePath(designIrArtifactRoot),
    },
    contract: contract.summary,
    validation,
    blockers: validation.blockers,
    allowedClaims: sourceConsumptionAllowedClaims(),
    forbiddenClaims: sourceConsumptionForbiddenClaims(),
  };
}

async function readOptionalJson(filePath) {
  try {
    return JSON.parse(await readFile(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function sourceConsumptionAllowedClaims() {
  return [
    'Experiment 03 source-consumption workflow exists.',
    'Experiment 03 Design IR/source-consumption evidence exists only when the source-consumption report status is design-ir-source-consumed.',
    'Design System evidence reports record provider-backed candidates and unclassified findings.',
  ];
}

function sourceConsumptionForbiddenClaims() {
  return [
    'Experiment 03 generated pages exist or are visually accurate.',
    'Experiment 03 visual diff passed.',
    'Experiment 03 accepted baselines were created or replaced.',
    'Design System extraction is complete.',
    'Any generator capability improved, reached stable mismatch reduction, or was promoted.',
  ];
}

function collectMissingFields(value, prefix = '') {
  const missing = [];
  if (typeof value === 'string' && (value.startsWith('TODO_USER_PROVIDED') || value === 'placeholder-unverified' || value === 'candidate-unverified')) {
    return [prefix || '<root>'];
  }
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) {
      missing.push(...collectMissingFields(value[index], `${prefix}[${index}]`));
    }
    return missing;
  }
  if (value && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      missing.push(...collectMissingFields(nested, prefix ? `${prefix}.${key}` : key));
    }
  }
  return missing;
}

function requiredArray(value, label) {
  if (!Array.isArray(value)) {
    throw new Error(`${label} must be an array.`);
  }
  return value;
}

function sourceExecutionMode() {
  return providerRefresh ? 'provider-refresh' : reuseSource ? 'reuse' : 'status';
}

function createProviderRefreshCommand() {
  return 'EXPERIMENT_03_RUN_ID=exp03-provider-source-user npm run workflow:experiment-03:provider-refresh';
}

function allowedClaims() {
  return [
    'Experiment 03 source-preparation workflow exists.',
    'Experiment 03 source artifacts are prepared or validated only when this report status is source-prepared.',
    'Prepared source artifacts are provider-backed source evidence, not accepted generated-output baselines.',
  ];
}

function forbiddenClaims() {
  return [
    'Experiment 03 generated output exists or is visually accurate.',
    'Experiment 03 visual diff passed.',
    'Experiment 03 accepted baselines were created or replaced.',
    'Design System extraction is complete.',
    'Any generator capability improved, reached stable mismatch reduction, or was promoted.',
  ];
}

function writeOutput(partial) {
  console.log(JSON.stringify({
    schemaVersion: 'delivery-runner.experiment-03-source-preparation-output.v0',
    experimentId: definition.experimentId ?? 'experiment-03-synkra-design-system-multipage',
    requirementId: definition.requirementId ?? 'REQ-EXP03-SYNKRA',
    runId,
    generatedAt,
    readyForReview: false,
    definitionPath: relativePath(definitionPath),
    ...partial,
  }, null, 2));
}

async function writeJson(outputPath, value) {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

async function sha256File(filePath) {
  const content = await readFile(filePath);
  return createHash('sha256').update(content).digest('hex');
}

function relativePath(filePath) {
  return path.relative(repoRoot, path.resolve(filePath)).split(path.sep).join('/');
}

function normalizeNodeId(nodeId) {
  return String(nodeId).replace(/^(\d+)-(\d+)$/, '$1:$2');
}

function redactSecret(message, secret) {
  return secret ? message.split(secret).join('[REDACTED]') : message;
}
