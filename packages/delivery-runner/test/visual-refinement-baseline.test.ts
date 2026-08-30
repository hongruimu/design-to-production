import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

import {
  evaluateVisualRefinementBaseline,
  experiment01RegressionBaselineManifest,
  runExperiment01RegressionBaseline,
  type Experiment01VisualRefinementLoopEvaluation,
  type VisualRefinementBaselineManifest,
} from '../src/index.ts';

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');

test('defines the accepted Experiment 01 regression baseline manifest', () => {
  const manifest: VisualRefinementBaselineManifest = experiment01RegressionBaselineManifest;

  assert.equal(manifest.schemaVersion, 'delivery-runner.visual-refinement-baseline.v0');
  assert.equal(manifest.target.requirementId, 'REQ-EXP01-CRUIP');
  assert.equal(manifest.target.changeId, 'experiment-01-cruip-simple-light');
  assert.equal(manifest.target.sourceId, 'cruip-simple-light');

  assert.equal(manifest.gates.source.expectedSourceMode, 'figma-api');
  assert.equal(manifest.gates.source.allowManualFallbackForAcceptance, false);
  assert.equal(manifest.gates.structure.discoveredSections, 6);
  assert.equal(manifest.gates.structure.classifiedSections, 6);
  assert.equal(manifest.gates.structure.maxAmbiguousSections, 0);
  assert.deepEqual(manifest.gates.text, {
    total: 54,
    mapped: 54,
    unmapped: 0,
  });
  assert.equal(manifest.gates.assets.candidates, 25);
  assert.equal(manifest.gates.assets.referenced, 25);
  assert.equal(manifest.gates.assets.exported, 14);
  assert.equal(manifest.gates.assets.failed, 0);
  assert.equal(manifest.gates.assets.deferred, 0);
  assert.equal(manifest.gates.assets.generatedAssets, 13);
  assert.equal(manifest.gates.assets.brokenAssetRequests, 0);
  assert.equal(manifest.gates.runtime.buildStatus, 'passed');
  assert.equal(manifest.gates.runtime.browserStatus, 'passed');
  assert.equal(manifest.gates.runtime.screenshotStatus, 'captured');
  assert.deepEqual(manifest.gates.runtime.viewport, { width: 1440, height: 4083 });
  assert.equal(manifest.gates.visual.status, 'passed');
  assert.equal(manifest.gates.visual.maxMismatchRatio, 0.01);
  assert.deepEqual(manifest.gates.dailyRunner.acceptedActions, ['stop-and-archive']);
  assert.equal(manifest.nextRecommendedChange.id, 'add-experiment-02-generalization-challenge');
});

test('records artifact policy for accepted and local-only evidence', () => {
  const policy = experiment01RegressionBaselineManifest.artifactPolicy;

  assert.ok(policy.versionedEvidence.includes('visual-refinement-loop/evaluation.json'));
  assert.ok(policy.versionedEvidence.includes('delivery-report.json'));
  assert.ok(policy.localOnlyEvidence.includes('no-token fallback runs'));
  assert.ok(policy.localOnlyEvidence.includes('ad-hoc screenshots'));
  assert.ok(policy.commitSafetyChecks.includes('reject token-like secrets'));
  assert.ok(policy.commitSafetyChecks.includes('require figma-api source mode'));
  assert.ok(policy.commitSafetyChecks.includes('require internally consistent artifact set'));
});

test('passes the accepted Experiment 01 visual refinement evidence', () => {
  const result = evaluateVisualRefinementBaseline({
    manifest: experiment01RegressionBaselineManifest,
    evaluation: acceptedEvaluation(),
  });

  assert.equal(result.schemaVersion, 'delivery-runner.visual-refinement-baseline-result.v0');
  assert.equal(result.status, 'passed');
  assert.equal(result.ownerPhase, 'polish-stop');
  assert.equal(result.ownerPackage, 'packages/delivery-runner');
  assert.equal(result.decision.action, 'stop-and-archive');
  assert.deepEqual(result.failures, []);
  assert.equal(result.nextRecommendedChange?.id, 'add-experiment-02-generalization-challenge');
});

