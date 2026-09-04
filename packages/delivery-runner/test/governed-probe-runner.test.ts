import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  validateGovernedProbeManifest,
  type GovernedProbeManifest,
} from '../src/governed-probe-manifest.ts';
import { preflightGovernedProbeDependencies } from '../src/governed-probe-preflight.ts';
import { runGovernedProbe } from '../src/governed-probe-runner.ts';

const baseManifest: GovernedProbeManifest = {
  schemaVersion: 'delivery-runner.governed-probe-manifest.v0',
  probeId: 'control-exp01',
  changeId: 'add-deterministic-governed-probe-runner',
  phaseId: 'add-deterministic-governed-probe-runner',
  experimentId: 'experiment-01-cruip-simple-light',
  candidateCapability: 'noop-control',
  problemSpaceCategory: 'unclassified',
  hypothesis: 'Control probe verifies runner mechanics without changing generated output.',
  mode: 'noop-control',
  sourceMode: 'reuse-source',
  runId: 'probe-control-test',
  artifactRoot: 'artifacts/governed-probes/test/control-exp01',
  generatedProjectRoot: 'artifacts/governed-probes/test/control-exp01/generated/cruip-simple-light',
  baselineScreenshotPath: 'examples/experiment-01-cruip-simple-light/evidence/accepted/visual/home.png',
  viewport: { width: 1440, height: 4083 },
  maxMismatchRatio: 0.01,
  forbiddenWriteRoots: [
    'examples/experiment-01-cruip-simple-light/evidence/accepted',
    'openspec/specs',
  ],
  requiredDesignIrFacts: ['sourceArtifact', 'sections', 'tokens'],
  allowedClaims: ['runner mechanics validated'],
  forbiddenClaims: ['capability selected', 'baseline replaced', 'stable mismatch reduction'],
};

test('validates a complete noop-control probe manifest', () => {
  const manifest = validateGovernedProbeManifest(baseManifest);

  assert.equal(manifest.mode, 'noop-control');
  assert.equal(manifest.sourceMode, 'reuse-source');
  assert.equal(manifest.viewport.width, 1440);
});

test('runner reports invalid-manifest instead of executing incomplete manifests', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));

  try {
    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        probeId: '',
      },
    });

    assert.equal(result.status, 'invalid-manifest');
    assert.equal(result.dependency, null);
    assert.equal(result.visualDiff, null);
    assert.match(result.blockers.join('\n'), /probeId/i);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects manifests with accepted evidence output roots', () => {
  assert.throws(
    () => validateGovernedProbeManifest({
      ...baseManifest,
      artifactRoot: 'examples/experiment-01-cruip-simple-light/evidence/accepted/probes/bad',
    }),
    /accepted evidence/i
  );
});

