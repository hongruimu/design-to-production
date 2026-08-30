import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');
const experiment01EvaluationPath = path.join(
  repoRoot,
  'examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json'
);

test('baseline:all preserves passing Experiment 01 and Experiment 02 results', async () => {
  const result = await runBaselineSuite();

  assert.equal(result.exitCode, 0);
  assert.equal(result.output.schemaVersion, 'delivery-runner.experiment-baseline-suite-result.v1');
  assert.equal(result.output.status, 'passed');
  assert.equal(result.output.experiments.experiment01.status, 'passed');
  assert.equal(result.output.experiments.experiment02.status, 'passed');
});

test('baseline:all defaults to accepted Experiment 01 evidence without legacy artifacts', async () => {
  const missingArtifactRoot = path.join(tmpdir(), 'missing-experiment-01-artifacts');
  const result = await runBaselineSuite({
    EXPERIMENT_01_BASELINE_EVALUATION_PATH: '',
    EXPERIMENT_01_ARTIFACT_ROOT: missingArtifactRoot,
  });

  assert.equal(result.exitCode, 0);
  assert.equal(result.output.experiments.experiment01.status, 'passed');
});

test('baseline:all exits non-zero while preserving Experiment 02 when Experiment 01 fails', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-baseline-suite-exp01-fail-'));
  const evaluation = JSON.parse(await readFile(experiment01EvaluationPath, 'utf8')) as {
    contract: { evidence: { source: { sourceMode: string } } };
  };
  const failingEvaluationPath = path.join(workspace, 'evaluation.json');
  evaluation.contract.evidence.source.sourceMode = 'manual-fallback';
  await writeFile(failingEvaluationPath, `${JSON.stringify(evaluation, null, 2)}\n`, 'utf8');

  try {
    const result = await runBaselineSuite({
      EXPERIMENT_01_BASELINE_EVALUATION_PATH: failingEvaluationPath,
    });

    assert.equal(result.exitCode, 1);
    assert.equal(result.output.status, 'failed');
    assert.equal(result.output.experiments.experiment01.status, 'failed');
    assert.equal(result.output.experiments.experiment02.status, 'passed');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('baseline:all exits non-zero while preserving Experiment 01 when Experiment 02 fails', async () => {
  const result = await runBaselineSuite({
    EXPERIMENT_02_BASELINE_MANIFEST_PATH: 'examples/experiment-02-generalization-challenge/evidence/accepted/missing-baseline.json',
  });

  assert.equal(result.exitCode, 1);
  assert.equal(result.output.status, 'failed');
  assert.equal(result.output.experiments.experiment01.status, 'passed');
  assert.equal(result.output.experiments.experiment02.status, 'failed');
});

test('root package exposes the aggregate baseline npm script', async () => {
  const packageJson = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8')) as {
    scripts?: Record<string, string>;
  };

  assert.equal(
    packageJson.scripts?.['baseline:all'],
    'node --experimental-strip-types ./run-experiment-baselines.mjs'
  );
});

interface BaselineSuiteOutput {
  schemaVersion: string;
  status: string;
  experiments: {
    experiment01: { status: string };
    experiment02: { status: string };
  };
}

async function runBaselineSuite(
  overrides: Record<string, string> = {}
): Promise<{ exitCode: number; output: BaselineSuiteOutput }> {
  try {
    const result = await execFileAsync(
      process.execPath,
      ['--experimental-strip-types', 'run-experiment-baselines.mjs'],
      {
        cwd: repoRoot,
        env: {
          ...process.env,
          EXPERIMENT_01_BASELINE_EVALUATION_PATH: experiment01EvaluationPath,
          EXPERIMENT_02_BASELINE_WORKSPACE_ROOT: repoRoot,
          EXPERIMENT_02_BASELINE_MANIFEST_PATH: 'examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json',
          ...overrides,
        },
      }
    );

    return {
      exitCode: 0,
      output: JSON.parse(result.stdout) as BaselineSuiteOutput,
    };
  } catch (error) {
    const result = error as { code?: number; stdout?: string };
    return {
      exitCode: typeof result.code === 'number' ? result.code : 1,
      output: JSON.parse(result.stdout ?? '{}') as BaselineSuiteOutput,
    };
  }
}