test('fails fallback source evidence at the source completeness phase', () => {
  const evaluation = acceptedEvaluation();
  evaluation.contract.evidence.source!.sourceMode = 'manual-fallback';

  const result = evaluateVisualRefinementBaseline({
    manifest: experiment01RegressionBaselineManifest,
    evaluation,
  });

  assert.equal(result.status, 'failed');
  assert.equal(result.ownerPhase, 'source-completeness');
  assert.equal(result.ownerPackage, 'packages/source-adapters');
  assert.match(result.decision.reason, /figma-api/i);
  assert.match(result.failures[0].reason, /figma-api/i);
  assert.equal(result.failures[0].evidencePaths.sourceMetadataPath, '/workspace/artifacts/source/metadata.json');
});

test('fails text, structure, asset, runtime, visual, and daily-runner regressions with owner evidence', () => {
  const cases: Array<{
    name: string;
    mutate: (evaluation: Experiment01VisualRefinementLoopEvaluation) => void;
    ownerPhase: string;
    ownerPackage: string;
    reason: RegExp;
  }> = [
    {
      name: 'structure coverage dropped',
      mutate: (evaluation) => {
        evaluation.contract.evidence.structure!.classifiedSections = 5;
      },
      ownerPhase: 'structure-coverage',
      ownerPackage: 'packages/design-understanding',
      reason: /classified sections/i,
    },
    {
      name: 'asset coverage dropped',
      mutate: (evaluation) => {
        evaluation.contract.evidence.assets!.referenced = 24;
      },
      ownerPhase: 'asset-coverage',
      ownerPackage: 'packages/project-generator',
      reason: /referenced assets/i,
    },
    {
      name: 'text coverage dropped',
      mutate: (evaluation) => {
        evaluation.contract.evidence.text!.mapped = 53;
        evaluation.contract.evidence.text!.unmapped = 1;
        evaluation.contract.evidence.text!.unmappedNodeIds = ['201:10'];
      },
      ownerPhase: 'text-typography',
      ownerPackage: 'packages/design-understanding',
      reason: /text coverage/i,
    },
    {
      name: 'runtime failed',
      mutate: (evaluation) => {
        evaluation.contract.evidence.runtime!.buildStatus = 'failed';
      },
      ownerPhase: 'runtime-viewport',
      ownerPackage: 'packages/verification-loop',
      reason: /build status/i,
    },
    {
      name: 'visual mismatch exceeded threshold',
      mutate: (evaluation) => {
        evaluation.contract.evidence.visual!.mismatchRatio = 0.02;
      },
      ownerPhase: 'polish-stop',
      ownerPackage: 'packages/delivery-runner',
      reason: /mismatch ratio/i,
    },
    {
      name: 'daily runner decision regressed',
      mutate: (evaluation) => {
        evaluation.gateEvaluation.decision = {
          action: 'continue-same-phase',
          reason: 'Text and typography coverage is incomplete: 1 unmapped text node(s).',
        };
      },
      ownerPhase: 'polish-stop',
      ownerPackage: 'packages/delivery-runner',
      reason: /daily runner decision/i,
    },
  ];

  for (const scenario of cases) {
    const evaluation = acceptedEvaluation();
    scenario.mutate(evaluation);

    const result = evaluateVisualRefinementBaseline({
      manifest: experiment01RegressionBaselineManifest,
      evaluation,
    });

    assert.equal(result.status, 'failed', scenario.name);
    assert.equal(result.ownerPhase, scenario.ownerPhase, scenario.name);
    assert.equal(result.ownerPackage, scenario.ownerPackage, scenario.name);
    assert.match(result.failures[0].reason, scenario.reason, scenario.name);
    assert.equal(result.failures[0].evidencePaths.deliveryReportPath, '/workspace/artifacts/delivery-report.json');
  }
});

test('fails accepted evidence files that contain token-like secrets without echoing values', () => {
  const leakedToken = 'figd_secret_token_value';
  const result = evaluateVisualRefinementBaseline({
    manifest: experiment01RegressionBaselineManifest,
    evaluation: acceptedEvaluation(),
    evidenceFiles: [
      {
        path: '/workspace/artifacts/source/metadata.json',
        content: JSON.stringify({ accessToken: leakedToken }),
      },
    ],
  });

  assert.equal(result.status, 'failed');
  assert.equal(result.ownerPhase, 'workflow-readiness');
  assert.equal(result.ownerPackage, 'packages/delivery-runner');
  assert.match(result.failures[0].reason, /secret-like evidence/i);
  assert.match(result.failures[0].reason, /metadata\.json/);
  assert.doesNotMatch(JSON.stringify(result), new RegExp(leakedToken));
});

