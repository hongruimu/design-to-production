import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { compareGeneratedSourceTrees } from '../src/generated-source-comparator.ts';

test('creates deterministic generated-source drift inventory', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, {
      'app/a.tsx': 'export const A = 1;\n',
      'app/remove.tsx': 'remove\n',
      'metadata/format.json': '{"safe":true}\n',
    });
    await writeFixture(candidate, {
      'app/a.tsx': 'export const A = 2;\n',
      'app/add.tsx': 'add\n',
      'metadata/format.json': '{ "safe" : true }\n',
    });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'blocking');
    assert.deepEqual(report.diff.items.map((item) => [item.path, item.changeType]), [
      ['app/a.tsx', 'changed'],
      ['app/add.tsx', 'added'],
      ['app/remove.tsx', 'removed'],
      ['metadata/format.json', 'changed'],
    ]);
    assert.equal(
      report.generatedSourceDrift.items.find((item) => item.path === 'metadata/format.json')?.classification,
      'format-only-drift'
    );
    assert.equal(
      report.generatedSourceDrift.items.find((item) => item.path === 'app/a.tsx')?.classification,
      'semantic-output-drift'
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('blocks code-like string drift that broad whitespace normalization would hide', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-code-string-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, {
      'app/message.tsx': 'export const message = "Hello world";\n',
    });
    await writeFixture(candidate, {
      'app/message.tsx': 'export const message="Helloworld"\n',
    });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'semantic-output-drift');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('blocks code-like JSX text drift that broad whitespace normalization would hide', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-code-jsx-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, {
      'app/page.tsx': 'export default function Page(){return <p>Hello world</p>}\n',
    });
    await writeFixture(candidate, {
      'app/page.tsx': 'export default function Page ( ) { return <p>Helloworld</p> }\n',
    });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'semantic-output-drift');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('blocks code-like template literal drift that broad whitespace normalization would hide', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-code-template-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, {
      'app/message.ts': 'export const message = `Hello world`;\n',
    });
    await writeFixture(candidate, {
      'app/message.ts': 'export const message=`Helloworld`\n',
    });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'semantic-output-drift');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('classifies lockfile-only dependency drift as non-blocking with evidence', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-deps-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, {
      'package.json': JSON.stringify({ dependencies: { react: '19.0.0' }, scripts: { build: 'next build' } }, null, 2),
      'package-lock.json': JSON.stringify({ lockfileVersion: 3, packages: { '': { dependencies: { react: '19.0.0' } } } }, null, 2),
    });
    await writeFixture(candidate, {
      'package.json': JSON.stringify({ dependencies: { react: '19.0.0' }, scripts: { build: 'next build' } }, null, 2),
      'package-lock.json': JSON.stringify({ lockfileVersion: 3, packages: { '': { dependencies: { react: '19.0.0' } }, 'node_modules/react': { version: '19.0.0' } } }, null, 2),
    });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'non-blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'dependency-drift');
    assert.equal(report.generatedSourceDrift.items[0].blocking, false);
    assert.match(report.generatedSourceDrift.items[0].evidence.join('\n'), /package manifest runtime fields are unchanged/i);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('blocks dependency manifest runtime semantic drift', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-deps-block-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, {
      'package.json': JSON.stringify({ dependencies: { react: '19.0.0' } }, null, 2),
    });
    await writeFixture(candidate, {
      'package.json': JSON.stringify({ dependencies: { react: '20.0.0' } }, null, 2),
    });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'semantic-output-drift');
    assert.match(report.generatedSourceDrift.items[0].evidence.join('\n'), /package manifest runtime fields changed/i);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('classifies configured expected capability paths as non-blocking only with visual evidence expectation', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-capability-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, { 'app/page.tsx': 'old\n' });
    await writeFixture(candidate, { 'app/page.tsx': 'new\n' });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
      expectedCapability: {
        label: 'responsive-constraints',
        paths: ['app/page.tsx'],
      },
    });

    assert.equal(report.generatedSourceDrift.status, 'non-blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'expected-capability-drift');
    assert.match(report.generatedSourceDrift.items[0].evidence.join('\n'), /responsive-constraints/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('classifies known metadata path drift as non-blocking', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-metadata-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, { 'reports/baseline-comparison.json': '{"run":"accepted"}\n' });
    await writeFixture(candidate, { 'reports/baseline-comparison.json': '{"run":"candidate"}\n' });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'non-blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'metadata-path-drift');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('blocks invalid JSON drift instead of treating parse failures as format-only', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'generated-source-comparator-invalid-json-'));
  try {
    const accepted = path.join(root, 'accepted');
    const candidate = path.join(root, 'candidate');
    await writeFixture(accepted, { 'metadata/data.json': '{ invalid accepted }\n' });
    await writeFixture(candidate, { 'metadata/data.json': '{ invalid candidate }\n' });

    const report = await compareGeneratedSourceTrees({
      acceptedRoot: accepted,
      candidateRoot: candidate,
      generatedAt: '2026-09-05T00:00:00.000Z',
    });

    assert.equal(report.generatedSourceDrift.status, 'blocking');
    assert.equal(report.generatedSourceDrift.items[0].classification, 'semantic-output-drift');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

async function writeFixture(root: string, files: Record<string, string>): Promise<void> {
  for (const [relativePath, content] of Object.entries(files)) {
    const filePath = path.join(root, relativePath);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, content, 'utf8');
  }
  await mkdir(path.join(root, 'node_modules'), { recursive: true });
  await writeFile(path.join(root, 'node_modules', 'ignored.js'), 'ignored\n', 'utf8');
}
