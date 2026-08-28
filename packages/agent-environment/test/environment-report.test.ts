import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  collectRuntimeFingerprint,
  createEnvironmentReport,
  inspectGeneratedProjectEnvironment,
  runEnvironmentPlanningStage,
  writeEnvironmentReport,
} from '../src/index.ts';

const generatedProjectPackage = {
  name: 'cruip-simple-light',
  private: true,
  scripts: {
    dev: 'next dev',
    build: 'next build',
    start: 'next start',
  },
  dependencies: {
    next: '^15.0.0',
    react: '^19.0.0',
    'react-dom': '^19.0.0',
  },
};

function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

test('creates an explicit local Docker environment report for a generated Next.js project', () => {
  const report = createEnvironmentReport({
    projectPath: '/workspace/generated/cruip-simple-light',
    packageJson: generatedProjectPackage,
    generatedAt: '2026-08-20T00:00:00.000Z',
  });

  assert.equal(report.schemaVersion, 'agent-environment.report.v0');
  assert.equal(report.project.path, '/workspace/generated/cruip-simple-light');
  assert.equal(report.project.packageName, 'cruip-simple-light');
  assert.equal(report.packageManager, 'npm');
  assert.deepEqual(report.commands, {
    install: 'npm install',
    build: 'npm run build',
    dev: 'npm run dev',
    start: 'npm run start',
  });
  assert.equal(report.runtime.node.minimumVersion, '>=24.0.0');
  assert.equal(report.isolation.type, 'docker');
  assert.equal(report.isolation.image, 'node:24-bookworm');
  assert.equal(report.browser.engine, 'chromium');
  assert.equal(report.browser.headless, true);
  assert.equal(report.availability.install, true);
  assert.equal(report.availability.build, true);
  assert.equal(report.availability.run, true);
  assert.equal(report.availability.browser, true);
  assert.deepEqual(report.issues, []);
});

test('inspects and writes an environment report from generated package files', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'agent-environment-'));

  try {
    await writeFile(path.join(workspace, 'package.json'), `${JSON.stringify(generatedProjectPackage, null, 2)}\n`, 'utf8');

    const report = await inspectGeneratedProjectEnvironment({
      projectPath: workspace,
      generatedAt: '2026-08-20T00:00:00.000Z',
    });
    const reportPath = path.join(workspace, 'environment-report.json');
    await writeEnvironmentReport(report, reportPath);

    const saved = JSON.parse(await readFile(reportPath, 'utf8'));
    assert.equal(saved.schemaVersion, 'agent-environment.report.v0');
    assert.equal(saved.commands.build, 'npm run build');
    assert.equal(saved.availability.browser, true);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('records actual runtime versions and generated-project hashes when available', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'agent-environment-fingerprint-'));
  const packageManifest = `${JSON.stringify(generatedProjectPackage, null, 2)}\n`;
  const lockfile = `${JSON.stringify({ name: generatedProjectPackage.name, lockfileVersion: 3 }, null, 2)}\n`;
  const playwrightCorePath = path.join(workspace, 'node_modules', 'playwright-core');

  try {
    await mkdir(playwrightCorePath, { recursive: true });
    await writeFile(path.join(workspace, 'package.json'), packageManifest, 'utf8');
    await writeFile(path.join(workspace, 'package-lock.json'), lockfile, 'utf8');
    await writeFile(
      path.join(playwrightCorePath, 'package.json'),
      `${JSON.stringify({ name: 'playwright-core', version: '1.55.0' }, null, 2)}\n`,
      'utf8'
    );
    await writeFile(
      path.join(playwrightCorePath, 'browsers.json'),
      `${JSON.stringify(
        {
          browsers: [
            {
              name: 'chromium',
              revision: '1187',
              browserVersion: '140.0.7339.16',
              installByDefault: true,
            },
          ],
        },
        null,
        2
      )}\n`,
      'utf8'
    );

    const runtimeFingerprint = await collectRuntimeFingerprint({
      projectPath: workspace,
      browserVersionProbe: async () => '140.0.7339.16',
    });
    const report = createEnvironmentReport({
      projectPath: workspace,
      packageJson: generatedProjectPackage,
      runtimeFingerprint,
    });

    assert.equal(report.runtimeFingerprint.nodeVersion, process.version);
    assert.match(report.runtimeFingerprint.npmVersion ?? '', /^\d+\.\d+\.\d+/);
    assert.equal(report.runtimeFingerprint.playwrightVersion, '1.55.0');
    assert.equal(report.runtimeFingerprint.chromiumVersion, '140.0.7339.16');
    assert.equal(report.runtimeFingerprint.chromiumRevision, '1187');
    assert.equal(report.runtimeFingerprint.lockfileSha256, sha256(lockfile));
    assert.equal(report.runtimeFingerprint.projectManifestSha256, sha256(packageManifest));
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('keeps reports valid when optional version and lockfile probes are unavailable', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'agent-environment-optional-probes-'));
  const packageManifest = `${JSON.stringify(generatedProjectPackage, null, 2)}\n`;

  try {
    await writeFile(path.join(workspace, 'package.json'), packageManifest, 'utf8');

    const runtimeFingerprint = await collectRuntimeFingerprint({
      projectPath: workspace,
      packageManagerVersionProbe: async () => {
        throw new Error('npm is unavailable');
      },
    });
    const report = createEnvironmentReport({
      projectPath: workspace,
      packageJson: generatedProjectPackage,
      runtimeFingerprint,
    });

    assert.deepEqual(runtimeFingerprint, {
      nodeVersion: process.version,
      projectManifestSha256: sha256(packageManifest),
    });
    assert.deepEqual(report.runtimeFingerprint, runtimeFingerprint);
    assert.deepEqual(report.issues, []);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('reports missing build or run scripts as explicit unavailable capabilities', () => {
  const report = createEnvironmentReport({
    projectPath: '/workspace/generated/incomplete',
    packageJson: {
      name: 'incomplete',
      scripts: {},
    },
  });

  assert.equal(report.availability.install, true);
  assert.equal(report.availability.build, false);
  assert.equal(report.availability.run, false);
  assert.match(report.issues.join('\n'), /Missing build script/);
  assert.match(report.issues.join('\n'), /Missing dev or start script/);
});

test('runs a stable environment planning stage for workflow runners', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'agent-environment-stage-'));
  const reportPath = path.join(workspace, 'artifacts', 'environment-report.json');

  try {
    await writeFile(path.join(workspace, 'package.json'), `${JSON.stringify(generatedProjectPackage, null, 2)}\n`, 'utf8');

    const result = await runEnvironmentPlanningStage({
      projectPath: workspace,
      reportPath,
      generatedAt: '2026-08-21T00:00:00.000Z',
      previewUrl: 'http://127.0.0.1:3100/',
    });

    assert.equal(result.status, 'passed');
    assert.equal(result.reportPath, reportPath);
    assert.equal(result.report.project.path, workspace);
    assert.deepEqual(result.stages.install, {
      available: true,
      command: 'npm install',
      cwd: workspace,
    });
    assert.deepEqual(result.stages.build, {
      available: true,
      command: 'npm run build',
      cwd: workspace,
    });
    assert.deepEqual(result.stages.run, {
      available: true,
      command: 'npm run dev',
      cwd: workspace,
      url: 'http://127.0.0.1:3100/',
    });
    assert.deepEqual(result.stages.browser, {
      available: true,
      engine: 'chromium',
      headless: true,
    });

    const saved = JSON.parse(await readFile(reportPath, 'utf8'));
    assert.equal(saved.schemaVersion, 'agent-environment.report.v0');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});
