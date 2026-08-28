import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  createExperimentBaselineManifest,
  createExperimentRunManifest,
} from '../src/experiment-evidence-contract.ts';
import {
  sha256DirectoryTree,
  sha256File,
} from '../src/experiment-evidence-hashing.ts';
import {
  normalizeWorkspaceRelativePath,
} from '../src/experiment-evidence-paths.ts';
import {
  projectLegacyEvidenceToCandidateBaseline,
} from '../src/experiment-evidence-migration.ts';
import type {
  ExperimentArtifactRecord,
} from '../src/experiment-evidence-types.ts';

const requiredArtifact: ExperimentArtifactRecord = {
  id: 'source-metadata',
  kind: 'file',
  classification: 'required',
  storage: 'git',
  locator: 'examples/example/evidence/accepted/source/metadata.json',
  sizeBytes: 128,
  sha256: 'a'.repeat(64),
};

test('creates versioned run and baseline manifests with validated artifact classifications', () => {
  const run = createExperimentRunManifest({
    runId: 'run-2026-08-28-001',
    experimentId: 'experiment-02-generalization-challenge',
    requirementId: 'REQ-EXP02-GENERALIZATION',
    generatedAt: '2026-08-28T00:00:00.000Z',
    mode: 'provider-refresh',
    source: {
      sourceId: 'experiment-02-generalization-challenge',
      sourceMode: 'figma-api',
      sourceArtifactHash: 'b'.repeat(64),
      baselineHash: 'c'.repeat(64),
    },
    runtimeFingerprint: {
      nodeVersion: 'v24.19.0',
      npmVersion: '11.6.0',
      playwrightVersion: '1.55.0',
      chromiumVersion: '140.0.7339.16',
      lockfileSha256: 'd'.repeat(64),
      projectManifestSha256: 'e'.repeat(64),
    },
    artifacts: [requiredArtifact],
  });

  const baseline = createExperimentBaselineManifest({
    experimentId: run.experimentId,
    requirementId: run.requirementId,
    acceptedAt: run.generatedAt,
    acceptedRunId: run.runId,
    source: run.source,
    runtimeFingerprint: run.runtimeFingerprint,
    artifacts: run.artifacts,
    gates: {
      visual: {
        status: 'passed',
        mismatchRatio: 0.009114063539587491,
        maxMismatchRatio: 0.01,
      },
    },
    updatePolicy: {
      requiresExplicitReason: true,
      preservePreviousManifest: true,
    },
    updateHistory: [],
  });

  assert.equal(run.schemaVersion, 'delivery-runner.experiment-run.v1');
  assert.equal(baseline.schemaVersion, 'delivery-runner.experiment-baseline.v1');
  assert.equal(baseline.acceptedRunId, run.runId);
  assert.equal(baseline.artifacts[0].classification, 'required');
  assert.equal(baseline.gates.visual?.mismatchRatio, 0.009114063539587491);
  assert.equal(baseline.runtimeFingerprint.chromiumVersion, '140.0.7339.16');
  assert.deepEqual(baseline.updateHistory, []);
});

