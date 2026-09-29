import assert from 'node:assert/strict';
import test from 'node:test';

import { summarizeFigmaProviderDepthEvidence } from '../src/figma-provider-depth-evidence.ts';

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
