import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';

import { createExperimentBaselineUpdateManifest } from '../src/experiment-baseline-update-manifest.ts';
import type { ExperimentCandidateComparisonReport } from '../src/experiment-candidate-result.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from '../src/experiment-evidence-types.ts';

test('creates an updated manifest with old and new identities, gates, and previous manifest hash', () => {
  const accepted = acceptedManifest();
  const candidate = candidateRun();
  const comparison = passingComparison();
  const previousManifestBytes = Buffer.from(`${JSON.stringify(accepted, null, 2)}\n`);
  const artifacts: ExperimentArtifactRecord[] = [{
    ...candidate.artifacts[0],
    classification: 'required',
    storage: 'git',
    locator: 'examples/example/evidence/accepted/reports/delivery-report.json',
  }];

  const updated = createExperimentBaselineUpdateManifest({
    acceptedManifest: accepted,
    candidateRunManifest: candidate,
    comparison,
    reason: 'Accept reviewed candidate evidence.',
    updatedAt: '2026-08-28T12:00:00.000Z',
    previousManifestBytes,
    previousManifestLocator: 'examples/example/evidence/accepted/history/accepted-run/baseline-manifest.json',
    artifacts,
  });

  assert.equal(updated.acceptedRunId, 'candidate-run');
  assert.deepEqual(updated.source, candidate.source);
  assert.deepEqual(updated.gates, comparison.candidateGates);
  assert.equal(updated.artifacts[0].locator, 'examples/example/evidence/accepted/reports/delivery-report.json');
  assert.deepEqual(updated.updateHistory, [{
    updatedAt: '2026-08-28T12:00:00.000Z',
    reason: 'Accept reviewed candidate evidence.',
    previousAcceptedRunId: 'accepted-run',
    acceptedRunId: 'candidate-run',
    previousGates: accepted.gates,
    acceptedGates: comparison.candidateGates,
    previousManifestSha256: createHash('sha256').update(previousManifestBytes).digest('hex'),
    previousManifestLocator: 'examples/example/evidence/accepted/history/accepted-run/baseline-manifest.json',
  }]);
});

test('rejects failed, stale, unsupported, or source-changing cached candidates', async (context) => {
  const cases: Array<{ name: string; mutate: (input: ReturnType<typeof inputs>) => void; error: RegExp }> = [
    {
      name: 'failed candidate',
      mutate: ({ comparison }) => { comparison.updateEligibility = { status: 'ineligible', reasons: ['visual failed'] }; },
      error: /candidate must pass/i,
    },
    {
      name: 'stale comparison schema',
      mutate: ({ comparison }) => { comparison.schemaVersion = 'delivery-runner.experiment-candidate-comparison.v1' as never; },
      error: /schema version is stale/i,
    },
    {
      name: 'stale accepted identity',
      mutate: ({ comparison }) => { comparison.acceptedRunId = 'older-run'; },
      error: /accepted run id/i,
    },
    {
      name: 'archive-check candidate',
      mutate: ({ candidate }) => { candidate.mode = 'archive-check'; },
      error: /cached-source or provider-refresh/i,
    },
    {
      name: 'deferred baseline sync',
      mutate: ({ comparison }) => { comparison.baselineSyncStatus = 'deferred'; },
      error: /baseline sync/i,
    },
    {
      name: 'missing baseline sync status',
      mutate: ({ comparison }) => { delete (comparison as Partial<ExperimentCandidateComparisonReport>).baselineSyncStatus; },
      error: /baseline sync/i,
    },
    {
      name: 'changed cached source',
      mutate: ({ candidate }) => { candidate.source.sourceArtifactHash = 'e'.repeat(64); },
      error: /cached-source candidate must retain/i,
    },
  ];

  for (const testCase of cases) {
    await context.test(testCase.name, () => {
      const input = inputs();
      testCase.mutate(input);
      assert.throws(
        () => createExperimentBaselineUpdateManifest({
          acceptedManifest: input.accepted,
          candidateRunManifest: input.candidate,
          comparison: input.comparison,
          reason: 'Reviewed.',
          updatedAt: '2026-08-28T12:00:00.000Z',
          previousManifestBytes: Buffer.from('{}\n'),
          previousManifestLocator: 'examples/example/evidence/accepted/history/accepted-run/baseline-manifest.json',
          artifacts: input.candidate.artifacts,
        }),
        testCase.error
      );
    });
  }
});

function inputs() {
  return {
    accepted: acceptedManifest(),
    candidate: candidateRun(),
    comparison: passingComparison(),
  };
}

function acceptedManifest(): ExperimentBaselineManifest {
  return {
    schemaVersion: 'delivery-runner.experiment-baseline.v1',
    experimentId: 'experiment-example',
    requirementId: 'REQ-EXAMPLE',
    acceptedAt: '2026-08-27T00:00:00.000Z',
    acceptedRunId: 'accepted-run',
    source: {
      sourceId: 'example-source',
      sourceMode: 'figma-api',
      sourceArtifactHash: 'a'.repeat(64),
      baselineHash: 'b'.repeat(64),
    },
    artifacts: [],
    gates: { visual: { status: 'passed', mismatchRatio: 0.009, maxMismatchRatio: 0.01 } },
    updatePolicy: { requiresExplicitReason: true, preservePreviousManifest: true },
    updateHistory: [],
  };
}

function candidateRun(): ExperimentRunManifest {
  return {
    schemaVersion: 'delivery-runner.experiment-run.v1',
    runId: 'candidate-run',
    experimentId: 'experiment-example',
    requirementId: 'REQ-EXAMPLE',
    generatedAt: '2026-08-28T11:00:00.000Z',
    mode: 'cached-source',
    source: {
      sourceId: 'example-source',
      sourceMode: 'figma-api',
      sourceArtifactHash: 'a'.repeat(64),
      baselineHash: 'b'.repeat(64),
    },
    artifacts: [{
      id: 'delivery-report',
      kind: 'file',
      classification: 'regenerable',
      storage: 'regenerable',
      role: 'delivery-report',
      locator: 'examples/example/artifacts/candidates/candidate-run/artifacts/delivery-report.json',
      sizeBytes: 10,
      sha256: 'c'.repeat(64),
    }],
  };
}

function passingComparison(): ExperimentCandidateComparisonReport {
  return {
    schemaVersion: 'delivery-runner.experiment-candidate-comparison.v2',
    status: 'failed',
    failedPhase: 'source',
    checks: [{ phase: 'source', status: 'failed', reasons: ['reviewed source identity drift'] }],
    experimentId: 'experiment-example',
    runId: 'candidate-run',
    acceptedRunId: 'accepted-run',
    acceptedManifestPath: 'examples/example/evidence/accepted/baseline-manifest.json',
    candidateRunManifestPath: 'examples/example/artifacts/candidates/candidate-run/run-manifest.json',
    candidateGates: { visual: { status: 'passed', mismatchRatio: 0.004, maxMismatchRatio: 0.01 } },
    updateEligibility: { status: 'eligible', reasons: [] },
    baselineSyncStatus: 'current',
    baselineComparisonStatus: 'passed',
    candidateGateStatus: 'passed',
    generatedSourceDrift: { status: 'none', items: [], reasons: [], allowedClaims: [], forbiddenClaims: [] },
    allowedClaims: [],
    forbiddenClaims: [],
  };
}
