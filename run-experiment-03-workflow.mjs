import { createHash } from 'node:crypto';
import { access, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import { createDesignIrFromFigmaNodeTree } from './packages/design-understanding/src/index.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experimentRoot = path.join(repoRoot, 'examples/experiment-03-synkra');
const definitionPath = process.env.EXPERIMENT_03_DEFINITION_PATH || path.join(experimentRoot, 'experiment.json');
const providerRefresh = process.argv.includes('--provider-refresh');
const reuseSource = process.argv.includes('--reuse-source');
const prepareSourceOnly = process.argv.includes('--prepare-source-only');
const consumeSource = process.argv.includes('--consume-source');
const generatedAt = new Date().toISOString();
const runId = process.env.EXPERIMENT_03_RUN_ID?.trim() || `experiment-03-${generatedAt.replace(/[:.]/g, '-')}`;
const sourcePreparationChangeId = 'experiment-03-provider-source-preparation';
const sourcePreparationReportPath = path.join(experimentRoot, 'artifacts', 'source-preparation-report.json');
const designIrArtifactRoot = path.join(experimentRoot, 'artifacts', 'design-ir');

if ([providerRefresh, reuseSource, consumeSource].filter(Boolean).length > 1) {
  throw new Error('--provider-refresh, --reuse-source, and --consume-source are mutually exclusive.');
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
