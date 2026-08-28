import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { deflateSync } from 'node:zlib';

import { createDeliveryReport, runLocalDeliveryWorkflow, writeDeliveryReport } from '../src/index.ts';
import { fetchFigmaSourceArtifacts } from '../../source-adapters/src/index.ts';

const sourceArtifact = {
  sourceId: 'cruip-simple-light',
  sourceKind: 'figma-api',
  sourceMode: 'figma-api',
  originalPath: 'https://www.figma.com/file/AbC123/Cruip-Simple-Light?node-id=1-2',
  rawPath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
  nodeTreePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
  baselineImagePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
  metadataPath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/metadata.json',
  sha256: 'a'.repeat(64),
  baselineSha256: 'b'.repeat(64),
  capturedAt: '2026-08-20T00:00:00.000Z',
};

const designIr = {
  path: '/workspace/artifacts/design-ir.json',
  schemaVersion: 'design-understanding.design-ir.v0',
  pageName: 'Cruip Simple Light',
};

const generatedProject = {
  path: '/workspace/generated/cruip-simple-light',
  framework: 'nextjs',
  buildCommand: 'npm run build',
};

const environmentReport = {
  path: '/workspace/artifacts/environment-report.json',
  installCommand: 'npm install',
  buildCommand: 'npm run build',
  runCommand: 'npm run dev',
  browserEngine: 'chromium',
};

const verificationReport = {
  path: '/workspace/artifacts/verification-report.json',
  build: {
    command: 'npm run build',
    status: 'passed',
    logPath: '/workspace/artifacts/build.log',
  },
  browser: {
    status: 'passed',
    url: 'http://127.0.0.1:3000/',
    engine: 'chromium',
  },
  screenshot: {
    status: 'captured',
    path: '/workspace/artifacts/screenshots/home.png',
  },
  visualDiff: {
    status: 'passed',
    baselinePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
    screenshotPath: '/workspace/artifacts/screenshots/home.png',
    diffPath: '/workspace/artifacts/diff/home.png',
    mismatchPixels: 0,
    mismatchRatio: 0,
    maxMismatchRatio: 0.01,
    knownDifferences: [],
    blockers: [],
    reviewGate: false,
  },
  manualFollowUps: [],
};

const deploymentHandoff = {
  path: '/workspace/artifacts/deploy-dry-run.json',
  provider: 'vercel',
  mode: 'dry-run',
  artifactPath: '/workspace/generated/cruip-simple-light',
  expectedUrl: 'https://cruip-simple-light-preview.example.test',
};

test('creates a delivery report linking every upstream artifact and accessible website handoff', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    generatedAt: '2026-08-20T00:00:00.000Z',
    sourceArtifact,
    designIr,
    generatedProject,
    environmentReport,
    verificationReport,
    deploymentHandoff,
  });

  assert.equal(report.schemaVersion, 'delivery-runner.report.v0');
  assert.equal(report.requirementId, 'REQ-EXP01-CRUIP');
  assert.equal(report.changeId, 'experiment-01-cruip-simple-light');
  assert.equal(report.sourceArtifact.rawPath, sourceArtifact.rawPath);
  assert.equal(report.sourceArtifact.nodeTreePath, sourceArtifact.nodeTreePath);
  assert.equal(report.sourceArtifact.baselineImagePath, sourceArtifact.baselineImagePath);
  assert.equal(report.designIr.path, designIr.path);
  assert.equal(report.generatedProject.path, generatedProject.path);
  assert.equal(report.buildEvidence.command, 'npm run build');
  assert.equal(report.buildEvidence.status, 'passed');
  assert.equal(report.browserEvidence.engine, 'chromium');
  assert.equal(report.browserEvidence.screenshotPath, '/workspace/artifacts/screenshots/home.png');
  assert.deepEqual(report.visualReview, {
    status: 'passed',
    baselinePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
    screenshotPath: '/workspace/artifacts/screenshots/home.png',
    diffPath: '/workspace/artifacts/diff/home.png',
    mismatchPixels: 0,
    mismatchRatio: 0,
    maxMismatchRatio: 0.01,
    knownDifferences: [],
    manualFollowUps: [],
    blockers: [],
    reviewGate: false,
  });
  assert.equal(report.deploymentHandoff.provider, 'vercel');
  assert.equal(report.deliveryEndpoint.url, 'https://cruip-simple-light-preview.example.test');
  assert.equal(report.deliveryEndpoint.kind, 'accessible-preview-url');
  assert.equal(report.summary.readyForReview, true);
  assert.deepEqual(report.summary.blockers, []);
});

