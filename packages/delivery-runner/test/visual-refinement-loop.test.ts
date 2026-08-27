import assert from 'node:assert/strict';
import test from 'node:test';

import {
  VISUAL_REFINEMENT_DECISION_ACTIONS,
  VISUAL_REFINEMENT_LOOP_SCHEMA_VERSION,
  VISUAL_REFINEMENT_PHASES,
  createDeliveryReport,
  createVisualRefinementLoopContract,
  evaluateVisualRefinementPhaseGate,
  projectVisualRefinementEvidence,
} from '../src/index.ts';

test('creates a versioned visual refinement loop contract with phases, evidence groups, gates, and decisions', () => {
  const contract = createVisualRefinementLoopContract({
    target: {
      requirementId: 'REQ-VISUAL-REFINEMENT-LOOP-CONTRACT',
      changeId: 'add-visual-refinement-loop-contract',
      sourceId: 'cruip-simple-light',
    },
    state: {
      phase: 'workflow-readiness',
      iteration: 1,
      maxIterations: 20,
      noImprovementCount: 0,
    },
    artifacts: {
      deliveryReportPath: '/workspace/artifacts/delivery-report.json',
      verificationReportPath: '/workspace/artifacts/verification-report.json',
    },
    evidence: {
      source: {
        sourceMode: 'figma-api',
        sourceMetadataPath: '/workspace/artifacts/source/metadata.json',
        sourceArtifactHash: 'a'.repeat(64),
        baselineHash: 'b'.repeat(64),
        warnings: [],
        providerExportFailures: [],
      },
      structure: {
        discoveredSections: 6,
        classifiedSections: 6,
        ambiguousSections: 0,
        sourceBackedSectionNodeIds: ['201:446', '201:281'],
        generatedSections: 6,
      },
      text: {
        total: 54,
        mapped: 29,
        unmapped: 25,
        unmappedNodeIds: ['201:10'],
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
        reviewGate: false,
        knownDifferences: [],
        manualFollowUps: [],
        blockers: [],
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
      action: 'advance-phase',
      nextPhase: 'source-completeness',
      reason: 'Workflow artifacts are present.',
    },
  });

  assert.equal(contract.schemaVersion, VISUAL_REFINEMENT_LOOP_SCHEMA_VERSION);
  assert.deepEqual(VISUAL_REFINEMENT_PHASES, [
    'workflow-readiness',
    'source-completeness',
    'structure-coverage',
    'asset-coverage',
    'layout-geometry',
    'text-typography',
    'runtime-viewport',
    'polish-stop',
  ]);
  assert.deepEqual(VISUAL_REFINEMENT_DECISION_ACTIONS, [
    'continue-same-phase',
    'advance-phase',
    'rollback-change',
    'request-human-review',
    'open-new-change',
    'stop-and-archive',
  ]);
  assert.equal(contract.target.changeId, 'add-visual-refinement-loop-contract');
  assert.equal(contract.state.phase, 'workflow-readiness');
  assert.equal(contract.evidence.source?.sourceMode, 'figma-api');
  assert.equal(contract.evidence.structure?.discoveredSections, 6);
  assert.equal(contract.evidence.text?.unmappedNodeIds[0], '201:10');
  assert.equal(contract.evidence.assets?.brokenAssetRequests, 0);
  assert.equal(contract.evidence.runtime?.viewport?.width, 1440);
  assert.equal(contract.evidence.visual?.reviewGate, false);
  assert.equal(contract.evidence.handoff?.provider, 'self-hosted-preview');
  assert.equal(contract.gates.forbidHandEditedGeneratedBusinessCode, true);
  assert.equal(contract.decision?.action, 'advance-phase');
});

test('projects visual refinement evidence from delivery and verification reports', () => {
  const deliveryReport = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    generatedAt: '2026-08-20T00:00:00.000Z',
    sourceArtifact: sourceArtifact(),
    designIr: {
      path: '/workspace/artifacts/design-ir.json',
      schemaVersion: 'design-understanding.design-ir.v0',
      pageName: 'Cruip Simple Light',
      sectionCount: 9,
      coverage: coverageEvidence(),
    },
    generatedProject: {
      path: '/workspace/generated/cruip-simple-light',
      framework: 'nextjs',
      buildCommand: 'npm run build',
      generatedSectionCount: 8,
      assetCount: 4,
      brokenAssetRequestCount: 1,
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
      build: {
        command: 'npm run build',
        status: 'passed',
        logPath: '/workspace/artifacts/build.log',
      },
      browser: {
        status: 'passed',
        url: 'http://127.0.0.1:3100/',
        engine: 'chromium',
      },
      screenshot: {
        status: 'captured',
        path: '/workspace/artifacts/screenshots/home.png',
      },
      visualDiff: {
        status: 'needs-review',
        baselinePath: '/workspace/artifacts/source/figma-frame.png',
        screenshotPath: '/workspace/artifacts/screenshots/home.png',
        diffPath: '/workspace/artifacts/diff/home.png',
        mismatchPixels: 12345,
        mismatchRatio: 0.021,
        maxMismatchRatio: 0.01,
        knownDifferences: ['Hero background gradient differs from Figma.'],
        blockers: ['Visual diff needs review.'],
        reviewGate: true,
      },
      manualFollowUps: ['Check wide viewport centering in Chrome.'],
    },
    deploymentHandoff: {
      path: '/workspace/artifacts/deploy-dry-run.json',
      provider: 'self-hosted-preview',
      mode: 'dry-run',
      artifactPath: '/workspace/generated/cruip-simple-light',
      expectedUrl: 'http://127.0.0.1:3100/',
    },
  });

  const evidence = projectVisualRefinementEvidence({
    deliveryReport,
    viewport: { width: 1440, height: 4083 },
    sourceWarnings: ['Figma API token was provided via environment variable.'],
    providerExportFailures: ['node-export:201:999'],
  });

  assert.deepEqual(evidence.source, {
    sourceMode: 'figma-api',
    sourceMetadataPath: '/workspace/artifacts/source/metadata.json',
    sourceArtifactHash: 'a'.repeat(64),
    baselineHash: 'b'.repeat(64),
    capturedAt: '2026-08-20T00:00:00.000Z',
    warnings: ['Figma API token was provided via environment variable.'],
    providerExportFailures: ['node-export:201:999'],
  });
  assert.deepEqual(evidence.structure, {
    discoveredSections: 9,
    classifiedSections: 8,
    ambiguousSections: 1,
    sourceBackedSectionNodeIds: ['header', 'hero', 'product-preview'],
    generatedSections: 8,
  });
  assert.deepEqual(evidence.text, {
    total: 24,
    mapped: 22,
    unmapped: 2,
    unmappedNodeIds: ['fine-print', 'secondary-link'],
  });
  assert.deepEqual(evidence.assets, {
    candidates: 6,
    referenced: 4,
    exported: 2,
    failed: 1,
    deferred: 2,
    generatedAssets: 4,
    brokenAssetRequests: 1,
  });
  assert.deepEqual(evidence.runtime, {
    buildStatus: 'passed',
    browserStatus: 'passed',
    screenshotStatus: 'captured',
    previewUrl: 'http://127.0.0.1:3100/',
    viewport: { width: 1440, height: 4083 },
    warnings: [],
  });
  assert.deepEqual(evidence.visual, {
    status: 'needs-review',
    baselinePath: '/workspace/artifacts/source/figma-frame.png',
    screenshotPath: '/workspace/artifacts/screenshots/home.png',
    diffPath: '/workspace/artifacts/diff/home.png',
    mismatchPixels: 12345,
    mismatchRatio: 0.021,
    maxMismatchRatio: 0.01,
    reviewGate: true,
    knownDifferences: ['Hero background gradient differs from Figma.'],
    manualFollowUps: ['Check wide viewport centering in Chrome.'],
    blockers: ['Visual diff needs review.'],
  });
  assert.deepEqual(evidence.handoff, {
    deployDryRunPath: '/workspace/artifacts/deploy-dry-run.json',
    provider: 'self-hosted-preview',
    mode: 'dry-run',
    artifactPath: '/workspace/generated/cruip-simple-light',
    expectedUrl: 'http://127.0.0.1:3100/',
  });
});

