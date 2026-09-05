import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { writeExperimentCachedSourceResult } from '../src/experiment-cached-source-result.ts';
import { createExperimentBaselineManifest } from '../src/experiment-evidence-contract.ts';
import { createGeneratedSourceTreeArtifact } from '../src/experiment-generated-source.ts';

test('writes a cached-source run manifest and accepted-gate comparison report', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-cached-source-result-'));
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const generatedSourceRoot = path.join(candidateRoot, 'generated', 'app');
  const acceptedManifestPath = path.join(workspaceRoot, 'evidence', 'accepted', 'baseline-manifest.json');
  const reports = candidateReportPaths(candidateRoot);

  try {
    await mkdir(generatedSourceRoot, { recursive: true });
    await writeFile(path.join(generatedSourceRoot, 'page.tsx'), 'page\n', 'utf8');
    const generatedSource = await createGeneratedSourceTreeArtifact({
      workspaceRoot,
      generatedSourceRoot,
    });
    await writeJson(acceptedManifestPath, createExperimentBaselineManifest({
      experimentId: 'experiment-01-cruip-simple-light',
      requirementId: 'REQ-EXP01-CRUIP',
      acceptedAt: '2026-08-27T00:00:00.000Z',
      acceptedRunId: 'accepted-run',
      source: {
        sourceId: 'cruip-simple-light',
        sourceMode: 'figma-api',
        sourceArtifactHash: 'a'.repeat(64),
        baselineHash: 'b'.repeat(64),
      },
      artifacts: [{ ...generatedSource, locator: 'examples/generated/app' }],
      gates: {
        sections: { discovered: 1, classified: 1, ambiguous: 0 },
        text: { total: 1, mapped: 1, unmapped: 0 },
        assets: { candidates: 1, referenced: 1, exported: 1, failed: 0, deferred: 0 },
        visual: { status: 'passed', mismatchRatio: 0.001, maxMismatchRatio: 0.01 },
        acceptance: {
          status: 'ready-to-archive',
          finalAcceptance: 'eligible',
          decision: 'stop-and-archive',
        },
      },
      updatePolicy: { requiresExplicitReason: true, preservePreviousManifest: true },
      updateHistory: [],
    }));
    await writeCandidateReports(reports);

    const result = await writeExperimentCachedSourceResult({
      workspaceRoot,
      candidateRoot,
      acceptedManifestPath,
      runId: 'run-1',
      generatedAt: '2026-08-28T00:00:00.000Z',
      generatedSourceRoot,
      reports,
      files: [
        { id: 'delivery-report', role: 'delivery-report', path: reports.deliveryReportPath },
        { id: 'verification-report', role: 'verification-report', path: reports.verificationReportPath },
        { id: 'environment-report', role: 'environment-report', path: reports.environmentReportPath },
        { id: 'evaluation-report', role: 'evaluation-report', path: reports.evaluationReportPath },
      ],
    });

    assert.equal(result.evaluation.status, 'passed');
    const runManifest = JSON.parse(await readFile(result.runManifestPath, 'utf8'));
    const comparison = JSON.parse(await readFile(result.comparisonReportPath, 'utf8'));
    assert.equal(runManifest.mode, 'cached-source');
    assert.equal(runManifest.runId, 'run-1');
    assert.equal(runManifest.runtimeFingerprint.nodeVersion, 'v24.19.0');
    assert.equal(runManifest.artifacts.every((artifact: any) => artifact.classification === 'regenerable'), true);
    assert.equal(comparison.schemaVersion, 'delivery-runner.experiment-candidate-comparison.v2');
    assert.equal(comparison.status, 'passed');
    assert.equal(comparison.baselineComparisonStatus, 'passed');
    assert.equal(comparison.baselineSyncStatus, 'current');
    assert.equal(comparison.strictGeneratedSourceStatus, 'passed');
    assert.equal(comparison.candidateGeneratedSourceStatus, 'passed');
    assert.equal(comparison.candidateGateStatus, 'passed');
    assert.equal(comparison.generatedSourceDrift.status, 'none');
    assert.deepEqual(comparison.updateEligibility, { status: 'eligible', reasons: [] });
    assert.equal(comparison.acceptedRunId, 'accepted-run');
    assert.deepEqual(comparison.candidateGates.visual, {
      status: 'passed',
      mismatchRatio: 0.001,
      maxMismatchRatio: 0.01,
    });
    assert.deepEqual(comparison.candidateGates.acceptance, {
      status: 'ready-to-archive',
      finalAcceptance: 'eligible',
      decision: 'stop-and-archive',
    });
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

function candidateReportPaths(candidateRoot: string) {
  const artifactRoot = path.join(candidateRoot, 'artifacts');
  return {
    deliveryReportPath: path.join(artifactRoot, 'delivery-report.json'),
    verificationReportPath: path.join(artifactRoot, 'verification-report.json'),
    environmentReportPath: path.join(artifactRoot, 'environment-report.json'),
    evaluationReportPath: path.join(artifactRoot, 'evaluation.json'),
  };
}

async function writeCandidateReports(reports: ReturnType<typeof candidateReportPaths>): Promise<void> {
  const source = {
    sourceId: 'cruip-simple-light',
    sourceMode: 'figma-api',
    sourceArtifactHash: 'a'.repeat(64),
    baselineHash: 'b'.repeat(64),
  };
  await writeJson(reports.deliveryReportPath, {
    evidenceIdentity: { runId: 'run-1', ...source },
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact: {
      sourceId: source.sourceId,
      sourceMode: source.sourceMode,
      sha256: source.sourceArtifactHash,
      baselineSha256: source.baselineHash,
    },
    designIr: {
      coverage: {
        sections: { discovered: 1, classified: 1, ambiguous: 0 },
        text: { total: 1, mapped: 1, unmapped: 0 },
        assets: { candidates: 1, referenced: 1, exported: 1, failed: 0, deferred: 0 },
      },
    },
    buildEvidence: { status: 'passed' },
    browserEvidence: { status: 'passed', screenshotStatus: 'captured' },
    visualReview: { status: 'passed', mismatchRatio: 0.001, maxMismatchRatio: 0.01 },
  });
  await writeJson(reports.verificationReportPath, {
    evidenceIdentity: { runId: 'run-1', ...source },
    checks: {
      build: { status: 'passed' },
      browserRender: { status: 'passed' },
      screenshot: { status: 'captured' },
      visualDiff: { status: 'passed', mismatchRatio: 0.001, maxMismatchRatio: 0.01 },
    },
  });
  await writeJson(reports.environmentReportPath, {
    runtimeFingerprint: { nodeVersion: 'v24.19.0' },
  });
  await writeJson(reports.evaluationReportPath, {
    evidenceIdentity: { runId: 'run-1', ...source },
    gateEvaluation: {
      status: 'ready-to-archive',
      canAdvance: true,
      decision: { action: 'stop-and-archive' },
    },
  });
}

async function writeJson(filePath: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}
