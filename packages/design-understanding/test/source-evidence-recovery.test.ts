import assert from 'node:assert/strict';
import test from 'node:test';

import {
  createDesignIrFromFigmaNodeTree,
  summarizeSourceEvidenceCoverage,
  summarizeSourceEvidenceNode,
} from '../src/index.ts';

const sourceArtifact = {
  schemaVersion: 'source-adapters.figma-source.v0',
  capturedAt: '2026-09-22T00:00:00.000Z',
  sourceMode: 'figma-api',
  source: { id: 'exp03:1:1', type: 'figma-api' },
  figma: { fileKey: 'file', nodeId: '1:1', sourceUrl: null, renderScale: 1 },
  artifacts: {
    nodeTree: { path: 'node-tree.json', sizeBytes: 1, sha256: 'node-hash' },
    pngBaseline: { path: 'baseline.png', sizeBytes: 1, sha256: 'baseline-hash' },
    nodeAssets: [],
  },
  generation: {
    confidence: 'api-node-tree',
    preservedNodeTreeFields: [],
    nodeCount: 0,
    textNodeCount: 0,
    imageReferenceCount: 0,
    componentReferenceCount: 0,
  },
  warnings: [],
} as const;

test('classifies source evidence recovery status for deep, property-backed, and blocked nodes', () => {
  assert.equal(summarizeSourceEvidenceNode({
    id: 'nav',
    name: 'Top navigation',
    type: 'INSTANCE',
    componentId: 'nav-component',
    children: [{ id: 'label', name: 'Label', type: 'TEXT', characters: 'Synkra' }],
  }).status, 'source-backed');

  assert.equal(summarizeSourceEvidenceNode({
    id: 'button',
    name: 'Button',
    type: 'INSTANCE',
    componentId: 'button-component',
    componentProperties: { Text: { type: 'TEXT', value: 'Start now' } },
  }).status, 'component-property-backed');

  const blocked = summarizeSourceEvidenceNode({
    id: 'hero',
    name: 'Hero Section',
    type: 'FRAME',
  });
  assert.equal(blocked.status, 'empty-container');
  assert.equal(blocked.confidence, 'blocked');
});

test('adds source evidence recovery coverage to Design IR', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact,
    nodeTree: {
      nodes: {
        '1:1': {
          document: {
            id: '1:1',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 1440, height: 900 },
            children: [
              {
                id: '1:2',
                name: 'Top navigation',
                type: 'INSTANCE',
                componentId: 'nav-component',
                absoluteBoundingBox: { x: 0, y: 0, width: 1440, height: 80 },
                children: [{ id: '1:3', name: 'Logo', type: 'TEXT', characters: 'Synkra' }],
              },
              {
                id: '1:4',
                name: 'Hero Section',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 80, width: 1440, height: 600 },
              },
            ],
          },
        },
      },
    },
  });

  assert.equal(designIr.coverage.sourceEvidenceRecovery?.totalSections, 2);
  assert.equal(designIr.coverage.sourceEvidenceRecovery?.childBearingSections, 1);
  assert.equal(designIr.coverage.sourceEvidenceRecovery?.emptyContainerSections, 1);
  assert.equal(designIr.sections[0]?.sourceNode?.componentId, 'nav-component');
  assert.equal(designIr.sections[0]?.sourceNode?.sourceEvidence?.family, 'header');
});

test('summarizes family-level blockers without treating them as visual claims', () => {
  const coverage = summarizeSourceEvidenceCoverage([
    { id: 'hero', name: 'Hero Section', sourceNode: { id: 'hero', name: 'Hero Section', type: 'FRAME' } },
    { id: 'faq', name: 'FAQ Section Container', sourceNode: { id: 'faq', name: 'FAQ Section Container', type: 'FRAME' } },
  ]);

  assert.equal(coverage.families.find((family) => family.family === 'hero')?.emptyContainer, 1);
  assert.equal(coverage.families.find((family) => family.family === 'faq')?.emptyContainer, 1);
  assert.equal(coverage.findings.length, 2);
});