test('omits access tokens from visual refinement evidence projection', () => {
  const deliveryReport = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact: {
      ...sourceArtifact(),
      accessToken: 'figd_secret_token_value',
    },
    designIr: {
      path: '/workspace/artifacts/design-ir.json',
      schemaVersion: 'design-understanding.design-ir.v0',
      pageName: 'Cruip Simple Light',
      coverage: coverageEvidence(),
    },
    generatedProject: {
      path: '/workspace/generated/cruip-simple-light',
      framework: 'nextjs',
      buildCommand: 'npm run build',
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
      build: { command: 'npm run build', status: 'passed', logPath: null },
      browser: { status: 'passed', url: 'http://127.0.0.1:3100/', engine: 'chromium' },
      screenshot: { status: 'captured', path: '/workspace/artifacts/screenshots/home.png' },
      visualDiff: {
        status: 'passed',
        baselinePath: '/workspace/artifacts/source/figma-frame.png',
        screenshotPath: '/workspace/artifacts/screenshots/home.png',
        diffPath: '/workspace/artifacts/diff/home.png',
        mismatchPixels: 0,
        mismatchRatio: 0,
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
      expectedUrl: 'http://127.0.0.1:3100/',
    },
  });

  const evidenceJson = JSON.stringify(projectVisualRefinementEvidence({ deliveryReport }));

  assert.equal(evidenceJson.includes('figd_secret_token_value'), false);
  assert.equal(evidenceJson.includes('accessToken'), false);
});