test('blocks readiness when baseline visual diff needs review', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact,
    designIr,
    generatedProject,
    environmentReport,
    verificationReport: {
      ...verificationReport,
      visualDiff: {
        ...verificationReport.visualDiff,
        status: 'needs-review',
        mismatchPixels: 128,
        mismatchRatio: 0.02,
        knownDifferences: ['Visual mismatch ratio 0.02 exceeds threshold 0.01.'],
        reviewGate: true,
      },
    },
    deploymentHandoff,
  });

  assert.equal(report.summary.readyForReview, false);
  assert.equal(report.visualReview.status, 'needs-review');
  assert.equal(report.visualReview.reviewGate, true);
  assert.match(report.summary.blockers.join('\n'), /Visual diff needs review/);
});

test('propagates visual blockers from failed baseline comparison', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact,
    designIr,
    generatedProject,
    environmentReport,
    verificationReport: {
      ...verificationReport,
      visualDiff: {
        ...verificationReport.visualDiff,
        status: 'failed',
        diffPath: null,
        mismatchPixels: null,
        mismatchRatio: null,
        blockers: ['Generated screenshot is missing for visual comparison.'],
        reviewGate: true,
      },
    },
    deploymentHandoff,
  });

  assert.equal(report.summary.readyForReview, false);
  assert.deepEqual(report.visualReview.blockers, ['Generated screenshot is missing for visual comparison.']);
  assert.match(report.summary.blockers.join('\n'), /Generated screenshot is missing/);
});

test('records generation-quality evidence without bypassing visual review gates', () => {
  const coverage = generationCoverageEvidence();
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact,
    designIr: {
      ...designIr,
      sectionCount: 8,
      coverage,
    },
    generatedProject: {
      ...generatedProject,
      generatedSectionCount: 8,
      assetCount: 3,
      brokenAssetRequestCount: 0,
    },
    environmentReport,
    verificationReport: {
      ...verificationReport,
      visualDiff: {
        ...verificationReport.visualDiff,
        status: 'needs-review',
        mismatchPixels: 2400,
        mismatchRatio: 0.24,
        knownDifferences: ['Deferred decorative gradient differs from Figma.'],
        reviewGate: true,
      },
    },
    deploymentHandoff,
  });

  assert.deepEqual(report.generationQuality, {
    sourceMode: 'figma-api',
    designIrSectionCount: 8,
    generatedSectionCount: 8,
    assetCount: 3,
    brokenAssetRequestCount: 0,
    mismatchRatio: 0.24,
    coverage,
    knownDifferences: ['Deferred decorative gradient differs from Figma.'],
    blockers: ['Visual diff needs review.'],
    reviewGate: true,
  });
  assert.equal(report.summary.readyForReview, false);
  assert.match(report.summary.blockers.join('\n'), /Visual diff needs review/);
});

test('keeps generation-quality review blocked with coverage evidence when visual mismatch remains above threshold', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact,
    designIr: {
      ...designIr,
      sectionCount: 8,
      coverage: generationCoverageEvidence({ failedAssets: 1, deferredAssets: 2 }),
    },
    generatedProject: {
      ...generatedProject,
      generatedSectionCount: 8,
      assetCount: 3,
      brokenAssetRequestCount: 0,
    },
    environmentReport,
    verificationReport: {
      ...verificationReport,
      visualDiff: {
        ...verificationReport.visualDiff,
        status: 'needs-review',
        mismatchPixels: 789832,
        mismatchRatio: 0.5154,
        knownDifferences: ['Visual mismatch ratio 0.5154 exceeds threshold 0.01.'],
        blockers: [],
        reviewGate: true,
      },
    },
    deploymentHandoff,
  });

  assert.equal(report.summary.readyForReview, false);
  assert.equal(report.generationQuality.reviewGate, true);
  assert.equal(report.generationQuality.mismatchRatio, 0.5154);
  assert.equal(report.generationQuality.coverage?.assets.failed, 1);
  assert.equal(report.generationQuality.coverage?.assets.deferred, 2);
  assert.match(report.generationQuality.knownDifferences.join('\n'), /first milestone target 0\.25/);
  assert.deepEqual(report.generationQuality.blockers, ['Visual diff needs review.']);
});

test('records explicit generation-quality gap when mismatch target is not reached', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact: {
      ...sourceArtifact,
      sourceMode: 'manual-fallback',
    },
    designIr: {
      ...designIr,
      sectionCount: 9,
      coverage: generationCoverageEvidence({ failedAssets: 0, deferredAssets: 0 }),
    },
    generatedProject: {
      ...generatedProject,
      generatedSectionCount: 9,
      assetCount: 5,
      brokenAssetRequestCount: 0,
    },
    environmentReport,
    verificationReport: {
      ...verificationReport,
      visualDiff: {
        ...verificationReport.visualDiff,
        status: 'needs-review',
        mismatchPixels: 789832,
        mismatchRatio: 0.5372129720317771,
        knownDifferences: ['Visual mismatch ratio 0.5372 exceeds threshold 0.01.'],
        reviewGate: true,
      },
    },
    deploymentHandoff,
  });

  assert.match(report.generationQuality.knownDifferences.join('\n'), /first milestone target 0\.25/);
  assert.match(report.generationQuality.knownDifferences.join('\n'), /Manual fallback source evidence/);
  assert.match(report.generationQuality.knownDifferences.join('\n'), /6 Figma visual asset candidates detected; 2 provider-exported, 4 fallback\/local visual references remain\./);
  assert.match(report.generationQuality.knownDifferences.join('\n'), /decorative-overlap/);
  assert.equal(report.generationQuality.brokenAssetRequestCount, 0);
});

