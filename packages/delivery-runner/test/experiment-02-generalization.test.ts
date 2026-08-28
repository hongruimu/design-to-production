import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

import {
  createExperimentComparisonSummary,
  createExperiment02FailureTaxonomy,
  createExperiment02ResponsiveReport,
  createExperiment02GeneralizationWorkflowInput,
  createExperiment02ResponsivePlan,
  readExperiment02BaselineRenderScale,
  runExperiment02GeneralizationPreflight,
  writeExperiment02PostRunEvaluation,
  writeExperiment02FailureTaxonomy,
  writeExperiment02GeneralizationSummaries,
  writeExperimentComparisonSummary,
} from '../src/index.ts';

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(import.meta.dirname, '../../..');

test('blocks Experiment 02 final acceptance while source registration is still a placeholder', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-placeholder-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selection-required',
      source: {
        sourceId: 'experiment-02-generalization-challenge',
        sourceKind: 'figma-api',
        sourceName: 'TBD dashboard or app-shell Figma design',
        figmaUrl: null,
        fileKey: null,
        nodeId: null,
        selectionStatus: 'placeholder',
        finalAcceptanceBlockedUntilRealSource: true,
      },
    }));

    const result = await runExperiment02GeneralizationPreflight({
      definitionPath,
      evaluationPath,
    });

    assert.equal(result.status, 'blocked');
    assert.equal(result.sourceMode, 'placeholder');
    assert.equal(result.finalAcceptance, 'blocked');
    assert.equal(result.ownerPhase, 'source-completeness');
    assert.equal(result.ownerPackage, 'packages/source-adapters');
    assert.match(result.decision.reason, /real Figma source/i);
    assert.equal(result.evidencePaths.evaluationPath, evaluationPath);

    const written = JSON.parse(await readFile(evaluationPath, 'utf8'));

    assert.equal(written.schemaVersion, 'delivery-runner.experiment-02-generalization-evaluation.v0');
    assert.equal(written.sourceMode, 'placeholder');
    assert.equal(written.finalAcceptance, 'blocked');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('creates isolated Experiment 02 workflow input from a real source definition', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-real-source-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const definition = experiment02Definition({
    status: 'source-selected',
    source: {
      sourceId: 'experiment-02-generalization-challenge',
      sourceKind: 'figma-api',
      sourceName: 'Dense app shell',
      figmaUrl: 'https://www.figma.com/design/AbC123/Dense-App-Shell?node-id=11-22',
      fileKey: 'AbC123',
      nodeId: '11:22',
      selectionStatus: 'selected',
      finalAcceptanceBlockedUntilRealSource: false,
    },
    viewport: {
      width: 1440,
      height: 1024,
      status: 'confirmed',
    },
    paths: {
      experimentRoot: 'examples/experiment-02-generalization-challenge',
      artifactRoot: 'examples/experiment-02-generalization-challenge/artifacts',
      sourceRoot: 'examples/experiment-02-generalization-challenge/source',
      generatedProjectRoot: 'examples/experiment-02-generalization-challenge/generated/app',
    },
  });

  try {
    await writeJson(definitionPath, definition);

    const workflowInput = await createExperiment02GeneralizationWorkflowInput({
      definitionPath,
      repoRoot: workspace,
      accessToken: 'figd_real_token',
      generatedAt: '2026-08-27T00:00:00.000Z',
    });

    assert.equal(workflowInput.requirementId, 'REQ-EXP02-GENERALIZATION');
    assert.equal(workflowInput.changeId, 'experiment-02-generalization-challenge');
    assert.equal(workflowInput.source.mode, 'figma-api');
    assert.equal(workflowInput.source.accessToken, 'figd_real_token');
    assert.equal(workflowInput.source.autoExportImageFillNodes, true);
    assert.equal(workflowInput.source.autoExportVectorGroups, true);
    assert.equal(workflowInput.project.outputDirectory, path.join(workspace, 'examples/experiment-02-generalization-challenge/generated/app'));
    assert.equal(workflowInput.artifactRoot, path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts'));
    assert.equal(workflowInput.design.outputPath, path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts/design-ir.json'));
    assert.equal(workflowInput.verification.screenshotPath, path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts/screenshots/home-workflow.png'));
    assert.equal(workflowInput.deliveryReportPath, path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts/delivery-report.json'));
    assert.ok(!workflowInput.project.outputDirectory.includes('experiment-01-cruip-simple-light'));
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('creates cached-source Experiment 02 workflow input without a provider token and relocates outputs', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-cached-source-input-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const artifactRoot = path.join(workspace, 'candidate', 'artifacts');
  const generatedProjectRoot = path.join(workspace, 'candidate', 'generated', 'app');
  const source = {
    mode: 'reuse' as const,
    workspaceRoot: workspace,
    metadataPath: path.join(workspace, 'candidate', 'source', 'metadata.json'),
    sourceId: 'experiment-02-generalization-challenge',
    fileKey: 'AbC123',
    nodeId: '11:22',
  };

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      responsiveViewports: landwindResponsiveViewports(),
      source: {
        sourceId: source.sourceId,
        sourceKind: 'figma-api',
        sourceName: 'Dense app shell',
        figmaUrl: 'https://www.figma.com/design/AbC123/Dense-App-Shell?node-id=11-22',
        fileKey: source.fileKey,
        nodeId: source.nodeId,
        selectionStatus: 'selected',
        finalAcceptanceBlockedUntilRealSource: false,
      },
    }));

    const workflowInput = await createExperiment02GeneralizationWorkflowInput({
      definitionPath,
      repoRoot: workspace,
      source,
      artifactRoot,
      generatedProjectRoot,
    });
    const responsivePlan = await createExperiment02ResponsivePlan({
      definitionPath,
      repoRoot: workspace,
      artifactRoot,
    });

    assert.deepEqual(workflowInput.source, source);
    assert.equal(workflowInput.artifactRoot, artifactRoot);
    assert.equal(workflowInput.project.outputDirectory, generatedProjectRoot);
    assert.equal(workflowInput.design.outputPath, path.join(artifactRoot, 'design-ir.json'));
    assert.equal(workflowInput.deliveryReportPath, path.join(artifactRoot, 'delivery-report.json'));
    assert.equal(responsivePlan.reportPath, path.join(artifactRoot, 'responsive', 'report.json'));
    assert.equal(
      responsivePlan.targets[0]?.screenshotPath,
      path.join(artifactRoot, 'screenshots', 'home-workflow.png')
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('marks no-token Experiment 02 preflight as non-acceptance evidence', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-no-token-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource(),
      challengeFocus: landwindChallengeFocus(),
      responsiveViewports: landwindResponsiveViewports(),
      viewport: {
        width: 1440,
        height: 1024,
        status: 'confirmed',
      },
    }));

    const result = await runExperiment02GeneralizationPreflight({
      definitionPath,
      evaluationPath,
      accessToken: '',
    });

    assert.equal(result.status, 'blocked');
    assert.equal(result.sourceMode, 'missing-token');
    assert.equal(result.finalAcceptance, 'blocked');
    assert.equal(result.ownerPhase, 'source-completeness');
    assert.match(result.blockers.join('\n'), /FIGMA_ACCESS_TOKEN/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('marks complete Experiment 02 source with token as figma-api eligible preflight', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-token-ready-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource(),
      challengeFocus: landwindChallengeFocus(),
      responsiveViewports: landwindResponsiveViewports(),
      viewport: {
        width: 1440,
        height: 1024,
        status: 'confirmed',
      },
    }));

    const result = await runExperiment02GeneralizationPreflight({
      definitionPath,
      evaluationPath,
      accessToken: 'figd_real_token',
    });

    assert.equal(result.status, 'ready');
    assert.equal(result.sourceMode, 'figma-api');
    assert.equal(result.finalAcceptance, 'eligible');
    assert.deepEqual(result.blockers, []);
    assert.equal(result.decision.action, 'advance-phase');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('blocks Experiment 02 when explicit file key or node id disagrees with the Figma URL', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-reference-mismatch-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource({ nodeId: '1:1601' }),
    }));

    const result = await runExperiment02GeneralizationPreflight({
      definitionPath,
      evaluationPath,
      accessToken: 'figd_real_token',
    });

    assert.equal(result.status, 'blocked');
    assert.equal(result.sourceMode, 'invalid-reference');
    assert.match(result.blockers.join('\n'), /node id.*1:16010.*1:1601/i);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('allows token-backed Landwind exploration while viewport confirmation still blocks final acceptance', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-exploratory-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource(),
      challengeFocus: landwindChallengeFocus(),
      responsiveViewports: landwindResponsiveViewports(),
    }));

    const result = await runExperiment02GeneralizationPreflight({
      definitionPath,
      evaluationPath,
      accessToken: 'figd_real_token',
    });

    assert.equal(result.status, 'ready');
    assert.equal(result.sourceMode, 'figma-api');
    assert.equal(result.finalAcceptance, 'blocked');
    assert.match(result.blockers.join('\n'), /viewport.status must be confirmed/i);

    const workflowInput = await createExperiment02GeneralizationWorkflowInput({
      definitionPath,
      repoRoot: workspace,
      accessToken: 'figd_real_token',
    });

    assert.equal(workflowInput.source.nodeId, '1:16010');
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('creates isolated desktop and mobile responsive evidence targets for Landwind', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-responsive-'));
  const definitionPath = path.join(workspace, 'experiment.json');

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource(),
      challengeFocus: landwindChallengeFocus(),
      responsiveViewports: landwindResponsiveViewports(),
    }));

    const plan = await createExperiment02ResponsivePlan({ definitionPath, repoRoot: workspace });

    assert.equal(
      plan.reportPath,
      path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts/responsive/report.json')
    );
    assert.deepEqual(plan.targets.map((target) => ({
      id: target.id,
      width: target.width,
      height: target.height,
      role: target.role,
      screenshotPath: target.screenshotPath,
    })), [
      {
        id: 'desktop',
        width: 1440,
        height: 1024,
        role: 'primary-visual-baseline',
        screenshotPath: path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts/screenshots/home-workflow.png'),
      },
      {
        id: 'mobile',
        width: 390,
        height: 844,
        role: 'responsive-behavior',
        screenshotPath: path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts/screenshots/mobile-workflow.png'),
      },
    ]);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('creates a blocked responsive report when a rendered viewport overflows horizontally', () => {
  const report = createExperiment02ResponsiveReport({
    experimentId: 'experiment-02-generalization-challenge',
    generatedAt: '2026-08-27T00:00:00.000Z',
    targets: [
      {
        id: 'desktop',
        width: 1440,
        height: 1024,
        role: 'primary-visual-baseline',
        screenshotPath: '/tmp/desktop.png',
        renderStatus: 'captured',
        documentWidth: 1440,
        horizontalOverflow: false,
      },
      {
        id: 'mobile',
        width: 390,
        height: 844,
        role: 'responsive-behavior',
        screenshotPath: '/tmp/mobile.png',
        renderStatus: 'captured',
        documentWidth: 412,
        horizontalOverflow: true,
      },
    ],
  });

  assert.equal(report.status, 'blocked');
  assert.deepEqual(report.blockers, ['mobile viewport has horizontal overflow: document width 412 exceeds viewport width 390']);
  assert.equal(report.targets[1]?.screenshotPath, '/tmp/mobile.png');
});

