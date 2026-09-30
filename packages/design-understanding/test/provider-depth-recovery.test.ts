import assert from 'node:assert/strict';
import test from 'node:test';

import {
  summarizeProviderDepthRecoveryCoverage,
  summarizeProviderDepthSourceConsumption,
} from '../src/provider-depth-recovery.ts';

test('summarizes provider depth recovery by semantic family', () => {
  const coverage = summarizeProviderDepthRecoveryCoverage([
    {
      nodeId: 'hero',
      name: 'Hero Section',
      type: 'FRAME',
      status: 'recovered',
      textDescendantCount: 8,
    },
    {
      nodeId: 'footer',
      name: 'Footer',
      type: 'COMPONENT',
      status: 'provider-response-omitted-children',
      blockerReason: 'Provider returned no children.',
    },
    {
      nodeId: 'cta',
      name: 'CTA Section',
      type: 'FRAME',
      status: 'component-definition-unavailable',
    },
  ]);

  assert.equal(coverage.total, 3);
  assert.equal(coverage.recovered, 1);
  assert.equal(coverage.providerBlocked, 1);
  assert.equal(coverage.stillUnavailable, 1);
  assert.equal(coverage.families.find((family) => family.family === 'hero')?.recovered, 1);
  assert.equal(coverage.families.find((family) => family.family === 'footer')?.providerBlocked, 1);
  assert.equal(coverage.families.find((family) => family.family === 'cta')?.stillUnavailable, 1);
});

test('summarizes provider-depth source-consumption metrics and family readiness', () => {
  const summary = summarizeProviderDepthSourceConsumption({
    baseline: {
      totalSections: 110,
      sourceBackedSections: 7,
      fallbackBackedSections: 103,
      textDomReady: 14,
      componentRecognized: 28,
      actionFacts: 14,
      assetClassifications: 0,
      providerBlockedFindings: 21,
      stillUnavailableFindings: 54,
      unsupportedFindings: 0,
      unrecoverableFindings: 0,
      unclassifiedFindings: 0,
    },
    providerDepthEvidence: [{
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
    }],
    blockers: [],
  });

  assert.equal(summary.decision.outcome, 'go-generator-slice');
  assert.equal(summary.after.providerDepthBackedSections, 1);
  assert.equal(summary.after.sourceBackedSections, 8);
  assert.equal(summary.after.fallbackBackedSections, 102);
  assert.equal(summary.after.recoveredDescendants, 52);
  assert.equal(summary.after.textDescendants, 12);
  assert.equal(summary.after.textDomReady, 26);
  assert.equal(summary.after.componentRecognized, 33);
  assert.equal(summary.after.actionFacts, 15);
  assert.equal(summary.after.assetClassifications, 1);
  assert.equal(summary.familyReadiness.find((family) => family.family === 'hero')?.status, 'ready');
  assert.equal(summary.familyReadiness.find((family) => family.family === 'hero')?.boundedSliceCandidate, 'hero');
});

test('keeps visual fallback evidence separate from provider-depth source backing', () => {
  const summary = summarizeProviderDepthSourceConsumption({
    baseline: {
      totalSections: 2,
      sourceBackedSections: 0,
      fallbackBackedSections: 2,
      textDomReady: 0,
      componentRecognized: 0,
      actionFacts: 0,
      assetClassifications: 0,
      providerBlockedFindings: 0,
      stillUnavailableFindings: 2,
      unsupportedFindings: 0,
      unrecoverableFindings: 0,
      unclassifiedFindings: 0,
    },
    providerDepthEvidence: [{
      fileKey: 'figma-file-key',
      requestedNodeId: 'visual-region-fallback',
      recoveredNodeId: 'visual-region-fallback',
      family: 'hero',
      recoveryMethod: 'visual-region-fallback',
      sourceMode: 'manual-fallback',
      capturedAt: '2026-09-29T06:41:41.260Z',
      artifactProvenance: 'screenshot',
      rawInputLocator: 'examples/experiment-03-synkra/artifacts/screenshots/hero.png',
      status: 'recovered',
      directChildCount: 1,
      descendantCount: 20,
      textDescendantCount: 10,
      instanceDescendantCount: 0,
      componentDescendantCount: 0,
      componentPropertyTextCount: 0,
      imageFillCount: 0,
    }],
    blockers: [],
  });

  assert.equal(summary.after.providerDepthBackedSections, 0);
  assert.equal(summary.after.sourceBackedSections, 0);
  assert.equal(summary.after.fallbackBackedSections, 2);
  assert.equal(summary.decision.outcome, 'provider-data-required');
  assert.match(summary.decision.rationale, /visual-region fallback/i);
});
