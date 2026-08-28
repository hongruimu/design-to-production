import assert from 'node:assert/strict';
import test from 'node:test';

import { projectExperimentCandidateGates } from '../src/experiment-candidate-gates.ts';

test('projects portable candidate gates from workflow reports', () => {
  const gates = projectExperimentCandidateGates({
    deliveryReport: {
      designIr: {
        coverage: {
          sections: {
            discovered: 2,
            classified: 2,
            ambiguous: 0,
            sourceBackedNodeIds: ['1:2', '1:3'],
          },
          text: { total: 4, mapped: 4, unmapped: 0, unmappedNodeIds: [] },
          assets: { candidates: 3, referenced: 3, exported: 2, failed: 0, deferred: 1 },
          ambiguities: { count: 0, nodeIds: [], reasons: [] },
        },
      },
      visualReview: {
        status: 'passed',
        mismatchRatio: 0.004,
        maxMismatchRatio: 0.01,
      },
    },
    responsiveReport: {
      targets: [{
        id: 'mobile',
        role: 'responsive-behavior',
        width: 390,
        height: 844,
        screenshotPath: '/private/tmp/mobile.png',
        deviceScaleFactor: 1,
        renderStatus: 'captured',
        documentWidth: 390,
        horizontalOverflow: false,
      }],
    },
    evaluationReport: {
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
  });

  assert.deepEqual(gates, {
    sections: {
      discovered: 2,
      classified: 2,
      ambiguous: 0,
      sourceBackedNodeIds: ['1:2', '1:3'],
    },
    text: { total: 4, mapped: 4, unmapped: 0, unmappedNodeIds: [] },
    assets: { candidates: 3, referenced: 3, exported: 2, failed: 0, deferred: 1 },
    ambiguities: { count: 0, nodeIds: [], reasons: [] },
    responsive: [{
      id: 'mobile',
      role: 'responsive-behavior',
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      renderStatus: 'captured',
      documentWidth: 390,
      horizontalOverflow: false,
    }],
    maintainability: {
      fullPageScreenshotSubstitution: false,
      handEditedGeneratedBusinessCode: false,
      missingAssetPlaceholderCount: 0,
      sourceArtifactsTraceable: true,
    },
    visual: { status: 'passed', mismatchRatio: 0.004, maxMismatchRatio: 0.01 },
    acceptance: {
      status: 'ready',
      finalAcceptance: 'eligible',
      decision: 'stop-and-archive',
      ownerPhase: 'polish-stop',
    },
  });
});

test('adapts nested Experiment 01 terminal evaluation', () => {
  const gates = projectExperimentCandidateGates({
    deliveryReport: {
      visualReview: { status: 'passed', mismatchRatio: 0.005, maxMismatchRatio: 0.01 },
    },
    evaluationReport: {
      gateEvaluation: {
        status: 'ready-to-archive',
        canAdvance: true,
        ownerPhase: 'polish-stop',
        decision: { action: 'stop-and-archive' },
      },
    },
  });

  assert.deepEqual(gates.acceptance, {
    status: 'ready-to-archive',
    finalAcceptance: 'eligible',
    decision: 'stop-and-archive',
    ownerPhase: 'polish-stop',
  });
});
