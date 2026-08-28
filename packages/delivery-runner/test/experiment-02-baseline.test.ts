import assert from 'node:assert/strict';

import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

import {
  evaluateExperiment02Baseline,
  type Experiment02BaselineFailurePhase,
} from '../src/experiment-02-baseline.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentEvidenceSourceIdentity,
} from '../src/experiment-evidence-types.ts';

const acceptedMismatchRatio = 0.009114063539587491;
const acceptedProductGate = 0.01;
const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');

test('accepts complete Experiment 02 evidence and preserves the calibrated visual gate', async () => {
  const fixture = await createExperiment02BaselineFixture();

  try {
    const result = await evaluateExperiment02Baseline({
      workspaceRoot: fixture.workspaceRoot,
      manifestPath: fixture.manifestPath,
    });

    assert.equal(result.status, 'passed');
    assert.equal(result.failedPhase, undefined);
    assert.deepEqual(result.failures, []);
    assert.equal(result.visual.mismatchRatio, acceptedMismatchRatio);
    assert.equal(result.visual.maxMismatchRatio, acceptedProductGate);
    assert.equal(result.visual.withinProductGate, true);
  } finally {
    await rm(fixture.workspaceRoot, { recursive: true, force: true });
  }
});

test('reports the responsible Experiment 02 baseline phase for each accepted-gate regression', async (context) => {
  const cases: Array<{
    name: string;
    phase: Experiment02BaselineFailurePhase;
    mutate: (documents: Experiment02FixtureDocuments) => void;
  }> = [
    {
      name: 'source identity',
      phase: 'source',
      mutate: (documents) => {
        documents.delivery.sourceArtifact.sourceMode = 'fallback';
      },
    },
    {
      name: 'section coverage',
      phase: 'section-coverage',
      mutate: (documents) => {
        documents.delivery.designIr.coverage.sections.classified = 9;
      },
    },
    {
      name: 'text coverage',
      phase: 'text-coverage',
      mutate: (documents) => {
        documents.delivery.designIr.coverage.text.mapped = 113;
      },
    },
    {
      name: 'asset coverage',
      phase: 'asset-coverage',
      mutate: (documents) => {
        documents.delivery.designIr.coverage.assets.exported = 41;
      },
    },
    {
      name: 'desktop capture semantics',
      phase: 'desktop-semantics',
      mutate: (documents) => {
        documents.responsive.targets[0].renderStatus = 'failed';
      },
    },
    {
      name: 'mobile behavior semantics',
      phase: 'mobile-semantics',
      mutate: (documents) => {
        documents.responsive.targets[1].role = 'primary-visual-baseline';
      },
    },
    {
      name: 'maintainability guardrail',
      phase: 'maintainability',
      mutate: (documents) => {
        documents.evaluation.maintainability.fullPageScreenshotSubstitution = true;
      },
    },
    {
      name: 'visual product gate',
      phase: 'visual',
      mutate: (documents) => {
        documents.delivery.visualReview.mismatchRatio = 0.011;
        documents.evaluation.mismatchRatio = 0.011;
      },
    },
    {
      name: 'terminal decision owner phase',
      phase: 'terminal-decision',
      mutate: (documents) => {
        documents.evaluation.ownerPhase = 'visual-polish';
      },
    },
  ];

  for (const testCase of cases) {
    await context.test(testCase.name, async () => {
      const fixture = await createExperiment02BaselineFixture(testCase.mutate);

      try {
        const result = await evaluateExperiment02Baseline({
          workspaceRoot: fixture.workspaceRoot,
          manifestPath: fixture.manifestPath,
        });

        assert.equal(result.status, 'failed');
        assert.equal(result.failedPhase, testCase.phase);
        assert.equal(result.failures[0]?.phase, testCase.phase);
      } finally {
        await rm(fixture.workspaceRoot, { recursive: true, force: true });
      }
    });
  }
});

