import assert from 'node:assert/strict';
import test from 'node:test';

import {
  classifySemanticSection,
  summarizeSemanticCoverage,
} from '../src/index.ts';

test('summarizes semantic gate metrics and preserves fallback budget failure state', () => {
  const sourceBackedFacts = classifySemanticSection({
    id: 'hero-section',
    name: 'Hero',
    kind: 'hero',
    text: [{ id: 'headline', text: 'Build faster', role: 'heading' }],
    buttons: [{ id: 'primary-action', label: 'Start', variant: 'primary' }],
    assets: [{ id: 'hero-asset', kind: 'node-export', sourceRef: 'figma://node/hero-asset', renderRole: 'semantic-section-export' }],
    sourceNode: { id: 'hero-section', name: 'Hero', type: 'FRAME' },
  });
  const fallbackFacts = classifySemanticSection({
    id: 'decorative-region',
    name: 'Decorative region',
    kind: 'ambiguous',
    visualRegionFallbacks: [{
      id: 'decorative-region-visual-region-fallback',
      sourceNodeId: 'decorative-region',
      fallbackReason: 'source-semantics-missing',
      unclassified: ['internal component semantics unavailable'],
    }],
    sourceNode: { id: 'decorative-region', name: 'Decorative region', type: 'GROUP' },
  });

  const summary = summarizeSemanticCoverage([
    {
      id: 'hero-section',
      text: [{ id: 'headline' }],
      buttons: [{ id: 'primary-action' }],
      assets: [{ id: 'hero-asset' }],
      semantic: sourceBackedFacts,
    },
    {
      id: 'decorative-region',
      visualRegionFallbacks: [{ id: 'decorative-region-visual-region-fallback' }],
      semantic: fallbackFacts,
    },
    { id: 'missing-semantic-section', text: [{ id: 'missing-text' }] },
  ]);

  assert.deepEqual(summary.sections, {
    total: 3,
    sourceBacked: 1,
    degraded: 1,
    unclassified: 1,
    coverageRatio: 0.3333,
  });
  assert.deepEqual(summary.textDomReadiness, { ready: 1, total: 2, coverageRatio: 0.5 });
  assert.deepEqual(summary.componentRecognition, { recognized: 3, total: 4, coverageRatio: 0.75 });
  assert.equal(summary.assets.designAssets, 1);
  assert.equal(summary.assets.visualRegionFallbacks, 1);
  assert.equal(summary.fallbackBudget.status, 'budget-not-established');
  assert.equal(summary.fallbackBudget.ratio, 0.3333);
  assert.deepEqual(summary.unclassified.map((finding) => finding.nodeId), [
    'decorative-region',
    'missing-semantic-section',
  ]);
});

test('counts source-backed fallback text and action facts without promoting section coverage', () => {
  const fallbackFacts = classifySemanticSection({
    id: 'announcement-section',
    name: 'Announcement Bar',
    kind: 'cta',
    nestedContent: [
      {
        id: 'announcement-copy',
        kind: 'text',
        text: 'Synkra AI v6 is live',
        role: 'body',
        provenance: {
          sourceNodeId: 'announcement-copy',
          sourceNodeType: 'TEXT',
          extractionStrategy: 'component-property-text',
        },
        confidence: 'medium',
      },
      {
        id: 'announcement-action',
        kind: 'button-like',
        text: 'Learn more',
        role: 'label',
        provenance: {
          sourceNodeId: 'announcement-action',
          sourceNodeType: 'INSTANCE',
          extractionStrategy: 'component-property-text',
        },
        confidence: 'medium',
      },
    ],
    visualRegionFallbacks: [{
      id: 'announcement-section-visual-region-fallback',
      sourceNodeId: 'announcement-section',
      fallbackReason: 'source-semantics-missing',
      unclassified: ['internal component semantics unavailable'],
    }],
    sourceNode: { id: 'announcement-section', name: 'Announcement Bar', type: 'INSTANCE' },
  });

  const summary = summarizeSemanticCoverage([{
    id: 'announcement-section',
    nestedContent: [
      { id: 'announcement-copy', kind: 'text' },
      { id: 'announcement-action', kind: 'button-like' },
    ],
    visualRegionFallbacks: [{ id: 'announcement-section-visual-region-fallback' }],
    semantic: fallbackFacts,
  }]);

  assert.equal(summary.sections.sourceBacked, 0);
  assert.equal(summary.sections.degraded, 1);
  assert.deepEqual(summary.textDomReadiness, { ready: 2, total: 2, coverageRatio: 1 });
  assert.deepEqual(summary.componentRecognition, { recognized: 2, total: 2, coverageRatio: 1 });
  assert.deepEqual(summary.unclassified, [{
    nodeId: 'announcement-section',
    reason: 'source-semantics-missing: internal component semantics unavailable',
    severity: 'degraded-evidence',
  }]);
});

test('keeps semantic coverage ratios bounded when extracted facts exceed source candidates', () => {
  const summary = summarizeSemanticCoverage([{
    id: 'fallback-backed-section',
    nestedContent: [{ id: 'source-candidate' }],
    visualRegionFallbacks: [{ id: 'fallback-backed-section-visual-region-fallback' }],
    semantic: {
      status: 'degraded-visual-fallback',
      sectionRole: 'cta',
      components: [
        { id: 'group', kind: 'nested-content' },
        { id: 'headline', kind: 'heading' },
        { id: 'action', kind: 'primary-action' },
      ],
      textHierarchy: [
        { nodeId: 'headline', text: 'Build faster', role: 'heading' },
        { nodeId: 'action', text: 'Get started', role: 'label' },
      ],
      actionLabels: ['Get started'],
      assetClassifications: [],
      repeatGroups: [],
      layoutIntent: 'centered-stack',
      provenance: { sourceNodeId: 'fallback-backed-section', extraction: 'internal-component-semantics' },
      confidence: 'medium',
      ambiguities: [],
      unclassified: [],
    },
  }]);

  assert.deepEqual(summary.textDomReadiness, { ready: 2, total: 2, coverageRatio: 1 });
  assert.deepEqual(summary.componentRecognition, { recognized: 3, total: 3, coverageRatio: 1 });
});
