import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  createDeliveryReport,
  createExperiment01VisualRefinementLoopEvaluation,
  createExperiment01VisualRefinementWorkflowOutput,
  evaluateExperiment01VisualRefinementArtifacts,
  writeExperiment01VisualRefinementLoopEvaluation,
} from '../src/index.ts';

test('evaluates Experiment 01 visual refinement artifacts without rerunning source ingest', () => {
  const deliveryReport = createExperimentDeliveryReport();

  const result = createExperiment01VisualRefinementLoopEvaluation({
    deliveryReport,
    artifacts: artifactReferences(),
    viewport: { width: 1440, height: 4083 },
    iteration: 18,
    maxIterations: 20,
  });

  assert.equal(result.contract.schemaVersion, 'delivery-runner.visual-refinement-loop.v0');
  assert.equal(result.contract.target.requirementId, 'REQ-EXP01-CRUIP');
  assert.equal(result.contract.target.changeId, 'experiment-01-cruip-simple-light');
  assert.equal(result.contract.target.sourceId, 'cruip-simple-light');
  assert.equal(result.contract.state.phase, 'polish-stop');
  assert.equal(result.contract.state.iteration, 18);
  assert.equal(result.contract.evidence.source?.sourceMode, 'figma-api');
  assert.equal(result.contract.evidence.structure?.classifiedSections, 6);
  assert.equal(result.contract.evidence.assets?.brokenAssetRequests, 0);
  assert.equal(result.contract.evidence.runtime?.viewport?.width, 1440);
  assert.equal(result.contract.evidence.visual?.mismatchRatio, 0.009);
  assert.equal(result.gateEvaluation.ownerPhase, 'polish-stop');
  assert.equal(result.gateEvaluation.decision.action, 'stop-and-archive');
  assert.equal(result.contract.decision?.action, 'stop-and-archive');
});

