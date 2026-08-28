import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  createGeneratedSourceTreeArtifact,
} from '../src/experiment-generated-source.ts';

test('records a deterministic generated-source tree while excluding dependency and framework caches', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'generated-source-tree-'));
  const cleanWorkspaceRoot = await mkdtemp(path.join(tmpdir(), 'generated-source-tree-clean-'));
  const generatedSourceRoot = 'examples/example/generated/app';

  try {
    await writeGeneratedSourceFixture(workspaceRoot, generatedSourceRoot, true);
    await writeGeneratedSourceFixture(cleanWorkspaceRoot, generatedSourceRoot, false);

    const artifact = await createGeneratedSourceTreeArtifact({
      workspaceRoot,
      generatedSourceRoot,
    });
    const cleanArtifact = await createGeneratedSourceTreeArtifact({
      workspaceRoot: cleanWorkspaceRoot,
      generatedSourceRoot,
    });

    assert.deepEqual(artifact, {
      id: 'generated-source-tree',
      kind: 'directory',
      classification: 'regenerable',
      storage: 'regenerable',
      role: 'generated-source',
      locator: generatedSourceRoot,
      sizeBytes: 8,
      sha256: cleanArtifact.sha256,
      tree: {
        algorithm: 'sha256-relative-path-file-digest-v1',
        fileCount: 2,
        excludedDirectoryNames: ['.git', '.next', 'node_modules'],
      },
    });

    await writeFile(
      path.join(workspaceRoot, generatedSourceRoot, 'node_modules', 'cache.js'),
      'changed cache\n',
      'utf8'
    );
    assert.equal(
      (await createGeneratedSourceTreeArtifact({ workspaceRoot, generatedSourceRoot })).sha256,
      artifact.sha256
    );

    await writeFile(
      path.join(workspaceRoot, generatedSourceRoot, 'app', 'page.tsx'),
      'changed\n',
      'utf8'
    );
    assert.notEqual(
      (await createGeneratedSourceTreeArtifact({ workspaceRoot, generatedSourceRoot })).sha256,
      artifact.sha256
    );
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
    await rm(cleanWorkspaceRoot, { recursive: true, force: true });
  }
});

async function writeGeneratedSourceFixture(
  workspaceRoot: string,
  generatedSourceRoot: string,
  includeCaches: boolean
): Promise<void> {
  const rootPath = path.join(workspaceRoot, generatedSourceRoot);
  await mkdir(path.join(rootPath, 'app'), { recursive: true });
  await writeFile(path.join(rootPath, 'app', 'page.tsx'), 'page\n', 'utf8');
  await writeFile(path.join(rootPath, 'package.json'), '{}\n', 'utf8');

  if (includeCaches) {
    await mkdir(path.join(rootPath, 'node_modules'), { recursive: true });
    await mkdir(path.join(rootPath, '.next'), { recursive: true });
    await writeFile(path.join(rootPath, 'node_modules', 'cache.js'), 'cache\n', 'utf8');
    await writeFile(path.join(rootPath, '.next', 'output.bin'), 'output\n', 'utf8');
  }
}