test('fails stale or mixed artifact evidence when paths disagree inside the evaluation', () => {
  const evaluation = acceptedEvaluation();
  evaluation.contract.evidence.visual!.screenshotPath = '/workspace/artifacts/screenshots/stale.png';

  const result = evaluateVisualRefinementBaseline({
    manifest: experiment01RegressionBaselineManifest,
    evaluation,
  });

  assert.equal(result.status, 'failed');
  assert.equal(result.ownerPhase, 'workflow-readiness');
  assert.equal(result.ownerPackage, 'packages/delivery-runner');
  assert.match(result.failures[0].reason, /stale or mixed/i);
  assert.match(result.failures[0].reason, /screenshot/i);
});

test('normal check mode reports read-only baseline update state without mutating the manifest', () => {
  const manifest = structuredClone(experiment01RegressionBaselineManifest);
  const before = JSON.stringify(manifest);

  const result = evaluateVisualRefinementBaseline({
    manifest,
    evaluation: acceptedEvaluation(),
    mode: 'check',
  });

  assert.equal(result.status, 'passed');
  assert.deepEqual(result.baselineUpdate, {
    mode: 'check',
    manifestUpdated: false,
  });
  assert.equal(JSON.stringify(manifest), before);
});

test('explicit update mode requires an update reason and still does not mutate the manifest', () => {
  const manifest = structuredClone(experiment01RegressionBaselineManifest);
  const before = JSON.stringify(manifest);

  const missingReason = evaluateVisualRefinementBaseline({
    manifest,
    evaluation: acceptedEvaluation(),
    mode: 'update',
  });

  assert.equal(missingReason.status, 'failed');
  assert.equal(missingReason.ownerPhase, 'workflow-readiness');
  assert.match(missingReason.failures[0].reason, /baseline update reason/i);
  assert.equal(JSON.stringify(manifest), before);

  const withReason = evaluateVisualRefinementBaseline({
    manifest,
    evaluation: acceptedEvaluation(),
    mode: 'update',
    updateReason: 'upstream Figma design changed',
  });

  assert.equal(withReason.baselineUpdate.mode, 'update');
  assert.equal(withReason.baselineUpdate.manifestUpdated, false);
  assert.equal(withReason.baselineUpdate.reason, 'upstream Figma design changed');
  assert.equal(JSON.stringify(manifest), before);
});

test('runs the Experiment 01 regression baseline from an existing evaluation file', async () => {
  const workspace = await createBaselineWorkspace('baseline-runner-pass-', acceptedEvaluation());

  try {
    const result = await runExperiment01RegressionBaseline({
      evaluationPath: workspace.evaluationPath,
    });

    assert.equal(result.status, 'passed');
    assert.equal(result.ownerPhase, 'polish-stop');
    assert.equal(result.nextRecommendedChange?.id, 'add-experiment-02-generalization-challenge');
  } finally {
    await rm(workspace.root, { recursive: true, force: true });
  }
});

test('does not silently skip missing required Experiment 01 evidence files', async () => {
  const workspace = await createBaselineWorkspace(
    'baseline-runner-missing-evidence-',
    acceptedEvaluation(),
    { materializeEvidence: false }
  );

  try {
    const input = {
      evaluationPath: workspace.evaluationPath,
      scanEvidenceFiles: false,
    };
    const result = await runExperiment01RegressionBaseline(input);

    assert.equal(result.status, 'failed');
    assert.equal(result.ownerPhase, 'workflow-readiness');
    assert.match(result.failures[0].reason, /required evidence file .* is missing/i);
  } finally {
    await rm(workspace.root, { recursive: true, force: true });
  }
});