test('evaluates visual refinement phase gates conservatively', () => {
  const ready = readyGateInput();

  assert.deepEqual(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'workflow-readiness',
      artifacts: {
        deliveryReportPath: '/workspace/artifacts/delivery-report.json',
      },
    }),
    {
      phase: 'workflow-readiness',
      ownerPhase: 'workflow-readiness',
      status: 'blocked',
      canAdvance: false,
      blockers: ['Missing verification report artifact path.'],
      decision: {
        action: 'continue-same-phase',
        reason: 'Missing verification report artifact path.',
      },
    }
  );

  assert.equal(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'source-completeness',
      evidence: {
        ...ready.evidence,
        source: {
          ...ready.evidence.source,
          sourceMode: 'manual-fallback',
        },
      },
    }).ownerPhase,
    'source-completeness'
  );

  assert.deepEqual(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'layout-geometry',
      evidence: {
        ...ready.evidence,
        structure: {
          ...ready.evidence.structure,
          classifiedSections: 5,
          ambiguousSections: 1,
        },
      },
    }).decision,
    {
      action: 'continue-same-phase',
      reason: 'Structure coverage is incomplete: 5/6 sections classified; 1 ambiguous.',
    }
  );

  assert.equal(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'text-typography',
      evidence: {
        ...ready.evidence,
        assets: {
          ...ready.evidence.assets,
          failed: 1,
          deferred: 1,
          brokenAssetRequests: 2,
        },
      },
    }).ownerPhase,
    'asset-coverage'
  );

  assert.deepEqual(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'runtime-viewport',
      evidence: {
        ...ready.evidence,
        text: {
          ...ready.evidence.text,
          mapped: 52,
          unmapped: 2,
          unmappedNodeIds: ['fine-print', 'secondary-link'],
        },
      },
    }).decision,
    {
      action: 'continue-same-phase',
      reason: 'Text and typography coverage is incomplete: 2 unmapped text node(s).',
    }
  );

  assert.equal(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'polish-stop',
      evidence: {
        ...ready.evidence,
        visual: {
          ...ready.evidence.visual,
          status: 'failed',
          blockers: ['Generated screenshot is missing for visual comparison.'],
        },
      },
    }).ownerPhase,
    'runtime-viewport'
  );

  assert.deepEqual(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'polish-stop',
      evidence: {
        ...ready.evidence,
        visual: {
          ...ready.evidence.visual,
          status: 'passed',
          reviewGate: true,
          blockers: [],
        },
      },
    }).decision,
    {
      action: 'request-human-review',
      question: 'Visual evidence passed automation but review gate is still active.',
      reason: 'Visual review gate is active.',
    }
  );

  assert.deepEqual(
    evaluateVisualRefinementPhaseGate({
      ...ready,
      phase: 'polish-stop',
      evidenceGeneratedAt: '2026-08-20T00:00:00.000Z',
      lastOutputAffectingChangeAt: '2026-08-20T00:05:00.000Z',
    }).decision,
    {
      action: 'continue-same-phase',
      reason: 'Final acceptance evidence is stale after output-affecting changes.',
    }
  );

  const rollbackEvaluation = evaluateVisualRefinementPhaseGate({
    ...ready,
    phase: 'layout-geometry',
    previousMismatchRatio: 0.09,
    currentMismatchRatio: 0.12,
  });
  assert.equal(rollbackEvaluation.status, 'requires-rollback');
  assert.deepEqual(rollbackEvaluation.decision, {
    action: 'rollback-change',
    reason: 'Current mismatch ratio 0.12 is worse than previous ratio 0.09.',
  });

  const openNewChangeEvaluation = evaluateVisualRefinementPhaseGate({
    ...ready,
    phase: 'polish-stop',
    proposedNewChangeScope: 'Replace current visual-regression metric with semantic screenshot scoring.',
  });
  assert.equal(openNewChangeEvaluation.status, 'should-open-new-change');
  assert.deepEqual(openNewChangeEvaluation.decision, {
    action: 'open-new-change',
    proposedScope: 'Replace current visual-regression metric with semantic screenshot scoring.',
    reason: 'Remaining work changes the product goal or scope of this refinement loop.',
  });

  assert.deepEqual(evaluateVisualRefinementPhaseGate(ready).decision, {
    action: 'stop-and-archive',
    reason: 'Visual refinement evidence satisfies polish-stop acceptance gates.',
  });
});

