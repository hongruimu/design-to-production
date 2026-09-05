import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { updateExperimentBaselineFromCandidate } from '../src/experiment-baseline-update.ts';
import { createExperimentBaselineManifest, createExperimentRunManifest } from '../src/experiment-evidence-contract.ts';
import { measureDirectoryTree, sha256File } from '../src/experiment-evidence-hashing.ts';

test('stages and activates a passing candidate while preserving previous manifests', async () => {
  const fixture = await createFixture('safe candidate\n');

  try {
    const result = await updateExperimentBaselineFromCandidate({
      ...fixture.input,
      reason: 'Accept reviewed candidate.',
      updatedAt: '2026-08-28T12:00:00.000Z',
    });

    assert.equal(result.status, 'updated');
    assert.equal(result.acceptedRunId, 'candidate-run');
    assert.equal(await readFile(fixture.acceptedReportPath, 'utf8'), 'safe candidate\n');
    assert.equal(await readFile(path.join(fixture.generatedProjectRoot, 'page.tsx'), 'utf8'), 'candidate page\n');
    await assert.rejects(readFile(path.join(fixture.generatedProjectRoot, 'node_modules', 'ignored.txt')));

    const manifest = JSON.parse(await readFile(fixture.acceptedManifestPath, 'utf8'));
    assert.equal(manifest.acceptedRunId, 'candidate-run');
    assert.equal(manifest.updateHistory.at(-1).reason, 'Accept reviewed candidate.');
    assert.equal(manifest.updateHistory.at(-1).previousAcceptedRunId, 'accepted-run');
    assert.equal(
      await readFile(path.join(fixture.acceptedRoot, 'history', 'accepted-run', 'baseline-manifest.json'), 'utf8'),
      fixture.previousManifestText
    );
  } finally {
    await rm(fixture.workspaceRoot, { recursive: true, force: true });
  }
});

test('leaves accepted evidence unchanged when candidate evidence contains a secret', async () => {
  const fixture = await createFixture('{"token":"figd_forbidden_secret"}\n');

  try {
    await assert.rejects(
      updateExperimentBaselineFromCandidate({
        ...fixture.input,
        reason: 'Must not accept secret-bearing evidence.',
        updatedAt: '2026-08-28T12:00:00.000Z',
      }),
      /secret-like evidence/i
    );

    assert.equal(await readFile(fixture.acceptedReportPath, 'utf8'), 'accepted report\n');
    assert.equal(await readFile(fixture.acceptedManifestPath, 'utf8'), fixture.previousManifestText);
  } finally {
    await rm(fixture.workspaceRoot, { recursive: true, force: true });
  }
});

