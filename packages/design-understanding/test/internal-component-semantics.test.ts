import assert from 'node:assert/strict';
import test from 'node:test';

import {
  extractInternalComponentSemantics,
} from '../src/internal-component-semantics.ts';

const fallback = {
  id: 'hero-visual-region-fallback',
  sourceNodeId: 'hero-section',
  fallbackReason: 'source-semantics-missing',
  unclassified: ['internal component semantics unavailable'],
};

test('extracts source-backed internal component facts from fallback-backed section children', () => {
  const facts = extractInternalComponentSemantics({
    id: 'hero-section',
    name: 'Hero Section',
    kind: 'hero',
    layout: { intent: 'centered-stack' },
    visualRegionFallbacks: [fallback],
    sourceNode: {
      id: 'hero-section',
      name: 'Hero Section',
      type: 'FRAME',
      bounds: { x: 0, y: 100, width: 1280, height: 640 },
      children: [
        {
          id: 'hero-copy',
          name: 'Hero Copy',
          type: 'FRAME',
          absoluteBoundingBox: { x: 160, y: 180, width: 520, height: 240 },
          layoutMode: 'VERTICAL',
          children: [
            {
              id: 'hero-heading',
              name: 'Heading',
              type: 'TEXT',
              characters: 'Automate your workflow',
              absoluteBoundingBox: { x: 160, y: 180, width: 520, height: 96 },
            },
            {
              id: 'hero-body',
              name: 'Body',
              type: 'TEXT',
              characters: 'Connect every team with source-backed automation.',
              absoluteBoundingBox: { x: 160, y: 292, width: 500, height: 64 },
            },
          ],
        },
        {
          id: 'primary-action',
          name: 'Button / Primary',
          type: 'INSTANCE',
          absoluteBoundingBox: { x: 160, y: 396, width: 144, height: 48 },
          componentProperties: {
            'Label#1': { type: 'TEXT', value: 'Get started' },
          },
        },
        {
          id: 'hero-illustration',
          name: 'Dashboard Illustration',
          type: 'INSTANCE',
          absoluteBoundingBox: { x: 760, y: 160, width: 360, height: 320 },
          fills: [{ type: 'IMAGE', imageRef: 'dashboard-ref' }],
        },
      ],
    },
  });

  assert.equal(facts.components.length, 4);
  assert.deepEqual(facts.components.map((component) => component.kind), [
    'nested-content',
    'heading',
    'body-copy',
    'primary-action',
  ]);
  assert.deepEqual(facts.textHierarchy.map((fact) => [fact.nodeId, fact.role, fact.text]), [
    ['hero-heading', 'heading', 'Automate your workflow'],
    ['hero-body', 'body', 'Connect every team with source-backed automation.'],
    ['primary-action', 'label', 'Get started'],
  ]);
  assert.equal(facts.assetClassifications.length, 1);
  assert.equal(facts.assetClassifications[0]?.kind, 'design-asset');
  assert.equal(facts.layoutIntent, 'centered-stack');
  assert.equal(facts.unclassified.length, 0);
  assert.equal(facts.components[0]?.provenance?.extraction, 'internal-component-semantics');
});

test('preserves unclassified findings when fallback section lacks source child evidence', () => {
  const facts = extractInternalComponentSemantics({
    id: 'empty-section',
    name: 'Decorative Frame',
    kind: 'ambiguous',
    layout: { intent: 'ambiguous' },
    visualRegionFallbacks: [fallback],
    sourceNode: {
      id: 'empty-section',
      name: 'Decorative Frame',
      type: 'FRAME',
      children: [
        { id: 'shape', name: 'Blur', type: 'RECTANGLE' },
      ],
    },
  });

  assert.equal(facts.components.length, 0);
  assert.equal(facts.textHierarchy.length, 0);
  assert.deepEqual(facts.unclassified, [{
    nodeId: 'empty-section',
    reason: 'source-semantics-missing: internal component semantics unavailable',
    severity: 'degraded-evidence',
  }]);
});

test('does not require benchmark-specific identifiers to classify internal components', () => {
  const facts = extractInternalComponentSemantics({
    id: 'generic-section',
    name: 'Promo Block',
    kind: 'cta',
    visualRegionFallbacks: [fallback],
    sourceNode: {
      id: 'generic-section',
      name: 'Promo Block',
      type: 'FRAME',
      children: [
        {
          id: 'generic-button',
          name: 'Action',
          type: 'INSTANCE',
          componentProperties: {
            Copy: { type: 'TEXT', value: 'Learn more' },
          },
        },
      ],
    },
  });

  assert.equal(facts.components[0]?.kind, 'secondary-action');
  assert.equal(facts.actionLabels[0], 'Learn more');
  assert.equal(facts.provenance.sourceNodeId, 'generic-section');
});