test('distinguishes provider-exported assets from fallback local references in known differences', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact,
    designIr: {
      ...designIr,
      sectionCount: 6,
      coverage: {
        ...generationCoverageEvidence(),
        assets: {
          candidates: 16,
          referenced: 16,
          exported: 5,
          failed: 0,
          deferred: 0,
        },
      },
    },
    generatedProject: {
      ...generatedProject,
      generatedSectionCount: 6,
      assetCount: 16,
      brokenAssetRequestCount: 0,
    },
    environmentReport,
    verificationReport: {
      ...verificationReport,
      visualDiff: {
        ...verificationReport.visualDiff,
        status: 'needs-review',
        mismatchPixels: 714127,
        mismatchRatio: 0.4660,
        knownDifferences: ['Visual mismatch ratio 0.4660 exceeds threshold 0.01.'],
        reviewGate: true,
      },
    },
    deploymentHandoff,
  });

  assert.match(report.generationQuality.knownDifferences.join('\n'), /16 Figma visual asset candidates detected; 5 provider-exported, 11 fallback\/local visual references remain\./);
  assert.doesNotMatch(report.generationQuality.knownDifferences.join('\n'), /16 Figma visual asset candidates are represented by generated local asset references/);
});

test('calls out layout-dominant mismatch after provider asset coverage succeeds', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact,
    designIr: {
      ...designIr,
      sectionCount: 6,
      coverage: {
        ...generationCoverageEvidence(),
        ambiguities: { count: 0, nodeIds: [], reasons: [] },
        assets: {
          candidates: 17,
          referenced: 17,
          exported: 6,
          failed: 0,
          deferred: 0,
        },
      },
    },
    generatedProject: {
      ...generatedProject,
      generatedSectionCount: 6,
      assetCount: 10,
      brokenAssetRequestCount: 0,
    },
    environmentReport,
    verificationReport: {
      ...verificationReport,
      visualDiff: {
        ...verificationReport.visualDiff,
        status: 'needs-review',
        mismatchPixels: 2583800,
        mismatchRatio: 0.4395,
        knownDifferences: ['Visual mismatch ratio 0.4395 exceeds threshold 0.01.'],
        reviewGate: true,
      },
    },
    deploymentHandoff,
  });

  assert.match(report.generationQuality.knownDifferences.join('\n'), /Remaining visual mismatch is layout-dominant; inspect section bounds, typography, and positioned visual regions\./);
});

test('preserves blockers when build, browser, screenshot, or deployment handoff evidence is incomplete', () => {
  const report = createDeliveryReport({
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceArtifact,
    designIr,
    generatedProject,
    environmentReport,
    verificationReport: {
      ...verificationReport,
      build: { ...verificationReport.build, status: 'failed' },
      browser: { ...verificationReport.browser, status: 'not-run' },
      screenshot: { status: 'missing', path: null },
    },
    deploymentHandoff: {
      ...deploymentHandoff,
      expectedUrl: '',
    },
  });

  assert.equal(report.summary.readyForReview, false);
  assert.match(report.summary.blockers.join('\n'), /Build evidence has not passed/);
  assert.match(report.summary.blockers.join('\n'), /Browser evidence has not passed/);
  assert.match(report.summary.blockers.join('\n'), /Screenshot evidence is missing/);
  assert.match(report.summary.blockers.join('\n'), /Deployment expected URL is missing/);
});

