import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  materializeExperimentAcceptedEvidence,
} from '../src/experiment-evidence-materialization.ts';
import type {
  ExperimentEvidenceInventory,
  ExperimentEvidenceInventoryEntry,
} from '../src/experiment-evidence-inventory.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
  ExperimentRunManifest,
} from '../src/experiment-evidence-types.ts';

const acceptedRoot = 'examples/example/evidence/accepted';

test('materializes only durable evidence and verifies accepted hashes', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'evidence-materialization-pass-'));

  try {
    const required = await writeInventoryEntry(workspaceRoot, {
      sourceLocator: 'legacy/source.json',
      acceptedLocator: `${acceptedRoot}/source/source.json`,
      classification: 'required',
      storage: 'git',
      role: 'source-metadata',
      content: '{"source":"accepted"}\n',
    });
    const optional = await writeInventoryEntry(workspaceRoot, {
      sourceLocator: 'legacy/notes.txt',
      acceptedLocator: `${acceptedRoot}/reports/notes.txt`,
      classification: 'optional',
      storage: 'git',
      content: 'reviewed note\n',
    });
    const regenerable = await writeInventoryEntry(workspaceRoot, {
      sourceLocator: 'legacy/generated/app.js',
      classification: 'regenerable',
      storage: 'regenerable',
      role: 'generated-source',
      content: 'export const generated = true;\n',
    });
    const localOnly = await writeInventoryEntry(workspaceRoot, {
      sourceLocator: 'legacy/node_modules/cache.bin',
      classification: 'local-only',
      storage: 'local-only',
      content: 'cache\n',
    });
    const inventory = inventoryFixture([required, optional, regenerable, localOnly]);
    const artifacts = [required, optional, regenerable].map(toManifestArtifact);
    const manifests = manifestFixtures(artifacts);

    const result = await materializeExperimentAcceptedEvidence({
      workspaceRoot,
      inventory,
      ...manifests,
      acceptedBaselineManifestPath: `${acceptedRoot}/baseline-manifest.json`,
      acceptedRunManifestPath: `${acceptedRoot}/run-manifest.json`,
    });

    assert.equal(result.status, 'materialized');
    assert.deepEqual(
      result.copied.map((entry) => entry.acceptedLocator),
      [required.acceptedLocator, optional.acceptedLocator]
    );
    assert.deepEqual(result.optionalMissing, []);
    assert.deepEqual(result.unresolved, []);
    assert.equal(
      await readFile(path.join(workspaceRoot, required.acceptedLocator!), 'utf8'),
      '{"source":"accepted"}\n'
    );
    assert.equal(
      await readFile(path.join(workspaceRoot, optional.acceptedLocator!), 'utf8'),
      'reviewed note\n'
    );
    await assert.rejects(access(path.join(workspaceRoot, acceptedRoot, 'generated/app.js')));
    await assert.rejects(access(path.join(workspaceRoot, acceptedRoot, 'node_modules/cache.bin')));
    assert.deepEqual(
      JSON.parse(await readFile(path.join(workspaceRoot, acceptedRoot, 'baseline-manifest.json'), 'utf8')),
      manifests.baselineManifest
    );
    assert.deepEqual(
      JSON.parse(await readFile(path.join(workspaceRoot, acceptedRoot, 'run-manifest.json'), 'utf8')),
      manifests.runManifest
    );
    assert.equal(
      result.integrity.find((entry) => entry.locator === required.acceptedLocator)?.status,
      'verified'
    );
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('fails required source verification before writing accepted evidence', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'evidence-materialization-fail-'));

  try {
    const missingRequired: ExperimentEvidenceInventoryEntry = {
      sourceLocator: 'legacy/missing.json',
      acceptedLocator: `${acceptedRoot}/reports/missing.json`,
      kind: 'file',
      classification: 'required',
      storage: 'git',
      role: 'delivery-report',
      sizeBytes: 10,
      sha256: 'a'.repeat(64),
      reason: 'Required test evidence.',
    };
    const manifests = manifestFixtures([toManifestArtifact(missingRequired)]);

    await assert.rejects(
      materializeExperimentAcceptedEvidence({
        workspaceRoot,
        inventory: inventoryFixture([missingRequired]),
        ...manifests,
        acceptedBaselineManifestPath: `${acceptedRoot}/baseline-manifest.json`,
        acceptedRunManifestPath: `${acceptedRoot}/run-manifest.json`,
      }),
      /required artifact .* is missing/i
    );

    await assert.rejects(access(path.join(workspaceRoot, acceptedRoot, 'baseline-manifest.json')));
    await assert.rejects(access(path.join(workspaceRoot, missingRequired.acceptedLocator!)));
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('reports missing optional evidence without fabricating a target file', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'evidence-materialization-optional-'));

  try {
    const optional: ExperimentEvidenceInventoryEntry = {
      sourceLocator: 'legacy/missing-build.log',
      acceptedLocator: `${acceptedRoot}/reports/build.log`,
      kind: 'file',
      classification: 'optional',
      storage: 'git',
      role: 'build-log',
      sizeBytes: 100,
      sha256: 'b'.repeat(64),
      reason: 'Optional diagnostic log.',
    };
    const manifests = manifestFixtures([toManifestArtifact(optional)]);

    const result = await materializeExperimentAcceptedEvidence({
      workspaceRoot,
      inventory: inventoryFixture([optional]),
      ...manifests,
      acceptedBaselineManifestPath: `${acceptedRoot}/baseline-manifest.json`,
      acceptedRunManifestPath: `${acceptedRoot}/run-manifest.json`,
    });

    assert.deepEqual(result.copied, []);
    assert.deepEqual(result.optionalMissing, [optional.sourceLocator]);
    assert.equal(result.integrity[0]?.status, 'optional-missing');
    await assert.rejects(access(path.join(workspaceRoot, optional.acceptedLocator!)));
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects durable manifest entries that were not reviewed by the inventory', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'evidence-materialization-unreviewed-'));

  try {
    const reviewed = await writeInventoryEntry(workspaceRoot, {
      sourceLocator: 'legacy/reviewed.json',
      acceptedLocator: `${acceptedRoot}/reports/reviewed.json`,
      classification: 'required',
      storage: 'git',
      role: 'delivery-report',
      content: '{"reviewed":true}\n',
    });
    const unreviewed: ExperimentArtifactRecord = {
      id: 'unreviewed',
      kind: 'file',
      classification: 'required',
      storage: 'git',
      locator: `${acceptedRoot}/reports/unreviewed.json`,
      sizeBytes: 3,
      sha256: 'c'.repeat(64),
    };
    const manifests = manifestFixtures([toManifestArtifact(reviewed), unreviewed]);

    await assert.rejects(
      materializeExperimentAcceptedEvidence({
        workspaceRoot,
        inventory: inventoryFixture([reviewed]),
        ...manifests,
        acceptedBaselineManifestPath: `${acceptedRoot}/baseline-manifest.json`,
        acceptedRunManifestPath: `${acceptedRoot}/run-manifest.json`,
      }),
      /not declared in the reviewed inventory/i
    );

    await assert.rejects(access(path.join(workspaceRoot, reviewed.acceptedLocator!)));
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

async function writeInventoryEntry(
  workspaceRoot: string,
  input: Omit<ExperimentEvidenceInventoryEntry, 'kind' | 'sizeBytes' | 'sha256' | 'reason'> & {
    content: string;
  }
): Promise<ExperimentEvidenceInventoryEntry> {
  const sourcePath = path.join(workspaceRoot, input.sourceLocator);
  await mkdir(path.dirname(sourcePath), { recursive: true });
  await writeFile(sourcePath, input.content, 'utf8');

  return {
    sourceLocator: input.sourceLocator,
    ...(input.acceptedLocator ? { acceptedLocator: input.acceptedLocator } : {}),
    kind: 'file',
    classification: input.classification,
    storage: input.storage,
    ...(input.role ? { role: input.role } : {}),
    sizeBytes: Buffer.byteLength(input.content),
    sha256: createHash('sha256').update(input.content).digest('hex'),
    reason: 'Test inventory entry.',
  };
}

function inventoryFixture(entries: ExperimentEvidenceInventoryEntry[]): ExperimentEvidenceInventory {
  return {
    schemaVersion: 'delivery-runner.experiment-artifact-inventory.v1',
    experimentId: 'example',
    experimentRoot: 'examples/example',
    entries,
    excludedDirectories: [],
    unresolvedRules: [],
    summary: {
      required: { count: entries.filter((entry) => entry.classification === 'required').length, sizeBytes: 0 },
      optional: { count: entries.filter((entry) => entry.classification === 'optional').length, sizeBytes: 0 },
      regenerable: { count: entries.filter((entry) => entry.classification === 'regenerable').length, sizeBytes: 0 },
      'local-only': { count: entries.filter((entry) => entry.classification === 'local-only').length, sizeBytes: 0 },
    },
  };
}

function toManifestArtifact(entry: ExperimentEvidenceInventoryEntry): ExperimentArtifactRecord {
  return {
    id: entry.sourceLocator.replaceAll(/[^a-zA-Z0-9]+/g, '-'),
    kind: entry.kind,
    classification: entry.classification,
    storage: entry.storage,
    ...(entry.role ? { role: entry.role } : {}),
    locator: entry.acceptedLocator ?? entry.sourceLocator,
    sizeBytes: entry.sizeBytes,
    sha256: entry.sha256,
  };
}

function manifestFixtures(artifacts: ExperimentArtifactRecord[]): {
  baselineManifest: ExperimentBaselineManifest;
  runManifest: ExperimentRunManifest;
} {
  const source = {
    sourceId: 'example',
    sourceMode: 'figma-api',
    sourceArtifactHash: 'a'.repeat(64),
    baselineHash: 'b'.repeat(64),
  };

  return {
    baselineManifest: {
      schemaVersion: 'delivery-runner.experiment-baseline.v1',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      acceptedAt: '2026-08-28T00:00:00.000Z',
      acceptedRunId: 'run-example',
      source,
      artifacts,
      gates: {},
      updatePolicy: {
        requiresExplicitReason: true,
        preservePreviousManifest: true,
      },
      updateHistory: [],
    },
    runManifest: {
      schemaVersion: 'delivery-runner.experiment-run.v1',
      runId: 'run-example',
      experimentId: 'example',
      requirementId: 'REQ-EXAMPLE',
      generatedAt: '2026-08-28T00:00:00.000Z',
      mode: 'provider-refresh',
      source,
      artifacts,
    },
  };
}
