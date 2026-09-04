import { spawn, type ChildProcess } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { comparePngScreenshots } from '../../verification-loop/src/visual-comparison.ts';
import { resolveWorkspacePath, type GovernedProbeManifest } from './governed-probe-manifest.ts';
import type { GovernedProbeReport } from './governed-probe-report.ts';

type GovernedProbeVisualEvidence = NonNullable<GovernedProbeReport['visualDiff']>;

export async function captureGovernedProbeVisualEvidence(input: {
  manifest: GovernedProbeManifest;
  workspaceRoot: string;
}): Promise<GovernedProbeVisualEvidence> {
  const artifactRoot = resolveWorkspacePath(input.workspaceRoot, input.manifest.artifactRoot);
  const projectRoot = resolveWorkspacePath(input.workspaceRoot, input.manifest.generatedProjectRoot);
  const screenshotPath = resolveWorkspacePath(
    input.workspaceRoot,
    input.manifest.screenshotPath ?? path.join(artifactRoot, 'screenshots', 'home.png')
  );
  const diffPath = resolveWorkspacePath(
    input.workspaceRoot,
    input.manifest.diffPath ?? path.join(artifactRoot, 'diff', 'home.png')
  );
  const visualReportPath = resolveWorkspacePath(
    input.workspaceRoot,
    input.manifest.visualReportPath ?? path.join(artifactRoot, 'reports', 'visual-diff.json')
  );
  const previewUrl = input.manifest.previewUrl ?? 'http://127.0.0.1:3450/';
  const port = new URL(previewUrl).port || '3450';

  await runCommand('npm', ['run', 'build'], { cwd: projectRoot });
  const server = spawn('npm', ['run', 'dev', '--', '-H', '127.0.0.1', '-p', port], {
    cwd: projectRoot,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  try {
    await waitFor(previewUrl, 90000);
    await captureScreenshot({ projectRoot, previewUrl, screenshotPath, viewport: input.manifest.viewport });
    const result = await comparePngScreenshots({
      baselinePath: resolveWorkspacePath(input.workspaceRoot, input.manifest.baselineScreenshotPath),
      screenshotPath,
      diffPath,
      logicalViewport: input.manifest.viewport,
      maxMismatchRatio: input.manifest.maxMismatchRatio,
    });
    await mkdir(path.dirname(visualReportPath), { recursive: true });
    await writeFile(visualReportPath, `${JSON.stringify({
      schemaVersion: 'delivery-runner.governed-probe-visual-report.v0',
      generatedAt: new Date().toISOString(),
      command: `npm run build && npm run dev -- -H 127.0.0.1 -p ${port}`,
      previewUrl,
      result,
    }, null, 2)}\n`, 'utf8');
    return {
      status: result.status,
      reportPath: visualReportPath,
      screenshotPath,
      diffPath: result.diffPath ?? undefined,
      mismatchRatio: result.mismatchRatio ?? null,
      maxMismatchRatio: result.maxMismatchRatio ?? input.manifest.maxMismatchRatio,
    };
  } finally {
    await terminate(server);
  }
}

async function captureScreenshot(input: {
  projectRoot: string;
  previewUrl: string;
  screenshotPath: string;
  viewport: { width: number; height: number };
}): Promise<void> {
  await mkdir(path.dirname(input.screenshotPath), { recursive: true });
  const playwrightPath = path.join(input.projectRoot, 'node_modules', 'playwright', 'index.js');
  const playwright = await import(pathToFileURL(playwrightPath).href);
  const chromium = playwright.chromium ?? playwright.default?.chromium;
  if (!chromium) {
    throw new Error('Playwright chromium launcher is unavailable from generated project dependencies.');
  }
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: input.viewport, deviceScaleFactor: 1 });
    await page.goto(input.previewUrl, { waitUntil: 'networkidle' });
    await page.screenshot({ path: input.screenshotPath, fullPage: false });
  } finally {
    await browser.close();
  }
}

async function waitFor(url: string, timeoutMs: number): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return;
      }
    } catch {
      // Retry until timeout.
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`Timed out waiting for ${url}.`);
}

async function runCommand(command: string, args: string[], options: { cwd: string }): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const child = spawn(command, args, { ...options, stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    child.stderr?.on('data', (chunk) => {
      stderr += String(chunk);
    });
    child.on('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${command} ${args.join(' ')} exited ${code}: ${stderr.trim()}`));
      }
    });
    child.on('error', reject);
  });
}

async function terminate(child: ChildProcess): Promise<void> {
  if (child.exitCode !== null || child.signalCode !== null) {
    return;
  }
  const closed = new Promise((resolve) => child.once('close', resolve));
  child.kill('SIGTERM');
  await Promise.race([closed, new Promise((resolve) => setTimeout(resolve, 5000))]);
  if (child.exitCode === null && child.signalCode === null) {
    child.kill('SIGKILL');
  }
}
