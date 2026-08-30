import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  evaluateExperimentArchiveIntegrity,
} from '../src/experiment-evidence-archive.ts';
import {
  projectLegacyEvidenceToCandidateBaseline,
} from '../src/experiment-evidence-migration.ts';
import type {
  ExperimentArtifactRecord,
  ExperimentBaselineManifest,
} from '../src/experiment-evidence-types.ts';

const safeContent = 'accepted evidence\n';
const safeHash = createHash('sha256').update(safeContent).digest('hex');

function baselineManifest(artifacts: ExperimentArtifactRecord[]): ExperimentBaselineManifest {
  return {
    schemaVersion: 'delivery-runner.experiment-baseline.v1',
    experimentId: 'experiment-02-generalization-challenge',
    requirementId: 'REQ-EXP02-GENERALIZATION',
    acceptedAt: '2026-08-28T00:00:00.000Z',
    acceptedRunId: 'run-accepted-001',
    source: {
      sourceId: 'experiment-02-generalization-challenge',
      sourceMode: 'figma-api',
      sourceArtifactHash: 'a'.repeat(64),
      baselineHash: 'b'.repeat(64),
    },
    artifacts,
    gates: {},
    updatePolicy: {
      requiresExplicitReason: true,
      preservePreviousManifest: true,
    },
    updateHistory: [],
  };
}

function fileArtifact(
  id: string,
  locator: string,
  classification: 'required' | 'optional' = 'required'
): ExperimentArtifactRecord {
  return {
    id,
    kind: 'file',
    classification,
    storage: 'git',
    locator,
    sizeBytes: Buffer.byteLength(safeContent),
    sha256: safeHash,
  };
}

const identityRoles = [
  ['source-metadata', 'source'],
  ['design-ir', 'design-ir'],
  ['environment-report', 'environment'],
  ['verification-report', 'verification'],
  ['delivery-report', 'delivery'],
  ['responsive-report', 'responsive'],
  ['evaluation-report', 'evaluation'],
] as const;

async function writeIdentityEvidence(
  workspace: string,
  overrides: Partial<Record<(typeof identityRoles)[number][1], { runId?: string; sourceId?: string }>> = {}
): Promise<ExperimentArtifactRecord[]> {
  const artifacts: ExperimentArtifactRecord[] = [];

  await mkdir(path.join(workspace, 'identity'), { recursive: true });

  for (const [role, stage] of identityRoles) {
    const content = `${JSON.stringify({
      runId: overrides[stage]?.runId ?? 'run-accepted-001',
      source: {
        sourceId: overrides[stage]?.sourceId ?? 'experiment-02-generalization-challenge',
        sourceArtifactHash: 'a'.repeat(64),
        baselineHash: 'b'.repeat(64),
      },
    })}\n`;
    const locator = `identity/${stage}.json`;

    await writeFile(path.join(workspace, locator), content, 'utf8');
    artifacts.push({
      id: `${stage}-identity`,
      kind: 'file',
      role,
      classification: 'required',
      storage: 'git',
      locator,
      sizeBytes: Buffer.byteLength(content),
      sha256: createHash('sha256').update(content).digest('hex'),
    });
  }

  return artifacts;
}

async function writeLegacyIdentityEvidence(workspace: string): Promise<ExperimentArtifactRecord[]> {
  const artifacts: ExperimentArtifactRecord[] = [];

  await mkdir(path.join(workspace, 'legacy-identity'), { recursive: true });

  for (const [role, stage] of identityRoles) {
    const content = `${JSON.stringify({ schemaVersion: `legacy-${stage}.v0` })}\n`;
    const locator = `legacy-identity/${stage}.json`;

    await writeFile(path.join(workspace, locator), content, 'utf8');
    artifacts.push({
      id: `${stage}-legacy-evidence`,
      kind: 'file',
      role,
      classification: 'required',
      storage: 'git',
      locator,
      sizeBytes: Buffer.byteLength(content),
      sha256: createHash('sha256').update(content).digest('hex'),
    });
  }

  return artifacts;
}

