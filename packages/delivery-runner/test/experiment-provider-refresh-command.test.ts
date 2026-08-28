import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');
const networkGuard = path.join(
  repoRoot,
  'packages/delivery-runner/test-support/forbid-baseline-network.mjs'
);

const commands = [
  {
    script: 'workflow:experiment-01:provider-refresh',
    runIdVariable: 'EXPERIMENT_01_RUN_ID',
    candidateRootVariable: 'EXPERIMENT_01_CANDIDATE_ROOT',
  },
  {
    script: 'workflow:experiment-02:provider-refresh',
    runIdVariable: 'EXPERIMENT_02_RUN_ID',
    candidateRootVariable: 'EXPERIMENT_02_CANDIDATE_ROOT',
  },
];

for (const command of commands) {
  test(`${command.script} fails before network access when the runtime token is missing`, async () => {
    const temporaryRoot = await mkdtemp(path.join(tmpdir(), 'provider-refresh-command-'));
    const candidateRoot = path.join(temporaryRoot, 'candidate', 'missing-token-run');
    const networkMarker = path.join(temporaryRoot, 'network-called.txt');
    const environment = { ...process.env };
    delete environment.FIGMA_ACCESS_TOKEN;
    environment.NODE_OPTIONS = `--import=${networkGuard}`;
    environment.BASELINE_NETWORK_MARKER = networkMarker;
    environment[command.runIdVariable] = 'missing-token-run';
    environment[command.candidateRootVariable] = candidateRoot;

    try {
      await assert.rejects(
        execFileAsync('npm', ['run', command.script], {
          cwd: repoRoot,
          env: environment,
        }),
        (error: any) => {
          assert.match(`${error.stdout ?? ''}\n${error.stderr ?? ''}`, /FIGMA_ACCESS_TOKEN is required before provider access/i);
          return true;
        }
      );
      await assert.rejects(access(networkMarker));
      await assert.rejects(access(candidateRoot));
    } finally {
      await rm(temporaryRoot, { recursive: true, force: true });
    }
  });

  test(`${command.script} preparation does not fetch or persist the runtime token`, async () => {
    const temporaryRoot = await mkdtemp(path.join(tmpdir(), 'provider-refresh-command-'));
    const runId = `${command.runIdVariable.toLowerCase()}-prepare-only-run`;
    const candidateRoot = path.join(
      repoRoot,
      'artifacts',
      'provider-refresh-command-tests',
      runId
    );
    const networkMarker = path.join(temporaryRoot, 'network-called.txt');
    const runtimeToken = 'figd_prepare_only_runtime_secret';

    try {
      const { stdout } = await execFileAsync(
        'npm',
        ['run', command.script, '--', '--prepare-source-only'],
        {
          cwd: repoRoot,
          env: {
            ...process.env,
            NODE_OPTIONS: `--import=${networkGuard}`,
            BASELINE_NETWORK_MARKER: networkMarker,
            FIGMA_ACCESS_TOKEN: runtimeToken,
            [command.runIdVariable]: runId,
            [command.candidateRootVariable]: candidateRoot,
          },
        }
      );
      const output = JSON.parse(stdout.slice(stdout.indexOf('{')));

      assert.equal(output.operation.mode, 'provider-refresh');
      assert.equal(output.operation.acceptedEvidenceWrites, false);
      assert.equal(output.operation.automaticAcceptance, false);
      assert.equal(output.sourceStatus, 'pending-provider-fetch');
      assert.equal(stdout.includes(runtimeToken), false);
      await assert.rejects(access(networkMarker));
      await assert.rejects(access(candidateRoot));
    } finally {
      await rm(temporaryRoot, { recursive: true, force: true });
    }
  });

  test(`${command.script} does not fabricate provider evidence when the provider request fails`, async () => {
    const temporaryRoot = await mkdtemp(path.join(tmpdir(), 'provider-refresh-command-'));
    const runId = `${command.runIdVariable.toLowerCase()}-provider-failure-run`;
    const candidateRoot = path.join(
      repoRoot,
      'artifacts',
      'provider-refresh-command-tests',
      runId
    );
    const networkMarker = path.join(temporaryRoot, 'network-called.txt');
    const runtimeToken = 'figd_provider_failure_runtime_secret';

    try {
      await assert.rejects(
        execFileAsync('npm', ['run', command.script], {
          cwd: repoRoot,
          env: {
            ...process.env,
            NODE_OPTIONS: `--import=${networkGuard}`,
            BASELINE_NETWORK_MARKER: networkMarker,
            FIGMA_ACCESS_TOKEN: runtimeToken,
            [command.runIdVariable]: runId,
            [command.candidateRootVariable]: candidateRoot,
          },
        }),
        (error: any) => {
          const output = `${error.stdout ?? ''}\n${error.stderr ?? ''}`;
          assert.match(output, /network access is forbidden/i);
          assert.equal(output.includes(runtimeToken), false);
          return true;
        }
      );
      assert.match(await readFile(networkMarker, 'utf8'), /fetch-called/);
      await assert.rejects(access(path.join(candidateRoot, 'run-manifest.json')));
      await assert.rejects(access(path.join(candidateRoot, 'reports', 'baseline-comparison.json')));
      await assert.rejects(access(path.join(candidateRoot, 'artifacts', 'generalization', 'evaluation.json')));
      await assert.rejects(access(path.join(
        candidateRoot,
        'artifacts',
        command.script.includes('experiment-01')
          ? 'experiment-01-cruip-simple-light'
          : 'experiment-02-generalization-challenge',
        'source',
        'metadata.json'
      )));
    } finally {
      await rm(candidateRoot, { recursive: true, force: true });
      await rm(temporaryRoot, { recursive: true, force: true });
    }
  });
}

test('root package exposes explicit provider-refresh commands', async () => {
  const packageJson = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8'));

  assert.equal(
    packageJson.scripts['workflow:experiment-01:provider-refresh'],
    'node --experimental-strip-types ./run-experiment-01-workflow.mjs --provider-refresh'
  );
  assert.equal(
    packageJson.scripts['workflow:experiment-02:provider-refresh'],
    'node --experimental-strip-types ./run-experiment-02-workflow.mjs --provider-refresh'
  );
});