test('dependency preflight reports exact user action when required packages are missing', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'governed-probe-preflight-'));

  try {
    await writeFile(path.join(workspace, 'package.json'), JSON.stringify({
      scripts: { build: 'next build', dev: 'next dev' },
      dependencies: { next: '^15.0.0', react: '^19.0.0', 'react-dom': '^19.0.0' },
      devDependencies: { playwright: '^1.62.1', typescript: '^5.6.0' },
    }), 'utf8');

    const result = await preflightGovernedProbeDependencies({ projectRoot: workspace });

    assert.equal(result.status, 'dependency-action-required');
    assert.deepEqual(result.missingPackages.sort(), ['next', 'playwright', 'react', 'react-dom'].sort());
    assert.equal(result.commands[0], `cd ${workspace}`);
    assert.ok(result.commands.includes('npm install'));
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('dependency preflight blocks when lockfile expectations are unavailable', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'governed-probe-preflight-'));

  try {
    await writeFile(path.join(workspace, 'package.json'), JSON.stringify({
      scripts: { build: 'next build', dev: 'next dev' },
      dependencies: { next: '^15.0.0', react: '^19.0.0', 'react-dom': '^19.0.0' },
      devDependencies: { playwright: '^1.62.1', typescript: '^5.6.0' },
    }), 'utf8');
    for (const packageName of ['next', 'react', 'react-dom', 'playwright']) {
      await mkdir(path.join(workspace, 'node_modules', packageName), { recursive: true });
      await writeFile(path.join(workspace, 'node_modules', packageName, 'package.json'), '{"version":"1.0.0"}\n', 'utf8');
    }

    const result = await preflightGovernedProbeDependencies({ projectRoot: workspace });

    assert.equal(result.status, 'dependency-action-required');
    assert.deepEqual(result.missingPackages, []);
    assert.match(result.issues.join('\n'), /lockfile/i);
    assert.ok(result.commands.includes('npm install'));
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('unsupported intervention modes fail closed without executing probe', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));

  try {
    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        mode: 'layout-stack-ablation',
        artifactRoot: 'artifacts/probes/layout-stack',
        generatedProjectRoot: 'artifacts/probes/layout-stack/generated/app',
      },
    });

    assert.equal(result.status, 'unsupported-intervention-mode');
    assert.equal(result.visualDiff, null);
    assert.match(result.allowedClaims.join('\n'), /none/i);
    assert.ok(result.forbiddenClaims.includes('capability selected'));
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('typography-stabilization-probe applies isolated typography drift before visual evidence', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'typography');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');
  const globalsPath = path.join(generatedProjectRoot, 'app', 'globals.css');

  try {
    await prepareDependencyReadyProject(generatedProjectRoot);
    await mkdir(path.dirname(globalsPath), { recursive: true });
    await writeFile(globalsPath, 'body { font-family: Inter, system-ui, sans-serif; }\n', 'utf8');

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        candidateCapability: 'typography-stabilization',
        mode: 'typography-stabilization-probe',
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'home.png'),
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
      executeVisualEvidence: async () => ({
        status: 'passed',
        reportPath: path.join(artifactRoot, 'reports', 'visual-diff.json'),
        screenshotPath: path.join(artifactRoot, 'screenshots', 'home.png'),
        diffPath: path.join(artifactRoot, 'diff', 'home.png'),
        mismatchRatio: 0.005,
        maxMismatchRatio: 0.01,
      }),
    });

    const updatedCss = await readFile(globalsPath, 'utf8');
    assert.equal(result.status, 'passed');
    assert.equal(result.intervention.status, 'applied');
    assert.equal(result.intervention.applied, true);
    assert.deepEqual(result.intervention.changedFiles, [globalsPath]);
    assert.equal(result.sourceDiffClassification.status, 'expected-capability-drift');
    assert.match(updatedCss, /governed-typography-stabilization-probe/);
    assert.match(updatedCss, /text-rendering: geometricPrecision/);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('typography-stabilization-probe blocks when typography target is missing', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'typography');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');

  try {
    await prepareDependencyReadyProject(generatedProjectRoot);

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        candidateCapability: 'typography-stabilization',
        mode: 'typography-stabilization-probe',
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'home.png'),
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
      executeVisualEvidence: async () => {
        throw new Error('visual evidence should not run when intervention is blocked');
      },
    });

    assert.equal(result.status, 'failed');
    assert.equal(result.intervention.status, 'not-applicable');
    assert.equal(result.sourceDiffClassification.status, 'unclassified');
    assert.equal(result.visualDiff, null);
    assert.match(result.blockers.join('\n'), /globals\.css/);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('layout-stack-probe applies isolated layout drift before visual evidence', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'layout');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');
  const globalsPath = path.join(generatedProjectRoot, 'app', 'globals.css');

  try {
    await prepareDependencyReadyProject(generatedProjectRoot);
    await mkdir(path.dirname(globalsPath), { recursive: true });
    await writeFile(globalsPath, '.section-content { display: flex; flex-direction: column; gap: 24px; }\n', 'utf8');

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        candidateCapability: 'layout-stack',
        mode: 'layout-stack-probe',
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'home.png'),
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
      executeVisualEvidence: async () => ({
        status: 'passed',
        reportPath: path.join(artifactRoot, 'reports', 'visual-diff.json'),
        screenshotPath: path.join(artifactRoot, 'screenshots', 'home.png'),
        diffPath: path.join(artifactRoot, 'diff', 'home.png'),
        mismatchRatio: 0.004,
        maxMismatchRatio: 0.01,
      }),
    });

    const updatedCss = await readFile(globalsPath, 'utf8');
    assert.equal(result.status, 'passed');
    assert.equal(result.intervention.status, 'applied');
    assert.equal(result.intervention.applied, true);
    assert.deepEqual(result.intervention.changedFiles, [globalsPath]);
    assert.equal(result.sourceDiffClassification.status, 'expected-capability-drift');
    assert.match(updatedCss, /governed-layout-stack-probe/);
    assert.match(updatedCss, /--governed-layout-stack-gap/);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('layout-stack-probe blocks when layout target is missing', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'layout');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');

  try {
    await prepareDependencyReadyProject(generatedProjectRoot);

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        candidateCapability: 'layout-stack',
        mode: 'layout-stack-probe',
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'home.png'),
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
      executeVisualEvidence: async () => {
        throw new Error('visual evidence should not run when intervention is blocked');
      },
    });

    assert.equal(result.status, 'failed');
    assert.equal(result.intervention.status, 'not-applicable');
    assert.equal(result.sourceDiffClassification.status, 'unclassified');
    assert.equal(result.visualDiff, null);
    assert.match(result.blockers.join('\n'), /globals\.css/);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('responsive-constraints-probe applies isolated responsive drift before visual evidence', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'responsive');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');
  const globalsPath = path.join(generatedProjectRoot, 'app', 'globals.css');

  try {
    await prepareDependencyReadyProject(generatedProjectRoot);
    await mkdir(path.dirname(globalsPath), { recursive: true });
    await writeFile(globalsPath, '.hero-grid { display: grid; grid-template-columns: 1fr 1fr; }\n', 'utf8');

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        candidateCapability: 'responsive-constraints',
        mode: 'responsive-constraints-probe',
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'mobile.png'),
        viewport: { width: 390, height: 844 },
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
      executeVisualEvidence: async () => ({
        status: 'passed',
        reportPath: path.join(artifactRoot, 'reports', 'visual-diff.json'),
        screenshotPath: path.join(artifactRoot, 'screenshots', 'home.png'),
        diffPath: path.join(artifactRoot, 'diff', 'home.png'),
        mismatchRatio: 0.004,
        maxMismatchRatio: 0.01,
      }),
    });

    const updatedCss = await readFile(globalsPath, 'utf8');
    assert.equal(result.status, 'passed');
    assert.equal(result.intervention.status, 'applied');
    assert.equal(result.intervention.applied, true);
    assert.deepEqual(result.intervention.changedFiles, [globalsPath]);
    assert.equal(result.sourceDiffClassification.status, 'expected-capability-drift');
    assert.match(updatedCss, /governed-responsive-constraints-probe/);
    assert.match(updatedCss, /--governed-responsive-max-width/);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('responsive-constraints-probe blocks when responsive target is missing', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'responsive');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');

  try {
    await prepareDependencyReadyProject(generatedProjectRoot);

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        candidateCapability: 'responsive-constraints',
        mode: 'responsive-constraints-probe',
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'mobile.png'),
        viewport: { width: 390, height: 844 },
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
      executeVisualEvidence: async () => {
        throw new Error('visual evidence should not run when intervention is blocked');
      },
    });

    assert.equal(result.status, 'failed');
    assert.equal(result.intervention.status, 'not-applicable');
    assert.equal(result.sourceDiffClassification.status, 'unclassified');
    assert.equal(result.visualDiff, null);
    assert.match(result.blockers.join('\n'), /globals\.css/);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('noop-control writes a dependency-action-required report when dependencies are unavailable', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'control');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');

  try {
    await mkdir(generatedProjectRoot, { recursive: true });
    await writeFile(path.join(generatedProjectRoot, 'package.json'), JSON.stringify({
      scripts: { build: 'next build', dev: 'next dev' },
      dependencies: { next: '^15.0.0', react: '^19.0.0', 'react-dom': '^19.0.0' },
      devDependencies: { playwright: '^1.62.1', typescript: '^5.6.0' },
    }), 'utf8');

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'home.png'),
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
    });

    assert.equal(result.status, 'dependency-action-required');
    assert.equal(result.intervention.mode, 'noop-control');
    assert.equal(result.visualDiff, null);
    assert.match(result.dependency.commands.join('\n'), /npm install/);
    assert.equal(result.sourceDiffClassification.status, 'control');

    const sourceDiff = JSON.parse(await readFile(
      path.join(artifactRoot, 'reports', 'source-diff-classification.json'),
      'utf8'
    )) as { classification: { status: string } };
    assert.equal(sourceDiff.classification.status, 'control');
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

