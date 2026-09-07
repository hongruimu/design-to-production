import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { writeExperimentProviderRefreshResult } from '../src/experiment-provider-refresh-result.ts';
import { createExperimentBaselineManifest } from '../src/experiment-evidence-contract.ts';
import { createGeneratedSourceTreeArtifact } from '../src/experiment-generated-source.ts';
import { GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION } from '../src/generated-source-baseline-sync-drift-decision.ts';

test('records provider-refresh mode and the fetched candidate source identity without auto-acceptance', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-provider-result-'));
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

    const result = await writeExperimentProviderRefreshResult({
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

    const runManifest = JSON.parse(await readFile(result.runManifestPath, 'utf8'));
    assert.equal(runManifest.mode, 'provider-refresh');
    assert.equal(runManifest.source.sourceMode, 'figma-api');
    assert.equal(runManifest.source.sourceArtifactHash, 'c'.repeat(64));
    assert.equal(runManifest.source.baselineHash, 'd'.repeat(64));
    assert.equal(result.evaluation.status, 'failed');
    assert.equal(result.evaluation.failedPhase, 'source');
    const comparison = JSON.parse(await readFile(result.comparisonReportPath, 'utf8'));
    assert.equal(comparison.baselineComparisonStatus, 'passed');
    assert.equal(comparison.baselineSyncStatus, 'current');
    assert.equal(comparison.strictGeneratedSourceStatus, 'passed');
    assert.equal(comparison.candidateGeneratedSourceStatus, 'passed');
    assert.equal(comparison.candidateGateStatus, 'failed');
    assert.equal(comparison.generatedSourceDrift.status, 'none');
    assert.deepEqual(comparison.updateEligibility, { status: 'eligible', reasons: [] });
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('writes comparator-backed generated-source drift evidence without authorizing baseline update', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-provider-result-comparator-'));
  const acceptedRoot = path.join(workspaceRoot, 'evidence', 'accepted', 'generated', 'app');
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const generatedSourceRoot = path.join(candidateRoot, 'generated', 'app');
  const acceptedManifestPath = path.join(workspaceRoot, 'evidence', 'accepted', 'baseline-manifest.json');
  const reports = candidateReportPaths(candidateRoot);

  try {
    await mkdir(acceptedRoot, { recursive: true });
    await mkdir(generatedSourceRoot, { recursive: true });
    await mkdir(path.join(acceptedRoot, 'metadata'), { recursive: true });
    await mkdir(path.join(generatedSourceRoot, 'metadata'), { recursive: true });
    await writeFile(path.join(acceptedRoot, 'metadata/config.json'), '{"safe":true}\n', 'utf8');
    await writeFile(path.join(generatedSourceRoot, 'metadata/config.json'), '{ "safe" : true }\n', 'utf8');
    const acceptedGeneratedSource = await createGeneratedSourceTreeArtifact({
      workspaceRoot,
      generatedSourceRoot: acceptedRoot,
    });
    await writeJson(acceptedManifestPath, createExperimentBaselineManifest({
      experimentId: 'experiment-01-cruip-simple-light',
      requirementId: 'REQ-EXP01-CRUIP',
      acceptedAt: '2026-08-27T00:00:00.000Z',
      acceptedRunId: 'accepted-run',
      source: {
        sourceId: 'cruip-simple-light',
        sourceMode: 'figma-api',
        sourceArtifactHash: 'c'.repeat(64),
        baselineHash: 'd'.repeat(64),
      },
      artifacts: [acceptedGeneratedSource],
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

    const result = await writeExperimentProviderRefreshResult({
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
    assert.equal(result.evaluation.baselineComparisonStatus, 'failed');
    assert.equal(result.evaluation.baselineSyncStatus, 'deferred');
    assert.equal(result.evaluation.candidateGeneratedSourceStatus, 'passed');
    const comparison = JSON.parse(await readFile(result.comparisonReportPath, 'utf8'));
    assert.equal(comparison.generatedSourceComparator.generatedSourceDrift.status, 'non-blocking');
    assert.equal(comparison.generatedSourceDrift.items[0].classification, 'format-only-drift');
    assert.equal(comparison.updateEligibility.status, 'ineligible');
    assert.match(comparison.updateEligibility.reasons.join('\n'), /baseline sync/i);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('uses explicit Font Metrics baseline-sync drift decision to authorize candidate eligibility', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-provider-result-baseline-sync-decision-'));
  const acceptedRoot = path.join(workspaceRoot, 'evidence', 'accepted', 'generated', 'app');
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const generatedSourceRoot = path.join(candidateRoot, 'generated', 'app');
  const acceptedManifestPath = path.join(workspaceRoot, 'evidence', 'accepted', 'baseline-manifest.json');
  const reports = candidateReportPaths(candidateRoot);

  try {
    await mkdir(path.join(acceptedRoot, 'app'), { recursive: true });
    await mkdir(path.join(generatedSourceRoot, 'app'), { recursive: true });
    await writeFile(path.join(acceptedRoot, 'app/page.tsx'), 'export default function Page() { return <main>old</main>; }\n', 'utf8');
    await writeFile(path.join(generatedSourceRoot, 'app/page.tsx'), 'export default function Page() { return <main>new</main>; }\n', 'utf8');
    const acceptedGeneratedSource = await createGeneratedSourceTreeArtifact({
      workspaceRoot,
      generatedSourceRoot: acceptedRoot,
    });
    await writeJson(acceptedManifestPath, createExperimentBaselineManifest({
      experimentId: 'experiment-01-cruip-simple-light',
      requirementId: 'REQ-EXP01-CRUIP',
      acceptedAt: '2026-08-27T00:00:00.000Z',
      acceptedRunId: 'accepted-run',
      source: {
        sourceId: 'cruip-simple-light',
        sourceMode: 'figma-api',
        sourceArtifactHash: 'c'.repeat(64),
        baselineHash: 'd'.repeat(64),
      },
      artifacts: [acceptedGeneratedSource],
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
    await writeCandidateReports(reports, { generationProfile: 'font-metrics-baseline-candidate' });
    await writeJson(path.join(candidateRoot, 'reports', 'generated-source-baseline-sync-drift-decision.json'), {
      schemaVersion: GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION,
      capability: 'font-metrics-fallback',
      status: 'non-blocking',
      experimentId: 'experiment-01-cruip-simple-light',
      runId: 'run-1',
      generationProfile: 'font-metrics-baseline-candidate',
      acceptedRoot,
      candidateRoot: generatedSourceRoot,
      visualEvidence: { status: 'passed', paths: [reports.verificationReportPath] },
      dependencyEvidence: { status: 'passed', paths: [path.join(generatedSourceRoot, 'package.json')] },
      items: [{
        path: 'app/page.tsx',
        classification: 'expected-capability-drift',
        semanticRisk: 'output',
        owner: 'project-generator',
        evidence: ['Font Metrics replay visual evidence passed for this candidate.'],
      }],
      allowedClaims: ['Scoped Font Metrics drift is non-blocking for this candidate only.'],
      forbiddenClaims: ['Accepted baseline replacement is not authorized by this decision alone.'],
    });

    const result = await writeExperimentProviderRefreshResult({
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
    assert.equal(result.evaluation.baselineSyncStatus, 'current');
    assert.equal(result.evaluation.candidateGeneratedSourceStatus, 'passed');
    const comparison = JSON.parse(await readFile(result.comparisonReportPath, 'utf8'));
    assert.equal(comparison.updateEligibility.status, 'eligible');
    assert.equal(comparison.generatedSourceComparator.baselineSyncDriftDecision.applied, true);
    assert.equal(comparison.generatedSourceDrift.items[0].classification, 'expected-capability-drift');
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

async function writeCandidateReports(
  reports: ReturnType<typeof candidateReportPaths>,
  options: { generationProfile?: string } = {}
): Promise<void> {
  const source = {
    sourceId: 'cruip-simple-light',
    sourceMode: 'figma-api',
    sourceArtifactHash: 'c'.repeat(64),
    baselineHash: 'd'.repeat(64),
  };
  await writeJson(reports.deliveryReportPath, {
    evidenceIdentity: { runId: 'run-1', ...source },
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact: {
      sourceId: 'cruip-simple-light',
      sourceMode: 'figma-api',
      sha256: 'c'.repeat(64),
      baselineSha256: 'd'.repeat(64),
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
    ...(options.generationProfile ? { generatedProject: { generationProfile: options.generationProfile } } : {}),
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
