import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import {
  createExperiment01VisualRefinementWorkflowOutput,
  createExperimentCachedSourcePreparationOutput,
  createExperimentProviderRefreshPreparationOutput,
  createWorkflowRunId,
  prepareAcceptedExperimentCachedSource,
  prepareExperimentProviderRefresh,
  runExperimentCachedSourceWorkflow,
  runExperimentProviderRefreshWorkflow,
  runLocalDeliveryWorkflow,
  writeExperimentCachedSourceResult,
  writeExperimentProviderRefreshResult,
  writeExperiment01VisualRefinementLoopEvaluation,
} from './packages/delivery-runner/src/index.ts';
import {
  collectExperimentProviderSourceCandidateFiles,
} from './packages/delivery-runner/src/experiment-provider-source-artifacts.ts';

const repo = path.dirname(fileURLToPath(import.meta.url));
const experimentRoot = path.join(repo, 'examples/experiment-01-cruip-simple-light');
const reuseSource = process.argv.includes('--reuse-source');
const providerRefresh = process.argv.includes('--provider-refresh');
const prepareSourceOnly = process.argv.includes('--prepare-source-only');
const runId = createWorkflowRunId(process.env.EXPERIMENT_01_RUN_ID);
const accessToken = process.env.FIGMA_ACCESS_TOKEN?.trim() || '';
const projectGenerationProfile = process.env.EXPERIMENT_01_PROJECT_GENERATION_PROFILE?.trim()
  || process.env.EXPERIMENT_PROJECT_GENERATION_PROFILE?.trim()
  || undefined;

if (reuseSource && providerRefresh) {
  throw new Error('--reuse-source and --provider-refresh are mutually exclusive.');
}

const cachedSource = reuseSource
  ? await prepareAcceptedExperimentCachedSource({
      workspaceRoot: repo,
      experimentId: 'experiment-01-cruip-simple-light',
      runId,
      candidateRoot: process.env.EXPERIMENT_01_CANDIDATE_ROOT,
    })
  : null;
const providerRefreshRun = providerRefresh
  ? prepareExperimentProviderRefresh({
      workspaceRoot: repo,
      experimentId: 'experiment-01-cruip-simple-light',
      accessToken,
      runId,
      candidateRoot: process.env.EXPERIMENT_01_CANDIDATE_ROOT,
    })
  : null;
const candidateRun = cachedSource ?? providerRefreshRun;

if (prepareSourceOnly) {
  if (cachedSource) {
    console.log(JSON.stringify(createExperimentCachedSourcePreparationOutput(cachedSource), null, 2));
    process.exit(0);
  }
  if (providerRefreshRun) {
    console.log(JSON.stringify(createExperimentProviderRefreshPreparationOutput(providerRefreshRun), null, 2));
    process.exit(0);
  }

  throw new Error('--prepare-source-only requires --reuse-source or --provider-refresh.');
}

const artifacts = candidateRun?.artifactRoot ?? path.join(experimentRoot, 'artifacts');
const fallbackSourceRoot = path.join(repo, 'artifacts/experiment-01-cruip-simple-light/source');
const sourceFontRoot = candidateRun
  ? path.join(experimentRoot, 'evidence/accepted/source/fonts')
  : path.join(experimentRoot, 'source/fonts');
const generatedProject = candidateRun?.generatedProjectRoot
  ?? path.join(experimentRoot, 'generated/cruip-simple-light');
const existingIrPath = candidateRun
  ? path.join(experimentRoot, 'evidence/accepted/reports/design-ir.json')
  : path.join(artifacts, 'design-ir.json');
const existingIr = JSON.parse(await readFile(existingIrPath, 'utf8'));
const figmaUrl = 'https://www.figma.com/design/Z2fXVaBu6OD7YBXa2LXhPW/Simple-Light--Community-?node-id=201-2&t=m9lY5LzuBTCHF8Q0-1';
const exportNodeIds = [
  '201:282',
  '201:305',
  '201:306',
  '201:310',
  '201:311',
  '201:8',
  '201:61',
  '201:71',
  '201:256',
  '201:295',
  '201:316',
  '201:329',
  '201:498',
  '201:483',
];
const fontAssets = [
  {
    family: 'Inter Tight',
    weight: 700,
    style: 'normal',
    format: 'woff2',
    sourcePath: path.join(sourceFontRoot, 'InterTight-Bold.woff2'),
  },
];
const visualRefinementLoopOutputPath = candidateRun
  ? path.join(artifacts, 'visual-refinement-loop', 'evaluation.json')
  : process.env.VISUAL_REFINEMENT_LOOP_OUTPUT_PATH?.trim()
    || path.join(artifacts, 'visual-refinement-loop', 'evaluation.json');

