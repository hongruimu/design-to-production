import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

import {
  createExperimentCleanCheckoutVerificationPlan,
  runExperimentCleanCheckoutVerification,
  validateExperimentCleanCheckoutRegeneration,
} from '../src/experiment-clean-checkout-verification.ts';
import { materializeGitVisibleSnapshot } from '../src/experiment-clean-checkout-snapshot.ts';

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');

test('materializes tracked and visible files without copying ignored workspace state', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-clean-source-'));
  const snapshotRoot = await mkdtemp(path.join(tmpdir(), 'experiment-clean-target-'));

  try {
    await execFileAsync('git', ['init'], { cwd: workspaceRoot });
    await writeFile(path.join(workspaceRoot, '.gitignore'), 'ignored\n', 'utf8');
    await writeFile(path.join(workspaceRoot, 'tracked.txt'), 'tracked\n', 'utf8');
    await writeFile(path.join(workspaceRoot, 'visible.txt'), 'visible\n', 'utf8');
    await mkdir(path.join(workspaceRoot, 'ignored'), { recursive: true });
    await writeFile(path.join(workspaceRoot, 'ignored', 'secret.txt'), 'ignored\n', 'utf8');
    await execFileAsync('git', ['add', '.gitignore', 'tracked.txt'], { cwd: workspaceRoot });

    const result = await materializeGitVisibleSnapshot({ workspaceRoot, snapshotRoot });

    assert.deepEqual(result.files, ['.gitignore', 'tracked.txt', 'visible.txt']);
    assert.equal(await readFile(path.join(snapshotRoot, 'tracked.txt'), 'utf8'), 'tracked\n');
    assert.equal(await readFile(path.join(snapshotRoot, 'visible.txt'), 'utf8'), 'visible\n');
    await assert.rejects(access(path.join(snapshotRoot, 'ignored', 'secret.txt')));
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
    await rm(snapshotRoot, { recursive: true, force: true });
  }
});

test('plans repository verification without evidence-dependent steps when accepted evidence is unavailable', () => {
  const plan = createExperimentCleanCheckoutVerificationPlan({
    snapshotRoot: '/tmp/clean-checkout',
    runId: 'clean-checkout-exp01',
    acceptedEvidenceAvailable: false,
  });

  assert.deepEqual(plan.steps.map((step) => step.id), [
    'install-verification-dependencies',
    'clean-checkout-contract-tests',
  ]);
});

test('plans token-free baseline and regeneration when accepted evidence is available', () => {
  const plan = createExperimentCleanCheckoutVerificationPlan({
    snapshotRoot: '/tmp/clean-checkout',
    runId: 'clean-checkout-exp01',
    acceptedEvidenceAvailable: true,
  });

  assert.deepEqual(plan.steps.map((step) => step.id), [
    'install-verification-dependencies',
    'clean-checkout-contract-tests',
    'baseline-all',
    'experiment-01-cached-source',
  ]);
  assert.equal(plan.steps[3].env.EXPERIMENT_01_RUN_ID, 'clean-checkout-exp01');
  assert.equal('FIGMA_ACCESS_TOKEN' in plan.steps[3].env, false);
});

test('accepts a non-zero regeneration exit only for an update-eligible cached-source candidate', () => {
  assert.doesNotThrow(() => validateExperimentCleanCheckoutRegeneration({
    commandExitCode: 1,
    runManifest: { mode: 'cached-source', runId: 'clean-checkout-exp01' },
    comparison: { updateEligibility: { status: 'eligible', reasons: [] } },
    expectedRunId: 'clean-checkout-exp01',
  }));

  assert.throws(
    () => validateExperimentCleanCheckoutRegeneration({
      commandExitCode: 1,
      runManifest: { mode: 'cached-source', runId: 'clean-checkout-exp01' },
      comparison: { updateEligibility: { status: 'ineligible', reasons: ['visual gate failed'] } },
      expectedRunId: 'clean-checkout-exp01',
    }),
    /update-eligible/i
  );
});

test('root package exposes the clean-checkout verification command', async () => {
  const packageJson = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8'));

  assert.equal(
    packageJson.scripts['verify:clean-checkout'],
    'node --experimental-strip-types ./run-clean-checkout-verification.mjs'
  );
  assert.equal(
    packageJson.scripts['test:clean-checkout'],
    'node --experimental-strip-types --test packages/delivery-runner/test/experiment-clean-checkout-verification.test.ts'
  );
});

test('reports local accepted evidence as skipped in a repository-only snapshot', async () => {
  const snapshotRoot = await mkdtemp(path.join(tmpdir(), 'experiment-clean-run-'));
  const executed: string[] = [];

  try {
    const result = await runExperimentCleanCheckoutVerification({
      workspaceRoot: '/workspace',
      snapshotRoot,
      runId: 'clean-checkout-exp01',
      materializeSnapshot: async () => ({ files: ['package.json'] }),
      executeStep: async (step) => {
        executed.push(step.id);
        return 0;
      },
    });

    assert.equal(result.schemaVersion, 'delivery-runner.experiment-clean-checkout-verification.v2');
    assert.equal(result.status, 'passed');
    assert.deepEqual(executed, [
      'install-verification-dependencies',
      'clean-checkout-contract-tests',
    ]);
    assert.deepEqual(result.acceptedEvidence, {
      status: 'skipped',
      reason: 'Accepted experiment evidence is local-only and is not present in the Git-visible snapshot.',
    });
    assert.equal(result.candidate, null);
  } finally {
    await rm(snapshotRoot, { recursive: true, force: true });
  }
});

test('runs verification from the snapshot and validates the cached-source candidate', async () => {
  const snapshotRoot = await mkdtemp(path.join(tmpdir(), 'experiment-clean-run-'));
  const executed: string[] = [];

  try {
    const result = await runExperimentCleanCheckoutVerification({
      workspaceRoot: '/workspace',
      snapshotRoot,
      runId: 'clean-checkout-exp01',
      materializeSnapshot: async () => ({ files: [
        'package.json',
        'examples/experiment-01-cruip-simple-light/evidence/accepted/baseline-manifest.json',
        'examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json',
      ] }),
      executeStep: async (step) => {
        executed.push(step.id);
        assert.equal('FIGMA_ACCESS_TOKEN' in step.env, false);
        if (step.id === 'experiment-01-cached-source') {
          const candidateRoot = path.join(
            snapshotRoot,
            'examples/experiment-01-cruip-simple-light/artifacts/candidates/clean-checkout-exp01'
          );
          await mkdir(path.join(candidateRoot, 'reports'), { recursive: true });
          await writeFile(
            path.join(candidateRoot, 'run-manifest.json'),
            JSON.stringify({ mode: 'cached-source', runId: 'clean-checkout-exp01' }),
            'utf8'
          );
          await writeFile(
            path.join(candidateRoot, 'reports/baseline-comparison.json'),
            JSON.stringify({ updateEligibility: { status: 'eligible', reasons: [] } }),
            'utf8'
          );
          return 1;
        }
        return 0;
      },
    });

    assert.equal(result.schemaVersion, 'delivery-runner.experiment-clean-checkout-verification.v2');
    assert.equal(result.status, 'passed');
    assert.equal(result.snapshotFileCount, 3);
    assert.deepEqual(result.acceptedEvidence, { status: 'passed' });
    assert.deepEqual(executed, [
      'install-verification-dependencies',
      'clean-checkout-contract-tests',
      'baseline-all',
      'experiment-01-cached-source',
    ]);
  } finally {
    await rm(snapshotRoot, { recursive: true, force: true });
  }
});
