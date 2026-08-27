import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { createDeploymentAdapter, createDeployDryRunManifest, writeDeployDryRunManifest } from '../src/index.ts';

const verificationReport = {
  schemaVersion: 'verification-loop.report.v0',
  generatedAt: '2026-08-20T00:00:00.000Z',
  projectPath: '/workspace/generated/cruip-simple-light',
  routePath: '/',
  checks: {
    build: {
      command: 'npm run build',
      status: 'passed',
      logPath: '/workspace/artifacts/build.log',
    },
    browserRender: {
      engine: 'chromium',
      status: 'passed',
      url: 'http://127.0.0.1:3000/',
    },
    screenshot: {
      status: 'captured',
      path: '/workspace/artifacts/screenshots/home.png',
    },
    visualDiff: {
      status: 'passed',
      baselinePath: '/workspace/artifacts/baseline/home.png',
      screenshotPath: '/workspace/artifacts/screenshots/home.png',
      diffPath: '/workspace/artifacts/diff/home.png',
      mismatchPixels: 0,
      mismatchRatio: 0,
      maxMismatchRatio: 0.01,
      knownDifferences: ['Hero illustration uses placeholder artwork.'],
      blockers: [],
      reviewGate: false,
    },
  },
  manualFollowUps: ['Replace placeholder dashboard image with exported design asset.'],
  summary: {
    readyForDeploymentHandoff: true,
    blockers: [],
  },
} as const;

test('creates a deploy dry-run manifest with provider-neutral fields', () => {
  const manifest = createDeployDryRunManifest({
    provider: 'vercel',
    mode: 'dry-run',
    artifactPath: '/workspace/generated/cruip-simple-light',
    buildCommand: 'npm run build',
    expectedUrl: 'https://cruip-simple-light-preview.example.test',
    verificationReport,
    generatedAt: '2026-08-20T00:00:00.000Z',
  });

  assert.equal(manifest.schemaVersion, 'deployment-adapters.deploy-dry-run.v0');
  assert.equal(manifest.provider, 'vercel');
  assert.equal(manifest.mode, 'dry-run');
  assert.equal(manifest.artifactPath, '/workspace/generated/cruip-simple-light');
  assert.equal(manifest.buildCommand, 'npm run build');
  assert.equal(manifest.expectedUrl, 'https://cruip-simple-light-preview.example.test');
  assert.equal(manifest.verification.readyForDeploymentHandoff, true);
  assert.equal(manifest.verification.reportPath, null);
  assert.deepEqual(manifest.visualEvidence, {
    status: 'passed',
    baselinePath: '/workspace/artifacts/baseline/home.png',
    screenshotPath: '/workspace/artifacts/screenshots/home.png',
    diffPath: '/workspace/artifacts/diff/home.png',
    mismatchPixels: 0,
    mismatchRatio: 0,
    maxMismatchRatio: 0.01,
    knownDifferences: ['Hero illustration uses placeholder artwork.'],
    manualFollowUps: ['Replace placeholder dashboard image with exported design asset.'],
    blockers: [],
    reviewGate: false,
  });
  assert.equal(manifest.hostingPlatformBuilt, false);
  assert.deepEqual(manifest.operations, ['deploy', 'getDeploymentUrl', 'rollback', 'inspect']);
  assert.deepEqual(manifest.blockers, []);
});

test('adapter exposes deploy, getDeploymentUrl, rollback, and inspect as dry-run operations', async () => {
  const adapter = createDeploymentAdapter({ provider: 'cloudflare-pages' });
  const deployment = await adapter.deploy({
    mode: 'dry-run',
    artifactPath: '/workspace/generated/cruip-simple-light',
    buildCommand: 'npm run build',
    expectedUrl: 'https://cruip-simple-light.pages.dev',
    verificationReport,
  });

  assert.equal(await adapter.getDeploymentUrl(deployment), 'https://cruip-simple-light.pages.dev');
  assert.deepEqual(await adapter.rollback(deployment), {
    provider: 'cloudflare-pages',
    mode: 'dry-run',
    status: 'skipped',
    reason: 'Dry-run deployments do not create provider state to roll back.',
  });
  assert.equal((await adapter.inspect(deployment)).provider, 'cloudflare-pages');
});