test('writes Experiment 01 visual refinement evaluation output', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-01-visual-refinement-'));

  try {
    const outputPath = path.join(workspace, 'visual-refinement-loop', 'evaluation.json');
    const evidenceIdentity = {
      runId: 'provider-refresh-run',
      sourceId: 'cruip-simple-light',
      sourceArtifactHash: 'a'.repeat(64),
      baselineHash: 'b'.repeat(64),
    };
    const result = await writeExperiment01VisualRefinementLoopEvaluation({
      outputPath,
      deliveryReport: {
        ...createExperimentDeliveryReport(),
        evidenceIdentity,
      },
      artifacts: artifactReferences(),
      viewport: { width: 1440, height: 4083 },
      iteration: 18,
      maxIterations: 20,
    });

    assert.equal(result.path, outputPath);

    const written = JSON.parse(await readFile(outputPath, 'utf8'));

    assert.deepEqual(written.evidenceIdentity, evidenceIdentity);
    assert.equal(written.contract.schemaVersion, 'delivery-runner.visual-refinement-loop.v0');
    assert.equal(written.gateEvaluation.decision.action, 'stop-and-archive');
    assert.equal(written.contract.artifacts.deliveryReportPath, '/workspace/artifacts/delivery-report.json');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('evaluates Experiment 01 visual refinement artifacts from existing report files', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-01-existing-artifacts-'));

  try {
    const deliveryReportPath = path.join(workspace, 'delivery-report.json');
    const sourceMetadataPath = path.join(workspace, 'source', 'metadata.json');
    const designIrPath = path.join(workspace, 'design-ir.json');
    const outputPath = path.join(workspace, 'visual-refinement-loop', 'evaluation.json');
    const deliveryReport = createExperimentDeliveryReport({
      sourceMetadataPath,
      designIrPath,
      deliveryReportPath,
    });

    await writeJson(deliveryReportPath, deliveryReport);
    await writeJson(sourceMetadataPath, {
      warnings: ['Source API rate limit was retried.'],
      artifacts: {
        nodeAssets: [
          { status: 'exported', nodeId: 'hero-image' },
          { status: 'failed', nodeId: 'avatar-stack' },
        ],
      },
    });
    await writeJson(designIrPath, {
      page: {
        width: 1440,
        height: 4083,
      },
    });

    const result = await evaluateExperiment01VisualRefinementArtifacts({
      deliveryReportPath,
      outputPath,
      iteration: 7,
    });

    assert.equal(result.path, outputPath);
    assert.equal(result.evaluation.contract.artifacts.deliveryReportPath, deliveryReportPath);
    assert.equal(result.evaluation.contract.artifacts.sourceMetadataPath, sourceMetadataPath);
    assert.equal(result.evaluation.contract.artifacts.designIrPath, designIrPath);
    assert.equal(result.evaluation.contract.evidence.runtime?.viewport?.width, 1440);
    assert.deepEqual(result.evaluation.contract.evidence.source?.warnings, ['Source API rate limit was retried.']);
    assert.deepEqual(result.evaluation.contract.evidence.source?.providerExportFailures, ['avatar-stack']);

    const written = JSON.parse(await readFile(outputPath, 'utf8'));

    assert.equal(written.gateEvaluation.decision.action, 'continue-same-phase');
    assert.equal(written.gateEvaluation.ownerPhase, 'source-completeness');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('creates workflow output with visual refinement evaluation path and decision', () => {
  const evaluation = createExperiment01VisualRefinementLoopEvaluation({
    deliveryReport: createExperimentDeliveryReport(),
    artifacts: artifactReferences(),
    viewport: { width: 1440, height: 4083 },
  });
  const output = createExperiment01VisualRefinementWorkflowOutput({
    status: 'passed',
    readyForReview: true,
    blockers: [],
    paths: {
      ...artifactReferences(),
      sourceMetadata: '/workspace/artifacts/source/metadata.json',
      environmentReport: '/workspace/artifacts/environment-report.json',
      visualDiff: '/workspace/artifacts/diff/home.png',
      deploymentManifest: '/workspace/artifacts/deploy-dry-run.json',
    },
    visualRefinementLoopEvaluation: {
      path: '/workspace/artifacts/visual-refinement-loop/evaluation.json',
      evaluation,
    },
  });

  assert.equal(output.paths.visualRefinementLoopEvaluation, '/workspace/artifacts/visual-refinement-loop/evaluation.json');
  assert.equal(output.visualRefinementLoop.evaluationPath, '/workspace/artifacts/visual-refinement-loop/evaluation.json');
  assert.equal(output.visualRefinementLoop.ownerPhase, 'polish-stop');
  assert.equal(output.visualRefinementLoop.decision.action, 'stop-and-archive');
});

test('writes ledger entry from evaluated Experiment 01 artifacts without exposing secrets', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-01-ledger-adoption-'));

  try {
    const deliveryReportPath = path.join(workspace, 'delivery-report.json');
    const sourceMetadataPath = path.join(workspace, 'source', 'metadata.json');
    const designIrPath = path.join(workspace, 'design-ir.json');
    const deliveryReport = createExperimentDeliveryReport({
      sourceMetadataPath,
      designIrPath,
      deliveryReportPath,
    });

    await writeJson(deliveryReportPath, deliveryReport);
    await writeJson(sourceMetadataPath, {
      warnings: [],
      artifacts: {
        nodeAssets: [],
      },
    });
    await writeJson(designIrPath, {
      page: {
        width: 1440,
        height: 4083,
      },
    });

    const result = await evaluateExperiment01VisualRefinementArtifacts({
      deliveryReportPath,
      iteration: 8,
      ledger: {
        artifactRoot: workspace,
        timestamp: '2026-08-27T00:00:00.000Z',
        previousMismatchRatio: 0.02,
        dominantVisualGap: 'final polish verification',
        filesChanged: ['packages/delivery-runner/src/visual-refinement-experiment.ts'],
        testsRun: [
          {
            command: 'cd packages/delivery-runner && npm test -- test/visual-refinement-experiment.test.ts',
            status: 'passed',
          },
        ],
        negativeProbe: {
          hypothesis: 'Probe token-backed export fallback.',
          result: 'Disabled because it is not needed for this state.',
          enabledByDefault: false,
          accessToken: 'figd_secret_token_value',
        },
      },
    });

    assert.equal(result.ledger?.entry.phase, result.evaluation.gateEvaluation.ownerPhase);
    assert.equal(result.ledger?.entry.ownerPackage, 'packages/delivery-runner');
    assert.equal(result.ledger?.entry.decision.action, 'stop-and-archive');
    assert.equal(result.ledger?.entry.evidencePaths.deliveryReportPath, deliveryReportPath);
    assert.equal(result.ledger?.entry.evidencePaths.designIrPath, designIrPath);
    assert.deepEqual(result.ledger?.entry.mismatch, { before: 0.02, after: 0.009 });
    assert.equal(result.ledger?.entry.testsRun[0]?.status, 'passed');

    const ledgerJson = await readFile(result.ledger?.path ?? '', 'utf8');
    assert.equal(ledgerJson.includes('figd_secret_token_value'), false);
    assert.equal(ledgerJson.includes('accessToken'), false);
    assert.equal(JSON.parse(ledgerJson).negativeProbe.enabledByDefault, false);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rolls back evaluated Experiment 01 artifacts when mismatch regresses', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-01-rollback-adoption-'));

  try {
    const deliveryReportPath = path.join(workspace, 'delivery-report.json');
    const sourceMetadataPath = path.join(workspace, 'source', 'metadata.json');
    const designIrPath = path.join(workspace, 'design-ir.json');

    await writeJson(deliveryReportPath, createExperimentDeliveryReport({
      sourceMetadataPath,
      designIrPath,
      deliveryReportPath,
    }));
    await writeJson(sourceMetadataPath, {
      warnings: [],
      artifacts: {
        nodeAssets: [],
      },
    });
    await writeJson(designIrPath, {
      page: {
        width: 1440,
        height: 4083,
      },
    });

    const result = await evaluateExperiment01VisualRefinementArtifacts({
      deliveryReportPath,
      previousMismatchRatio: 0.008,
      ledger: {
        artifactRoot: workspace,
        previousMismatchRatio: 0.008,
      },
    });

    assert.equal(result.evaluation.gateEvaluation.status, 'requires-rollback');
    assert.equal(result.evaluation.gateEvaluation.decision.action, 'rollback-change');
    assert.equal(result.evaluation.contract.state.previousMismatchRatio, 0.008);
    assert.deepEqual(result.ledger?.entry.mismatch, { before: 0.008, after: 0.009 });
    assert.equal(result.ledger?.entry.decision.action, 'rollback-change');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

function createExperimentDeliveryReport(
  overrides: {
    sourceMetadataPath?: string;
    designIrPath?: string;
    deliveryReportPath?: string;
  } = {}
) {
  return createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    generatedAt: '2026-08-20T00:00:00.000Z',
    sourceArtifact: {
      sourceId: 'cruip-simple-light',
      sourceKind: 'figma-api',
      sourceMode: 'figma-api',
      originalPath: 'https://www.figma.com/file/AbC123/Cruip-Simple-Light?node-id=1-2',
      rawPath: '/workspace/artifacts/source/figma-node-tree.json',
      nodeTreePath: '/workspace/artifacts/source/figma-node-tree.json',
      baselineImagePath: '/workspace/artifacts/source/figma-frame.png',
      metadataPath: overrides.sourceMetadataPath ?? '/workspace/artifacts/source/metadata.json',
      sha256: 'a'.repeat(64),
      baselineSha256: 'b'.repeat(64),
      capturedAt: '2026-08-20T00:00:00.000Z',
    },
    designIr: {
      path: overrides.designIrPath ?? '/workspace/artifacts/design-ir.json',
      schemaVersion: 'design-understanding.design-ir.v0',
      pageName: 'Cruip Simple Light',
      sectionCount: 6,
      coverage: {
        sections: {
          discovered: 6,
          classified: 6,
          ambiguous: 0,
          sourceBackedNodeIds: ['header', 'hero', 'product-preview', 'features', 'cta', 'footer'],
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
          exported: 25,
          failed: 0,
          deferred: 0,
        },
        ambiguities: {
          count: 0,
          nodeIds: [],
          reasons: [],
        },
      },
    },
    generatedProject: {
      path: '/workspace/generated/cruip-simple-light',
      framework: 'nextjs',
      buildCommand: 'npm run build',
      generatedSectionCount: 6,
      assetCount: 25,
      brokenAssetRequestCount: 0,
    },
    environmentReport: {
      path: '/workspace/artifacts/environment-report.json',
      installCommand: 'npm install',
      buildCommand: 'npm run build',
      runCommand: 'npm run dev',
      browserEngine: 'chromium',
    },
    verificationReport: {
      path: '/workspace/artifacts/verification-report.json',
      build: { command: 'npm run build', status: 'passed', logPath: '/workspace/artifacts/build.log' },
      browser: { status: 'passed', url: 'http://127.0.0.1:3101/', engine: 'chromium' },
      screenshot: { status: 'captured', path: '/workspace/artifacts/screenshots/home.png' },
      visualDiff: {
        status: 'passed',
        baselinePath: '/workspace/artifacts/source/figma-frame.png',
        screenshotPath: '/workspace/artifacts/screenshots/home.png',
        diffPath: '/workspace/artifacts/diff/home.png',
        mismatchPixels: 54328,
        mismatchRatio: 0.009,
        maxMismatchRatio: 0.01,
        knownDifferences: [],
        blockers: [],
        reviewGate: false,
      },
      manualFollowUps: [],
    },
    deploymentHandoff: {
      path: '/workspace/artifacts/deploy-dry-run.json',
      provider: 'self-hosted-preview',
      mode: 'dry-run',
      artifactPath: '/workspace/generated/cruip-simple-light',
      expectedUrl: 'http://127.0.0.1:3101/',
    },
});
}

function artifactReferences() {
  return {
    sourceMetadataPath: '/workspace/artifacts/source/metadata.json',
    designIrPath: '/workspace/artifacts/design-ir.json',
    generatedProjectPath: '/workspace/generated/cruip-simple-light',
    environmentReportPath: '/workspace/artifacts/environment-report.json',
    screenshotPath: '/workspace/artifacts/screenshots/home.png',
    diffPath: '/workspace/artifacts/diff/home.png',
    verificationReportPath: '/workspace/artifacts/verification-report.json',
    deliveryReportPath: '/workspace/artifacts/delivery-report.json',
    deployDryRunPath: '/workspace/artifacts/deploy-dry-run.json',
  };
}

async function writeJson(outputPath: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}
