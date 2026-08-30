import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import test from 'node:test';

import {
  createDeliveryReport,
  runExperiment01VisualRefinementDailyRunner,
} from '../src/index.ts';

const execFileAsync = promisify(execFile);

const repoRoot = path.resolve(import.meta.dirname, '../../..');

test('creates a daily handoff from existing Experiment 01 artifacts without writing ledger by default', async () => {
  const workspace = await createArtifactSet('daily-runner-handoff-');

  try {
    const result = await runExperiment01VisualRefinementDailyRunner({
      deliveryReportPath: workspace.deliveryReportPath,
      evaluationOutputPath: workspace.evaluationOutputPath,
      iteration: 12,
    });

    assert.equal(result.schemaVersion, 'delivery-runner.visual-refinement-daily-handoff.v0');
    assert.equal(result.evaluationPath, workspace.evaluationOutputPath);
    assert.equal(result.ownerPhase, 'polish-stop');
    assert.equal(result.ownerPackage, 'packages/delivery-runner');
    assert.equal(result.decision.action, 'stop-and-archive');
    assert.equal(result.evidencePaths.deliveryReportPath, workspace.deliveryReportPath);
    assert.match(result.recommendedNextStep, /archive/i);
    assert.equal(result.ledgerPath, undefined);

    await assert.rejects(stat(path.join(workspace.root, 'visual-refinement-loop', 'iterations')), {
      code: 'ENOENT',
    });
  } finally {
    await rm(workspace.root, { recursive: true, force: true });
  }
});

test('recommends rollback when the daily runner detects mismatch regression', async () => {
  const workspace = await createArtifactSet('daily-runner-rollback-');

  try {
    const result = await runExperiment01VisualRefinementDailyRunner({
      deliveryReportPath: workspace.deliveryReportPath,
      evaluationOutputPath: workspace.evaluationOutputPath,
      previousMismatchRatio: 0.008,
      ledger: {
        artifactRoot: workspace.root,
        previousMismatchRatio: 0.008,
        testsRun: [
          {
            command: 'cd packages/delivery-runner && npm test -- test/visual-refinement-daily-runner.test.ts',
            status: 'passed',
          },
        ],
      },
    });

    assert.equal(result.decision.action, 'rollback-change');
    assert.equal(result.ownerPhase, 'polish-stop');
    assert.equal(result.ownerPackage, 'packages/delivery-runner');
    assert.match(result.recommendedNextStep, /Rollback or disable/);
    assert.match(result.ledgerPath ?? '', /visual-refinement-loop\/iterations\/polish-stop-iteration-001\.json$/);

    const ledger = JSON.parse(await readFile(result.ledgerPath ?? '', 'utf8'));
    assert.deepEqual(ledger.mismatch, { before: 0.008, after: 0.009 });
    assert.equal(ledger.decision.action, 'rollback-change');
  } finally {
    await rm(workspace.root, { recursive: true, force: true });
  }
});

test('Experiment 01 daily runner script prints machine-readable handoff output', async () => {
  const workspace = await createArtifactSet('daily-runner-script-');

  try {
    const { stdout } = await execFileAsync(
      process.execPath,
      ['--experimental-strip-types', './run-experiment-01-daily-runner.mjs'],
      {
        cwd: repoRoot,
        env: {
          ...process.env,
          EXPERIMENT_01_ARTIFACT_ROOT: workspace.root,
          EXPERIMENT_01_DELIVERY_REPORT_PATH: workspace.deliveryReportPath,
          VISUAL_REFINEMENT_LOOP_OUTPUT_PATH: workspace.evaluationOutputPath,
        },
      }
    );
    const output = JSON.parse(stdout);

    assert.equal(output.evaluationPath, workspace.evaluationOutputPath);
    assert.equal(output.ownerPhase, 'polish-stop');
    assert.equal(output.ownerPackage, 'packages/delivery-runner');
    assert.equal(output.decision.action, 'stop-and-archive');
    assert.equal(output.evidencePaths.deliveryReportPath, workspace.deliveryReportPath);
    assert.equal(output.ledgerPath, undefined);
  } finally {
    await rm(workspace.root, { recursive: true, force: true });
  }
});

async function createArtifactSet(prefix: string): Promise<{
  root: string;
  deliveryReportPath: string;
  evaluationOutputPath: string;
}> {
  const root = await mkdtemp(path.join(tmpdir(), prefix));
  const deliveryReportPath = path.join(root, 'delivery-report.json');
  const sourceMetadataPath = path.join(root, 'source', 'metadata.json');
  const designIrPath = path.join(root, 'design-ir.json');
  const evaluationOutputPath = path.join(root, 'visual-refinement-loop', 'evaluation.json');

  await writeJson(deliveryReportPath, createExperimentDeliveryReport({ sourceMetadataPath, designIrPath }));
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

  return {
    root,
    deliveryReportPath,
    evaluationOutputPath,
  };
}

function createExperimentDeliveryReport(paths: { sourceMetadataPath: string; designIrPath: string }) {
  return createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    generatedAt: '2026-08-20T00:00:00.000Z',
    sourceArtifact: {
      sourceId: 'cruip-simple-light',
      sourceKind: 'figma-api',
      sourceMode: 'figma-api',
      originalPath: 'https://www.figma.com/file/AbC123/Cruip-Simple-Light?node-id=1-2',
      rawPath: path.join(path.dirname(paths.sourceMetadataPath), 'figma-node-tree.json'),
      nodeTreePath: path.join(path.dirname(paths.sourceMetadataPath), 'figma-node-tree.json'),
      baselineImagePath: path.join(path.dirname(paths.sourceMetadataPath), 'figma-frame.png'),
      metadataPath: paths.sourceMetadataPath,
      sha256: 'a'.repeat(64),
      baselineSha256: 'b'.repeat(64),
      capturedAt: '2026-08-20T00:00:00.000Z',
    },
    designIr: {
      path: paths.designIrPath,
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
      path: path.join(path.dirname(paths.designIrPath), 'generated', 'cruip-simple-light'),
      framework: 'nextjs',
      buildCommand: 'npm run build',
      generatedSectionCount: 6,
      assetCount: 25,
      brokenAssetRequestCount: 0,
    },
    environmentReport: {
      path: path.join(path.dirname(paths.designIrPath), 'environment-report.json'),
      installCommand: 'npm install',
      buildCommand: 'npm run build',
      runCommand: 'npm run dev',
      browserEngine: 'chromium',
    },
    verificationReport: {
      path: path.join(path.dirname(paths.designIrPath), 'verification-report.json'),
      build: { command: 'npm run build', status: 'passed', logPath: path.join(path.dirname(paths.designIrPath), 'build.log') },
      browser: { status: 'passed', url: 'http://127.0.0.1:3101/', engine: 'chromium' },
      screenshot: { status: 'captured', path: path.join(path.dirname(paths.designIrPath), 'screenshots/home.png') },
      visualDiff: {
        status: 'passed',
        baselinePath: path.join(path.dirname(paths.sourceMetadataPath), 'figma-frame.png'),
        screenshotPath: path.join(path.dirname(paths.designIrPath), 'screenshots/home.png'),
        diffPath: path.join(path.dirname(paths.designIrPath), 'diff/home.png'),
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
      path: path.join(path.dirname(paths.designIrPath), 'deploy-dry-run.json'),
      provider: 'self-hosted-preview',
      mode: 'dry-run',
      artifactPath: path.join(path.dirname(paths.designIrPath), 'generated', 'cruip-simple-light'),
      expectedUrl: 'http://127.0.0.1:3101/',
    },
  });
}

async function writeJson(outputPath: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}