test('rejects ambiguous or invalid artifact classifications', () => {
  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-optional',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'archive-check',
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      artifacts: [{
        id: 'optional-without-integrity',
        kind: 'file',
        classification: 'optional',
        storage: 'git',
        locator: 'evidence/optional.log',
      }],
    }),
    /optional artifact optional-without-integrity must record a valid size/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-required',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'archive-check',
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      artifacts: [{
        id: 'missing-hash',
        kind: 'file',
        classification: 'required',
        storage: 'git',
        locator: 'evidence/metadata.json',
        sizeBytes: 10,
      }],
    }),
    /required artifact missing-hash must record a valid sha256/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-regenerable',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'cached-source',
      source: {
        sourceId: 'example',
        sourceMode: 'reuse',
      },
      artifacts: [{
        id: 'generated-project',
        kind: 'directory',
        classification: 'regenerable',
        storage: 'git',
        locator: 'generated/app',
        sha256: 'd'.repeat(64),
      }],
    }),
    /regenerable artifact generated-project must use regenerable storage/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-generated-tree',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'cached-source',
      source: {
        sourceId: 'example',
        sourceMode: 'reuse',
      },
      artifacts: [{
        id: 'generated-source-tree',
        kind: 'directory',
        classification: 'regenerable',
        storage: 'regenerable',
        role: 'generated-source',
        locator: 'generated/app',
        sizeBytes: 10,
        sha256: 'd'.repeat(64),
      }],
    }),
    /generated-source artifact generated-source-tree must record tree metadata/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-local-only',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'archive-check',
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      artifacts: [{
        id: 'node-modules',
        kind: 'directory',
        classification: 'local-only',
        storage: 'git-lfs',
        locator: 'generated/app/node_modules',
      }],
    }),
    /local-only artifact node-modules must use local-only storage/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-mode',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'unknown-mode' as never,
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      artifacts: [requiredArtifact],
    }),
    /unsupported run mode/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-classification',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'archive-check',
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      artifacts: [{
        ...requiredArtifact,
        classification: 'unknown' as never,
        storage: 'local-only',
      }],
    }),
    /unsupported artifact classification/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-locator',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'archive-check',
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      artifacts: [{
        ...requiredArtifact,
        locator: '/Users/example/evidence/source-metadata.json',
      }],
    }),
    /portable workspace-relative locator/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-invalid-runtime',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'archive-check',
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      runtimeFingerprint: {
        nodeVersion: 'v24.19.0',
        lockfileSha256: 'not-a-sha256',
      },
      artifacts: [requiredArtifact],
    }),
    /runtime fingerprint lockfile hash must be a valid sha256/i
  );

  assert.throws(
    () => createExperimentRunManifest({
      runId: 'run-ambiguous-build-log',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'archive-check',
      source: {
        sourceId: 'example',
        sourceMode: 'figma-api',
      },
      artifacts: [{
        id: 'build-log',
        kind: 'file',
        role: 'build-log',
        classification: 'local-only',
        storage: 'local-only',
        locator: 'artifacts/build.log',
      }],
    }),
    /build-log artifact build-log must be classified as required or optional/i
  );
});

test('normalizes artifact paths inside the workspace and rejects paths outside it', () => {
  const workspaceRoot = path.resolve('/workspace/design-to-production');

  assert.equal(
    normalizeWorkspaceRelativePath(
      workspaceRoot,
      path.join(workspaceRoot, 'examples', 'experiment-02', 'evidence', 'metadata.json')
    ),
    'examples/experiment-02/evidence/metadata.json'
  );
  assert.equal(
    normalizeWorkspaceRelativePath(workspaceRoot, 'examples\\experiment-02\\evidence\\metadata.json'),
    'examples/experiment-02/evidence/metadata.json'
  );
  assert.throws(
    () => normalizeWorkspaceRelativePath(workspaceRoot, path.resolve('/workspace/outside.json')),
    /outside workspace root/i
  );
});

test('hashes files and deterministic directory trees while excluding caches', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-evidence-hashing-'));
  const reorderedWorkspace = await mkdtemp(path.join(tmpdir(), 'experiment-evidence-hashing-reordered-'));

  try {
    await mkdir(path.join(workspace, 'src'), { recursive: true });
    await mkdir(path.join(workspace, 'node_modules', 'ignored'), { recursive: true });
    await mkdir(path.join(workspace, '.next'), { recursive: true });
    await writeFile(path.join(workspace, 'src', 'a.txt'), 'alpha\n', 'utf8');
    await writeFile(path.join(workspace, 'src', 'b.txt'), 'beta\n', 'utf8');
    await writeFile(path.join(workspace, 'node_modules', 'ignored', 'package.js'), 'first\n', 'utf8');
    await writeFile(path.join(workspace, '.next', 'cache.bin'), 'first\n', 'utf8');

    const fileHash = await sha256File(path.join(workspace, 'src', 'a.txt'));
    const firstTreeHash = await sha256DirectoryTree(workspace);

    await mkdir(path.join(reorderedWorkspace, 'src'), { recursive: true });
    await writeFile(path.join(reorderedWorkspace, 'src', 'b.txt'), 'beta\n', 'utf8');
    await writeFile(path.join(reorderedWorkspace, 'src', 'a.txt'), 'alpha\n', 'utf8');

    assert.match(fileHash, /^[a-f0-9]{64}$/);
    assert.match(firstTreeHash, /^[a-f0-9]{64}$/);
    assert.equal(await sha256DirectoryTree(reorderedWorkspace), firstTreeHash);

    await writeFile(path.join(workspace, 'node_modules', 'ignored', 'package.js'), 'second\n', 'utf8');
    await writeFile(path.join(workspace, '.next', 'cache.bin'), 'second\n', 'utf8');
    assert.equal(await sha256DirectoryTree(workspace), firstTreeHash);

    await writeFile(path.join(workspace, 'src', 'b.txt'), 'changed\n', 'utf8');
    assert.notEqual(await sha256DirectoryTree(workspace), firstTreeHash);
  } finally {
    await rm(workspace, { recursive: true, force: true });
    await rm(reorderedWorkspace, { recursive: true, force: true });
  }
});