test('writes delivery report JSON', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'delivery-runner-'));

  try {
    const report = createDeliveryReport({
      requirementId: 'REQ-EXP01-CRUIP',
      changeId: 'experiment-01-cruip-simple-light',
      sourceArtifact,
      designIr,
      generatedProject,
      environmentReport,
      verificationReport,
      deploymentHandoff,
    });
    const outputPath = path.join(workspace, 'delivery-report.json');
    await writeDeliveryReport(report, outputPath);

    const saved = JSON.parse(await readFile(outputPath, 'utf8'));
    assert.equal(saved.schemaVersion, 'delivery-runner.report.v0');
    assert.equal(saved.deliveryEndpoint.url, 'https://cruip-simple-light-preview.example.test');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('runs the local source-to-report workflow from reusable Figma artifacts', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'delivery-workflow-'));
  const sourceDirectory = path.join(workspace, 'source-input');
  const nodeTreePath = path.join(sourceDirectory, 'figma-node-tree.json');
  const baselinePath = path.join(sourceDirectory, 'figma-frame.png');
  const fontPath = path.join(sourceDirectory, 'fonts', 'Inter-Regular.woff2');
  const screenshotPath = path.join(workspace, 'artifacts', 'screenshots', 'home.png');
  let screenshotEvidenceIdentity;

  try {
    await mkdir(sourceDirectory, { recursive: true });
    await writeFile(nodeTreePath, `${JSON.stringify({ name: 'Cruip Simple Light', version: '1' })}\n`, 'utf8');
    await writeFile(baselinePath, onePixelPng());

    const result = await runLocalDeliveryWorkflow({
      runId: 'run-exp01-workflow-001',
      requirementId: 'REQ-EXP01-CRUIP',
      changeId: 'experiment-01-cruip-simple-light',
      generatedAt: '2026-08-21T00:00:00.000Z',
      artifactRoot: path.join(workspace, 'artifacts'),
      source: {
        mode: 'manual-fallback',
        sourceId: 'cruip-simple-light',
        nodeTreePath,
        baselineImagePath: baselinePath,
        fileKey: 'Z2fXVaBu6OD7YBXa2LXhPW',
        nodeId: '201:2',
        figmaUrl: 'https://www.figma.com/design/Z2fXVaBu6OD7YBXa2LXhPW/Simple-Light--Community-?node-id=201-2',
      },
      design: {
        outputPath: path.join(workspace, 'artifacts', 'design-ir.json'),
        page: {
          id: 'page-home',
          name: 'Cruip Simple Light',
          width: 1,
          height: 1,
        },
        sections: [
          {
            id: 'section-hero',
            name: 'Hero',
            text: [{ id: 'headline', text: 'Landing template for startups', role: 'heading' }],
          },
        ],
      },
      project: {
        name: 'Cruip Simple Light',
        outputDirectory: path.join(workspace, 'generated', 'cruip-simple-light'),
      },
      environment: {
        reportPath: path.join(workspace, 'artifacts', 'environment-report.json'),
        previewUrl: 'http://127.0.0.1:3100/',
      },
      build: {
        status: 'passed',
        logPath: path.join(workspace, 'artifacts', 'build.log'),
      },
      verification: {
        routePath: '/',
        screenshotPath,
        diffPath: path.join(workspace, 'artifacts', 'diff', 'home.png'),
        reportPath: path.join(workspace, 'artifacts', 'verification-report.json'),
        maxMismatchRatio: 0.01,
      },
      deployment: {
        provider: 'self-hosted-preview',
        expectedUrl: 'http://127.0.0.1:3100/',
        manifestPath: path.join(workspace, 'artifacts', 'deploy-dry-run.json'),
      },
      deliveryReportPath: path.join(workspace, 'artifacts', 'delivery-report.json'),
      stages: {
        captureScreenshot: async (stage) => {
          screenshotEvidenceIdentity = stage.evidenceIdentity;
          await copyFile(baselinePath, stage.outputPath);
          return { status: 'captured', path: stage.outputPath, deviceScaleFactor: 0.75 };
        },
      },
    });

    const generatedPage = await readFile(path.join(workspace, 'generated', 'cruip-simple-light', 'app/page.tsx'), 'utf8');
    const sourceMetadataOutput = JSON.parse(await readFile(result.paths.sourceMetadata, 'utf8'));
    const designIrOutput = JSON.parse(await readFile(result.paths.designIr, 'utf8'));
    const environmentOutput = JSON.parse(await readFile(result.paths.environmentReport, 'utf8'));
    const verificationOutput = JSON.parse(await readFile(result.paths.verificationReport, 'utf8'));
    const deployOutput = JSON.parse(await readFile(result.paths.deploymentManifest, 'utf8'));
    const deliveryOutput = JSON.parse(await readFile(result.paths.deliveryReport, 'utf8'));

    assert.equal(result.status, 'passed');
    assert.equal(result.runId, 'run-exp01-workflow-001');
    assert.deepEqual(screenshotEvidenceIdentity, result.evidenceIdentity);
    for (const report of [
      sourceMetadataOutput,
      designIrOutput,
      environmentOutput,
      verificationOutput,
      deliveryOutput,
    ]) {
      assert.deepEqual(report.evidenceIdentity, {
        runId: 'run-exp01-workflow-001',
        sourceId: 'cruip-simple-light',
        sourceArtifactHash: result.sourceArtifacts.metadata.artifacts.nodeTree.sha256,
        baselineHash: result.sourceArtifacts.metadata.artifacts.pngBaseline.sha256,
      });
    }
    assert.equal(designIrOutput.sourceArtifact.sourceMode, 'manual-fallback');
    assert.match(generatedPage, /Landing template for startups/);
    assert.equal(verificationOutput.checks.visualDiff.status, 'passed');
    assert.deepEqual(verificationOutput.checks.visualDiff.logicalViewport, { width: 1, height: 1 });
    assert.equal(verificationOutput.checks.visualDiff.renderScale, 1);
    assert.equal(verificationOutput.checks.visualDiff.deviceScaleFactor, 0.75);
    assert.equal(deployOutput.visualEvidence.status, 'passed');
    assert.deepEqual(deliveryOutput.generationQuality, {
      sourceMode: 'manual-fallback',
      designIrSectionCount: 1,
      generatedSectionCount: 1,
      assetCount: 0,
      brokenAssetRequestCount: 0,
      mismatchRatio: 0,
      coverage: {
        sections: {
          discovered: 1,
          classified: 1,
          ambiguous: 0,
          sourceBackedNodeIds: ['section-hero'],
        },
        text: {
          total: 1,
          mapped: 1,
          unmapped: 0,
          unmappedNodeIds: [],
        },
        assets: {
          candidates: 0,
          referenced: 0,
          exported: 0,
          failed: 0,
          deferred: 0,
        },
        ambiguities: {
          count: 0,
          nodeIds: [],
          reasons: [],
        },
      },
      knownDifferences: [],
      blockers: [],
      reviewGate: false,
    });
    assert.equal(deliveryOutput.summary.readyForReview, true);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rejects modified frozen source evidence before downstream workflow stages run', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'delivery-workflow-frozen-source-'));
  const artifactRoot = path.join(workspace, 'artifacts');
  let buildStarted = false;
  let screenshotStarted = false;

  try {
    const frozen = await fetchFigmaSourceArtifacts(
      {
        fileKey: 'AbC123',
        nodeId: '1:2',
        sourceId: 'cruip-simple-light',
        changeId: 'experiment-01-cruip-simple-light',
        workspaceRoot: workspace,
        artifactRoot,
        accessToken: 'secret-token',
        capturedAt: '2026-08-28T00:00:00.000Z',
      },
      {
        async getNodeTree() {
          return { nodes: { '1:2': { document: { id: '1:2', type: 'FRAME' } } } };
        },
        async getRenderedImage() {
          return onePixelPng();
        },
      }
    );
    await writeFile(frozen.baselineImagePath, Buffer.concat([onePixelPng(), Buffer.from([1])]));

    await assert.rejects(
      runLocalDeliveryWorkflow({
        requirementId: 'REQ-EXP01-CRUIP',
        changeId: 'experiment-01-cruip-simple-light',
        generatedAt: '2026-08-28T00:00:01.000Z',
        artifactRoot,
        source: {
          mode: 'reuse',
          workspaceRoot: workspace,
          metadataPath: frozen.metadataPath,
          sourceId: 'cruip-simple-light',
          fileKey: 'AbC123',
          nodeId: '1:2',
        },
        design: {
          outputPath: path.join(artifactRoot, 'design-ir.json'),
          page: { id: 'page-home', name: 'Frozen source', width: 1, height: 1 },
          sections: [],
        },
        project: {
          name: 'Frozen source',
          outputDirectory: path.join(workspace, 'generated', 'frozen-source'),
        },
        environment: {
          reportPath: path.join(artifactRoot, 'environment-report.json'),
          previewUrl: 'http://127.0.0.1:3100/',
        },
        verification: {
          routePath: '/',
          screenshotPath: path.join(artifactRoot, 'screenshots', 'home.png'),
          diffPath: path.join(artifactRoot, 'diff', 'home.png'),
          reportPath: path.join(artifactRoot, 'verification-report.json'),
        },
        deployment: {
          provider: 'self-hosted-preview',
          expectedUrl: 'http://127.0.0.1:3100/',
          manifestPath: path.join(artifactRoot, 'deploy-dry-run.json'),
        },
        deliveryReportPath: path.join(artifactRoot, 'delivery-report.json'),
        stages: {
          runBuild: async () => {
            buildStarted = true;
            return { status: 'passed' };
          },
          captureScreenshot: async () => {
            screenshotStarted = true;
            return { status: 'captured', path: null };
          },
        },
      }),
      /source completeness/i
    );

    assert.equal(buildStarted, false);
    assert.equal(screenshotStarted, false);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('derives generation-quality Design IR from captured Figma node-tree artifacts', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'delivery-workflow-node-tree-'));
  const sourceDirectory = path.join(workspace, 'source-input');
  const nodeTreePath = path.join(sourceDirectory, 'figma-node-tree.json');
  const baselinePath = path.join(sourceDirectory, 'figma-frame.png');
  const fontPath = path.join(sourceDirectory, 'fonts', 'Inter-Regular.woff2');
  const screenshotPath = path.join(workspace, 'artifacts', 'screenshots', 'home.png');

  try {
    await mkdir(sourceDirectory, { recursive: true });
    await mkdir(path.dirname(fontPath), { recursive: true });
    await writeFile(nodeTreePath, `${JSON.stringify(cruipNodeTree(), null, 2)}\n`, 'utf8');
    await writeFile(baselinePath, onePixelPng());
    await writeFile(fontPath, new Uint8Array([1, 2, 3, 4]));

    const result = await runLocalDeliveryWorkflow({
      requirementId: 'REQ-EXP01-CRUIP',
      changeId: 'experiment-01-cruip-simple-light',
      generatedAt: '2026-08-21T00:00:00.000Z',
      artifactRoot: path.join(workspace, 'artifacts'),
      source: {
        mode: 'manual-fallback',
        sourceId: 'cruip-simple-light',
        nodeTreePath,
        baselineImagePath: baselinePath,
        fileKey: 'Z2fXVaBu6OD7YBXa2LXhPW',
        nodeId: '201:2',
        figmaUrl: 'https://www.figma.com/design/Z2fXVaBu6OD7YBXa2LXhPW/Simple-Light--Community-?node-id=201-2',
      },
      design: {
        outputPath: path.join(workspace, 'artifacts', 'design-ir.json'),
        fromSourceNodeTree: true,
        fontAssets: [
          {
            family: 'Inter',
            weight: 400,
            style: 'normal',
            format: 'woff2',
            sourcePath: fontPath,
          },
        ],
        page: {
          id: 'fallback-page',
          name: 'Fallback page should not be used',
          width: 1,
          height: 1,
        },
      },
      project: {
        name: 'Cruip Simple Light',
        outputDirectory: path.join(workspace, 'generated', 'cruip-simple-light'),
      },
      environment: {
        reportPath: path.join(workspace, 'artifacts', 'environment-report.json'),
        previewUrl: 'http://127.0.0.1:3100/',
      },
      build: {
        status: 'passed',
        logPath: path.join(workspace, 'artifacts', 'build.log'),
      },
      verification: {
        routePath: '/',
        screenshotPath,
        reuseScreenshotPath: baselinePath,
        diffPath: path.join(workspace, 'artifacts', 'diff', 'home.png'),
        reportPath: path.join(workspace, 'artifacts', 'verification-report.json'),
        maxMismatchRatio: 0.01,
      },
      deployment: {
        provider: 'self-hosted-preview',
        expectedUrl: 'http://127.0.0.1:3100/',
        manifestPath: path.join(workspace, 'artifacts', 'deploy-dry-run.json'),
      },
      deliveryReportPath: path.join(workspace, 'artifacts', 'delivery-report.json'),
    });

    const generatedPage = await readFile(path.join(workspace, 'generated', 'cruip-simple-light', 'app/page.tsx'), 'utf8');
    const generatedCss = await readFile(path.join(workspace, 'generated', 'cruip-simple-light', 'app/globals.css'), 'utf8');
    const generatedFont = await readFile(path.join(workspace, 'generated', 'cruip-simple-light', 'public/fonts/Inter-Regular.woff2'));
    const designIrOutput = JSON.parse(await readFile(result.paths.designIr, 'utf8'));
    const deliveryOutput = JSON.parse(await readFile(result.paths.deliveryReport, 'utf8'));

    assert.deepEqual(designIrOutput.sections.map((section: { kind?: string }) => section.kind), [
      'hero',
      'product-preview',
      'footer',
    ]);
    assert.match(generatedPage, /The website builder you’re looking for/);
    assert.equal(designIrOutput.sourceArtifact.fontAssets[0].family, 'Inter');
    assert.match(generatedCss, /@font-face/);
    assert.deepEqual([...generatedFont], [1, 2, 3, 4]);
    assert.match(generatedPage, /src="\/assets\/design-ir\/product-preview-asset.svg"/);
    assert.doesNotMatch(generatedPage, /\/placeholder\.svg/);
    assert.deepEqual(deliveryOutput.generationQuality, {
      sourceMode: 'manual-fallback',
      designIrSectionCount: 3,
      generatedSectionCount: 3,
      assetCount: 1,
      brokenAssetRequestCount: 0,
      mismatchRatio: 0,
      coverage: designIrOutput.coverage,
      knownDifferences: [],
      blockers: [],
      reviewGate: false,
    });
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('passes selected Figma API export node ids through workflow and reports provider assets', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'delivery-workflow-figma-api-assets-'));
  const screenshotPath = path.join(workspace, 'artifacts', 'screenshots', 'home.png');
  const originalFetch = globalThis.fetch;
  const requestedUrls: string[] = [];

  try {
    globalThis.fetch = (async (url: string | URL) => {
      const requestUrl = String(url);
      requestedUrls.push(requestUrl);

      if (requestUrl.includes('/v1/files/') && requestUrl.includes('/nodes?')) {
        return responseJson(cruipNodeTree());
      }

      if (requestUrl.includes('/v1/images/') && requestUrl.includes('ids=201%3A2')) {
        return responseJson({ images: { '201:2': 'https://figma-render.test/root.png' } });
      }

      if (requestUrl.includes('/v1/images/') && requestUrl.includes('ids=product-preview')) {
        return responseJson({ images: { 'product-preview': 'https://figma-render.test/product-preview.png' } });
      }

      if (requestUrl === 'https://figma-render.test/root.png' || requestUrl === 'https://figma-render.test/product-preview.png') {
        return responseBuffer(onePixelPng());
      }

      throw new Error(`Unexpected fetch ${requestUrl}`);
    }) as typeof fetch;

    const result = await runLocalDeliveryWorkflow({
      requirementId: 'REQ-EXP01-CRUIP',
      changeId: 'experiment-01-cruip-simple-light',
      generatedAt: '2026-08-21T00:00:00.000Z',
      artifactRoot: path.join(workspace, 'artifacts'),
      source: {
        mode: 'figma-api',
        sourceId: 'cruip-simple-light',
        fileKey: 'Z2fXVaBu6OD7YBXa2LXhPW',
        nodeId: '201:2',
        accessToken: 'secret-token',
        exportNodeIds: ['product-preview'],
      },
      design: {
        outputPath: path.join(workspace, 'artifacts', 'design-ir.json'),
        fromSourceNodeTree: true,
        page: {
          id: 'fallback-page',
          name: 'Fallback page should not be used',
          width: 1,
          height: 1,
        },
      },
      project: {
        name: 'Cruip Simple Light',
        outputDirectory: path.join(workspace, 'generated', 'cruip-simple-light'),
      },
      environment: {
        reportPath: path.join(workspace, 'artifacts', 'environment-report.json'),
        previewUrl: 'http://127.0.0.1:3100/',
      },
      build: {
        status: 'passed',
        logPath: path.join(workspace, 'artifacts', 'build.log'),
      },
      verification: {
        routePath: '/',
        screenshotPath,
        reuseScreenshotPath: path.join(workspace, 'artifacts', 'experiment-01-cruip-simple-light', 'source', 'figma-frame.png'),
        diffPath: path.join(workspace, 'artifacts', 'diff', 'home.png'),
        reportPath: path.join(workspace, 'artifacts', 'verification-report.json'),
        maxMismatchRatio: 0.01,
      },
      deployment: {
        provider: 'self-hosted-preview',
        expectedUrl: 'http://127.0.0.1:3100/',
        manifestPath: path.join(workspace, 'artifacts', 'deploy-dry-run.json'),
      },
      deliveryReportPath: path.join(workspace, 'artifacts', 'delivery-report.json'),
    });

    const metadata = JSON.parse(await readFile(result.paths.sourceMetadata, 'utf8'));
    const designIrOutput = JSON.parse(await readFile(result.paths.designIr, 'utf8'));
    const deliveryOutput = JSON.parse(await readFile(result.paths.deliveryReport, 'utf8'));
    const generatedPage = await readFile(path.join(workspace, 'generated', 'cruip-simple-light', 'app/page.tsx'), 'utf8');

    assert.ok(requestedUrls.some((url) => url.includes('/v1/images/') && url.includes('ids=product-preview')));
    assert.equal(metadata.sourceMode, 'figma-api');
    assert.equal(metadata.artifacts.nodeAssets[0].status, 'exported');
    assert.equal(designIrOutput.coverage.assets.exported, 1);
    assert.equal(deliveryOutput.generationQuality.sourceMode, 'figma-api');
    assert.equal(deliveryOutput.generationQuality.coverage.assets.exported, 1);
    assert.match(generatedPage, /product-preview-node-export\.png/);
  } finally {
    globalThis.fetch = originalFetch;
    await rm(workspace, { recursive: true, force: true });
  }
});

