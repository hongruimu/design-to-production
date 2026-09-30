import assert from 'node:assert/strict';
import test from 'node:test';

import {
  createFigmaProviderDepthConsumptionRecord,
  summarizeFigmaProviderDepthEvidence,
} from '../src/figma-provider-depth-evidence.ts';

test('summarizes component definition and direct node depth evidence', () => {
  const summary = summarizeFigmaProviderDepthEvidence({
    componentDefinitionNodeIds: ['10:1'],
    componentDefinitionResponse: {
      nodes: {
        '10:1': {
          document: {
            id: '10:1',
            name: 'Top navigation component',
            type: 'COMPONENT',
            children: [
              { id: '10:2', name: 'Logo', type: 'TEXT', characters: 'Synkra' },
              { id: '10:3', name: 'Button', type: 'INSTANCE', componentId: 'button-component' },
            ],
          },
        },
      },
    },
    directNodeIds: ['20:1'],
    directNodeResponse: {
      nodes: {
        '20:1': {
          document: {
            id: '20:1',
            name: 'Hero Section',
            type: 'FRAME',
            children: [
              { id: '20:2', name: 'Heading', type: 'TEXT', characters: 'Build faster' },
            ],
          },
        },
      },
    },
  });

  assert.equal(summary.status, 'recovered');
  assert.equal(summary.componentDefinitions.recovered, 1);
  assert.equal(summary.directNodes.recovered, 1);
  assert.equal(summary.totals.textDescendantCount, 2);
  assert.equal(summary.blockers.length, 0);
});

test('classifies provider access errors without fabricating source evidence', () => {
  const summary = summarizeFigmaProviderDepthEvidence({
    componentDefinitionNodeIds: ['10:1'],
    componentDefinitionResponse: { status: 403, err: 'Invalid token' },
  });

  assert.equal(summary.status, 'blocked');
  assert.equal(summary.componentDefinitions.blocked, 1);
  assert.equal(summary.blockers[0]?.status, 'provider-access-required');
  assert.match(summary.blockers[0]?.blockerReason ?? '', /Invalid token/);
});

test('classifies missing documents as component definition unavailable', () => {
  const summary = summarizeFigmaProviderDepthEvidence({
    componentDefinitionNodeIds: ['10:1'],
    componentDefinitionResponse: { nodes: {} },
  });

  assert.equal(summary.status, 'blocked');
  assert.equal(summary.blockers[0]?.status, 'component-definition-unavailable');
});

test('normalizes archived provider-depth summaries into secret-safe consumption evidence', () => {
  const record = createFigmaProviderDepthConsumptionRecord({
    fileKey: 'figma-file-key',
    sourceMode: 'figma-api',
    capturedAt: '2026-09-29T06:41:41.260Z',
    artifactProvenance: {
      kind: 'archived-summary',
      summaryPath: '.planning/phases/recover-exp03-provider-component-definition-depth-evidence/provider-depth-summary.json',
      rawInputLocators: {
        componentDefinitions: '/tmp/exp03-component-definitions.json',
        directSectionDepth: '/tmp/exp03-direct-section-depth.json',
      },
    },
    familyByNodeId: { '14829:2998': 'hero' },
    summary: {
      schemaVersion: 'recover-exp03-provider-component-definition-depth-evidence.summary.v0',
      sourceSummary: {
        schemaVersion: 'source-adapters.figma-provider-depth-evidence.v0',
        status: 'recovered',
        componentDefinitions: { requested: 0, recovered: 0, blocked: 0, nodes: [] },
        directNodes: {
          requested: 1,
          recovered: 1,
          blocked: 0,
          nodes: [{
            nodeId: '14829:2998',
            name: 'Hero Section',
            type: 'FRAME',
            recoveryMethod: 'direct-node-refresh',
            status: 'recovered',
            directChildCount: 4,
            descendantCount: 52,
            textDescendantCount: 12,
            instanceDescendantCount: 5,
            componentDescendantCount: 5,
            componentPropertyCount: 0,
            componentPropertyTextCount: 0,
            imageFillCount: 1,
          }],
        },
        totals: { requested: 1, recovered: 1, blocked: 0, textDescendantCount: 12, descendantCount: 52 },
        blockers: [],
      },
      rawInputs: {
        componentDefinitions: '/tmp/exp03-component-definitions.json',
        directSectionDepth: '/tmp/exp03-direct-section-depth.json',
      },
    },
  });

  assert.equal(record.status, 'available');
  assert.equal(record.evidence.length, 1);
  assert.deepEqual(record.evidence[0], {
    fileKey: 'figma-file-key',
    requestedNodeId: '14829:2998',
    recoveredNodeId: '14829:2998',
    family: 'hero',
    recoveryMethod: 'direct-node-refresh',
    sourceMode: 'figma-api',
    capturedAt: '2026-09-29T06:41:41.260Z',
    artifactProvenance: 'archived-summary',
    rawInputLocator: '/tmp/exp03-direct-section-depth.json',
    status: 'recovered',
    directChildCount: 4,
    descendantCount: 52,
    textDescendantCount: 12,
    instanceDescendantCount: 5,
    componentDescendantCount: 5,
    componentPropertyTextCount: 0,
    imageFillCount: 1,
  });
  assert.deepEqual(record.blockers, []);
  assert.doesNotMatch(JSON.stringify(record), /FIGMA_ACCESS_TOKEN|secret-token/);
});

test('records provider-depth blockers with secret-safe user-run commands', () => {
  const missing = createFigmaProviderDepthConsumptionRecord({
    fileKey: 'figma-file-key',
    sourceMode: 'figma-api',
    capturedAt: '2026-09-29T06:41:41.260Z',
    summary: undefined,
    artifactProvenance: { kind: 'user-supplied-provider-artifacts' },
  });

  assert.equal(missing.status, 'blocked');
  assert.equal(missing.blockers[0]?.reason, 'provider-depth-artifact-missing');
  assert.match(missing.blockers[0]?.userRunCommand ?? '', /read -s FIGMA_ACCESS_TOKEN/);
  assert.doesNotMatch(missing.blockers[0]?.userRunCommand ?? '', /[A-Za-z0-9_-]{32,}/);

  const inaccessible = createFigmaProviderDepthConsumptionRecord({
    fileKey: 'figma-file-key',
    sourceMode: 'figma-api',
    capturedAt: '2026-09-29T06:41:41.260Z',
    artifactProvenance: { kind: 'user-supplied-provider-artifacts' },
    summary: summarizeFigmaProviderDepthEvidence({
      directNodeIds: ['14829:2998'],
      directNodeResponse: { status: 403, err: 'Invalid token' },
    }),
  });

  assert.equal(inaccessible.status, 'blocked');
  assert.equal(inaccessible.blockers[0]?.reason, 'provider-access-required');
  assert.doesNotMatch(JSON.stringify(inaccessible), /Invalid token.*[A-Za-z0-9_-]{32,}/);
});