test('verifies required evidence and reports missing optional evidence without failing', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-pass-'));

  try {
    const identityArtifacts = await writeIdentityEvidence(workspace);
    await mkdir(path.join(workspace, 'evidence'), { recursive: true });
    await writeFile(path.join(workspace, 'evidence', 'required.json'), safeContent, 'utf8');

    const result = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: baselineManifest([
        ...identityArtifacts,
        fileArtifact('required-report', 'evidence/required.json'),
        fileArtifact('optional-log', 'evidence/optional.log', 'optional'),
      ]),
    });

    assert.equal(result.status, 'passed');
    assert.deepEqual(result.failures, []);
    assert.equal(
      result.artifacts.find((artifact) => artifact.artifactId === 'required-report')?.status,
      'verified'
    );
    assert.equal(
      result.artifacts.find((artifact) => artifact.artifactId === 'optional-log')?.status,
      'optional-missing'
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('fails required evidence for missing, unreadable, wrong-kind, size, and hash errors', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-fail-'));

  try {
    const identityArtifacts = await writeIdentityEvidence(workspace);
    await mkdir(path.join(workspace, 'evidence', 'directory.json'), { recursive: true });
    await writeFile(path.join(workspace, 'evidence', 'unreadable.json'), safeContent, 'utf8');
    await writeFile(path.join(workspace, 'evidence', 'size.json'), safeContent, 'utf8');
    await writeFile(path.join(workspace, 'evidence', 'hash.json'), safeContent, 'utf8');

    const cases = [
      {
        name: 'missing',
        artifact: fileArtifact('missing', 'evidence/missing.json'),
        reason: /required artifact missing is missing at evidence\/missing\.json/i,
      },
      {
        name: 'unreadable',
        artifact: fileArtifact('unreadable', 'evidence/unreadable.json'),
        reason: /required artifact unreadable is unreadable/i,
        readFileBytes: async () => {
          const error = new Error('permission denied') as NodeJS.ErrnoException;
          error.code = 'EACCES';
          throw error;
        },
      },
      {
        name: 'wrong-kind',
        artifact: fileArtifact('wrong-kind', 'evidence/directory.json'),
        reason: /expected file but found directory/i,
      },
      {
        name: 'size',
        artifact: {
          ...fileArtifact('size', 'evidence/size.json'),
          sizeBytes: 1,
        },
        reason: /size mismatch/i,
      },
      {
        name: 'hash',
        artifact: {
          ...fileArtifact('hash', 'evidence/hash.json'),
          sha256: 'f'.repeat(64),
        },
        reason: /sha-256 mismatch/i,
      },
    ];

    for (const fixture of cases) {
      const result = await evaluateExperimentArchiveIntegrity({
        workspaceRoot: workspace,
        manifest: baselineManifest([...identityArtifacts, fixture.artifact]),
        ...(fixture.readFileBytes
          ? {
              readFileBytes: async (filePath) => filePath.endsWith('/unreadable.json')
                ? fixture.readFileBytes!()
                : readFile(filePath),
            }
          : {}),
      });

      assert.equal(result.status, 'failed', fixture.name);
      assert.match(result.failures[0].reason, fixture.reason, fixture.name);
    }
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rejects mixed run and source identities at workflow readiness', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-identity-'));

  try {
    const identityArtifacts = await writeIdentityEvidence(workspace, {
      verification: { runId: 'run-stale-999' },
      delivery: { sourceId: 'different-source' },
    });
    const result = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: baselineManifest(identityArtifacts),
    });

    assert.equal(result.status, 'failed');
    assert.equal(result.ownerPhase, 'workflow-readiness');
    assert.match(result.failures.map((failure) => failure.reason).join('\n'), /mixed run identity/i);
    assert.match(result.failures.map((failure) => failure.reason).join('\n'), /mixed source identity/i);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rejects incomplete identity evidence when any required stage is absent', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-missing-identity-'));

  try {
    const result = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: baselineManifest([]),
    });

    assert.equal(result.status, 'failed');
    assert.match(result.failures.map((failure) => failure.reason).join('\n'), /missing source identity evidence/i);
    assert.match(result.failures.map((failure) => failure.reason).join('\n'), /missing evaluation identity evidence/i);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('resolves hash-verified v0 evidence only when the manifest explicitly attests its identity', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-legacy-identity-'));

  try {
    const legacyArtifacts = await writeLegacyIdentityEvidence(workspace);
    const withoutAttestation = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: baselineManifest(legacyArtifacts),
    });
    const withAttestation = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: {
        ...baselineManifest(legacyArtifacts),
        identityResolution: {
          mode: 'manifest-attested-v0',
          stages: identityRoles.map(([, stage]) => stage),
          reason: 'The accepted v0 reports predate embedded workflow identity.',
        },
      },
    });

    assert.equal(withoutAttestation.status, 'failed');
    assert.match(withoutAttestation.failures.map((failure) => failure.reason).join('\n'), /mixed run identity/i);
    assert.equal(withAttestation.status, 'passed');
    assert.deepEqual(withAttestation.failures, []);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('does not require responsive identity when the accepted baseline has no responsive evidence', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-no-responsive-'));

  try {
    const legacyArtifacts = (await writeLegacyIdentityEvidence(workspace)).filter(
      (artifact) => artifact.role !== 'responsive-report'
    );
    const stages = identityRoles
      .filter(([role]) => role !== 'responsive-report')
      .map(([, stage]) => stage);
    const result = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: {
        ...baselineManifest(legacyArtifacts),
        identityResolution: {
          mode: 'manifest-attested-v0',
          stages,
          reason: 'The accepted v0 reports predate embedded workflow identity.',
        },
      },
    });

    assert.equal(result.status, 'passed');
    assert.deepEqual(result.failures, []);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('does not let v0 identity attestation hide an explicitly mixed identity', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-attested-mixed-'));

  try {
    const legacyArtifacts = await writeLegacyIdentityEvidence(workspace);
    const deliveryArtifact = legacyArtifacts.find((artifact) => artifact.role === 'delivery-report');
    const mixedContent = `${JSON.stringify({
      evidenceIdentity: {
        runId: 'run-from-another-experiment',
        source: baselineManifest([]).source,
      },
    })}\n`;

    assert.ok(deliveryArtifact?.locator);
    await writeFile(path.join(workspace, deliveryArtifact.locator), mixedContent, 'utf8');
    deliveryArtifact.sizeBytes = Buffer.byteLength(mixedContent);
    deliveryArtifact.sha256 = createHash('sha256').update(mixedContent).digest('hex');

    const result = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: {
        ...baselineManifest(legacyArtifacts),
        identityResolution: {
          mode: 'manifest-attested-v0',
          stages: identityRoles.map(([, stage]) => stage),
          reason: 'The accepted v0 reports predate embedded workflow identity.',
        },
      },
    });

    assert.equal(result.status, 'failed');
    assert.match(result.failures.map((failure) => failure.reason).join('\n'), /mixed run identity/i);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rejects secret-bearing text evidence without echoing the secret', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-secret-'));
  const leakedToken = 'figd_super_secret_value';
  const content = JSON.stringify({ accessToken: leakedToken });

  try {
    const identityArtifacts = await writeIdentityEvidence(workspace);
    await mkdir(path.join(workspace, 'evidence'), { recursive: true });
    await writeFile(path.join(workspace, 'evidence', 'build-output'), content, 'utf8');

    const result = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: baselineManifest([...identityArtifacts, {
        ...fileArtifact('unsafe-report', 'evidence/build-output'),
        role: 'build-log',
        sizeBytes: Buffer.byteLength(content),
        sha256: createHash('sha256').update(content).digest('hex'),
      }]),
    });

    assert.equal(result.status, 'failed');
    assert.match(result.failures[0].reason, /secret-like evidence/i);
    assert.doesNotMatch(JSON.stringify(result), new RegExp(leakedToken));
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('enforces declared build-log semantics and migration never fabricates a missing log', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-archive-log-'));
  const requiredBuildLog = {
    ...fileArtifact('build-log', 'evidence/build.log'),
    role: 'build-log' as const,
  };
  const optionalBuildLog = {
    ...requiredBuildLog,
    classification: 'optional' as const,
  };

  try {
    const identityArtifacts = await writeIdentityEvidence(workspace);
    const requiredResult = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: baselineManifest([...identityArtifacts, requiredBuildLog]),
    });
    const optionalResult = await evaluateExperimentArchiveIntegrity({
      workspaceRoot: workspace,
      manifest: baselineManifest([...identityArtifacts, optionalBuildLog]),
    });

    assert.equal(requiredResult.status, 'failed');
    assert.match(requiredResult.failures[0].reason, /required artifact build-log is missing/i);
    assert.equal(optionalResult.status, 'passed');
    assert.equal(
      optionalResult.artifacts.find((artifact) => artifact.artifactId === 'build-log')?.status,
      'optional-missing'
    );

    const migration = projectLegacyEvidenceToCandidateBaseline({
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
        buildEvidence: { logPath: '/workspace/artifacts/build.log' },
        visualReview: {
          status: 'passed',
          mismatchRatio: 0.009114063539587491,
          maxMismatchRatio: 0.01,
        },
      },
      verificationReport: {
        checks: {
          build: { logPath: '/workspace/artifacts/build.log' },
        },
      },
      artifacts: [{
        ...fileArtifact('unrelated-build-log', 'evidence/other-build.log', 'optional'),
        role: 'build-log',
      }],
    });

    assert.equal(migration.portableArchiveReady, false);
    assert.match(migration.issues.join('\n'), /build log.*not declared/i);
    assert.equal(
      migration.manifest.artifacts.some((artifact) => artifact.locator === 'artifacts/build.log'),
      false
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});
