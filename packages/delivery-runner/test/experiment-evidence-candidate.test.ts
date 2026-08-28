import assert from 'node:assert/strict';
import test from 'node:test';

import {
  createLegacyEvidenceCandidate,
} from '../src/experiment-evidence-candidate.ts';
import {
  normalizeLegacyEvaluation,
} from '../src/experiment-evidence-candidate-files.ts';
import type {
  ExperimentEvidenceInventory,
} from '../src/experiment-evidence-inventory.ts';

test('creates deterministic candidate manifests while preserving Experiment 02 accepted measurements', () => {
  const inventory: ExperimentEvidenceInventory = {
    schemaVersion: 'delivery-runner.experiment-artifact-inventory.v1',
    experimentId: 'experiment-02-generalization-challenge',
    experimentRoot: 'examples/experiment-02-generalization-challenge',
    entries: [
      {
        sourceLocator: 'examples/experiment-02-generalization-challenge/artifacts/experiment-02-generalization-challenge/source/metadata.json',
        acceptedLocator: 'examples/experiment-02-generalization-challenge/evidence/accepted/source/metadata.json',
        kind: 'file',
        classification: 'required',
        storage: 'git',
        role: 'source-metadata',
        sizeBytes: 100,
        sha256: 'a'.repeat(64),
        reason: 'source',
      },
      {
        sourceLocator: 'examples/experiment-02-generalization-challenge/artifacts/experiment-02-generalization-challenge/source/figma-frame.png',
        acceptedLocator: 'examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png',
        kind: 'file',
        classification: 'required',
        storage: 'git',
        role: 'baseline-image',
        sizeBytes: 200,
        sha256: 'b'.repeat(64),
        reason: 'baseline',
      },
      {
        sourceLocator: 'examples/experiment-02-generalization-challenge/generated/app/app/page.tsx',
        kind: 'file',
        classification: 'regenerable',
        storage: 'regenerable',
        sizeBytes: 300,
        sha256: 'e'.repeat(64),
        reason: 'generated source',
      },
      {
        sourceLocator: 'examples/experiment-02-generalization-challenge/generated/app/package.json',
        kind: 'file',
        classification: 'regenerable',
        storage: 'regenerable',
        sizeBytes: 50,
        sha256: 'f'.repeat(64),
        reason: 'generated source',
      },
    ],
    excludedDirectories: [],
    unresolvedRules: [{
      sourceLocator: 'examples/experiment-02-generalization-challenge/artifacts/experiment-02-generalization-challenge/build.log',
      acceptedLocator: 'examples/experiment-02-generalization-challenge/evidence/accepted/reports/build.log',
      classification: 'optional',
      storage: 'git',
      role: 'build-log',
      reason: 'missing diagnostic',
    }],
    summary: {
      required: { count: 2, sizeBytes: 300 },
      optional: { count: 0, sizeBytes: 0 },
      regenerable: { count: 2, sizeBytes: 350 },
      'local-only': { count: 0, sizeBytes: 0 },
    },
  };

  const candidate = createLegacyEvidenceCandidate({
    inventory,
    requirementId: 'REQ-EXP02-GENERALIZATION',
    acceptedAt: '2026-08-27T13:18:55.620Z',
    sourceMetadata: {
      sourceMode: 'figma-api',
      source: { id: 'experiment-02-generalization-challenge' },
      artifacts: {
        nodeTree: { sha256: 'c'.repeat(64) },
        pngBaseline: { sha256: 'd'.repeat(64) },
      },
    },
    deliveryReport: {
      buildEvidence: {
        logPath: '/workspace/examples/experiment-02-generalization-challenge/artifacts/experiment-02-generalization-challenge/build.log',
      },
      designIr: {
        coverage: {
          sections: { discovered: 10, classified: 10, ambiguous: 0 },
          text: { total: 114, mapped: 114, unmapped: 0 },
          assets: { candidates: 42, referenced: 42, exported: 42, failed: 0, deferred: 0 },
        },
      },
      visualReview: {
        status: 'passed',
        mismatchRatio: 0.009114063539587491,
        maxMismatchRatio: 0.01,
      },
    },
    responsiveReport: {
      targets: [
        { id: 'desktop', role: 'primary-visual-baseline', width: 1440, height: 5344, horizontalOverflow: false },
        { id: 'mobile', role: 'responsive-behavior', width: 390, height: 844, horizontalOverflow: false },
      ],
    },
    evaluation: {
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
    generatedSourceArtifact: {
      id: 'generated-source-tree',
      kind: 'directory',
      classification: 'regenerable',
      storage: 'regenerable',
      role: 'generated-source',
      locator: 'examples/experiment-02-generalization-challenge/generated/app',
      sizeBytes: 350,
      sha256: '1'.repeat(64),
      tree: {
        algorithm: 'sha256-relative-path-file-digest-v1',
        fileCount: 2,
        excludedDirectoryNames: ['.git', '.next', 'node_modules'],
      },
    },
  });

  assert.equal(candidate.runManifest.runId, 'legacy-experiment-02-generalization-challenge-20260827T131855620Z-cccccccccccc');
  assert.equal(candidate.runManifest.mode, 'provider-refresh');
  assert.equal(candidate.baselineManifest.source.sourceMode, 'figma-api');
  assert.deepEqual(candidate.baselineManifest.gates.sections, { discovered: 10, classified: 10, ambiguous: 0 });
  assert.deepEqual(candidate.baselineManifest.gates.text, { total: 114, mapped: 114, unmapped: 0 });
  assert.deepEqual(candidate.baselineManifest.gates.assets, {
    candidates: 42,
    referenced: 42,
    exported: 42,
    failed: 0,
    deferred: 0,
  });
  assert.equal(candidate.baselineManifest.gates.visual?.mismatchRatio, 0.009114063539587491);
  assert.equal(candidate.baselineManifest.gates.visual?.maxMismatchRatio, 0.01);
  assert.equal(candidate.baselineManifest.gates.maintainability?.missingAssetPlaceholderCount, 0);
  assert.equal(candidate.baselineManifest.gates.acceptance?.ownerPhase, 'polish-stop');
  assert.equal(candidate.baselineManifest.identityResolution?.mode, 'manifest-attested-v0');
  assert.deepEqual(candidate.baselineManifest.identityResolution?.stages, [
    'source',
    'design-ir',
    'environment',
    'verification',
    'delivery',
    'responsive',
    'evaluation',
  ]);
  assert.equal(candidate.baselineManifest.gates.responsive?.[1].role, 'responsive-behavior');
  assert.equal(candidate.baselineManifest.artifacts[0].locator, inventory.entries[0].acceptedLocator);
  assert.deepEqual(
    candidate.baselineManifest.artifacts.filter((artifact) => artifact.classification === 'regenerable'),
    [{
      id: 'generated-source-tree',
      kind: 'directory',
      classification: 'regenerable',
      storage: 'regenerable',
      role: 'generated-source',
      locator: 'examples/experiment-02-generalization-challenge/generated/app',
      sizeBytes: 350,
      sha256: '1'.repeat(64),
      tree: {
        algorithm: 'sha256-relative-path-file-digest-v1',
        fileCount: 2,
        excludedDirectoryNames: ['.git', '.next', 'node_modules'],
      },
    }]
  );
  assert.equal(candidate.migrationReport.portableArchiveReady, false);
  assert.match(candidate.migrationReport.unresolved.join('\n'), /build log/i);
  assert.match(candidate.migrationReport.unresolved.join('\n'), /materialized/i);
  assert.match(candidate.migrationReport.unresolved.join('\n'), /run identity/i);
  assert.match(candidate.migrationReport.unresolved.join('\n'), /runtime fingerprint/i);
});

test('normalizes direct and nested legacy evaluation decisions', () => {
  assert.deepEqual(normalizeLegacyEvaluation({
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
  }), {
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
  });

  assert.deepEqual(normalizeLegacyEvaluation({
    gateEvaluation: {
      status: 'ready-to-archive',
      canAdvance: true,
      decision: { action: 'stop-and-archive' },
    },
  }), {
    status: 'ready-to-archive',
    finalAcceptance: 'eligible',
    decision: { action: 'stop-and-archive' },
  });
});