test('Experiment 02 baseline command exits zero only for complete safe accepted evidence', async (context) => {
  const cases: Array<{
    name: string;
    expectedExitCode: number;
    mutate?: (documents: Experiment02FixtureDocuments) => void;
    afterCreate?: (fixture: Experiment02BaselineFixture) => Promise<void>;
    leakedSecret?: string;
  }> = [
    {
      name: 'complete accepted evidence',
      expectedExitCode: 0,
    },
    {
      name: 'missing evidence',
      expectedExitCode: 1,
      afterCreate: async (fixture) => {
        await rm(path.join(fixture.workspaceRoot, 'evidence', 'delivery.json'));
      },
    },
    {
      name: 'changed evidence',
      expectedExitCode: 1,
      afterCreate: async (fixture) => {
        await writeFile(path.join(fixture.workspaceRoot, 'evidence', 'delivery.json'), '{"changed":true}\n');
      },
    },
    {
      name: 'mixed identity evidence',
      expectedExitCode: 1,
      mutate: (documents) => {
        documents.responsive.evidenceIdentity.runId = 'run-exp02-mixed';
      },
    },
    {
      name: 'fallback source evidence',
      expectedExitCode: 1,
      mutate: (documents) => {
        documents.delivery.sourceArtifact.sourceMode = 'fallback';
      },
    },
    {
      name: 'unsafe secret-bearing evidence',
      expectedExitCode: 1,
      leakedSecret: 'figd_command_must_redact_this',
      mutate: (documents) => {
        documents.evaluation.diagnostic = 'FIGMA_ACCESS_TOKEN=figd_command_must_redact_this';
      },
    },
  ];

  for (const testCase of cases) {
    await context.test(testCase.name, async () => {
      const fixture = await createExperiment02BaselineFixture(testCase.mutate);

      try {
        await testCase.afterCreate?.(fixture);
        const result = await runExperiment02BaselineCommand(fixture);

        assert.equal(result.exitCode, testCase.expectedExitCode);
        assert.match(result.output, /delivery-runner\.experiment-02-baseline-result\.v1/);
        if (testCase.leakedSecret) {
          assert.doesNotMatch(result.output, new RegExp(testCase.leakedSecret));
        }
      } finally {
        await rm(fixture.workspaceRoot, { recursive: true, force: true });
      }
    });
  }
});

test('root package exposes the Experiment 02 baseline npm script', async () => {
  const packageJson = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8')) as {
    scripts?: Record<string, string>;
  };

  assert.equal(
    packageJson.scripts?.['baseline:experiment-02'],
    'node --experimental-strip-types ./run-experiment-02-regression-baseline.mjs'
  );
});

interface Experiment02FixtureDocuments {
  source: Record<string, unknown>;
  designIr: Record<string, unknown>;
  environment: Record<string, unknown>;
  verification: Record<string, unknown>;
  delivery: {
    evidenceIdentity: ExperimentEvidenceIdentity;
    requirementId: string;
    sourceArtifact: {
      sourceId: string;
      sourceMode: string;
      sha256: string;
      baselineSha256: string;
    };
    designIr: {
      coverage: {
        sections: { discovered: number; classified: number; ambiguous: number };
        text: { total: number; mapped: number; unmapped: number };
        assets: { candidates: number; referenced: number; exported: number; failed: number; deferred: number };
      };
    };
    visualReview: {
      status: string;
      mismatchRatio: number;
      maxMismatchRatio: number;
    };
  };
  responsive: {
    evidenceIdentity: ExperimentEvidenceIdentity;
    experimentId: string;
    status: string;
    targets: Array<{
      id: string;
      role: string;
      width: number;
      height: number;
      renderStatus: string;
      documentWidth: number;
      horizontalOverflow: boolean;
    }>;
    blockers: string[];
  };
  evaluation: {
    evidenceIdentity: ExperimentEvidenceIdentity;
    experimentId: string;
    requirementId: string;
    status: string;
    sourceMode: string;
    finalAcceptance: string;
    ownerPhase: string;
    decision: { action: string };
    blockers: string[];
    maintainability: {
      fullPageScreenshotSubstitution: boolean;
      handEditedGeneratedBusinessCode: boolean;
      missingAssetPlaceholderCount: number;
      sourceArtifactsTraceable: boolean;
    };
    mismatchRatio: number;
    diagnostic?: string;
  };
}

interface ExperimentEvidenceIdentity {
  runId: string;
  source: ExperimentEvidenceSourceIdentity;
}