const source = cachedSource?.source ?? (accessToken
  ? {
      mode: 'figma-api',
      sourceId: 'cruip-simple-light',
      figmaUrl,
      includeSvg: true,
      exportNodeIds,
      accessToken,
    }
  : {
      mode: 'manual-fallback',
      sourceId: 'cruip-simple-light',
      nodeTreePath: path.join(experimentRoot, 'source/Cruip Simple Light.frame.json'),
      baselineImagePath: path.join(fallbackSourceRoot, 'figma-frame.png'),
      svgPath: path.join(fallbackSourceRoot, 'figma-frame.svg'),
      fileKey: 'Z2fXVaBu6OD7YBXa2LXhPW',
      nodeId: '201:2',
      figmaUrl,
    });

const workflowInput = {
  requirementId: 'REQ-EXP01-CRUIP',
  changeId: 'experiment-01-cruip-simple-light',
  runId,
  generatedAt: new Date().toISOString(),
  artifactRoot: artifacts,
  source,
  design: {
    outputPath: path.join(artifacts, 'design-ir.json'),
    fromSourceNodeTree: true,
    fontAssets,
    page: existingIr.page,
    sections: existingIr.sections,
    tokens: existingIr.tokens,
  },
  project: {
    name: 'cruip-simple-light',
    outputDirectory: generatedProject,
    generationProfile: projectGenerationProfile,
  },
  environment: {
    reportPath: path.join(artifacts, 'environment-report.json'),
    previewUrl: 'http://127.0.0.1:3101/',
  },
  verification: {
    routePath: '/',
    screenshotPath: path.join(artifacts, 'screenshots/home-workflow.png'),
    diffPath: path.join(artifacts, 'diff/home-workflow.png'),
    reportPath: path.join(artifacts, 'verification-report.json'),
    maxMismatchRatio: 0.01,
  },
  deployment: {
    provider: 'self-hosted-preview',
    expectedUrl: 'http://127.0.0.1:3101/',
    manifestPath: path.join(artifacts, 'deploy-dry-run.json'),
  },
  deliveryReportPath: path.join(artifacts, 'delivery-report.json'),
  stages: {
    runBuild: async (stage) => {
      await run('npm', ['install'], { cwd: stage.cwd });
      await run('npm', ['run', 'build'], { cwd: stage.cwd });
      return { status: 'passed', logPath: stage.logPath };
    },
    captureScreenshot: async (stage) => {
      const server = spawn(
        'npm',
        ['run', 'dev', '--', '-H', '127.0.0.1', '-p', '3101'],
        { cwd: generatedProject, stdio: 'inherit' }
      );

      try {
        await waitFor(stage.url, 90000);
        await captureScreenshot(generatedProject, stage.url, stage.outputPath, stage.viewport);
        return { status: 'captured', path: stage.outputPath };
      } finally {
        await terminate(server);
      }
    },
  },
};
const result = cachedSource
  ? await runExperimentCachedSourceWorkflow({
      prepared: cachedSource,
      workflowInput,
      additionalOutputPaths: [{
        label: 'visual refinement evaluation path',
        path: visualRefinementLoopOutputPath,
      }],
      execute: runLocalDeliveryWorkflow,
    })
  : providerRefreshRun
    ? await runExperimentProviderRefreshWorkflow({
        prepared: providerRefreshRun,
        workflowInput,
        additionalOutputPaths: [{
          label: 'visual refinement evaluation path',
          path: visualRefinementLoopOutputPath,
        }],
        execute: runLocalDeliveryWorkflow,
      })
  : await runLocalDeliveryWorkflow(workflowInput);

const visualRefinementLoopEvaluation = await writeExperiment01VisualRefinementLoopEvaluation({
  outputPath: visualRefinementLoopOutputPath,
  deliveryReport: result.deliveryReport,
  artifacts: {
    sourceMetadataPath: result.paths.sourceMetadata,
    designIrPath: result.paths.designIr,
    generatedProjectPath: result.paths.generatedProject,
    environmentReportPath: result.paths.environmentReport,
    screenshotPath: result.paths.screenshot ?? undefined,
    diffPath: result.paths.visualDiff ?? undefined,
    verificationReportPath: result.paths.verificationReport,
    deliveryReportPath: result.paths.deliveryReport,
    deployDryRunPath: result.paths.deploymentManifest,
  },
  viewport: {
    width: result.designIr.page.width,
    height: result.designIr.page.height,
  },
  evidenceGeneratedAt: result.deliveryReport.generatedAt,
  sourceWarnings: result.sourceArtifacts.metadata.warnings,
  providerExportFailures: result.sourceArtifacts.metadata.artifacts.nodeAssets
    ?.filter((asset) => asset.status === 'failed')
    .map((asset) => asset.nodeId) ?? [],
});