test('blocks deploy handoff when verification report is not ready', () => {
  const manifest = createDeployDryRunManifest({
    provider: 'vercel',
    mode: 'dry-run',
    artifactPath: '/workspace/generated/cruip-simple-light',
    buildCommand: 'npm run build',
    expectedUrl: 'https://cruip-simple-light-preview.example.test',
    verificationReport: {
      ...verificationReport,
      summary: {
        readyForDeploymentHandoff: false,
        blockers: ['Screenshot has not been captured.'],
      },
    },
  });

  assert.deepEqual(manifest.blockers, ['Screenshot has not been captured.']);
});

test('blocks deploy handoff when visual diff requires review', () => {
  const manifest = createDeployDryRunManifest({
    provider: 'vercel',
    mode: 'dry-run',
    artifactPath: '/workspace/generated/cruip-simple-light',
    buildCommand: 'npm run build',
    expectedUrl: 'https://cruip-simple-light-preview.example.test',
    verificationReport: {
      ...verificationReport,
      checks: {
        ...verificationReport.checks,
        visualDiff: {
          ...verificationReport.checks.visualDiff,
          status: 'needs-review',
          mismatchPixels: 128,
          mismatchRatio: 0.02,
          blockers: [],
          reviewGate: true,
        },
      },
      summary: {
        readyForDeploymentHandoff: true,
        blockers: [],
      },
    },
  });

  assert.equal(manifest.verification.readyForDeploymentHandoff, false);
  assert.equal(manifest.visualEvidence.status, 'needs-review');
  assert.equal(manifest.visualEvidence.reviewGate, true);
  assert.match(manifest.blockers.join('\n'), /Visual diff needs review/);
});

test('propagates visual blockers from verification report', () => {
  const manifest = createDeployDryRunManifest({
    provider: 'vercel',
    mode: 'dry-run',
    artifactPath: '/workspace/generated/cruip-simple-light',
    buildCommand: 'npm run build',
    expectedUrl: 'https://cruip-simple-light-preview.example.test',
    verificationReport: {
      ...verificationReport,
      checks: {
        ...verificationReport.checks,
        visualDiff: {
          ...verificationReport.checks.visualDiff,
          status: 'failed',
          diffPath: null,
          blockers: ['Generated screenshot is missing for visual comparison.'],
          reviewGate: true,
        },
      },
      summary: {
        readyForDeploymentHandoff: false,
        blockers: ['Generated screenshot is missing for visual comparison.'],
      },
    },
  });

  assert.equal(manifest.verification.readyForDeploymentHandoff, false);
  assert.deepEqual(manifest.visualEvidence.blockers, ['Generated screenshot is missing for visual comparison.']);
  assert.deepEqual(manifest.blockers, ['Generated screenshot is missing for visual comparison.']);
});

test('writes deploy dry-run manifest JSON', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'deployment-adapters-'));

  try {
    const manifest = createDeployDryRunManifest({
      provider: 'vercel',
      mode: 'dry-run',
      artifactPath: '/workspace/generated/cruip-simple-light',
      buildCommand: 'npm run build',
      expectedUrl: 'https://cruip-simple-light-preview.example.test',
      verificationReport,
    });
    const outputPath = path.join(workspace, 'deploy-dry-run.json');
    await writeDeployDryRunManifest(manifest, outputPath);

    const saved = JSON.parse(await readFile(outputPath, 'utf8'));
    assert.equal(saved.schemaVersion, 'deployment-adapters.deploy-dry-run.v0');
    assert.equal(saved.mode, 'dry-run');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});
