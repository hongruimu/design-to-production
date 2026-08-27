import { execFile, spawn } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import {
  createExperiment02ResponsivePlan,
  createExperiment02ResponsiveReport,
  createExperiment02GeneralizationWorkflowInput,
  runExperiment02GeneralizationPreflight,
  runLocalDeliveryWorkflow,
  readExperiment02BaselineRenderScale,
  writeExperiment02PostRunEvaluation,
  writeExperiment02GeneralizationSummaries,
  writeExperiment02ResponsiveReport,
} from './packages/delivery-runner/src/index.ts';

const execFileAsync = promisify(execFile);

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const experimentRoot = path.join(repoRoot, 'examples/experiment-02-generalization-challenge');
const definitionPath = process.env.EXPERIMENT_02_DEFINITION_PATH || path.join(experimentRoot, 'experiment.json');
const artifactRoot = process.env.EXPERIMENT_02_ARTIFACT_ROOT || path.join(experimentRoot, 'artifacts');
const evaluationPath = process.env.EXPERIMENT_02_EVALUATION_PATH
  || path.join(artifactRoot, 'generalization', 'evaluation.json');
const previewUrl = process.env.EXPERIMENT_02_PREVIEW_URL || 'http://127.0.0.1:3202/';
const previewPort = new URL(previewUrl).port || '3202';
const generatedAt = new Date().toISOString();
const accessToken = process.env.FIGMA_ACCESS_TOKEN?.trim() || '';

const preflight = await runExperiment02GeneralizationPreflight({
  definitionPath,
  evaluationPath,
  repoRoot,
  accessToken,
  generatedAt,
});

if (preflight.status !== 'ready') {
  console.log(JSON.stringify(preflight, null, 2));
  process.exitCode = 1;
} else {
  const workflowInput = await createExperiment02GeneralizationWorkflowInput({
    definitionPath,
    repoRoot,
    accessToken,
    generatedAt,
    previewUrl,
  });
  const responsivePlan = await createExperiment02ResponsivePlan({ definitionPath, repoRoot });
  let responsiveReport = null;

  const result = await runLocalDeliveryWorkflow({
    ...workflowInput,
    stages: {
      runBuild: async (stage) => {
        await run('npm', ['install'], { cwd: stage.cwd });
        await run('npm', ['install', 'playwright', '--save-dev'], { cwd: stage.cwd });
        await run('npm', ['run', 'build'], { cwd: stage.cwd });
        return { status: 'passed', logPath: stage.logPath };
      },
      captureScreenshot: async (stage) => {
        const server = spawn(
          'npm',
          ['run', 'dev', '--', '-H', '127.0.0.1', '-p', previewPort],
          { cwd: workflowInput.project.outputDirectory, stdio: 'inherit' }
        );

        try {
          await waitFor(stage.url, 90000);
          const baselineRenderScale = await readExperiment02BaselineRenderScale(
            path.join(workflowInput.artifactRoot, workflowInput.changeId, 'source', 'metadata.json')
          );
          const responsiveTargets = responsivePlan.targets.map((target) => target.role === 'primary-visual-baseline'
            ? {
                ...target,
                width: stage.viewport.width,
                height: stage.viewport.height,
                screenshotPath: stage.outputPath,
                deviceScaleFactor: baselineRenderScale,
              }
            : { ...target, deviceScaleFactor: 1 });
          const observations = await captureResponsiveScreenshots(
            workflowInput.project.outputDirectory,
            stage.url,
            responsiveTargets
          );
          responsiveReport = createExperiment02ResponsiveReport({
            experimentId: preflight.experimentId,
            generatedAt,
            targets: observations,
          });
          await writeExperiment02ResponsiveReport(responsivePlan.reportPath, responsiveReport);

          const primary = observations.find((target) => target.role === 'primary-visual-baseline');
          if (!primary || primary.renderStatus !== 'captured') {
            throw new Error(primary?.error || 'Primary desktop screenshot was not captured');
          }

          return { status: 'captured', path: stage.outputPath };
        } finally {
          await terminate(server);
        }
      },
    },
  });

  const responsiveBlockers = responsiveReport?.blockers ?? ['Responsive evidence report was not produced.'];
  const status = result.status === 'passed' && responsiveReport?.status === 'passed' ? 'passed' : 'blocked';
  const evaluation = await writeExperiment02PostRunEvaluation({
    definitionPath,
    evaluationPath,
    repoRoot,
    deliveryReport: result.deliveryReport,
    responsiveReport: responsiveReport ?? undefined,
    generatedAt,
  });
  const generalizationSummaries = await writeExperiment02GeneralizationSummaries({
    repoRoot,
    artifactRoot,
    generatedAt,
    evaluation,
    deliveryReport: result.deliveryReport,
  });

  console.log(JSON.stringify({
    schemaVersion: 'delivery-runner.experiment-02-workflow-output.v0',
    status,
    readyForReview: result.deliveryReport.summary.readyForReview && responsiveReport?.status === 'passed',
    blockers: [...result.deliveryReport.summary.blockers, ...responsiveBlockers],
    sourceMode: result.deliveryReport.sourceArtifact.sourceMode,
    finalAcceptance: evaluation.finalAcceptance,
    paths: {
      ...result.paths,
      evaluationPath,
      responsiveReportPath: responsivePlan.reportPath,
      comparisonPath: generalizationSummaries.comparisonPath,
      failureTaxonomyPath: generalizationSummaries.failureTaxonomyPath,
    },
  }, null, 2));

  if (status !== 'passed' || evaluation.finalAcceptance !== 'eligible') {
    process.exitCode = 1;
  }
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
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  throw new Error(`Timed out waiting for ${url}`);
}

async function captureResponsiveScreenshots(cwd, url, targets) {
  const observations = [];

  for (const target of targets) {
    try {
      observations.push(await captureResponsiveScreenshot(cwd, url, target));
    } catch (error) {
      observations.push({
        ...target,
        renderStatus: 'failed',
        documentWidth: null,
        horizontalOverflow: null,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  return observations;
}

async function captureResponsiveScreenshot(cwd, url, target) {
  const code = `
    import { chromium } from 'playwright';
    const browser = await chromium.launch();
    try {
      const viewport = JSON.parse(process.env.PREVIEW_VIEWPORT);
      const page = await browser.newPage({
        viewport,
        deviceScaleFactor: Number(process.env.DEVICE_SCALE_FACTOR || '1'),
      });
      await page.goto(process.env.PREVIEW_URL, { waitUntil: 'networkidle' });
      const documentWidth = await page.evaluate(() => Math.max(
        document.documentElement.scrollWidth,
        document.body?.scrollWidth ?? 0
      ));
      await page.screenshot({ path: process.env.SCREENSHOT_PATH, fullPage: false });
      console.log(JSON.stringify({ documentWidth, horizontalOverflow: documentWidth > viewport.width + 1 }));
    } finally {
      await browser.close();
    }
  `;

  const { stdout } = await execFileAsync(process.execPath, ['--input-type=module', '-e', code], {
    cwd,
    env: {
      ...process.env,
      PREVIEW_URL: url,
      SCREENSHOT_PATH: target.screenshotPath,
      PREVIEW_VIEWPORT: JSON.stringify({ width: target.width, height: target.height }),
      DEVICE_SCALE_FACTOR: String(target.deviceScaleFactor ?? 1),
    },
  });
  const metrics = JSON.parse(stdout.trim());

  return {
    ...target,
    renderStatus: 'captured',
    documentWidth: metrics.documentWidth,
    horizontalOverflow: metrics.horizontalOverflow,
  };
}