test('rewrites Experiment 02 evaluation from completed delivery evidence', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-post-run-evaluation-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    const evidenceIdentity = {
      runId: 'run-exp02-workflow-001',
      sourceId: 'experiment-02-generalization-challenge',
      sourceArtifactHash: 'a'.repeat(64),
      baselineHash: 'b'.repeat(64),
    };
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource(),
      challengeFocus: landwindChallengeFocus(),
      responsiveViewports: landwindResponsiveViewports(),
      viewport: {
        width: 1440,
        height: 5344,
        status: 'confirmed',
      },
    }));

    const responsiveReport = createExperiment02ResponsiveReport({
      experimentId: 'experiment-02-generalization-challenge',
      generatedAt: '2026-08-27T10:30:38.001Z',
      evidenceIdentity,
      targets: [
        {
          id: 'desktop',
          width: 1440,
          height: 5344,
          role: 'primary-visual-baseline',
          screenshotPath: '/workspace/artifacts/screenshots/home-workflow.png',
          renderStatus: 'captured',
          documentWidth: 1440,
          horizontalOverflow: false,
        },
        {
          id: 'mobile',
          width: 390,
          height: 844,
          role: 'responsive-behavior',
          screenshotPath: '/workspace/artifacts/screenshots/mobile-workflow.png',
          renderStatus: 'captured',
          documentWidth: 390,
          horizontalOverflow: false,
        },
      ],
    });
    assert.deepEqual(responsiveReport.evidenceIdentity, evidenceIdentity);

    const result = await writeExperiment02PostRunEvaluation({
      definitionPath,
      evaluationPath,
      repoRoot: workspace,
      generatedAt: '2026-08-27T10:30:38.001Z',
      deliveryReport: {
        ...landwindDeliveryReport(0.02658796989354624),
        evidenceIdentity,
      },
      responsiveReport,
    });

    assert.equal(result.status, 'blocked');
    assert.equal(result.finalAcceptance, 'blocked');
    assert.equal(result.ownerPhase, 'layout-geometry');
    assert.equal(result.ownerPackage, 'packages/project-generator');
    assert.deepEqual(result.evidenceIdentity, evidenceIdentity);
    assert.equal(result.mismatchRatio, 0.02658796989354624);
    assert.match(result.blockers.join('\n'), /0\.0266.*0\.01/i);
    assert.match(result.recommendedNextStep, /project-generator/i);

    const written = JSON.parse(await readFile(evaluationPath, 'utf8'));
    assert.equal(written.ownerPhase, 'layout-geometry');
    assert.equal(written.ownerPackage, 'packages/project-generator');
    assert.deepEqual(written.evidenceIdentity, evidenceIdentity);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('blocks Experiment 02 evaluation when responsive evidence belongs to another run', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-mixed-run-evaluation-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    const deliveryIdentity = {
      runId: 'run-exp02-workflow-001',
      sourceId: 'experiment-02-generalization-challenge',
      sourceArtifactHash: 'a'.repeat(64),
      baselineHash: 'b'.repeat(64),
    };
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource(),
      challengeFocus: landwindChallengeFocus(),
      responsiveViewports: landwindResponsiveViewports(),
      viewport: { width: 1440, height: 5344, status: 'confirmed' },
    }));

    const result = await writeExperiment02PostRunEvaluation({
      definitionPath,
      evaluationPath,
      repoRoot: workspace,
      deliveryReport: {
        ...landwindDeliveryReport(0.009),
        evidenceIdentity: deliveryIdentity,
      },
      responsiveReport: createExperiment02ResponsiveReport({
        experimentId: 'experiment-02-generalization-challenge',
        generatedAt: '2026-08-27T10:30:38.001Z',
        evidenceIdentity: { ...deliveryIdentity, runId: 'run-exp02-workflow-002' },
        targets: landwindResponsiveViewports().map((target) => ({
          ...target,
          screenshotPath: `/workspace/${target.id}.png`,
          renderStatus: 'captured',
          documentWidth: target.width,
          horizontalOverflow: false,
        })),
      }),
    });

    assert.equal(result.status, 'blocked');
    assert.equal(result.ownerPhase, 'workflow-readiness');
    assert.match(result.blockers.join('\n'), /evidence identity.*does not match/i);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('keeps post-run acceptance blocked when responsive evidence is missing', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-missing-responsive-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    await writeJson(definitionPath, experiment02Definition({
      status: 'source-selected',
      source: landwindSource(),
      challengeFocus: landwindChallengeFocus(),
      responsiveViewports: landwindResponsiveViewports(),
      viewport: {
        width: 1440,
        height: 5344,
        status: 'confirmed',
      },
    }));

    const result = await writeExperiment02PostRunEvaluation({
      definitionPath,
      evaluationPath,
      repoRoot: workspace,
      deliveryReport: landwindDeliveryReport(0),
    });

    assert.equal(result.finalAcceptance, 'blocked');
    assert.equal(result.ownerPhase, 'runtime-viewport');
    assert.equal(result.ownerPackage, 'packages/verification-loop');
    assert.match(result.blockers.join('\n'), /responsive evidence report was not produced/i);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rejects Experiment 02 final acceptance when maintainability evidence violates a guardrail', async (context) => {
  const cases = [
    {
      name: 'full-page screenshot substitution',
      maintainability: { fullPageScreenshotSubstitution: true },
      expected: /full-page screenshot substitution/i,
    },
    {
      name: 'hand-edited generated business code',
      maintainability: { handEditedGeneratedBusinessCode: true },
      expected: /hand-edited generated business code/i,
    },
    {
      name: 'missing asset placeholders',
      maintainability: { missingAssetPlaceholderCount: 1 },
      expected: /missing asset placeholder/i,
    },
    {
      name: 'untraceable source artifacts',
      maintainability: { sourceArtifactsTraceable: false },
      expected: /source artifacts are not traceable/i,
    },
  ] as const;

  for (const testCase of cases) {
    await context.test(testCase.name, async () => {
      const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-maintainability-'));
      const definitionPath = path.join(workspace, 'experiment.json');
      const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

      try {
        await writeJson(definitionPath, experiment02Definition({
          status: 'source-selected',
          source: landwindSource(),
          challengeFocus: landwindChallengeFocus(),
          responsiveViewports: landwindResponsiveViewports(),
          viewport: {
            width: 1440,
            height: 5344,
            status: 'confirmed',
          },
        }));

        const result = await writeExperiment02PostRunEvaluation({
          definitionPath,
          evaluationPath,
          repoRoot: workspace,
          deliveryReport: landwindDeliveryReport(0),
          responsiveReport: passingResponsiveReport(),
          maintainability: {
            fullPageScreenshotSubstitution: false,
            handEditedGeneratedBusinessCode: false,
            missingAssetPlaceholderCount: 0,
            sourceArtifactsTraceable: true,
            ...testCase.maintainability,
          },
        });

        assert.equal(result.finalAcceptance, 'blocked');
        assert.equal(result.ownerPhase, 'workflow-readiness');
        assert.match(result.blockers.join('\n'), testCase.expected);
      } finally {
        await rm(workspace, { recursive: true, force: true });
      }
    });
  }
});