test('Experiment 01 regression baseline script exits zero on pass and non-zero on regression', async () => {
  const passingWorkspace = await createBaselineWorkspace('baseline-script-pass-', acceptedEvaluation());
  const failingEvaluation = acceptedEvaluation();
  failingEvaluation.contract.evidence.source!.sourceMode = 'manual-fallback';
  const failingWorkspace = await createBaselineWorkspace('baseline-script-fail-', failingEvaluation);

  try {
    const passing = await execFileAsync(
      process.execPath,
      ['--experimental-strip-types', './run-experiment-01-regression-baseline.mjs'],
      {
        cwd: repoRoot,
        env: {
          ...process.env,
          EXPERIMENT_01_BASELINE_EVALUATION_PATH: passingWorkspace.evaluationPath,
        },
      }
    );
    const passingOutput = JSON.parse(passing.stdout);

    assert.equal(passingOutput.status, 'passed');
    assert.equal(passingOutput.nextRecommendedChange.id, 'add-experiment-02-generalization-challenge');

    await assert.rejects(
      execFileAsync(
        process.execPath,
        ['--experimental-strip-types', './run-experiment-01-regression-baseline.mjs'],
        {
          cwd: repoRoot,
          env: {
            ...process.env,
            EXPERIMENT_01_BASELINE_EVALUATION_PATH: failingWorkspace.evaluationPath,
          },
        }
      ),
      (error: { stdout?: string; code?: number }) => {
        assert.equal(error.code, 1);
        const output = JSON.parse(error.stdout ?? '{}');
        assert.equal(output.status, 'failed');
        assert.equal(output.ownerPhase, 'source-completeness');
        return true;
      }
    );
  } finally {
    await rm(passingWorkspace.root, { recursive: true, force: true });
    await rm(failingWorkspace.root, { recursive: true, force: true });
  }
});

test('root package exposes the Experiment 01 regression baseline npm script', async () => {
  const packageJson = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8'));

  assert.equal(
    packageJson.scripts['baseline:experiment-01'],
    'node --experimental-strip-types ./run-experiment-01-regression-baseline.mjs'
  );
});

function acceptedEvaluation(): Experiment01VisualRefinementLoopEvaluation {
  return {
    schemaVersion: 'delivery-runner.experiment-01-visual-refinement-evaluation.v0',
    contract: {
      schemaVersion: 'delivery-runner.visual-refinement-loop.v0',
      target: {
        requirementId: 'REQ-EXP01-CRUIP',
        changeId: 'experiment-01-cruip-simple-light',
        sourceId: 'cruip-simple-light',
      },
      state: {
        phase: 'polish-stop',
        iteration: 1,
        maxIterations: 20,
        currentMismatchRatio: 0.00924021008517702,
        noImprovementCount: 0,
      },
      artifacts: {
        sourceMetadataPath: '/workspace/artifacts/source/metadata.json',
        designIrPath: '/workspace/artifacts/design-ir.json',
        generatedProjectPath: '/workspace/generated/cruip-simple-light',
        environmentReportPath: '/workspace/artifacts/environment-report.json',
        screenshotPath: '/workspace/artifacts/screenshots/home-workflow.png',
        diffPath: '/workspace/artifacts/diff/home-workflow.png',
        verificationReportPath: '/workspace/artifacts/verification-report.json',
        deliveryReportPath: '/workspace/artifacts/delivery-report.json',
        deployDryRunPath: '/workspace/artifacts/deploy-dry-run.json',
      },
      evidence: {
        source: {
          sourceMode: 'figma-api',
          sourceMetadataPath: '/workspace/artifacts/source/metadata.json',
          sourceArtifactHash: 'a'.repeat(64),
          baselineHash: 'b'.repeat(64),
          capturedAt: '2026-08-27T01:12:45.290Z',
          warnings: [],
          providerExportFailures: [],
        },
        structure: {
          discoveredSections: 6,
          classifiedSections: 6,
          ambiguousSections: 0,
          sourceBackedSectionNodeIds: ['201:446', '201:281', '201:4', '201:250', '201:263', '201:458'],
          generatedSections: 6,
        },
        text: {
          total: 54,
          mapped: 54,
          unmapped: 0,
          unmappedNodeIds: [],
        },
        assets: {
          candidates: 25,
          referenced: 25,
          exported: 14,
          failed: 0,
          deferred: 0,
          generatedAssets: 13,
          brokenAssetRequests: 0,
        },
        runtime: {
          buildStatus: 'passed',
          browserStatus: 'passed',
          screenshotStatus: 'captured',
          previewUrl: 'http://127.0.0.1:3101/',
          viewport: { width: 1440, height: 4083 },
          warnings: [],
        },
        visual: {
          status: 'passed',
          baselinePath: '/workspace/artifacts/source/figma-frame.png',
          screenshotPath: '/workspace/artifacts/screenshots/home-workflow.png',
          diffPath: '/workspace/artifacts/diff/home-workflow.png',
          mismatchPixels: 54328,
          mismatchRatio: 0.00924021008517702,
          maxMismatchRatio: 0.01,
          knownDifferences: [],
          manualFollowUps: [],
          blockers: [],
          reviewGate: false,
        },
        handoff: {
          deployDryRunPath: '/workspace/artifacts/deploy-dry-run.json',
          provider: 'self-hosted-preview',
          mode: 'dry-run',
          artifactPath: '/workspace/generated/cruip-simple-light',
          expectedUrl: 'http://127.0.0.1:3101/',
        },
      },
      gates: {
        maxMismatchRatio: 0.01,
        requireRealTokenForAcceptance: true,
        requireHumanReviewForWideViewport: true,
        forbidFullPageScreenshotSubstitution: true,
        forbidHandEditedGeneratedBusinessCode: true,
      },
      decision: {
        action: 'stop-and-archive',
        reason: 'Visual refinement evidence satisfies polish-stop acceptance gates.',
      },
    },
    gateEvaluation: {
      phase: 'polish-stop',
      ownerPhase: 'polish-stop',
      status: 'ready-to-archive',
      canAdvance: true,
      blockers: [],
      decision: {
        action: 'stop-and-archive',
        reason: 'Visual refinement evidence satisfies polish-stop acceptance gates.',
      },
    },
  };
}

