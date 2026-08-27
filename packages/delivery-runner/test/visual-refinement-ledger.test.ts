import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  VISUAL_REFINEMENT_LEDGER_SCHEMA_VERSION,
  writeVisualRefinementIterationLedgerEntry,
} from '../src/index.ts';

test('writes a machine-readable visual refinement ledger iteration entry', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'visual-refinement-ledger-'));

  try {
    const result = await writeVisualRefinementIterationLedgerEntry({
      artifactRoot: workspace,
      entry: {
        target: {
          requirementId: 'REQ-VISUAL-REFINEMENT-LOOP-CONTRACT',
          changeId: 'add-visual-refinement-loop-contract',
          sourceId: 'cruip-simple-light',
        },
        phase: 'asset-coverage',
        iteration: 3,
        timestamp: '2026-08-20T00:00:00.000Z',
        source: {
          sourceMode: 'figma-api',
          sourceArtifactHash: 'a'.repeat(64),
          baselineHash: 'b'.repeat(64),
        },
        mismatch: {
          before: 0.18,
          after: 0.09,
        },
        dominantVisualGap: 'provider-exported asset coverage',
        ownerPackage: 'packages/delivery-runner',
        filesChanged: ['packages/delivery-runner/src/visual-refinement-ledger.ts'],
        testsRun: [
          {
            command: 'cd packages/delivery-runner && npm test -- --test-name-pattern "visual refinement ledger"',
            status: 'passed',
          },
        ],
        decision: {
          action: 'advance-phase',
          nextPhase: 'layout-geometry',
          reason: 'Provider asset evidence is present and broken asset requests are zero.',
        },
        evidencePaths: {
          deliveryReportPath: '/workspace/artifacts/delivery-report.json',
          verificationReportPath: '/workspace/artifacts/verification-report.json',
          screenshotPath: '/workspace/artifacts/screenshots/home.png',
          diffPath: '/workspace/artifacts/diff/home.png',
        },
      },
    });

    assert.match(result.path, /visual-refinement-loop\/iterations\/asset-coverage-iteration-003\.json$/);

    const ledger = JSON.parse(await readFile(result.path, 'utf8'));

    assert.equal(ledger.schemaVersion, VISUAL_REFINEMENT_LEDGER_SCHEMA_VERSION);
    assert.equal(ledger.phase, 'asset-coverage');
    assert.equal(ledger.iteration, 3);
    assert.equal(ledger.source.sourceMode, 'figma-api');
    assert.equal(ledger.source.sourceArtifactHash, 'a'.repeat(64));
    assert.equal(ledger.source.baselineHash, 'b'.repeat(64));
    assert.deepEqual(ledger.mismatch, { before: 0.18, after: 0.09 });
    assert.equal(ledger.dominantVisualGap, 'provider-exported asset coverage');
    assert.equal(ledger.ownerPackage, 'packages/delivery-runner');
    assert.deepEqual(ledger.filesChanged, ['packages/delivery-runner/src/visual-refinement-ledger.ts']);
    assert.equal(ledger.testsRun[0].status, 'passed');
    assert.equal(ledger.decision.action, 'advance-phase');
    assert.equal(ledger.evidencePaths.deliveryReportPath, '/workspace/artifacts/delivery-report.json');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('omits tokens and disabled probe secrets from visual refinement ledger output', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'visual-refinement-ledger-secret-'));

  try {
    const result = await writeVisualRefinementIterationLedgerEntry({
      artifactRoot: workspace,
      entry: {
        target: {
          requirementId: 'REQ-VISUAL-REFINEMENT-LOOP-CONTRACT',
          changeId: 'add-visual-refinement-loop-contract',
          sourceId: 'cruip-simple-light',
        },
        phase: 'asset-coverage',
        iteration: 4,
        timestamp: '2026-08-20T00:10:00.000Z',
        source: {
          sourceMode: 'figma-api',
          sourceArtifactHash: 'c'.repeat(64),
          baselineHash: 'd'.repeat(64),
        },
        mismatch: {
          before: 0.09,
          after: 0.12,
        },
        dominantVisualGap: 'negative asset probe',
        ownerPackage: 'packages/delivery-runner',
        filesChanged: ['packages/delivery-runner/src/visual-refinement-ledger.ts'],
        testsRun: [],
        decision: {
          action: 'rollback-change',
          reason: 'Probe worsened mismatch.',
        },
        evidencePaths: {
          deliveryReportPath: '/workspace/artifacts/delivery-report.json',
        },
        negativeProbe: {
          hypothesis: 'Use token-backed Figma export for every vector node.',
          result: 'Mismatch worsened and export was disabled.',
          enabledByDefault: false,
          accessToken: 'figd_secret_token_value',
          authorization: 'Bearer figd_secret_token_value',
        },
      },
    });

    const ledgerJson = await readFile(result.path, 'utf8');
    const ledger = JSON.parse(ledgerJson);

    assert.equal(ledger.negativeProbe.enabledByDefault, false);
    assert.equal(ledgerJson.includes('figd_secret_token_value'), false);
    assert.equal(ledgerJson.includes('accessToken'), false);
    assert.equal(ledgerJson.includes('authorization'), false);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});
