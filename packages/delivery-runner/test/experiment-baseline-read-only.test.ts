import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { access, lstat, mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');
const networkGuardPath = path.join(
  repoRoot,
  'packages/delivery-runner/test-support/forbid-baseline-network.mjs'
);
const excludedDirectories = new Set(['.git', '.next', 'node_modules']);
const observedRoots = [
  'examples/experiment-01-cruip-simple-light/artifacts',
  'examples/experiment-01-cruip-simple-light/generated',
  'examples/experiment-01-cruip-simple-light/evidence',
  'examples/experiment-02-generalization-challenge/artifacts',
  'examples/experiment-02-generalization-challenge/generated',
  'examples/experiment-02-generalization-challenge/evidence',
];

test('normal baseline commands are read-only and never request provider access', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'baseline-read-only-'));
  const networkMarker = path.join(workspace, 'network-accessed');
  const before = await snapshotObservedRoots();

  try {
    const experiment01 = await runBaselineCommand('baseline:experiment-01', networkMarker);
    const experiment02 = await runBaselineCommand('baseline:experiment-02', networkMarker);
    const aggregate = await runBaselineCommand('baseline:all', networkMarker);
    const after = await snapshotObservedRoots();

    assert.equal(experiment01.status, 'passed');
    assert.equal(experiment01.baselineUpdate?.mode, 'check');
    assert.equal(experiment01.baselineUpdate?.manifestUpdated, false);
    assert.equal(experiment02.status, 'passed');
    assert.deepEqual(experiment02.operation, expectedReadOnlyOperation());
    assert.equal(aggregate.status, 'passed');
    assert.deepEqual(aggregate.operation, expectedReadOnlyOperation());
    assert.deepEqual(after, before);
    await assert.rejects(access(networkMarker), { code: 'ENOENT' });
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

interface BaselineCommandOutput {
  status: string;
  baselineUpdate?: {
    mode: string;
    manifestUpdated: boolean;
  };
  operation?: ReturnType<typeof expectedReadOnlyOperation>;
}

function expectedReadOnlyOperation() {
  return {
    mode: 'archive-check',
    readOnly: true,
    providerAccess: 'disabled',
    regeneration: false,
    acceptedEvidenceWrites: false,
  } as const;
}

async function runBaselineCommand(
  scriptName: string,
  networkMarker: string
): Promise<BaselineCommandOutput> {
  const nodeOptions = [
    process.env.NODE_OPTIONS,
    `--import=${networkGuardPath}`,
  ].filter(Boolean).join(' ');
  const result = await execFileAsync('npm', ['run', '--silent', scriptName], {
    cwd: repoRoot,
    env: {
      ...process.env,
      NODE_OPTIONS: nodeOptions,
      FIGMA_ACCESS_TOKEN: 'figd_baseline_must_not_read_this',
      BASELINE_NETWORK_MARKER: networkMarker,
    },
  });

  assert.doesNotMatch(result.stdout, /figd_baseline_must_not_read_this/);
  assert.doesNotMatch(result.stderr, /figd_baseline_must_not_read_this/);

  return JSON.parse(result.stdout) as BaselineCommandOutput;
}

async function snapshotObservedRoots(): Promise<string[]> {
  const entries: string[] = [];

  for (const relativeRoot of observedRoots) {
    await snapshotPath(path.join(repoRoot, relativeRoot), relativeRoot, entries);
  }

  return entries.sort();
}

async function snapshotPath(
  absolutePath: string,
  relativePath: string,
  entries: string[]
): Promise<void> {
  const stats = await lstat(absolutePath);
  entries.push([
    relativePath,
    stats.isDirectory() ? 'directory' : stats.isFile() ? 'file' : 'other',
    stats.size,
    stats.mtimeMs,
    stats.ctimeMs,
  ].join('|'));

  if (!stats.isDirectory()) {
    return;
  }

  const children = await readdir(absolutePath, { withFileTypes: true });
  for (const child of children.sort((left, right) => left.name.localeCompare(right.name))) {
    if (child.isDirectory() && excludedDirectories.has(child.name)) {
      continue;
    }

    await snapshotPath(
      path.join(absolutePath, child.name),
      `${relativePath}/${child.name}`,
      entries
    );
  }
}