async function createBaselineWorkspace(
  prefix: string,
  evaluation: Experiment01VisualRefinementLoopEvaluation,
  options: { materializeEvidence?: boolean } = {}
): Promise<{
  root: string;
  evaluationPath: string;
}> {
  const root = await mkdtemp(path.join(tmpdir(), prefix));
  const evaluationPath = path.join(root, 'evaluation.json');
  const preparedEvaluation = structuredClone(evaluation);
  const artifactRoot = path.join(root, 'artifacts');
  const generatedProjectPath = path.join(root, 'generated', 'cruip-simple-light');
  const artifactPaths = {
    sourceMetadataPath: path.join(artifactRoot, 'source', 'metadata.json'),
    designIrPath: path.join(artifactRoot, 'design-ir.json'),
    generatedProjectPath,
    environmentReportPath: path.join(artifactRoot, 'environment-report.json'),
    screenshotPath: path.join(artifactRoot, 'screenshots', 'home-workflow.png'),
    diffPath: path.join(artifactRoot, 'diff', 'home-workflow.png'),
    verificationReportPath: path.join(artifactRoot, 'verification-report.json'),
    deliveryReportPath: path.join(artifactRoot, 'delivery-report.json'),
    deployDryRunPath: path.join(artifactRoot, 'deploy-dry-run.json'),
  };

  preparedEvaluation.contract.artifacts = artifactPaths;
  preparedEvaluation.contract.evidence.source!.sourceMetadataPath = artifactPaths.sourceMetadataPath;
  preparedEvaluation.contract.evidence.visual!.screenshotPath = artifactPaths.screenshotPath;
  preparedEvaluation.contract.evidence.visual!.diffPath = artifactPaths.diffPath;
  preparedEvaluation.contract.evidence.handoff!.deployDryRunPath = artifactPaths.deployDryRunPath;

  await mkdir(root, { recursive: true });

  if (options.materializeEvidence !== false) {
    await mkdir(path.dirname(artifactPaths.sourceMetadataPath), { recursive: true });
    await mkdir(path.dirname(artifactPaths.screenshotPath), { recursive: true });
    await mkdir(path.dirname(artifactPaths.diffPath), { recursive: true });
    await mkdir(generatedProjectPath, { recursive: true });

    for (const filePath of [
      artifactPaths.sourceMetadataPath,
      artifactPaths.designIrPath,
      artifactPaths.environmentReportPath,
      artifactPaths.verificationReportPath,
      artifactPaths.deliveryReportPath,
      artifactPaths.deployDryRunPath,
    ]) {
      await writeFile(filePath, '{}\n', 'utf8');
    }

    await writeFile(artifactPaths.screenshotPath, 'png', 'utf8');
    await writeFile(artifactPaths.diffPath, 'png', 'utf8');
  }

  await writeFile(evaluationPath, `${JSON.stringify(preparedEvaluation, null, 2)}\n`, 'utf8');

  return { root, evaluationPath };
}