test('does not recommend downstream visual refinement polish while an earlier phase blocker exists', () => {
  const ready = readyGateInput();
  const evaluation = evaluateVisualRefinementPhaseGate({
    ...ready,
    phase: 'polish-stop',
    evidence: {
      ...ready.evidence,
      source: {
        ...ready.evidence.source,
        sourceMode: 'manual-fallback',
      },
      visual: {
        ...ready.evidence.visual,
        status: 'needs-review',
        mismatchRatio: 0.24,
        knownDifferences: ['Large pixel mismatch remains.'],
      },
    },
  });

  assert.equal(evaluation.ownerPhase, 'source-completeness');
  assert.equal(evaluation.decision.action, 'continue-same-phase');
  assert.match(evaluation.decision.reason, /Figma API-backed source evidence is required/);
});

function sourceArtifact() {
  return {
    sourceId: 'cruip-simple-light',
    sourceKind: 'figma-api',
    sourceMode: 'figma-api',
    originalPath: 'https://www.figma.com/file/AbC123/Cruip-Simple-Light?node-id=1-2',
    rawPath: '/workspace/artifacts/source/figma-node-tree.json',
    nodeTreePath: '/workspace/artifacts/source/figma-node-tree.json',
    baselineImagePath: '/workspace/artifacts/source/figma-frame.png',
    metadataPath: '/workspace/artifacts/source/metadata.json',
    sha256: 'a'.repeat(64),
    baselineSha256: 'b'.repeat(64),
    capturedAt: '2026-08-20T00:00:00.000Z',
  };
}

function coverageEvidence() {
  return {
    sections: {
      discovered: 9,
      classified: 8,
      ambiguous: 1,
      sourceBackedNodeIds: ['header', 'hero', 'product-preview'],
    },
    text: {
      total: 24,
      mapped: 22,
      unmapped: 2,
      unmappedNodeIds: ['fine-print', 'secondary-link'],
    },
    assets: {
      candidates: 6,
      referenced: 4,
      exported: 2,
      failed: 1,
      deferred: 2,
    },
    ambiguities: {
      count: 1,
      nodeIds: ['decorative-overlap'],
      reasons: ['Could not classify decorative overlap.'],
    },
  };
}

function readyGateInput() {
  return {
    phase: 'polish-stop' as const,
    artifacts: {
      sourceMetadataPath: '/workspace/artifacts/source/metadata.json',
      designIrPath: '/workspace/artifacts/design-ir.json',
      generatedProjectPath: '/workspace/generated/cruip-simple-light',
      screenshotPath: '/workspace/artifacts/screenshots/home.png',
      diffPath: '/workspace/artifacts/diff/home.png',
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
        warnings: [],
        providerExportFailures: [],
      },
      structure: {
        discoveredSections: 6,
        classifiedSections: 6,
        ambiguousSections: 0,
        sourceBackedSectionNodeIds: ['header', 'hero', 'product-preview', 'features', 'cta', 'footer'],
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
        exported: 25,
        failed: 0,
        deferred: 0,
        generatedAssets: 25,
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
        screenshotPath: '/workspace/artifacts/screenshots/home.png',
        diffPath: '/workspace/artifacts/diff/home.png',
        mismatchPixels: 54328,
        mismatchRatio: 0.009,
        maxMismatchRatio: 0.01,
        reviewGate: false,
        knownDifferences: [],
        manualFollowUps: [],
        blockers: [],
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
  };
}