async function prepareDependencyReadyProject(projectRoot: string): Promise<void> {
  await mkdir(path.join(projectRoot, 'node_modules', 'next'), { recursive: true });
  await mkdir(path.join(projectRoot, 'node_modules', 'react'), { recursive: true });
  await mkdir(path.join(projectRoot, 'node_modules', 'react-dom'), { recursive: true });
  await mkdir(path.join(projectRoot, 'node_modules', 'playwright'), { recursive: true });
  await writeFile(path.join(projectRoot, 'package.json'), JSON.stringify({
    scripts: { build: 'next build', dev: 'next dev' },
    dependencies: { next: '^15.0.0', react: '^19.0.0', 'react-dom': '^19.0.0' },
    devDependencies: { playwright: '^1.62.1', typescript: '^5.6.0' },
  }), 'utf8');
  await writeFile(path.join(projectRoot, 'package-lock.json'), '{"lockfileVersion":3}\n', 'utf8');
  for (const packageName of ['next', 'react', 'react-dom', 'playwright']) {
    await writeFile(path.join(projectRoot, 'node_modules', packageName, 'package.json'), '{"version":"1.0.0"}\n', 'utf8');
  }
}

test('noop-control requires visual evidence before reporting passed', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'governed-probe-runner-'));
  const artifactRoot = path.join(workspaceRoot, 'artifacts', 'probes', 'control');
  const generatedProjectRoot = path.join(artifactRoot, 'generated', 'app');

  try {
    await mkdir(path.join(generatedProjectRoot, 'node_modules', 'next'), { recursive: true });
    await mkdir(path.join(generatedProjectRoot, 'node_modules', 'react'), { recursive: true });
    await mkdir(path.join(generatedProjectRoot, 'node_modules', 'react-dom'), { recursive: true });
    await mkdir(path.join(generatedProjectRoot, 'node_modules', 'playwright'), { recursive: true });
    await writeFile(path.join(generatedProjectRoot, 'package.json'), JSON.stringify({
      scripts: { build: 'next build', dev: 'next dev' },
      dependencies: { next: '^15.0.0', react: '^19.0.0', 'react-dom': '^19.0.0' },
      devDependencies: { playwright: '^1.62.1', typescript: '^5.6.0' },
    }), 'utf8');
    await writeFile(path.join(generatedProjectRoot, 'package-lock.json'), '{"lockfileVersion":3}\n', 'utf8');
    for (const packageName of ['next', 'react', 'react-dom', 'playwright']) {
      await writeFile(path.join(generatedProjectRoot, 'node_modules', packageName, 'package.json'), '{"version":"1.0.0"}\n', 'utf8');
    }

    const result = await runGovernedProbe({
      workspaceRoot,
      manifest: {
        ...baseManifest,
        artifactRoot,
        generatedProjectRoot,
        baselineScreenshotPath: path.join(workspaceRoot, 'accepted', 'home.png'),
        forbiddenWriteRoots: [path.join(workspaceRoot, 'accepted')],
      },
      executeVisualEvidence: async () => ({
        status: 'passed',
        reportPath: path.join(artifactRoot, 'reports', 'visual-diff.json'),
        screenshotPath: path.join(artifactRoot, 'screenshots', 'home.png'),
        diffPath: path.join(artifactRoot, 'diff', 'home.png'),
        mismatchRatio: 0,
        maxMismatchRatio: 0.01,
      }),
    });

    assert.equal(result.status, 'passed');
    assert.equal(result.visualDiff?.status, 'passed');
    assert.equal(result.blockers.length, 0);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});
