import assert from 'node:assert/strict';
import test from 'node:test';

import {
  classifySemanticSection,
  classifySemanticAsset,
  type SemanticSectionFacts,
} from '../src/index.ts';

test('classifies source-backed semantic section facts with provenance and ambiguity', () => {
  const facts = classifySemanticSection({
    id: 'hero-section',
    name: 'Hero — Synkra orchestration',
    kind: 'hero',
    layout: {
      intent: 'centered-stack',
      direction: 'vertical',
      alignment: 'center',
      gap: 24,
      ambiguities: ['secondary proof strip grouping requires downstream confirmation'],
    },
    text: [
      { id: 'eyebrow', text: 'Synkra AI v6 is live', role: 'caption', tokenRefs: [] },
      { id: 'headline', text: 'Deploy design systems without drift', role: 'heading', tokenRefs: [] },
      { id: 'body', text: 'Turn source-backed design facts into production-ready UI evidence.', role: 'body', tokenRefs: [] },
    ],
    buttons: [
      { id: 'primary-action', label: 'Start Free Trial', variant: 'primary' },
      { id: 'secondary-action', label: 'Learn More', variant: 'secondary' },
    ],
    images: [{ id: 'preview-image', alt: 'Generated website preview', sourceRef: 'figma://image/preview' }],
    nestedContent: [{
      id: 'integration-a',
      kind: 'text',
      role: 'label',
      text: 'GitHub',
      relativeBounds: { x: 0, y: 0, width: 80, height: 24 },
      provenance: { sourceNodeId: 'integration-a', source: 'figma-node-tree', extraction: 'component-property' },
    }],
    visualRegionFallbacks: [],
    assets: [{
      id: 'preview-asset',
      name: 'Product preview export',
      kind: 'node-export',
      sourceRef: 'figma://node/preview',
      nodeId: 'preview-node',
      status: 'available',
      renderRole: 'semantic-section-export',
    }],
    sourceNode: {
      id: 'hero-section',
      name: 'Hero — Synkra orchestration',
      type: 'FRAME',
    },
  });

  assert.equal(facts.status, 'source-backed');
  assert.equal(facts.sectionRole, 'hero');
  assert.equal(facts.provenance.sourceNodeId, 'hero-section');
  assert.equal(facts.confidence, 'high');
  assert.deepEqual(facts.actionLabels, ['Start Free Trial', 'Learn More']);
  assert.deepEqual(facts.textHierarchy.map((item) => item.role), ['eyebrow', 'heading', 'body']);
  assert.ok(facts.components.some((component) => component.kind === 'primary-action'));
  assert.ok(facts.components.some((component) => component.kind === 'asset'));
  assert.deepEqual(facts.repeatGroups, [{ kind: 'list-group', itemIds: ['integration-a'], evidence: 'nested content candidates' }]);
  assert.deepEqual(facts.assetClassifications.map((asset) => asset.kind), ['design-asset']);
  assert.deepEqual(facts.ambiguities, ['secondary proof strip grouping requires downstream confirmation']);
  assert.deepEqual(facts.unclassified, []);
});

test('preserves fallback-backed sections as degraded and unclassified', () => {
  const facts = classifySemanticSection({
    id: 'unknown-region',
    name: 'Decorative overlapping glow cluster',
    kind: 'ambiguous',
    layout: {
      intent: 'ambiguous',
      ambiguities: ['Could not classify section from source node.'],
    },
    text: [],
    images: [],
    buttons: [],
    nestedContent: [],
    visualRegionFallbacks: [{
      id: 'unknown-region-visual-region-fallback',
      kind: 'visual-region-fallback',
      sourceNodeId: 'unknown-region',
      bounds: { x: 0, y: 0, width: 300, height: 240 },
      assetPath: 'artifacts/source/renders/page.png',
      confidence: 'source-backed-page-crop',
      fallbackReason: 'source-semantics-missing',
      semanticStatus: 'degraded-visual-fallback',
      unclassified: ['internal component semantics unavailable'],
      canvas: { width: 1440, height: 2400 },
    }],
    assets: [],
    sourceNode: { id: 'unknown-region', name: 'Decorative overlapping glow cluster', type: 'GROUP' },
  });

  assert.equal(facts.status, 'degraded-visual-fallback');
  assert.equal(facts.sectionRole, 'unclassified');
  assert.equal(facts.confidence, 'low');
  assert.deepEqual(facts.unclassified, [{
    nodeId: 'unknown-region',
    reason: 'source-semantics-missing: internal component semantics unavailable',
    severity: 'blocks-semantic-coverage',
  }]);
  assert.equal(facts.components.length, 0);
});

test('classifies assets separately from raster fallback evidence', () => {
  assert.deepEqual(classifySemanticAsset({
    id: 'icon',
    name: 'Arrow icon',
    kind: 'svg',
    sourceRef: 'figma://node/icon',
    format: 'svg',
    status: 'available',
  }), {
    assetId: 'icon',
    kind: 'icon-or-vector-export',
    sourceRef: 'figma://node/icon',
    provenance: { sourceNodeId: undefined, extraction: 'asset-reference' },
  });

  assert.deepEqual(classifySemanticAsset({
    id: 'fallback',
    name: 'Hero region crop',
    kind: 'node-export',
    sourceRef: 'figma://node/hero',
    renderRole: 'visual-region',
    status: 'available',
  }), {
    assetId: 'fallback',
    kind: 'visual-region-fallback',
    sourceRef: 'figma://node/hero',
    provenance: { sourceNodeId: undefined, extraction: 'asset-reference' },
  });
});

test('keeps semantic facts optional for legacy section callers', () => {
  const legacySection: Partial<SemanticSectionFacts> = {};

  assert.equal(legacySection.status, undefined);
});