test('writes a file-based Experiment 01 versus Experiment 02 comparison summary', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-comparison-'));
  const outputPath = path.join(workspace, 'comparison.json');

  try {
    const summary = createExperimentComparisonSummary({
      generatedAt: '2026-08-27T13:18:55.620Z',
      experiment01Evaluation: experiment01Evaluation(),
      experiment01DeliveryReport: experiment01DeliveryReport(),
      experiment02Evaluation: readyExperiment02Evaluation(),
      experiment02DeliveryReport: readyLandwindDeliveryReport(),
    });

    assert.equal(summary.storage.mode, 'file-based');
    assert.equal(summary.storage.requiresDatabase, false);
    assert.equal(summary.storage.requiresHostedDashboard, false);
    assert.deepEqual(summary.experiments.map((experiment) => ({
      experimentId: experiment.experimentId,
      phase: experiment.phase,
      sourceMode: experiment.sourceMode,
      sections: experiment.coverage.sections,
      visualStatus: experiment.visual.status,
      mismatchRatio: experiment.visual.mismatchRatio,
      ownerPackage: experiment.ownerPackage,
      nextStep: experiment.nextStep,
    })), [
      {
        experimentId: 'experiment-01-cruip-simple-light',
        phase: 'polish-stop',
        sourceMode: 'figma-api',
        sections: { discovered: 6, classified: 6, generated: 6 },
        visualStatus: 'passed',
        mismatchRatio: 0.00924021008517702,
        ownerPackage: 'packages/delivery-runner',
        nextStep: 'Stop and archive the accepted Experiment 01 baseline.',
      },
      {
        experimentId: 'experiment-02-generalization-challenge',
        phase: 'polish-stop',
        sourceMode: 'figma-api',
        sections: { discovered: 10, classified: 10, generated: 10 },
        visualStatus: 'passed',
        mismatchRatio: 0.009114063539587491,
        ownerPackage: 'packages/delivery-runner',
        nextStep: 'Run final validation and archive the active change.',
      },
    ]);

    await writeExperimentComparisonSummary(outputPath, summary);
    assert.deepEqual(JSON.parse(await readFile(outputPath, 'utf8')), summary);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('records only evidence-backed Experiment 02 failure taxonomy categories', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-taxonomy-'));
  const outputPath = path.join(workspace, 'failure-taxonomy.json');

  try {
    const blockedEvaluation = {
      ...readyExperiment02Evaluation(),
      status: 'blocked',
      finalAcceptance: 'blocked',
      ownerPhase: 'asset-coverage',
      ownerPackage: 'packages/project-generator',
      blockers: ['Asset coverage is incomplete: 1 failed export.'],
      knownDifferences: ['One provider-exported Figma asset export failed.'],
      evidencePaths: {
        evaluationPath: '/workspace/artifacts/generalization/evaluation.json',
        sourceMetadataPath: '/workspace/artifacts/source/metadata.json',
        designIrPath: '/workspace/artifacts/design-ir.json',
      },
    } as const;
    const blocked = createExperiment02FailureTaxonomy({
      generatedAt: '2026-08-27T13:18:55.620Z',
      evaluation: blockedEvaluation,
    });
    const accepted = createExperiment02FailureTaxonomy({
      generatedAt: '2026-08-27T13:18:55.620Z',
      evaluation: readyExperiment02Evaluation(),
    });

    assert.deepEqual(blocked.observedCategories, [
      {
        category: 'asset-coverage',
        experimentId: 'experiment-02-generalization-challenge',
        ownerPhase: 'asset-coverage',
        ownerPackage: 'packages/project-generator',
        reasons: [
          'Asset coverage is incomplete: 1 failed export.',
          'One provider-exported Figma asset export failed.',
        ],
        evidencePaths: blockedEvaluation.evidencePaths,
      },
    ]);
    assert.deepEqual(accepted.observedCategories, []);

    await writeExperiment02FailureTaxonomy(outputPath, blocked);
    assert.deepEqual(JSON.parse(await readFile(outputPath, 'utf8')), blocked);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('writes comparison and taxonomy artifacts under the Experiment 02 artifact root', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-generalization-summaries-'));
  const artifactRoot = path.join(workspace, 'examples/experiment-02-generalization-challenge/artifacts');
  const experiment01EvaluationPath = path.join(
    workspace,
    'examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json'
  );
  const experiment01DeliveryReportPath = path.join(
    workspace,
    'examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json'
  );

  try {
    await writeJson(experiment01EvaluationPath, experiment01Evaluation());
    await writeJson(experiment01DeliveryReportPath, experiment01DeliveryReport());

    const result = await writeExperiment02GeneralizationSummaries({
      repoRoot: workspace,
      artifactRoot,
      generatedAt: '2026-08-27T13:18:55.620Z',
      evaluation: readyExperiment02Evaluation(),
      deliveryReport: readyLandwindDeliveryReport(),
    });

    assert.equal(result.comparisonPath, path.join(artifactRoot, 'generalization', 'comparison.json'));
    assert.equal(result.failureTaxonomyPath, path.join(artifactRoot, 'generalization', 'failure-taxonomy.json'));
    assert.equal(JSON.parse(await readFile(result.comparisonPath, 'utf8')).storage.mode, 'file-based');
    assert.deepEqual(JSON.parse(await readFile(result.failureTaxonomyPath, 'utf8')).observedCategories, []);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('reads the provider baseline render scale for matching browser screenshot pixels', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-render-scale-'));
  const metadataPath = path.join(workspace, 'metadata.json');

  try {
    await writeJson(metadataPath, {
      schemaVersion: 'source-adapters.figma-source.v0',
      figma: {
        fileKey: 'xtCIZiSXjSEFKIiWHYuckn',
        nodeId: '1:16010',
        sourceUrl: null,
        renderScale: 0.5,
      },
    });

    assert.equal(await readExperiment02BaselineRenderScale(metadataPath), 0.5);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('Experiment 02 workflow script reports placeholder evidence without touching Experiment 01 paths', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'experiment-02-script-'));
  const definitionPath = path.join(workspace, 'experiment.json');
  const evaluationPath = path.join(workspace, 'artifacts', 'generalization', 'evaluation.json');

  try {
    await writeJson(definitionPath, experiment02Definition());

    await assert.rejects(
      execFileAsync(
        process.execPath,
        ['--experimental-strip-types', './run-experiment-02-workflow.mjs'],
        {
          cwd: repoRoot,
          env: {
            ...process.env,
            EXPERIMENT_02_DEFINITION_PATH: definitionPath,
            EXPERIMENT_02_EVALUATION_PATH: evaluationPath,
            FIGMA_ACCESS_TOKEN: '',
          },
        }
      ),
      (error: { stdout?: string; code?: number }) => {
        assert.equal(error.code, 1);
        const output = JSON.parse(error.stdout ?? '{}');

        assert.equal(output.status, 'blocked');
        assert.equal(output.sourceMode, 'placeholder');
        assert.equal(output.evidencePaths.evaluationPath, evaluationPath);
        assert.ok(!JSON.stringify(output.evidencePaths).includes('experiment-01-cruip-simple-light'));

        return true;
      }
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('root package exposes the Experiment 02 workflow npm script', async () => {
  const packageJson = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8'));

  assert.equal(
    packageJson.scripts['workflow:experiment-02'],
    'node --experimental-strip-types ./run-experiment-02-workflow.mjs'
  );
});

test('Experiment 02 workflow exits from the persisted post-run acceptance result', async () => {
  const script = await readFile(path.join(repoRoot, 'run-experiment-02-workflow.mjs'), 'utf8');

  assert.match(script, /evaluation\.finalAcceptance !== 'eligible'/);
  assert.doesNotMatch(script, /status !== 'passed' \|\| finalAcceptance !== 'eligible'/);
});

test('Experiment 02 workflow writes file-based comparison and taxonomy artifacts', async () => {
  const script = await readFile(path.join(repoRoot, 'run-experiment-02-workflow.mjs'), 'utf8');

  assert.match(script, /writeExperiment02GeneralizationSummaries\(/);
  assert.match(script, /comparisonPath/);
  assert.match(script, /failureTaxonomyPath/);
  assert.doesNotMatch(script, /database|dashboard|fetch\([^)]*comparison/i);
});

test('repository Experiment 02 definition records the confirmed Landwind frame dimensions', async () => {
  const definition = JSON.parse(await readFile(
    path.join(repoRoot, 'examples/experiment-02-generalization-challenge/experiment.json'),
    'utf8'
  ));

  assert.deepEqual(definition.viewport, {
    width: 1440,
    height: 5344,
    status: 'confirmed',
  });
  assert.deepEqual(definition.responsiveViewports[0], {
    id: 'desktop',
    width: 1440,
    height: 5344,
    role: 'primary-visual-baseline',
  });
});

async function writeJson(filePath: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function experiment02Definition(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    schemaVersion: 'design-to-production.experiment-definition.v0',
    experimentId: 'experiment-02-generalization-challenge',
    requirementId: 'REQ-EXP02-GENERALIZATION',
    name: 'Experiment 02: Generalization Challenge',
    status: 'source-selection-required',
    acceptanceIntent: 'Challenge whether the Experiment 01 pipeline generalizes to a structurally different design without hand-tuned assumptions.',
    source: {
      sourceId: 'experiment-02-generalization-challenge',
      sourceKind: 'figma-api',
      sourceName: 'TBD dashboard or app-shell Figma design',
      figmaUrl: null,
      fileKey: null,
      nodeId: null,
      selectionStatus: 'placeholder',
      finalAcceptanceBlockedUntilRealSource: true,
    },
    paths: {
      experimentRoot: 'examples/experiment-02-generalization-challenge',
      artifactRoot: 'examples/experiment-02-generalization-challenge/artifacts',
      sourceRoot: 'examples/experiment-02-generalization-challenge/source',
      generatedProjectRoot: 'examples/experiment-02-generalization-challenge/generated/app',
    },
    viewport: {
      width: 1440,
      height: 1024,
      status: 'proposed-unconfirmed',
    },
    acceptanceGates: {
      requiresExperiment01BaselinePass: true,
      requiresFigmaApiSourceForFinalAcceptance: true,
      forbidFullPageScreenshotSubstitution: true,
      forbidHandEditedGeneratedBusinessCode: true,
      firstRunMayFailIfEvidenceIsActionable: true,
    },
    ...overrides,
  };
}

function landwindSource(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    sourceId: 'experiment-02-generalization-challenge',
    sourceKind: 'figma-api',
    sourceName: 'Landwind - Tailwind CSS Landing Page (Community)',
    figmaUrl: 'https://www.figma.com/design/xtCIZiSXjSEFKIiWHYuckn/Landwind?node-id=1-16010',
    fileKey: 'xtCIZiSXjSEFKIiWHYuckn',
    nodeId: '1:16010',
    selectionStatus: 'selected',
    finalAcceptanceBlockedUntilRealSource: false,
    referenceImplementationPolicy: 'validation-only',
    ...overrides,
  };
}

function landwindChallengeFocus(): Record<string, unknown> {
  return {
    primary: ['component-reuse', 'responsive-layout'],
    expectedReusableRegions: ['navigation', 'feature-groups', 'pricing', 'faq', 'footer'],
    forbiddenGenerationInputs: ['existing-landwind-html', 'full-page-screenshot'],
  };
}

function landwindResponsiveViewports(): Record<string, unknown>[] {
  return [
    { id: 'desktop', width: 1440, height: 1024, role: 'primary-visual-baseline' },
    { id: 'mobile', width: 390, height: 844, role: 'responsive-behavior' },
  ];
}

function passingResponsiveReport() {
  return createExperiment02ResponsiveReport({
    experimentId: 'experiment-02-generalization-challenge',
    generatedAt: '2026-08-27T10:30:38.001Z',
    targets: [
      {
        id: 'desktop',
        width: 1440,
        height: 5344,
        role: 'primary-visual-baseline',
        screenshotPath: '/workspace/artifacts/screenshots/home-workflow.png',
        renderStatus: 'captured',
        documentWidth: 1440,
        horizontalOverflow: false,
      },
      {
        id: 'mobile',
        width: 390,
        height: 844,
        role: 'responsive-behavior',
        screenshotPath: '/workspace/artifacts/screenshots/mobile-workflow.png',
        renderStatus: 'captured',
        documentWidth: 390,
        horizontalOverflow: false,
      },
    ],
  });
}

function experiment01Evaluation() {
  return {
    contract: {
      target: { changeId: 'experiment-01-cruip-simple-light' },
      state: { phase: 'polish-stop' },
      evidence: {
        source: { sourceMode: 'figma-api' },
        structure: { discoveredSections: 6, classifiedSections: 6, generatedSections: 6 },
        visual: { status: 'passed', mismatchRatio: 0.00924021008517702, maxMismatchRatio: 0.01 },
      },
    },
    gateEvaluation: {
      ownerPhase: 'polish-stop',
      decision: { action: 'stop-and-archive', reason: 'Accepted.' },
    },
  };
}

function experiment01DeliveryReport() {
  const report = landwindDeliveryReport(0.00924021008517702);
  return {
    ...report,
    changeId: 'experiment-01-cruip-simple-light',
    designIr: {
      ...report.designIr,
      sectionCount: 6,
      coverage: {
        ...report.designIr.coverage,
        sections: {
          discovered: 6,
          classified: 6,
          ambiguous: 0,
          sourceBackedNodeIds: [],
        },
      },
    },
    generatedProject: { ...report.generatedProject, generatedSectionCount: 6 },
  };
}

function readyExperiment02Evaluation() {
  return {
    experimentId: 'experiment-02-generalization-challenge',
    status: 'ready',
    sourceMode: 'figma-api',
    ownerPhase: 'polish-stop',
    ownerPackage: 'packages/delivery-runner',
    decision: { action: 'stop-and-archive', reason: 'Accepted.' },
    blockers: [],
    knownDifferences: [],
    recommendedNextStep: 'Run final validation and archive the active change.',
    mismatchRatio: 0.009114063539587491,
    evidencePaths: {},
  };
}

function readyLandwindDeliveryReport() {
  const report = landwindDeliveryReport(0.009114063539587491);
  return {
    ...report,
    visualReview: {
      ...report.visualReview,
      status: 'passed',
      knownDifferences: [],
      blockers: [],
    },
    summary: { readyForReview: true, blockers: [] },
  };
}

function landwindDeliveryReport(mismatchRatio: number) {
  return {
    schemaVersion: 'delivery-runner.report.v0',
    generatedAt: '2026-08-27T10:30:38.001Z',
    requirementId: 'REQ-EXP02-GENERALIZATION',
    changeId: 'experiment-02-generalization-challenge',
    sourceArtifact: {
      sourceId: 'experiment-02-generalization-challenge',
      sourceKind: 'figma-api',
      sourceMode: 'figma-api',
      originalPath: 'https://www.figma.com/design/xtCIZiSXjSEFKIiWHYuckn/Landwind?node-id=1-16010',
      rawPath: '/workspace/artifacts/source/figma-node-tree.json',
      nodeTreePath: '/workspace/artifacts/source/figma-node-tree.json',
      baselineImagePath: '/workspace/artifacts/source/figma-frame.png',
      metadataPath: '/workspace/artifacts/source/metadata.json',
      sha256: 'a'.repeat(64),
      baselineSha256: 'b'.repeat(64),
      capturedAt: '2026-08-27T10:30:38.001Z',
    },
    designIr: {
      path: '/workspace/artifacts/design-ir.json',
      schemaVersion: 'design-ir.v0',
      pageName: 'Landwind',
      sectionCount: 10,
      coverage: {
        sections: {
          discovered: 10,
          classified: 10,
          ambiguous: 0,
          sourceBackedNodeIds: Array.from({ length: 10 }, (_, index) => `1:${16010 + index}`),
        },
        text: {
          total: 114,
          mapped: 114,
          unmapped: 0,
          unmappedNodeIds: [],
        },
        assets: {
          candidates: 4,
          referenced: 4,
          exported: 4,
          failed: 0,
          deferred: 0,
        },
      },
    },
    generatedProject: {
      path: '/workspace/generated/app',
      framework: 'nextjs',
      buildCommand: 'npm run build',
      generatedSectionCount: 10,
      assetCount: 4,
      brokenAssetRequestCount: 0,
    },
    environmentReport: {
      path: '/workspace/artifacts/environment-report.json',
      installCommand: 'npm install',
      buildCommand: 'npm run build',
      runCommand: 'npm run dev',
      browserEngine: 'chromium',
    },
    buildEvidence: {
      command: 'npm run build',
      status: 'passed',
      logPath: '/workspace/artifacts/build.log',
    },
    browserEvidence: {
      status: 'passed',
      url: 'http://127.0.0.1:3202/',
      engine: 'chromium',
      screenshotStatus: 'captured',
      screenshotPath: '/workspace/artifacts/screenshots/home-workflow.png',
    },
    visualReview: {
      status: 'needs-review',
      baselinePath: '/workspace/artifacts/source/figma-frame.png',
      screenshotPath: '/workspace/artifacts/screenshots/home-workflow.png',
      diffPath: '/workspace/artifacts/diff/home-workflow.png',
      mismatchPixels: 204411,
      mismatchRatio,
      maxMismatchRatio: 0.01,
      knownDifferences: ['Visual mismatch exceeds the automated acceptance threshold.'],
      manualFollowUps: [],
      blockers: ['Visual mismatch exceeds the automated acceptance threshold.'],
      reviewGate: false,
    },
    generationQuality: {
      sourceMode: 'figma-api',
      designIrSectionCount: 10,
      generatedSectionCount: 10,
      assetCount: 4,
      brokenAssetRequestCount: 0,
      mismatchRatio,
      coverage: null,
      knownDifferences: [],
      blockers: [],
      reviewGate: false,
    },
    deploymentHandoff: {
      path: '/workspace/artifacts/deploy-dry-run.json',
      provider: 'self-hosted-preview',
      mode: 'dry-run',
      artifactPath: '/workspace/generated/app',
      expectedUrl: 'http://127.0.0.1:3202/',
    },
    deliveryEndpoint: {
      kind: 'accessible-preview-url',
      url: 'http://127.0.0.1:3202/',
    },
    summary: {
      readyForReview: false,
      blockers: ['Visual mismatch exceeds the automated acceptance threshold.'],
    },
  };
}