test('passes source-derived page dimensions to screenshot capture stage', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'delivery-workflow-viewport-'));
  const sourceDirectory = path.join(workspace, 'source-input');
  const nodeTreePath = path.join(sourceDirectory, 'figma-node-tree.json');
  const baselinePath = path.join(sourceDirectory, 'figma-frame.png');
  const screenshotPath = path.join(workspace, 'artifacts', 'screenshots', 'home.png');
  let capturedViewport: { width: number; height: number } | null = null;

  try {
    await mkdir(sourceDirectory, { recursive: true });
    await writeFile(nodeTreePath, `${JSON.stringify(cruipNodeTree(), null, 2)}\n`, 'utf8');
    await writeFile(baselinePath, onePixelPng());

    await runLocalDeliveryWorkflow({
      requirementId: 'REQ-EXP01-CRUIP',
      changeId: 'experiment-01-cruip-simple-light',
      generatedAt: '2026-08-21T00:00:00.000Z',
      artifactRoot: path.join(workspace, 'artifacts'),
      source: {
        mode: 'manual-fallback',
        sourceId: 'cruip-simple-light',
        nodeTreePath,
        baselineImagePath: baselinePath,
        fileKey: 'Z2fXVaBu6OD7YBXa2LXhPW',
        nodeId: '201:2',
      },
      design: {
        outputPath: path.join(workspace, 'artifacts', 'design-ir.json'),
        fromSourceNodeTree: true,
        page: {
          id: 'fallback-page',
          name: 'Fallback page should not be used',
          width: 1,
          height: 1,
        },
      },
      project: {
        name: 'Cruip Simple Light',
        outputDirectory: path.join(workspace, 'generated', 'cruip-simple-light'),
      },
      environment: {
        reportPath: path.join(workspace, 'artifacts', 'environment-report.json'),
        previewUrl: 'http://127.0.0.1:3100/',
      },
      build: {
        status: 'passed',
        logPath: path.join(workspace, 'artifacts', 'build.log'),
      },
      verification: {
        routePath: '/',
        screenshotPath,
        reuseScreenshotPath: baselinePath,
        diffPath: path.join(workspace, 'artifacts', 'diff', 'home.png'),
        reportPath: path.join(workspace, 'artifacts', 'verification-report.json'),
        maxMismatchRatio: 0.01,
      },
      deployment: {
        provider: 'self-hosted-preview',
        expectedUrl: 'http://127.0.0.1:3100/',
        manifestPath: path.join(workspace, 'artifacts', 'deploy-dry-run.json'),
      },
      deliveryReportPath: path.join(workspace, 'artifacts', 'delivery-report.json'),
      stages: {
        async captureScreenshot(stage) {
          capturedViewport = stage.viewport;
          await writeFile(stage.outputPath, onePixelPng());
          return { status: 'captured', path: stage.outputPath };
        },
      },
    });

    assert.deepEqual(capturedViewport, { width: 720, height: 1200 });
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

function cruipNodeTree() {
  return {
    nodes: {
      '201:2': {
        document: {
          id: '201:2',
          name: 'Cruip Simple Light',
          type: 'FRAME',
          absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 1200 },
          children: [
            {
              id: 'hero',
              name: 'Hero',
              type: 'FRAME',
              children: [
                { id: 'hero-title', name: 'Hero headline', type: 'TEXT', characters: 'The website builder you’re looking for' },
              ],
            },
            {
              id: 'product-preview',
              name: 'Terminal product preview',
              type: 'FRAME',
              fills: [{ type: 'IMAGE', imageRef: 'terminal-preview' }],
            },
            {
              id: 'footer',
              name: 'Footer',
              type: 'FRAME',
              children: [
                { id: 'footer-product', name: 'Product', type: 'TEXT', characters: 'Product' },
                { id: 'footer-company', name: 'Company', type: 'TEXT', characters: 'Company' },
              ],
            },
          ],
        },
      },
    },
  };
}