test('projects legacy Experiment 02 evidence without changing accepted measurements', () => {
  const result = projectLegacyEvidenceToCandidateBaseline({
    runId: 'legacy-exp02-run',
    experimentId: 'experiment-02-generalization-challenge',
    requirementId: 'REQ-EXP02-GENERALIZATION',
    acceptedAt: '2026-08-27T13:18:55.620Z',
    sourceMetadata: {
      sourceMode: 'figma-api',
      source: { id: 'experiment-02-generalization-challenge' },
      artifacts: {
        nodeTree: { sha256: 'a'.repeat(64) },
        pngBaseline: { sha256: 'b'.repeat(64) },
      },
    },
    deliveryReport: {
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
    artifacts: [requiredArtifact],
  });

  assert.equal(result.manifest.source.sourceMode, 'figma-api');
  assert.deepEqual(result.manifest.gates.sections, { discovered: 10, classified: 10, ambiguous: 0 });
  assert.deepEqual(result.manifest.gates.text, { total: 114, mapped: 114, unmapped: 0 });
  assert.deepEqual(result.manifest.gates.assets, {
    candidates: 42,
    referenced: 42,
    exported: 42,
    failed: 0,
    deferred: 0,
  });
  assert.equal(result.manifest.gates.responsive?.[1].role, 'responsive-behavior');
  assert.equal(result.manifest.gates.visual?.mismatchRatio, 0.009114063539587491);
  assert.equal(result.manifest.gates.visual?.maxMismatchRatio, 0.01);
  assert.deepEqual(result.manifest.gates.maintainability, {
    fullPageScreenshotSubstitution: false,
    handEditedGeneratedBusinessCode: false,
    missingAssetPlaceholderCount: 0,
    sourceArtifactsTraceable: true,
  });
  assert.equal(result.manifest.gates.acceptance?.ownerPhase, 'polish-stop');
  assert.equal(result.portableArchiveReady, true);
  assert.deepEqual(result.issues, []);
});

test('rejects invalid maintainability gates in accepted baseline manifests', () => {
  assert.throws(
    () => createExperimentBaselineManifest({
      experimentId: 'experiment-02-generalization-challenge',
      requirementId: 'REQ-EXP02-GENERALIZATION',
      acceptedAt: '2026-08-27T13:18:55.620Z',
      acceptedRunId: 'run-exp02-invalid-maintainability',
      source: {
        sourceId: 'experiment-02-generalization-challenge',
        sourceMode: 'figma-api',
      },
      artifacts: [requiredArtifact],
      gates: {
        maintainability: {
          fullPageScreenshotSubstitution: false,
          handEditedGeneratedBusinessCode: false,
          missingAssetPlaceholderCount: -1,
          sourceArtifactsTraceable: true,
        },
      },
      updatePolicy: {
        requiresExplicitReason: true,
        preservePreviousManifest: true,
      },
      updateHistory: [],
    }),
    /missing asset placeholder count/i
  );
});

test('keeps incomplete legacy evidence as a non-portable candidate', () => {
  const result = projectLegacyEvidenceToCandidateBaseline({
    runId: 'legacy-incomplete-run',
    experimentId: 'experiment-01-cruip-simple-light',
    requirementId: 'REQ-EXP01-CRUIP',
    acceptedAt: '2026-08-27T00:00:00.000Z',
    sourceMetadata: {
      sourceMode: 'figma-api',
      source: { id: 'cruip-simple-light' },
      artifacts: {},
    },
    deliveryReport: {
      designIr: {
        coverage: {
          sections: { discovered: 6, classified: 6, ambiguous: 0 },
          text: { total: 54, mapped: 54, unmapped: 0 },
          assets: { candidates: 25, referenced: 25, exported: 14, failed: 0, deferred: 0 },
        },
      },
    },
    artifacts: [requiredArtifact],
  });

  assert.equal(result.manifest.gates.sections?.discovered, 6);
  assert.equal(result.manifest.gates.text?.mapped, 54);
  assert.equal(result.portableArchiveReady, false);
  assert.deepEqual(result.issues, [
    'Legacy source metadata does not record the node-tree sha256.',
    'Legacy source metadata does not record the baseline sha256.',
    'Legacy delivery report does not record complete visual acceptance evidence.',
  ]);
});
