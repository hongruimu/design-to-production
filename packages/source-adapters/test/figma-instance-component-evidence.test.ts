import assert from 'node:assert/strict';
import test from 'node:test';

import { summarizeFigmaInstanceComponentSourceEvidence } from '../src/figma-instance-component-evidence.ts';

test('summarizes provider-backed instance/component source evidence and blockers', () => {
  const summary = summarizeFigmaInstanceComponentSourceEvidence({
    nodes: {
      '1:1': {
        document: {
          id: '1:1',
          name: 'Landing',
          type: 'FRAME',
          children: [
            {
              id: '1:2',
              name: 'Top navigation',
              type: 'INSTANCE',
              componentId: 'component-nav',
              children: [
                { id: '1:3', name: 'Logo', type: 'TEXT', characters: 'Synkra' },
              ],
            },
            {
              id: '1:4',
              name: 'CTA Button',
              type: 'INSTANCE',
              componentId: 'component-button',
              componentProperties: {
                Label: { type: 'TEXT', value: 'Get started' },
              },
            },
            {
              id: '1:5',
              name: 'Hero Section',
              type: 'FRAME',
            },
          ],
        },
      },
    },
  }, { includeNodeIds: ['1:2', '1:4', '1:5'] });

  assert.equal(summary.rootNodeCount, 1);
  assert.equal(summary.inspectedNodeCount, 3);
  assert.equal(summary.sourceBackedNodeCount, 1);
  assert.equal(summary.componentPropertyBackedNodeCount, 1);
  assert.equal(summary.emptyContainerNodeCount, 1);
  assert.equal(summary.componentReferenceCount, 2);
  assert.deepEqual(summary.nodes.map((node) => [node.nodeId, node.status]), [
    ['1:2', 'source-backed'],
    ['1:4', 'component-property-backed'],
    ['1:5', 'empty-container'],
  ]);
  assert.match(summary.blockedNodes[0]?.blockerReason ?? '', /empty container/i);
});