function generationCoverageEvidence(input?: { failedAssets?: number; deferredAssets?: number }) {
  return {
    sections: {
      discovered: 9,
      classified: 8,
      ambiguous: 1,
      sourceBackedNodeIds: ['header', 'hero', 'product-preview', 'integration-graphic', 'dark-features', 'testimonial', 'cta', 'footer', 'decorative-overlap'],
    },
    text: {
      total: 24,
      mapped: 22,
      unmapped: 2,
      unmappedNodeIds: ['fine-print', 'secondary-link'],
    },
    assets: {
      candidates: 6,
      referenced: 4,
      exported: 2,
      failed: input?.failedAssets ?? 0,
      deferred: input?.deferredAssets ?? 2,
    },
    ambiguities: {
      count: 1,
      nodeIds: ['decorative-overlap'],
      reasons: ['Could not classify decorative overlap.'],
    },
  };
}

function onePixelPng(): Buffer {
  const header = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(1, 0);
  ihdr.writeUInt32BE(1, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const idat = deflateSync(Buffer.from([0, 0, 0, 0, 255]));

  return Buffer.concat([
    header,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function responseJson(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
}

function responseBuffer(body: Buffer): Response {
  return new Response(body, { status: 200 });
}

function pngChunk(type: string, data: Buffer): Buffer {
  const typeBuffer = Buffer.from(type, 'ascii');
  const length = Buffer.alloc(4);
  const checksum = Buffer.alloc(4);

  length.writeUInt32BE(data.byteLength, 0);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);

  return Buffer.concat([length, typeBuffer, data, checksum]);
}

function crc32(buffer: Buffer): number {
  let crc = 0xffffffff;

  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
    }
  }

  return (crc ^ 0xffffffff) >>> 0;
}
