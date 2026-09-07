import assert from 'node:assert/strict';
import test from 'node:test';

import {
  applyGeneratedSourceBaselineSyncDriftDecision,
  GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION,
  hasAppliedBaselineSyncDriftDecision,
} from '../src/generated-source-baseline-sync-drift-decision.ts';
import type { GeneratedSourceComparatorReport } from '../src/generated-source-comparator.ts';
import type { ExperimentRunManifest } from '../src/experiment-evidence-types.ts';

const workspaceRoot = '/workspace';
const acceptedRoot = '/workspace/accepted/generated/app';
const candidateRoot = '/workspace/candidates/run-1/generated/app';

test('applies a scoped Font Metrics baseline-sync drift decision', () => {
  const result = applyGeneratedSourceBaselineSyncDriftDecision({
    workspaceRoot,
    comparator: comparatorReport(),
    decision: validDecision(),
    runManifest: runManifest(),
    generationProfile: 'font-metrics-baseline-candidate',
  });

  assert.equal(hasAppliedBaselineSyncDriftDecision(result), true);
  assert.equal(result.generatedSourceDrift.status, 'non-blocking');
  assert.equal(result.generatedSourceDrift.items[0].classification, 'expected-capability-drift');
  assert.equal(result.generatedSourceDrift.items[0].blocking, false);
  assert.equal(result.diff.items[0].blocking, false);
});

test('rejects invalid or broad baseline-sync drift decisions', () => {
  assert.throws(
    () => applyGeneratedSourceBaselineSyncDriftDecision({
      workspaceRoot,
      comparator: comparatorReport(),
      decision: { ...validDecision(), runId: 'wrong-run' },
      runManifest: runManifest(),
      generationProfile: 'font-metrics-baseline-candidate',
    }),
    /run id/i
  );

  assert.throws(
    () => applyGeneratedSourceBaselineSyncDriftDecision({
      workspaceRoot,
      comparator: comparatorReport(),
      decision: {
        ...validDecision(),
        items: [{ ...validDecision().items[0], classification: 'semantic-output-drift' }],
      },
      runManifest: runManifest(),
      generationProfile: 'font-metrics-baseline-candidate',
    }),
    /semantic-output-drift/i
  );

  assert.throws(
    () => applyGeneratedSourceBaselineSyncDriftDecision({
      workspaceRoot,
      comparator: comparatorReport(),
      decision: {
        ...validDecision(),
        items: [{ ...validDecision().items[0], path: 'app/other.tsx' }],
      },
      runManifest: runManifest(),
      generationProfile: 'font-metrics-baseline-candidate',
    }),
    /does not cover changed path/i
  );

  assert.throws(
    () => applyGeneratedSourceBaselineSyncDriftDecision({
      workspaceRoot,
      comparator: comparatorReport(),
      decision: { ...validDecision(), generationProfile: 'default' },
      runManifest: runManifest(),
      generationProfile: 'font-metrics-baseline-candidate',
    }),
    /generation profile/i
  );

  assert.equal(hasAppliedBaselineSyncDriftDecision({
    baselineSyncDriftDecision: {
      applied: true,
      status: 'non-blocking',
    },
  }), false);
});

function validDecision() {
  return {
    schemaVersion: GENERATED_SOURCE_BASELINE_SYNC_DRIFT_DECISION_SCHEMA_VERSION,
    capability: 'font-metrics-fallback',
    status: 'non-blocking',
    experimentId: 'experiment-01-cruip-simple-light',
    runId: 'run-1',
    generationProfile: 'font-metrics-baseline-candidate',
    acceptedRoot,
    candidateRoot,
    visualEvidence: {
      status: 'passed',
      paths: ['artifacts/verification-report.json'],
    },
    dependencyEvidence: {
      status: 'passed',
      paths: ['generated/app/package.json'],
    },
    items: [
      {
        path: 'app/page.tsx',
        classification: 'expected-capability-drift',
        semanticRisk: 'output',
        owner: 'project-generator',
        evidence: ['Font Metrics replay visual evidence passed for this candidate.'],
      },
    ],
    allowedClaims: ['Scoped Font Metrics drift is non-blocking for this candidate only.'],
    forbiddenClaims: ['Accepted baseline replacement is not authorized by this decision alone.'],
  };
}

function runManifest(): ExperimentRunManifest {
  return {
    schemaVersion: 'delivery-runner.experiment-run.v1',
    runId: 'run-1',
    experimentId: 'experiment-01-cruip-simple-light',
    requirementId: 'REQ-EXP01-CRUIP',
    generatedAt: '2026-09-07T00:00:00.000Z',
    mode: 'provider-refresh',
    source: {
      sourceId: 'cruip-simple-light',
      sourceMode: 'figma-api',
    },
    artifacts: [],
  };
}

function comparatorReport(): GeneratedSourceComparatorReport {
  return {
    schemaVersion: 'delivery-runner.generated-source-comparator.v1',
    generatedAt: '2026-09-07T00:00:00.000Z',
    comparedRoots: { acceptedRoot, candidateRoot },
    inventory: {
      accepted: {
        root: acceptedRoot,
        algorithm: 'sha256-relative-path-file-digest-v1',
        fileCount: 1,
        sizeBytes: 4,
        sha256: 'a'.repeat(64),
        excludedDirectoryNames: [],
        files: [{ path: 'app/page.tsx', sha256: 'a'.repeat(64), sizeBytes: 4 }],
      },
      candidate: {
        root: candidateRoot,
        algorithm: 'sha256-relative-path-file-digest-v1',
        fileCount: 1,
        sizeBytes: 4,
        sha256: 'b'.repeat(64),
        excludedDirectoryNames: [],
        files: [{ path: 'app/page.tsx', sha256: 'b'.repeat(64), sizeBytes: 4 }],
      },
    },
    diff: {
      method: 'sha256-relative-path-file-digest-v1',
      items: [
        {
          path: 'app/page.tsx',
          changeType: 'changed',
          acceptedSha256: 'a'.repeat(64),
          candidateSha256: 'b'.repeat(64),
          acceptedSizeBytes: 4,
          candidateSizeBytes: 4,
          classification: 'semantic-output-drift',
          blocking: true,
          evidence: ['default comparator blocks semantic output drift'],
          owner: 'project-generator',
        },
      ],
    },
    generatedSourceDrift: {
      status: 'blocking',
      items: [
        {
          path: 'app/page.tsx',
          classification: 'semantic-output-drift',
          semanticRisk: 'output',
          blocking: true,
          evidence: ['default comparator blocks semantic output drift'],
          owner: 'project-generator',
          allowedClaims: [],
          forbiddenClaims: ['Accepted baseline replacement is not allowed without a separate baseline-sync decision.'],
        },
      ],
      reasons: ['app/page.tsx is semantic-output-drift.'],
      allowedClaims: [],
      forbiddenClaims: ['Accepted baseline replacement is not allowed without a separate baseline-sync decision.'],
    },
  };
}