async function createFixture(candidateReportContent: string) {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'baseline-update-'));
  const acceptedRoot = path.join(workspaceRoot, 'examples/example/evidence/accepted');
  const candidateRoot = path.join(workspaceRoot, 'examples/example/artifacts/candidates/candidate-run');
  const generatedProjectRoot = path.join(workspaceRoot, 'examples/example/generated/app');
  const candidateGeneratedRoot = path.join(candidateRoot, 'generated/app');
  const acceptedManifestPath = path.join(acceptedRoot, 'baseline-manifest.json');
  const acceptedRunManifestPath = path.join(acceptedRoot, 'run-manifest.json');
  const candidateRunManifestPath = path.join(candidateRoot, 'run-manifest.json');
  const comparisonReportPath = path.join(candidateRoot, 'reports/baseline-comparison.json');
  const acceptedReportPath = path.join(acceptedRoot, 'reports/delivery-report.json');
  const candidateReportPath = path.join(candidateRoot, 'artifacts/delivery-report.json');

  await mkdir(path.dirname(acceptedReportPath), { recursive: true });
  await mkdir(path.dirname(candidateReportPath), { recursive: true });
  await mkdir(generatedProjectRoot, { recursive: true });
  await mkdir(path.join(candidateGeneratedRoot, 'node_modules'), { recursive: true });
  await writeFile(acceptedReportPath, 'accepted report\n', 'utf8');
  await writeFile(candidateReportPath, candidateReportContent, 'utf8');
  await writeFile(path.join(generatedProjectRoot, 'page.tsx'), 'accepted page\n', 'utf8');
  await writeFile(path.join(candidateGeneratedRoot, 'page.tsx'), 'candidate page\n', 'utf8');
  await writeFile(path.join(candidateGeneratedRoot, 'node_modules', 'ignored.txt'), 'ignored\n', 'utf8');

  const source = { sourceId: 'source', sourceMode: 'figma-api', sourceArtifactHash: 'a'.repeat(64), baselineHash: 'b'.repeat(64) };
  const acceptedGenerated = await generatedArtifact(workspaceRoot, generatedProjectRoot);
  const candidateGenerated = await generatedArtifact(workspaceRoot, candidateGeneratedRoot);
  const accepted = createExperimentBaselineManifest({
    experimentId: 'experiment-example', requirementId: 'REQ-EXAMPLE', acceptedAt: '2026-08-27T00:00:00.000Z',
    acceptedRunId: 'accepted-run', source,
    artifacts: [{
      id: 'reports-delivery-report-json', kind: 'file', classification: 'required', storage: 'git', role: 'delivery-report',
      locator: relative(workspaceRoot, acceptedReportPath), sizeBytes: Buffer.byteLength('accepted report\n'), sha256: await sha256File(acceptedReportPath),
    }, acceptedGenerated],
    gates: { visual: { status: 'passed', mismatchRatio: 0.009, maxMismatchRatio: 0.01 } },
    updatePolicy: { requiresExplicitReason: true, preservePreviousManifest: true }, updateHistory: [],
  });
  const acceptedRun = createExperimentRunManifest({
    runId: 'accepted-run', experimentId: accepted.experimentId, requirementId: accepted.requirementId,
    generatedAt: accepted.acceptedAt, mode: 'cached-source', source, artifacts: accepted.artifacts,
  });
  const candidate = createExperimentRunManifest({
    runId: 'candidate-run', experimentId: accepted.experimentId, requirementId: accepted.requirementId,
    generatedAt: '2026-08-28T11:00:00.000Z', mode: 'cached-source', source,
    artifacts: [{
      id: 'reports-delivery-report-json', kind: 'file', classification: 'regenerable', storage: 'regenerable', role: 'delivery-report',
      locator: relative(workspaceRoot, candidateReportPath), sizeBytes: Buffer.byteLength(candidateReportContent), sha256: await sha256File(candidateReportPath),
    }, candidateGenerated],
  });
  const comparison = {
    schemaVersion: 'delivery-runner.experiment-candidate-comparison.v2', status: 'passed',
    experimentId: accepted.experimentId, runId: candidate.runId, acceptedRunId: accepted.acceptedRunId,
    acceptedManifestPath: relative(workspaceRoot, acceptedManifestPath), candidateRunManifestPath: relative(workspaceRoot, candidateRunManifestPath),
    candidateGates: { visual: { status: 'passed', mismatchRatio: 0.004, maxMismatchRatio: 0.01 } },
    updateEligibility: { status: 'eligible', reasons: [] },
    baselineComparisonStatus: 'failed',
    baselineSyncStatus: 'current',
    strictGeneratedSourceStatus: 'failed',
    candidateGeneratedSourceStatus: 'passed',
    candidateGateStatus: 'passed',
    generatedSourceDrift: {
      status: 'non-blocking',
      items: [{
        path: 'page.tsx',
        classification: 'expected-capability-drift',
        semanticRisk: 'low',
        blocking: false,
        evidence: ['fixture represents a reviewed baseline-sync decision'],
        owner: 'delivery-runner',
        allowedClaims: [],
        forbiddenClaims: [],
      }],
      reasons: [],
      allowedClaims: [],
      forbiddenClaims: [],
    },
    allowedClaims: [],
    forbiddenClaims: [],
    checks: [{ phase: 'source', status: 'passed', reasons: [] }],
  };

  const previousManifestText = `${JSON.stringify(accepted, null, 2)}\n`;
  await writeFile(acceptedManifestPath, previousManifestText, 'utf8');
  await writeFile(acceptedRunManifestPath, `${JSON.stringify(acceptedRun, null, 2)}\n`, 'utf8');
  await mkdir(path.dirname(candidateRunManifestPath), { recursive: true });
  await writeFile(candidateRunManifestPath, `${JSON.stringify(candidate, null, 2)}\n`, 'utf8');
  await mkdir(path.dirname(comparisonReportPath), { recursive: true });
  await writeFile(comparisonReportPath, `${JSON.stringify(comparison, null, 2)}\n`, 'utf8');

  return {
    workspaceRoot, acceptedRoot, generatedProjectRoot, acceptedManifestPath, acceptedReportPath, previousManifestText,
    input: { workspaceRoot, acceptedRoot, candidateRoot, generatedProjectRoot, acceptedManifestPath, acceptedRunManifestPath, candidateRunManifestPath, comparisonReportPath },
  };
}

async function generatedArtifact(workspaceRoot: string, root: string) {
  const tree = await measureDirectoryTree(root);
  return {
    id: 'generated-source-tree', kind: 'directory' as const, classification: 'regenerable' as const,
    storage: 'regenerable' as const, role: 'generated-source' as const, locator: relative(workspaceRoot, root),
    sizeBytes: tree.sizeBytes, sha256: tree.sha256, tree: { algorithm: 'sha256-relative-path-file-digest-v1' as const, fileCount: tree.fileCount, excludedDirectoryNames: tree.excludedDirectoryNames },
  };
}

function relative(root: string, target: string): string {
  return path.relative(root, target).split(path.sep).join('/');
}
