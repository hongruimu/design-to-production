import assert from 'node:assert/strict';
import test from 'node:test';

import { evaluateExperimentCandidateGates } from '../src/experiment-candidate-evaluation.ts';
import type {
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from '../src/experiment-evidence-types.ts';

type GeneratedSourceDriftClassification =
  | 'expected-capability-drift'
  | 'metadata-path-drift'
  | 'dependency-drift'
  | 'format-only-drift'
  | 'semantic-output-drift'
  | 'unclassified';

test('compares every applicable Experiment 02 candidate gate with the accepted manifest', () => {
  const result = evaluateExperimentCandidateGates(experiment02Candidate());

  assert.equal(result.status, 'passed');
  assert.equal(result.baselineComparisonStatus, 'passed');
  assert.equal(result.baselineSyncStatus, 'current');
  assert.equal(result.strictGeneratedSourceStatus, 'passed');
  assert.equal(result.candidateGeneratedSourceStatus, 'passed');
  assert.equal(result.candidateGateStatus, 'passed');
  assert.deepEqual(result.checks.map((check) => [check.phase, check.status]), [
    ['source', 'passed'],
    ['generated-source', 'passed'],
    ['section-coverage', 'passed'],
    ['text-coverage', 'passed'],
    ['asset-coverage', 'passed'],
    ['runtime', 'passed'],
    ['responsive', 'passed'],
    ['maintainability', 'passed'],
    ['visual', 'passed'],
    ['terminal-decision', 'passed'],
  ]);
});

test('passes candidate gate for classified non-blocking generated-source drift', async (context) => {
  const cases = [
    'expected-capability-drift',
    'metadata-path-drift',
    'dependency-drift',
    'format-only-drift',
  ] as const;

  for (const classification of cases) {
    await context.test(classification, () => {
      const input = experiment02Candidate();
      input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
      input.evaluationReport.generatedSourceDrift = driftReport([{ classification }]);

      const result = evaluateExperimentCandidateGates(input);

      assert.equal(result.status, 'passed');
      assert.equal(result.baselineComparisonStatus, 'failed');
      assert.equal(result.baselineSyncStatus, 'deferred');
      assert.equal(result.strictGeneratedSourceStatus, 'failed');
      assert.equal(result.candidateGeneratedSourceStatus, 'passed');
      assert.equal(result.candidateGateStatus, 'passed');
      assert.equal(result.checks.find((check) => check.phase === 'generated-source')?.status, 'passed');
      assert.equal(result.generatedSourceDrift?.status, 'non-blocking');
      assert.match(result.allowedClaims.join('\n'), /candidate implementation/i);
      assert.match(result.forbiddenClaims.join('\n'), /accepted baseline replacement/i);
    });
  }
});

test('prefers comparator generated-source drift evidence over embedded report drift', () => {
  const input = experiment02Candidate();
  input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
  input.evaluationReport.generatedSourceDrift = driftReport([{ classification: 'semantic-output-drift' }]);
  input.generatedSourceComparatorReport = {
    generatedSourceDrift: driftReport([{ classification: 'dependency-drift' }]),
  };

  const result = evaluateExperimentCandidateGates(input);

  assert.equal(result.status, 'passed');
  assert.equal(result.baselineComparisonStatus, 'failed');
  assert.equal(result.baselineSyncStatus, 'deferred');
  assert.equal(result.generatedSourceDrift.items[0].classification, 'dependency-drift');
});

test('blocks candidate gate for semantic or unclassified generated-source drift', async (context) => {
  const cases = ['semantic-output-drift', 'unclassified'] as const;

  for (const classification of cases) {
    await context.test(classification, () => {
      const input = experiment02Candidate();
      input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
      input.evaluationReport.generatedSourceDrift = driftReport([{ classification }]);

      const result = evaluateExperimentCandidateGates(input);

      assert.equal(result.status, 'failed');
      assert.equal(result.failedPhase, 'generated-source');
      assert.equal(result.baselineComparisonStatus, 'failed');
      assert.equal(result.baselineSyncStatus, 'blocked');
      assert.equal(result.candidateGateStatus, 'failed');
      assert.equal(result.generatedSourceDrift?.status, 'blocking');
      assert.match(result.checks.find((check) => check.phase === 'generated-source')?.reasons.join('\n') ?? '', new RegExp(classification));
    });
  }
});

test('blocks candidate gate when non-blocking generated-source drift lacks evidence', () => {
  const input = experiment02Candidate();
  input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
  input.evaluationReport.generatedSourceDrift = driftReport([
    { classification: 'format-only-drift', evidence: [] },
  ]);

  const result = evaluateExperimentCandidateGates(input);

  assert.equal(result.status, 'failed');
  assert.equal(result.failedPhase, 'generated-source');
  assert.equal(result.baselineComparisonStatus, 'failed');
  assert.equal(result.baselineSyncStatus, 'blocked');
  assert.equal(result.candidateGateStatus, 'failed');
  assert.equal(result.generatedSourceDrift?.status, 'blocking');
  assert.match(
    result.checks.find((check) => check.phase === 'generated-source')?.reasons.join('\n') ?? '',
    /add generated-source drift evidence/i
  );
});

test('blocks candidate gate when comparator report records missing evidence', () => {
  const input = experiment02Candidate();
  input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
  input.generatedSourceComparatorReport = {
    generatedSourceDrift: {
      status: 'missing-evidence',
      items: [],
      reasons: ['accepted generated-source root is not materialized locally'],
      allowedClaims: [],
      forbiddenClaims: [],
    },
  };

  const result = evaluateExperimentCandidateGates(input);

  assert.equal(result.status, 'failed');
  assert.equal(result.failedPhase, 'generated-source');
  assert.equal(result.generatedSourceDrift.status, 'missing-evidence');
  assert.match(result.checks.find((check) => check.phase === 'generated-source')?.reasons.join('\n') ?? '', /not materialized/i);
});

test('blocks candidate gate when non-blocking generated-source drift lacks owner', () => {
  const input = experiment02Candidate();
  input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
  input.evaluationReport.generatedSourceDrift = driftReport([
    { classification: 'format-only-drift', owner: '' },
  ]);

  const result = evaluateExperimentCandidateGates(input);

  assert.equal(result.status, 'failed');
  assert.equal(result.failedPhase, 'generated-source');
  assert.match(
    result.checks.find((check) => check.phase === 'generated-source')?.reasons.join('\n') ?? '',
    /assign generated-source drift owner/i
  );
});

test('blocks expected capability drift when visual diff gate is unavailable', () => {
  const input = experiment02Candidate();
  input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
  input.evaluationReport.generatedSourceDrift = driftReport([
    { classification: 'expected-capability-drift' },
  ]);
  delete input.manifest.gates.visual;

  const result = evaluateExperimentCandidateGates(input);

  assert.equal(result.status, 'failed');
  assert.equal(result.failedPhase, 'generated-source');
  assert.equal(result.candidateGateStatus, 'failed');
  assert.equal(result.checks.find((check) => check.phase === 'visual')?.status, 'not-applicable');
  assert.match(
    result.checks.find((check) => check.phase === 'generated-source')?.reasons.join('\n') ?? '',
    /requires passed visual diff evidence/i
  );
});

test('keeps strict baseline replay failed on generated-source hash mismatch', () => {
  const input = experiment02Candidate();
  input.runManifest.mode = 'archive-check';
  input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
  input.evaluationReport.generatedSourceDrift = driftReport([
    { classification: 'format-only-drift' },
  ]);

  const result = evaluateExperimentCandidateGates(input);

  assert.equal(result.status, 'failed');
  assert.equal(result.failedPhase, 'generated-source');
  assert.equal(result.baselineComparisonStatus, 'failed');
  assert.equal(result.baselineSyncStatus, 'blocked');
  assert.equal(result.candidateGateStatus, 'failed');
});

test('reports the first responsible phase for candidate regressions', async (context) => {
  const cases: Array<{
    name: string;
    phase: string;
    mutate: (input: ReturnType<typeof experiment02Candidate>) => void;
  }> = [
    {
      name: 'source identity',
      phase: 'source',
      mutate: (input) => {
        input.deliveryReport.sourceArtifact.sha256 = 'f'.repeat(64);
      },
    },
    {
      name: 'generated source',
      phase: 'generated-source',
      mutate: (input) => {
        input.runManifest.artifacts[0].sha256 = 'e'.repeat(64);
      },
    },
    {
      name: 'section coverage',
      phase: 'section-coverage',
      mutate: (input) => {
        input.deliveryReport.designIr.coverage.sections.classified = 9;
      },
    },
    {
      name: 'text coverage',
      phase: 'text-coverage',
      mutate: (input) => {
        input.deliveryReport.designIr.coverage.text.unmapped = 1;
      },
    },
    {
      name: 'asset coverage',
      phase: 'asset-coverage',
      mutate: (input) => {
        input.deliveryReport.designIr.coverage.assets.failed = 1;
      },
    },
    {
      name: 'runtime',
      phase: 'runtime',
      mutate: (input) => {
        input.verificationReport.checks.build.status = 'failed';
      },
    },
    {
      name: 'responsive',
      phase: 'responsive',
      mutate: (input) => {
        input.responsiveReport.targets[1].horizontalOverflow = true;
      },
    },
    {
      name: 'maintainability',
      phase: 'maintainability',
      mutate: (input) => {
        input.evaluationReport.maintainability.missingAssetPlaceholderCount = 1;
      },
    },
    {
      name: 'visual',
      phase: 'visual',
      mutate: (input) => {
        input.deliveryReport.visualReview.mismatchRatio = 0.02;
      },
    },
    {
      name: 'terminal decision',
      phase: 'terminal-decision',
      mutate: (input) => {
        input.evaluationReport.decision.action = 'continue-same-phase';
      },
    },
  ];

  for (const testCase of cases) {
    await context.test(testCase.name, () => {
      const input = experiment02Candidate();
      testCase.mutate(input);
      const result = evaluateExperimentCandidateGates(input);

      assert.equal(result.status, 'failed');
      assert.equal(result.failedPhase, testCase.phase);
      assert.equal(result.checks.find((check) => check.phase === testCase.phase)?.status, 'failed');
    });
  }
});

test('adapts Experiment 01 nested evaluation and marks unsupported gates not applicable', () => {
  const input = experiment02Candidate();
  input.manifest = {
    ...input.manifest,
    experimentId: 'experiment-01-cruip-simple-light',
    requirementId: 'REQ-EXP01-CRUIP',
    source: {
      ...input.manifest.source,
      sourceId: 'cruip-simple-light',
    },
    gates: {
      sections: { discovered: 6, classified: 6, ambiguous: 0 },
      text: { total: 54, mapped: 54, unmapped: 0 },
      assets: { candidates: 25, referenced: 25, exported: 14, failed: 0, deferred: 0 },
      visual: { status: 'passed', mismatchRatio: 0.009, maxMismatchRatio: 0.01 },
      acceptance: {
        status: 'ready-to-archive',
        finalAcceptance: 'eligible',
        decision: 'stop-and-archive',
      },
    },
  };
  input.runManifest = {
    ...input.runManifest,
    experimentId: input.manifest.experimentId,
    requirementId: input.manifest.requirementId,
    source: { ...input.manifest.source },
  };
  input.deliveryReport = {
    ...input.deliveryReport,
    requirementId: input.manifest.requirementId,
    changeId: input.manifest.experimentId,
    sourceArtifact: {
      ...input.deliveryReport.sourceArtifact,
      sourceId: input.manifest.source.sourceId,
    },
    designIr: {
      coverage: {
        sections: { discovered: 6, classified: 6, ambiguous: 0 },
        text: { total: 54, mapped: 54, unmapped: 0 },
        assets: { candidates: 25, referenced: 25, exported: 14, failed: 0, deferred: 0 },
      },
    },
    visualReview: {
      status: 'passed',
      mismatchRatio: 0.009,
      maxMismatchRatio: 0.01,
    },
  };
  input.evaluationReport = {
    gateEvaluation: {
      status: 'ready-to-archive',
      canAdvance: true,
      ownerPhase: 'polish-stop',
      decision: { action: 'stop-and-archive' },
    },
  };
  input.responsiveReport = undefined;

  const result = evaluateExperimentCandidateGates(input);

  assert.equal(result.status, 'passed');
  assert.equal(result.checks.find((check) => check.phase === 'responsive')?.status, 'not-applicable');
  assert.equal(result.checks.find((check) => check.phase === 'maintainability')?.status, 'not-applicable');
});

function experiment02Candidate(): {
  manifest: ExperimentBaselineManifest;
  runManifest: ExperimentRunManifest;
  deliveryReport: any;
  verificationReport: any;
  responsiveReport: any;
  evaluationReport: any;
  generatedSourceComparatorReport?: any;
} {
  const source = {
    sourceId: 'experiment-02-generalization-challenge',
    sourceMode: 'figma-api',
    sourceArtifactHash: 'a'.repeat(64),
    baselineHash: 'b'.repeat(64),
  };
  const generatedSource = {
    id: 'generated-source-tree',
    kind: 'directory' as const,
    classification: 'regenerable' as const,
    storage: 'regenerable' as const,
    role: 'generated-source' as const,
    locator: 'artifacts/candidates/run-1/generated/app',
    sizeBytes: 100,
    sha256: 'c'.repeat(64),
    tree: {
      algorithm: 'sha256-relative-path-file-digest-v1' as const,
      fileCount: 2,
      excludedDirectoryNames: ['.git', '.next', 'node_modules'],
    },
  };
  const manifest: ExperimentBaselineManifest = {
    schemaVersion: 'delivery-runner.experiment-baseline.v1',
    experimentId: 'experiment-02-generalization-challenge',
    requirementId: 'REQ-EXP02-GENERALIZATION',
    acceptedAt: '2026-08-27T00:00:00.000Z',
    acceptedRunId: 'accepted-run',
    source,
    artifacts: [{ ...generatedSource, locator: 'examples/generated/app' }],
    gates: {
      sections: { discovered: 10, classified: 10, ambiguous: 0 },
      text: { total: 114, mapped: 114, unmapped: 0 },
      assets: { candidates: 42, referenced: 42, exported: 42, failed: 0, deferred: 0 },
      responsive: [
        { id: 'desktop', role: 'primary-visual-baseline', width: 1440, height: 5344, horizontalOverflow: false },
        { id: 'mobile', role: 'responsive-behavior', width: 390, height: 844, horizontalOverflow: false },
      ],
      maintainability: {
        fullPageScreenshotSubstitution: false,
        handEditedGeneratedBusinessCode: false,
        missingAssetPlaceholderCount: 0,
        sourceArtifactsTraceable: true,
      },
      visual: { status: 'passed', mismatchRatio: 0.009, maxMismatchRatio: 0.01 },
      acceptance: {
        status: 'ready',
        finalAcceptance: 'eligible',
        decision: 'stop-and-archive',
        ownerPhase: 'polish-stop',
      },
    },
    updatePolicy: { requiresExplicitReason: true, preservePreviousManifest: true },
    updateHistory: [],
  };

  return {
    manifest,
    runManifest: {
      schemaVersion: 'delivery-runner.experiment-run.v1',
      runId: 'run-1',
      experimentId: manifest.experimentId,
      requirementId: manifest.requirementId,
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'cached-source',
      source: { ...source },
      artifacts: [generatedSource],
    },
    deliveryReport: {
      evidenceIdentity: { runId: 'run-1', ...source },
      requirementId: manifest.requirementId,
      changeId: manifest.experimentId,
      sourceArtifact: {
        sourceId: source.sourceId,
        sourceMode: source.sourceMode,
        sha256: source.sourceArtifactHash,
        baselineSha256: source.baselineHash,
      },
      designIr: {
        coverage: {
          sections: { discovered: 10, classified: 10, ambiguous: 0 },
          text: { total: 114, mapped: 114, unmapped: 0 },
          assets: { candidates: 42, referenced: 42, exported: 42, failed: 0, deferred: 0 },
        },
      },
      buildEvidence: { status: 'passed' },
      browserEvidence: { status: 'passed', screenshotStatus: 'captured' },
      visualReview: { status: 'passed', mismatchRatio: 0.009, maxMismatchRatio: 0.01 },
    },
    verificationReport: {
      evidenceIdentity: { runId: 'run-1', ...source },
      checks: {
        build: { status: 'passed' },
        browserRender: { status: 'passed' },
        screenshot: { status: 'captured' },
        visualDiff: { status: 'passed', mismatchRatio: 0.009, maxMismatchRatio: 0.01 },
      },
    },
    responsiveReport: {
      evidenceIdentity: { runId: 'run-1', ...source },
      status: 'passed',
      targets: [
        { id: 'desktop', role: 'primary-visual-baseline', width: 1440, height: 5344, renderStatus: 'captured', documentWidth: 1440, horizontalOverflow: false },
        { id: 'mobile', role: 'responsive-behavior', width: 390, height: 844, renderStatus: 'captured', documentWidth: 390, horizontalOverflow: false },
      ],
    },
    evaluationReport: {
      evidenceIdentity: { runId: 'run-1', ...source },
      status: 'ready',
      finalAcceptance: 'eligible',
      ownerPhase: 'polish-stop',
      decision: { action: 'stop-and-archive' },
      maintainability: {
        fullPageScreenshotSubstitution: false,
        handEditedGeneratedBusinessCode: false,
        missingAssetPlaceholderCount: 0,
        sourceArtifactsTraceable: true,
      },
    },
  };
}

function driftReport(
  items: Array<{
    classification: GeneratedSourceDriftClassification;
    evidence?: string[];
    owner?: string;
  }>
) {
  return {
    items: items.map((item, index) => ({
      path: index === 1 ? 'package-lock.json' : 'app/page.tsx',
      classification: item.classification,
      evidence: item.evidence ?? [`fixture ${item.classification}`],
      owner: item.owner ?? 'delivery-runner',
    })),
  };
}
