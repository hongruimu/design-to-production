import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { createExperimentCandidateArtifacts } from '../src/experiment-candidate-artifacts.ts';

test('records candidate files and generated source as regenerable evidence', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-candidate-artifacts-'));
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const generatedSourceRoot = path.join(candidateRoot, 'generated', 'app');
  const deliveryReportPath = path.join(candidateRoot, 'artifacts', 'delivery-report.json');

  try {
    await mkdir(generatedSourceRoot, { recursive: true });
    await mkdir(path.dirname(deliveryReportPath), { recursive: true });
    await writeFile(path.join(generatedSourceRoot, 'page.tsx'), 'page\n', 'utf8');
    await writeFile(deliveryReportPath, '{"status":"passed"}\n', 'utf8');

    const artifacts = await createExperimentCandidateArtifacts({
      workspaceRoot,
      candidateRoot,
      generatedSourceRoot,
      files: [{
        id: 'delivery-report',
        role: 'delivery-report',
        path: deliveryReportPath,
      }],
    });

    assert.equal(artifacts.length, 2);
    assert.deepEqual(artifacts.map((artifact) => ({
      id: artifact.id,
      classification: artifact.classification,
      storage: artifact.storage,
      role: artifact.role,
    })), [
      {
        id: 'delivery-report',
        classification: 'regenerable',
        storage: 'regenerable',
        role: 'delivery-report',
      },
      {
        id: 'generated-source-tree',
        classification: 'regenerable',
        storage: 'regenerable',
        role: 'generated-source',
      },
    ]);
    assert.match(artifacts[0].sha256 ?? '', /^[a-f0-9]{64}$/);
    assert.match(artifacts[1].sha256 ?? '', /^[a-f0-9]{64}$/);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects candidate artifact paths outside the candidate root', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'experiment-candidate-artifacts-'));
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', 'run-1');
  const generatedSourceRoot = path.join(candidateRoot, 'generated', 'app');
  const escapedPath = path.join(workspaceRoot, 'accepted-report.json');

  try {
    await mkdir(generatedSourceRoot, { recursive: true });
    await writeFile(path.join(generatedSourceRoot, 'page.tsx'), 'page\n', 'utf8');
    await writeFile(escapedPath, '{}\n', 'utf8');

    await assert.rejects(
      createExperimentCandidateArtifacts({
        workspaceRoot,
        candidateRoot,
        generatedSourceRoot,
        files: [{ id: 'escaped', role: 'other', path: escapedPath }],
      }),
      /must be inside candidate root/i
    );
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});