const workflowOutput = createExperiment01VisualRefinementWorkflowOutput({
  status: result.status,
  readyForReview: result.deliveryReport.summary.readyForReview,
  blockers: result.deliveryReport.summary.blockers,
  paths: result.paths,
  visualRefinementLoopEvaluation,
});
const providerSourceFiles = providerRefreshRun
  ? await collectExperimentProviderSourceCandidateFiles({
      workspaceRoot: repo,
      candidateRoot: providerRefreshRun.candidateRoot,
      metadataPath: result.paths.sourceMetadata,
    })
  : null;
const candidateResultInput = candidateRun
  ? {
      workspaceRoot: repo,
      candidateRoot: candidateRun.candidateRoot,
      acceptedManifestPath: candidateRun.acceptedManifestPath,
      runId: result.runId,
      generatedAt: result.deliveryReport.generatedAt,
      generatedSourceRoot: result.paths.generatedProject,
      reports: {
        deliveryReportPath: result.paths.deliveryReport,
        verificationReportPath: result.paths.verificationReport,
        environmentReportPath: result.paths.environmentReport,
        evaluationReportPath: visualRefinementLoopOutputPath,
      },
      files: [
        ...(providerSourceFiles ?? [
          { id: 'source-metadata-json', role: 'source-metadata', path: result.paths.sourceMetadata },
        ]),
        { id: 'reports-design-ir-json', role: 'design-ir', path: result.paths.designIr },
        { id: 'reports-environment-report-json', role: 'environment-report', path: result.paths.environmentReport },
        ...(result.paths.screenshot
          ? [{ id: 'visual-home-png', role: 'screenshot', path: result.paths.screenshot }]
          : []),
        ...(result.paths.visualDiff
          ? [{ id: 'visual-home-diff-png', role: 'visual-diff', path: result.paths.visualDiff }]
          : []),
        { id: 'reports-verification-report-json', role: 'verification-report', path: result.paths.verificationReport },
        { id: 'reports-deploy-dry-run-json', role: 'deployment-report', path: result.paths.deploymentManifest },
        { id: 'reports-delivery-report-json', role: 'delivery-report', path: result.paths.deliveryReport },
        { id: 'reports-evaluation-json', role: 'evaluation-report', path: visualRefinementLoopOutputPath },
      ],
    }
  : null;
const candidateResult = cachedSource && candidateResultInput
  ? await writeExperimentCachedSourceResult(candidateResultInput)
  : providerRefreshRun && candidateResultInput
    ? await writeExperimentProviderRefreshResult(candidateResultInput)
  : null;

console.log(JSON.stringify({
  ...workflowOutput,
  ...(candidateRun
    ? {
        operation: candidateRun.operation,
        ...(cachedSource ? { acceptedRunId: cachedSource.acceptedRunId } : {}),
        candidateRoot: candidateRun.candidateRoot,
        candidateGateStatus: candidateResult.evaluation.status,
        candidateFailedPhase: candidateResult.evaluation.failedPhase,
        candidateRunManifestPath: candidateResult.runManifestPath,
        baselineComparisonPath: candidateResult.comparisonReportPath,
      }
    : {}),
}, null, 2));

if (result.status !== 'passed' || candidateResult?.evaluation.status === 'failed') {
  process.exitCode = 1;
}

async function run(command, args, options) {
  await new Promise((resolve, reject) => {
    const child = spawn(command, args, { ...options, stdio: 'inherit' });
    child.on('exit', (code) => {
      code === 0 ? resolve() : reject(new Error(`${command} ${args.join(' ')} exited ${code}`));
    });
    child.on('error', reject);
  });
}

async function terminate(child) {
  if (child.exitCode !== null || child.signalCode !== null) {
    return;
  }

  const closed = new Promise((resolve) => {
    child.once('close', resolve);
  });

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

async function waitFor(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // server not ready yet
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  throw new Error(`Timed out waiting for ${url}`);
}

async function captureScreenshot(cwd, url, outputPath, viewport) {
  const code = `
    import { chromium } from 'playwright';
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: JSON.parse(process.env.PREVIEW_VIEWPORT) });
    await page.goto(process.env.PREVIEW_URL, { waitUntil: 'networkidle' });
    await page.screenshot({ path: process.env.SCREENSHOT_PATH, fullPage: false });
    await browser.close();
  `;

  await run(process.execPath, ['--input-type=module', '-e', code], {
    cwd,
    env: {
      ...process.env,
      PREVIEW_URL: url,
      SCREENSHOT_PATH: outputPath,
      PREVIEW_VIEWPORT: JSON.stringify(viewport),
    },
  });
}
