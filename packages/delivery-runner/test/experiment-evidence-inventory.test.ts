import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  createExperimentEvidenceInventory,
  type ExperimentEvidenceInventoryPolicy,
} from '../src/experiment-evidence-inventory.ts';
import {
  experimentEvidenceInventoryPolicies,
} from '../src/experiment-evidence-inventory-config.ts';

test('classifies durable, optional, regenerable, and local-only experiment artifacts', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-inventory-'));
  const experimentRoot = path.join(workspaceRoot, 'examples', 'example');
  const policy: ExperimentEvidenceInventoryPolicy = {
    experimentId: 'example',
    experimentRoot: 'examples/example',
    scanRoots: ['artifacts', 'generated'],
    rules: [
      {
        source: 'artifacts/example/source',
        match: 'prefix',
        classification: 'required',
        storage: 'git',
        acceptedTarget: 'evidence/accepted/source',
        reason: 'Frozen provider source.',
      },
      {
        source: 'artifacts/report.json',
        match: 'file',
        classification: 'required',
        storage: 'git',
        acceptedTarget: 'evidence/accepted/reports/report.json',
        role: 'verification-report',
        reason: 'Accepted verification evidence.',
      },
      {
        source: 'artifacts/build.log',
        match: 'file',
        classification: 'optional',
        storage: 'git',
        acceptedTarget: 'evidence/accepted/reports/build.log',
        role: 'build-log',
        reason: 'Optional diagnostic build output.',
      },
      {
        source: 'generated/app',
        match: 'prefix',
        classification: 'regenerable',
        storage: 'regenerable',
        reason: 'Generated project source.',
      },
      {
        source: 'artifacts/runtime.log',
        match: 'file',
        classification: 'optional',
        storage: 'git',
        acceptedTarget: 'evidence/accepted/reports/runtime.log',
        role: 'runtime-log',
        reason: 'Optional runtime diagnostics.',
      },
    ],
  };

  try {
    await writeFixture(experimentRoot, 'artifacts/example/source/metadata.json', '{"source":true}\n');
    await writeFixture(experimentRoot, 'artifacts/report.json', '{"status":"passed"}\n');
    await writeFixture(experimentRoot, 'artifacts/build.log', 'build passed\n');
    await writeFixture(experimentRoot, 'artifacts/probes/debug.png', 'debug');
    await writeFixture(experimentRoot, 'generated/app/app/page.tsx', 'export default function Page() {}\n');
    await writeFixture(experimentRoot, 'generated/app/node_modules/pkg/index.js', 'module.exports = {};\n');
    await writeFixture(experimentRoot, 'generated/app/.next/cache/data.bin', 'cache');
    await writeFixture(experimentRoot, 'artifacts/server.pid', '1234\n');

    const inventory = await createExperimentEvidenceInventory({ workspaceRoot, policy });
    const bySource = new Map(inventory.entries.map((entry) => [entry.sourceLocator, entry]));

    assert.equal(inventory.schemaVersion, 'delivery-runner.experiment-artifact-inventory.v1');
    assert.equal(bySource.get('examples/example/artifacts/example/source/metadata.json')?.classification, 'required');
    assert.equal(
      bySource.get('examples/example/artifacts/example/source/metadata.json')?.acceptedLocator,
      'examples/example/evidence/accepted/source/metadata.json',
    );
    assert.equal(bySource.get('examples/example/artifacts/report.json')?.role, 'verification-report');
    assert.equal(bySource.get('examples/example/artifacts/build.log')?.classification, 'optional');
    assert.equal(bySource.get('examples/example/generated/app/app/page.tsx')?.classification, 'regenerable');
    assert.equal(bySource.get('examples/example/artifacts/probes/debug.png')?.classification, 'local-only');
    assert.equal(bySource.get('examples/example/artifacts/server.pid')?.classification, 'local-only');
    assert.equal(inventory.entries.some((entry) => entry.sourceLocator.includes('/node_modules/')), false);
    assert.equal(inventory.entries.some((entry) => entry.sourceLocator.includes('/.next/')), false);
    assert.deepEqual(inventory.excludedDirectories.map((entry) => entry.sourceLocator), [
      'examples/example/generated/app/.next',
      'examples/example/generated/app/node_modules',
    ]);
    assert.deepEqual(inventory.unresolvedRules, [{
      sourceLocator: 'examples/example/artifacts/runtime.log',
      acceptedLocator: 'examples/example/evidence/accepted/reports/runtime.log',
      classification: 'optional',
      storage: 'git',
      role: 'runtime-log',
      reason: 'Optional runtime diagnostics.',
    }]);
    assert.equal(inventory.summary.required.count, 2);
    assert.equal(inventory.summary.optional.count, 1);
    assert.equal(inventory.summary.regenerable.count, 1);
    assert.equal(inventory.summary['local-only'].count, 2);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects durable inventory rules without an accepted target', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-inventory-invalid-'));
  const experimentRoot = path.join(workspaceRoot, 'examples', 'example');

  try {
    await writeFixture(experimentRoot, 'artifacts/report.json', '{}\n');

    await assert.rejects(
      createExperimentEvidenceInventory({
        workspaceRoot,
        policy: {
          experimentId: 'example',
          experimentRoot: 'examples/example',
          scanRoots: ['artifacts'],
          rules: [{
            source: 'artifacts/report.json',
            match: 'file',
            classification: 'required',
            storage: 'git',
            reason: 'Accepted report.',
          }],
        },
      }),
      /must define an accepted target/i,
    );
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('defines reviewed inventory policies without accepting cache or dependency paths', () => {
  assert.deepEqual(
    experimentEvidenceInventoryPolicies.map((policy) => policy.experimentId),
    ['experiment-01-cruip-simple-light', 'experiment-02-generalization-challenge'],
  );

  for (const policy of experimentEvidenceInventoryPolicies) {
    const acceptedRules = policy.rules.filter((rule) => rule.classification !== 'local-only');
    assert.equal(
      acceptedRules.some((rule) => /(?:^|\/)(?:node_modules|\.next|\.cache|browsers?|tmp|temp)(?:\/|$)/.test(rule.source)),
      false,
    );
  }

  const experiment02 = experimentEvidenceInventoryPolicies[1];
  const experiment01 = experimentEvidenceInventoryPolicies[0];
  const fontRule = experiment01.rules.find((rule) => rule.source === 'source/fonts');
  const buildLog = experiment02.rules.find((rule) => rule.role === 'build-log');

  assert.equal(fontRule?.classification, 'required');
  assert.equal(fontRule?.acceptedTarget, 'evidence/accepted/source/fonts');
  assert.equal(buildLog?.source, 'artifacts/experiment-02-generalization-challenge/build.log');
  assert.equal(buildLog?.classification, 'optional');
});

async function writeFixture(experimentRoot: string, relativePath: string, content: string): Promise<void> {
  const filePath = path.join(experimentRoot, relativePath);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content);
}
