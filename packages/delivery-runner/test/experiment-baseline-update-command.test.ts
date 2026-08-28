import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

import { prepareExperimentBaselineUpdateCommand } from '../src/experiment-baseline-update-command.ts';

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');

test('prepares isolated Experiment 01 and Experiment 02 baseline-update paths', () => {
  for (const [experimentId, experimentRoot, generatedName] of [
    ['experiment-01-cruip-simple-light', 'examples/experiment-01-cruip-simple-light', 'cruip-simple-light'],
    ['experiment-02-generalization-challenge', 'examples/experiment-02-generalization-challenge', 'app'],
  ] as const) {
    const prepared = prepareExperimentBaselineUpdateCommand({
      workspaceRoot: repoRoot,
      experimentId,
      candidateRunId: 'candidate/run',
      reason: 'Accept reviewed evidence.',
    });

    assert.equal(prepared.operation.providerAccess, 'disabled');
    assert.equal(prepared.operation.acceptedEvidenceWrites, true);
    assert.equal(prepared.candidateRoot, path.join(repoRoot, experimentRoot, 'artifacts/candidates/candidate%2Frun'));
    assert.equal(prepared.generatedProjectRoot, path.join(repoRoot, experimentRoot, 'generated', generatedName));
  }
});

test('root package exposes explicit baseline-update commands', async () => {
  const packageJson = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8'));
  assert.equal(typeof packageJson.scripts['baseline:update:experiment-01'], 'string');
  assert.equal(typeof packageJson.scripts['baseline:update:experiment-02'], 'string');
});

for (const script of ['baseline:update:experiment-01', 'baseline:update:experiment-02']) {
  test(`${script} rejects missing update reason before accepted writes`, async () => {
    const environment = { ...process.env, EXPERIMENT_CANDIDATE_RUN_ID: 'missing-reason-run' };
    delete environment.EXPERIMENT_BASELINE_UPDATE_REASON;
    delete environment.FIGMA_ACCESS_TOKEN;

    await assert.rejects(
      execFileAsync('npm', ['run', script], { cwd: repoRoot, env: environment }),
      (error: any) => {
        const output = `${error.stdout ?? ''}\n${error.stderr ?? ''}`;
        assert.match(output, /baseline update reason is required/i);
        assert.equal(output.includes('FIGMA_ACCESS_TOKEN'), false);
        return true;
      }
    );
  });
}
