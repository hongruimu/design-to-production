import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  evaluateExperimentBaselineArchive,
  loadExperimentBaselineManifest,
} from '../src/experiment-baseline-runtime.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
} from '../src/experiment-evidence-types.ts';

test('loads a v1 baseline manifest and evaluates shared archive integrity', async () => {
  const fixture = await createArchiveFixture('experiment-baseline-runtime-pass-');

  try {
    const loaded = await loadExperimentBaselineManifest({
      workspaceRoot: fixture.workspaceRoot,
      manifestPath: fixture.manifestPath,
    });
    const evaluated = await evaluateExperimentBaselineArchive({
      workspaceRoot: fixture.workspaceRoot,
      manifestPath: fixture.manifestPath,
    });

    assert.equal(loaded.experimentId, 'experiment-01-cruip-simple-light');
    assert.equal(loaded.gates.visual?.mismatchRatio, 0.00924021008517702);
    assert.equal(loaded.gates.visual?.maxMismatchRatio, 0.01);
    assert.equal(evaluated.status, 'passed');
    assert.equal(evaluated.manifestPath, fixture.manifestPath);
    assert.equal(evaluated.archive.failures.length, 0);
    assert.equal(
      evaluated.archive.artifacts.filter((artifact) => artifact.status === 'verified').length,
      7
    );
  } finally {
    await rm(fixture.workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects an unsupported baseline manifest schema', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-baseline-runtime-schema-'));
  const manifestPath = 'evidence/accepted/baseline-manifest.json';

  try {
    await mkdir(path.join(workspaceRoot, 'evidence', 'accepted'), { recursive: true });
    await writeFile(
      path.join(workspaceRoot, manifestPath),
      `${JSON.stringify({ schemaVersion: 'delivery-runner.experiment-baseline.v0' })}\n`,
      'utf8'
    );

    await assert.rejects(
      loadExperimentBaselineManifest({ workspaceRoot, manifestPath }),
      /unsupported experiment baseline schema/i
    );
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('returns shared integrity failures without changing Experiment 01 gates', async () => {
  const fixture = await createArchiveFixture('experiment-baseline-runtime-fail-');

  try {
    await writeFile(
      path.join(fixture.workspaceRoot, 'evidence', 'delivery.json'),
      '{"changed":true}\n',
      'utf8'
    );

    const evaluated = await evaluateExperimentBaselineArchive({
      workspaceRoot: fixture.workspaceRoot,
      manifestPath: fixture.manifestPath,
    });

    assert.equal(evaluated.status, 'failed');
    assert.equal(evaluated.manifest.gates.visual?.mismatchRatio, 0.00924021008517702);
    assert.equal(evaluated.manifest.gates.visual?.maxMismatchRatio, 0.01);
    assert.equal(evaluated.archive.failures[0]?.kind, 'integrity');
    assert.match(evaluated.archive.failures[0]?.reason ?? '', /size mismatch|sha-256 mismatch/i);
  } finally {
    await rm(fixture.workspaceRoot, { recursive: true, force: true });
  }
});

async function createArchiveFixture(prefix: string): Promise<{
  workspaceRoot: string;
  manifestPath: string;
}> {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), prefix));
  const manifestPath = 'evidence/accepted/baseline-manifest.json';
  const acceptedRunId = 'run-exp01-accepted';
  const source = {
    sourceId: 'cruip-simple-light',
    sourceMode: 'figma-api',
    sourceArtifactHash: 'a'.repeat(64),
    baselineHash: 'b'.repeat(64),
  };
  const artifacts: ExperimentArtifactRecord[] = [];
  const stages = [
    ['source-metadata', 'source'],
    ['design-ir', 'design-ir'],
    ['environment-report', 'environment'],
    ['verification-report', 'verification'],
    ['delivery-report', 'delivery'],
    ['responsive-report', 'responsive'],
    ['evaluation-report', 'evaluation'],
  ] as const;

  for (const [role, stage] of stages) {
    const locator = `evidence/${stage}.json`;
    const content = `${JSON.stringify({
      evidenceIdentity: {
        runId: acceptedRunId,
        source,
      },
    })}\n`;
    await mkdir(path.dirname(path.join(workspaceRoot, locator)), { recursive: true });
    await writeFile(path.join(workspaceRoot, locator), content, 'utf8');
    artifacts.push({
      id: `${stage}-evidence`,
      kind: 'file',
      classification: 'required',
      storage: 'git',
      role,
      locator,
      sizeBytes: Buffer.byteLength(content),
      sha256: createHash('sha256').update(content).digest('hex'),
    });
  }

  const manifest: ExperimentBaselineManifest = {
    schemaVersion: 'delivery-runner.experiment-baseline.v1',
    experimentId: 'experiment-01-cruip-simple-light',
    requirementId: 'REQ-EXP01-CRUIP',
    acceptedAt: '2026-08-27T01:52:08.641Z',
    acceptedRunId,
    source,
    artifacts,
    gates: {
      visual: {
        status: 'passed',
        mismatchRatio: 0.00924021008517702,
        maxMismatchRatio: 0.01,
      },
    },
    updatePolicy: {
      requiresExplicitReason: true,
      preservePreviousManifest: true,
    },
    updateHistory: [],
  };

  await mkdir(path.dirname(path.join(workspaceRoot, manifestPath)), { recursive: true });
  await writeFile(
    path.join(workspaceRoot, manifestPath),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );

  return { workspaceRoot, manifestPath };
}
