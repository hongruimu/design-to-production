import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  createExperimentProviderRefreshPreparationOutput,
  prepareExperimentProviderRefresh,
} from '../src/experiment-provider-refresh.ts';
import {
  runExperimentProviderRefreshWorkflow,
} from '../src/experiment-provider-refresh-workflow.ts';
import type { LocalDeliveryWorkflowInput } from '../src/index.ts';

test('requires a runtime token before preparing provider-refresh candidate paths', () => {
  assert.throws(
    () => prepareExperimentProviderRefresh({
      workspaceRoot: '/workspace',
      experimentId: 'experiment-01-cruip-simple-light',
      accessToken: '   ',
      runId: 'provider-run',
    }),
    /FIGMA_ACCESS_TOKEN is required before provider access/i
  );
});

test('prepares an isolated non-accepting provider-refresh operation without retaining the token', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'provider-refresh-'));
  const runId = 'provider-run';
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', runId);

  try {
    const prepared = prepareExperimentProviderRefresh({
      workspaceRoot,
      experimentId: 'experiment-02-generalization-challenge',
      accessToken: 'figd_runtime_only_secret',
      runId,
      candidateRoot,
    });
    const output = createExperimentProviderRefreshPreparationOutput(prepared);

    assert.deepEqual(prepared.operation, {
      mode: 'provider-refresh',
      providerAccess: 'required',
      sourceExecution: 'provider-refresh',
      sourceProvenance: 'provider-backed-pending',
      acceptedEvidenceWrites: false,
      automaticAcceptance: false,
    });
    assert.equal(prepared.candidateRoot, candidateRoot);
    assert.equal(prepared.artifactRoot, path.join(candidateRoot, 'artifacts'));
    assert.equal(prepared.generatedProjectRoot, path.join(candidateRoot, 'generated', 'app'));
    assert.equal(JSON.stringify(prepared).includes('figd_runtime_only_secret'), false);
    assert.equal(JSON.stringify(output).includes('figd_runtime_only_secret'), false);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('runs provider refresh only with figma-api input isolated under the candidate root', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'provider-refresh-workflow-'));
  const runId = 'provider-run';
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', runId);

  try {
    const prepared = prepareExperimentProviderRefresh({
      workspaceRoot,
      experimentId: 'experiment-01-cruip-simple-light',
      accessToken: 'figd_runtime_only_secret',
      runId,
      candidateRoot,
    });
    const workflowInput = createWorkflowInput(prepared, 'figd_runtime_only_secret');
    let executed = false;

    const result = await runExperimentProviderRefreshWorkflow({
      prepared,
      workflowInput,
      execute: async () => {
        executed = true;
        return { status: 'passed' as const };
      },
    });

    assert.equal(executed, true);
    assert.equal(result.status, 'passed');
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

test('rejects provider-refresh output escapes before provider execution', async () => {
  const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'provider-refresh-workflow-'));
  const runId = 'provider-run';
  const candidateRoot = path.join(workspaceRoot, 'artifacts', 'candidates', runId);

  try {
    const prepared = prepareExperimentProviderRefresh({
      workspaceRoot,
      experimentId: 'experiment-01-cruip-simple-light',
      accessToken: 'figd_runtime_only_secret',
      runId,
      candidateRoot,
    });
    const workflowInput = createWorkflowInput(prepared, 'figd_runtime_only_secret');
    workflowInput.deliveryReportPath = path.join(workspaceRoot, 'accepted', 'delivery-report.json');
    let executed = false;

    await assert.rejects(
      runExperimentProviderRefreshWorkflow({
        prepared,
        workflowInput,
        execute: async () => {
          executed = true;
          return { status: 'passed' as const };
        },
      }),
      /delivery report path must be inside candidate root/i
    );
    assert.equal(executed, false);
  } finally {
    await rm(workspaceRoot, { recursive: true, force: true });
  }
});

function createWorkflowInput(
  prepared: ReturnType<typeof prepareExperimentProviderRefresh>,
  accessToken: string
): LocalDeliveryWorkflowInput {
  return {
    requirementId: 'REQ-PROVIDER-REFRESH-TEST',
    changeId: prepared.experimentId,
    runId: prepared.runId,
    artifactRoot: prepared.artifactRoot,
    source: {
      mode: 'figma-api',
      sourceId: prepared.experimentId,
      fileKey: 'file-key',
      nodeId: '1:1',
      accessToken,
    },
    design: {
      outputPath: path.join(prepared.artifactRoot, 'design-ir.json'),
      page: { id: 'page', name: 'Page', width: 1440, height: 900 },
      sections: [],
      tokens: { colors: {}, typography: {}, spacing: {}, radii: {} },
    },
    project: {
      name: prepared.experimentId,
      outputDirectory: prepared.generatedProjectRoot,
    },
    environment: {
      reportPath: path.join(prepared.artifactRoot, 'environment-report.json'),
      previewUrl: 'http://127.0.0.1:3999/',
    },
    verification: {
      routePath: '/',
      screenshotPath: path.join(prepared.artifactRoot, 'screenshots', 'home.png'),
      diffPath: path.join(prepared.artifactRoot, 'diff', 'home.png'),
      reportPath: path.join(prepared.artifactRoot, 'verification-report.json'),
    },
    deployment: {
      provider: 'self-hosted-preview',
      expectedUrl: 'http://127.0.0.1:3999/',
      manifestPath: path.join(prepared.artifactRoot, 'deploy-dry-run.json'),
    },
    deliveryReportPath: path.join(prepared.artifactRoot, 'delivery-report.json'),
  };
}
