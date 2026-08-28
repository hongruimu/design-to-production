import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFile, rm } from 'node:fs/promises';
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
    script: 'workflow:experiment-01:reuse-source',
    experimentId: 'experiment-01-cruip-simple-light',
    runIdVariable: 'EXPERIMENT_01_RUN_ID',
    candidateRootVariable: 'EXPERIMENT_01_CANDIDATE_ROOT',
  },
  {
    script: 'workflow:experiment-02:reuse-source',
    experimentId: 'experiment-02-generalization-challenge',
    runIdVariable: 'EXPERIMENT_02_RUN_ID',
    candidateRootVariable: 'EXPERIMENT_02_CANDIDATE_ROOT',
  },
];

for (const command of commands) {
  test(`${command.script} prepares provider-backed source without network or accepted writes`, async () => {
    const runId = `test-command-${command.experimentId}`;
    const experimentRoot = path.join(repoRoot, 'examples', command.experimentId);
    const acceptedManifestPath = path.join(experimentRoot, 'evidence', 'accepted', 'baseline-manifest.json');
    const acceptedMetadataPath = path.join(experimentRoot, 'evidence', 'accepted', 'source', 'metadata.json');
    const candidateRoot = path.join(repoRoot, 'artifacts', 'cached-source-command-tests', runId);
    const acceptedBefore = {
      manifest: await readFile(acceptedManifestPath),
      metadata: await readFile(acceptedMetadataPath),
    };

    try {
      const { stdout } = await execFileAsync(
        'npm',
        ['run', command.script, '--', '--prepare-source-only'],
        {
          cwd: repoRoot,
          env: {
            ...process.env,
            NODE_OPTIONS: `--import=${networkGuard}`,
            FIGMA_ACCESS_TOKEN: 'figd_cached_source_command_must_not_read_this',
            [command.runIdVariable]: runId,
            [command.candidateRootVariable]: candidateRoot,
          },
        }
      );
      const output = JSON.parse(stdout.slice(stdout.indexOf('{')));

      assert.equal(output.experimentId, command.experimentId);
      assert.equal(output.runId, runId);
      assert.equal(output.operation.mode, 'cached-source');
      assert.equal(output.operation.providerAccess, 'disabled');
      assert.equal(output.operation.acceptedEvidenceWrites, false);
      assert.equal(output.sourceMode, 'reuse');
      assert.equal(output.sourceProvenance, 'provider-backed');
      assert.equal(output.candidateRoot, candidateRoot);
      await execFileAsync('git', ['check-ignore', '--quiet', candidateRoot], { cwd: repoRoot });
      assert.deepEqual(await readFile(acceptedManifestPath), acceptedBefore.manifest);
      assert.deepEqual(await readFile(acceptedMetadataPath), acceptedBefore.metadata);
    } finally {
      await rm(candidateRoot, { recursive: true, force: true });
    }
  });
}