async function createExperiment02BaselineFixture(
  mutate?: (documents: Experiment02FixtureDocuments) => void
): Promise<Experiment02BaselineFixture> {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-02-baseline-'));
  const manifestPath = 'evidence/accepted/baseline-manifest.json';
  const acceptedRunId = 'run-exp02-accepted';
  const source = {
    sourceId: 'experiment-02-generalization-challenge',
    sourceMode: 'figma-api',
    sourceArtifactHash: 'a'.repeat(64),
    baselineHash: 'b'.repeat(64),
  };
  const evidenceIdentity = { runId: acceptedRunId, source };
  const documents: Experiment02FixtureDocuments = {
    source: { evidenceIdentity },
    designIr: { evidenceIdentity },
    environment: { evidenceIdentity },
    verification: { evidenceIdentity },
    delivery: {
      evidenceIdentity,
      requirementId: 'REQ-EXP02-GENERALIZATION',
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
      visualReview: {
        status: 'passed',
        mismatchRatio: acceptedMismatchRatio,
        maxMismatchRatio: acceptedProductGate,
      },
    },
    responsive: {
      evidenceIdentity,
      experimentId: source.sourceId,
      status: 'passed',
      targets: [
        {
          id: 'desktop',
          role: 'primary-visual-baseline',
          width: 1440,
          height: 5344,
          renderStatus: 'captured',
          documentWidth: 1440,
          horizontalOverflow: false,
        },
        {
          id: 'mobile',
          role: 'responsive-behavior',
          width: 390,
          height: 844,
          renderStatus: 'captured',
          documentWidth: 390,
          horizontalOverflow: false,
        },
      ],
      blockers: [],
    },
    evaluation: {
      evidenceIdentity,
      experimentId: source.sourceId,
      requirementId: 'REQ-EXP02-GENERALIZATION',
      status: 'ready',
      sourceMode: 'figma-api',
      finalAcceptance: 'eligible',
      ownerPhase: 'polish-stop',
      decision: { action: 'stop-and-archive' },
      blockers: [],
      maintainability: {
        fullPageScreenshotSubstitution: false,
        handEditedGeneratedBusinessCode: false,
        missingAssetPlaceholderCount: 0,
        sourceArtifactsTraceable: true,
      },
      mismatchRatio: acceptedMismatchRatio,
    },
  };

  mutate?.(documents);

  const artifacts: ExperimentArtifactRecord[] = [];
  await writeEvidenceArtifact(workspaceRoot, artifacts, 'source', 'source-metadata', documents.source);
  await writeEvidenceArtifact(workspaceRoot, artifacts, 'design-ir', 'design-ir', documents.designIr);
  await writeEvidenceArtifact(workspaceRoot, artifacts, 'environment', 'environment-report', documents.environment);
  await writeEvidenceArtifact(workspaceRoot, artifacts, 'verification', 'verification-report', documents.verification);
  await writeEvidenceArtifact(workspaceRoot, artifacts, 'delivery', 'delivery-report', documents.delivery);
  await writeEvidenceArtifact(workspaceRoot, artifacts, 'responsive', 'responsive-report', documents.responsive);
  await writeEvidenceArtifact(workspaceRoot, artifacts, 'evaluation', 'evaluation-report', documents.evaluation);

  const manifest = {
    schemaVersion: 'delivery-runner.experiment-baseline.v1',
    experimentId: source.sourceId,
    requirementId: 'REQ-EXP02-GENERALIZATION',
    acceptedAt: '2026-08-27T13:18:55.620Z',
    acceptedRunId,
    source,
    artifacts,
    gates: {
      sections: {
        discovered: 10,
        classified: 10,
        ambiguous: 0,
        sourceBackedNodeIds: ['1:16011'],
      },
      text: {
        total: 114,
        mapped: 114,
        unmapped: 0,
        unmappedNodeIds: [],
      },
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
      visual: {
        status: 'passed',
        mismatchRatio: acceptedMismatchRatio,
        maxMismatchRatio: acceptedProductGate,
      },
      acceptance: {
        status: 'ready',
        finalAcceptance: 'eligible',
        decision: 'stop-and-archive',
        ownerPhase: 'polish-stop',
      },
    },
    updatePolicy: {
      requiresExplicitReason: true,
      preservePreviousManifest: true,
    },
    updateHistory: [],
  };

  await mkdir(path.dirname(path.join(workspaceRoot, manifestPath)), { recursive: true });
  await writeFile(
    path.join(workspaceRoot, manifestPath),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );

  return { workspaceRoot, manifestPath };
}

interface Experiment02BaselineFixture {
  workspaceRoot: string;
  manifestPath: string;
}

async function runExperiment02BaselineCommand(
  fixture: Experiment02BaselineFixture
): Promise<{ exitCode: number; output: string }> {
  try {
    const result = await execFileAsync(
      process.execPath,
      ['--experimental-strip-types', 'run-experiment-02-regression-baseline.mjs'],
      {
        cwd: repoRoot,
        env: {
          ...process.env,
          EXPERIMENT_02_BASELINE_WORKSPACE_ROOT: fixture.workspaceRoot,
          EXPERIMENT_02_BASELINE_MANIFEST_PATH: fixture.manifestPath,
        },
      }
    );

    return { exitCode: 0, output: `${result.stdout}${result.stderr}` };
  } catch (error) {
    const result = error as { code?: number; stdout?: string; stderr?: string };
    return {
      exitCode: typeof result.code === 'number' ? result.code : 1,
      output: `${result.stdout ?? ''}${result.stderr ?? ''}`,
    };
  }
}

async function writeEvidenceArtifact(
  workspaceRoot: string,
  artifacts: ExperimentArtifactRecord[],
  id: string,
  role: ExperimentArtifactRecord['role'],
  document: unknown
): Promise<void> {
  const locator = `evidence/${id}.json`;
  const content = `${JSON.stringify(document, null, 2)}\n`;

  await mkdir(path.dirname(path.join(workspaceRoot, locator)), { recursive: true });
  await writeFile(path.join(workspaceRoot, locator), content, 'utf8');
  artifacts.push({
    id,
    kind: 'file',
    classification: 'required',
    storage: 'git',
    role,
    locator,
    sizeBytes: Buffer.byteLength(content),
    sha256: createHash('sha256').update(content).digest('hex'),
  });
}
