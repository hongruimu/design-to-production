import { createHash } from 'node:crypto';
import { access, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experimentRoot = path.join(repoRoot, 'examples/experiment-03-synkra');
const definitionPath = process.env.EXPERIMENT_03_DEFINITION_PATH || path.join(experimentRoot, 'experiment.json');
const providerRefresh = process.argv.includes('--provider-refresh');
const reuseSource = process.argv.includes('--reuse-source');
const prepareSourceOnly = process.argv.includes('--prepare-source-only');
const generatedAt = new Date().toISOString();
const runId = process.env.EXPERIMENT_03_RUN_ID?.trim() || `experiment-03-${generatedAt.replace(/[:.]/g, '-')}`;
const sourcePreparationChangeId = 'experiment-03-provider-source-preparation';
const sourcePreparationReportPath = path.join(experimentRoot, 'artifacts', 'source-preparation-report.json');

if (providerRefresh && reuseSource) {
  throw new Error('--provider-refresh and --reuse-source are mutually exclusive.');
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
