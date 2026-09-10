import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

import { createDesignIrFromFigmaNodeTree, createDesignIrV0 } from '../src/index.ts';

const sourceArtifact = {
  schemaVersion: 'source-adapters.artifact.v0',
  capturedAt: '2026-08-20T00:00:00.000Z',
  source: {
    id: 'cruip-simple-light',
    kind: 'figma-node-tree',
    originalPath: '/workspace/input/Cruip Simple Light.frame.json',
  },
  artifact: {
    rawPath: '/workspace/artifacts/raw/cruip-simple-light.json',
    metadataPath: '/workspace/artifacts/metadata/cruip-simple-light.json',
    sizeBytes: 1234,
    sha256: 'a'.repeat(64),
  },
} as const;

test('creates Design IR v0 with page, section, content, layout, spacing, and tokens', () => {
  const designIr = createDesignIrV0({
    sourceArtifact,
    page: {
      id: 'page-home',
      name: 'Cruip Simple Light',
      width: 1440,
      height: 1200,
    },
    sections: [
      {
        id: 'section-hero',
        name: 'Hero',
        layout: {
          intent: 'centered-stack',
          direction: 'vertical',
          alignment: 'center',
          gap: 24,
        },
        spacing: {
          paddingTop: 96,
          paddingRight: 24,
          paddingBottom: 96,
          paddingLeft: 24,
        },
        text: [
          {
            id: 'text-headline',
            text: 'Landing template for startups',
            role: 'heading',
            tokenRefs: ['typography.display', 'color.text.primary'],
          },
        ],
        images: [
          {
            id: 'image-dashboard',
            alt: 'Dashboard preview',
            sourceRef: 'figma://node/dashboard',
          },
        ],
        buttons: [
          {
            id: 'button-primary',
            label: 'Start free trial',
            variant: 'primary',
          },
        ],
      },
    ],
    tokens: {
      colors: {
        'color.text.primary': '#0f172a',
      },
      spacing: {
        'space.6': 24,
      },
      typography: {
        'typography.display': {
          fontFamily: 'Inter',
          fontSize: 64,
          lineHeight: 72,
          fontWeight: 700,
        },
      },
    },
  });

  assert.equal(designIr.schemaVersion, 'design-understanding.design-ir.v0');
  assert.equal(designIr.sourceArtifact.rawPath, sourceArtifact.artifact.rawPath);
  assert.equal(designIr.page.name, 'Cruip Simple Light');
  assert.equal(designIr.sections[0].layout.intent, 'centered-stack');
  assert.equal(designIr.sections[0].spacing.paddingTop, 96);
  assert.equal(designIr.sections[0].text[0].role, 'heading');
  assert.equal(designIr.sections[0].images[0].alt, 'Dashboard preview');
  assert.equal(designIr.sections[0].buttons[0].label, 'Start free trial');
  assert.equal(designIr.tokens.colors['color.text.primary'], '#0f172a');
  assert.equal(designIr.tokens.spacing['space.6'], 24);
  assert.equal(designIr.tokens.typography['typography.display'].fontSize, 64);
});

test('records ambiguous layout intent instead of forcing absolute positioning', () => {
  const designIr = createDesignIrV0({
    sourceArtifact,
    page: {
      id: 'page-home',
      name: 'Cruip Simple Light',
      width: 1440,
      height: 1200,
    },
    sections: [
      {
        id: 'section-ambiguous',
        name: 'Ambiguous cluster',
        layout: {
          intent: 'ambiguous',
          ambiguityReason: 'Overlapping bounds do not clearly map to stack or grid layout.',
        },
      },
    ],
  });

  assert.equal(designIr.sections[0].layout.intent, 'ambiguous');
  assert.deepEqual(designIr.sections[0].layout.ambiguities, [
    'Overlapping bounds do not clearly map to stack or grid layout.',
  ]);
});

test('carries Figma API source evidence into Design IR', () => {
  const figmaSourceArtifact = {
    schemaVersion: 'source-adapters.figma-source.v0',
    capturedAt: '2026-08-21T00:00:00.000Z',
    sourceMode: 'figma-api',
    source: {
      id: 'cruip-simple-light',
      type: 'figma-api',
    },
    figma: {
      fileKey: 'AbC123',
      nodeId: '1:2',
      sourceUrl: 'https://www.figma.com/file/AbC123/Cruip-Simple-Light?node-id=1-2',
      version: '42',
    },
    artifacts: {
      nodeTree: {
        path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
        sizeBytes: 1234,
        sha256: 'b'.repeat(64),
      },
      pngBaseline: {
        path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
        sizeBytes: 4321,
        sha256: 'c'.repeat(64),
      },
      svg: {
        path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.svg',
        sizeBytes: 111,
        sha256: 'd'.repeat(64),
      },
    },
    warnings: [],
  } as const;

  const designIr = createDesignIrV0({
    sourceArtifact: figmaSourceArtifact,
    page: {
      id: 'page-home',
      name: 'Cruip Simple Light',
      width: 1440,
      height: 1200,
    },
  });

  assert.equal(designIr.sourceArtifact.sourceId, 'cruip-simple-light');
  assert.equal(designIr.sourceArtifact.sourceKind, 'figma-api');
  assert.equal(designIr.sourceArtifact.sourceMode, 'figma-api');
  assert.equal(designIr.sourceArtifact.rawPath, figmaSourceArtifact.artifacts.nodeTree.path);
  assert.equal(designIr.sourceArtifact.nodeTreePath, figmaSourceArtifact.artifacts.nodeTree.path);
  assert.equal(designIr.sourceArtifact.baselineImagePath, figmaSourceArtifact.artifacts.pngBaseline.path);
  assert.equal(designIr.sourceArtifact.metadataPath, '');
  assert.equal(designIr.sourceArtifact.sha256, figmaSourceArtifact.artifacts.nodeTree.sha256);
  assert.equal(designIr.sourceArtifact.baselineSha256, figmaSourceArtifact.artifacts.pngBaseline.sha256);
  assert.equal(designIr.sourceArtifact.figma?.fileKey, 'AbC123');
  assert.equal(designIr.sourceArtifact.figma?.nodeId, '1:2');
  assert.equal(designIr.sourceArtifact.figma?.sourceUrl, figmaSourceArtifact.figma.sourceUrl);
  assert.equal(designIr.sourceArtifact.figma?.version, '42');
  assert.deepEqual(designIr.sourceArtifact.warnings, []);
});

test('preserves manual fallback source evidence without presenting it as API fetched', () => {
  const manualSourceArtifact = {
    schemaVersion: 'source-adapters.figma-source.v0',
    capturedAt: '2026-08-21T00:00:00.000Z',
    sourceMode: 'manual-fallback',
    source: {
      id: 'cruip-simple-light',
      type: 'figma-api',
    },
    figma: {
      fileKey: 'AbC123',
      nodeId: '1:2',
      sourceUrl: null,
    },
    artifacts: {
      nodeTree: {
        path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
        sizeBytes: 1234,
        sha256: 'e'.repeat(64),
      },
      pngBaseline: {
        path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
        sizeBytes: 4321,
        sha256: 'f'.repeat(64),
      },
    },
    warnings: ['Using manual fallback artifacts; automated Figma API evidence is missing.'],
  } as const;

  const designIr = createDesignIrV0({
    sourceArtifact: manualSourceArtifact,
    page: {
      id: 'page-home',
      name: 'Cruip Simple Light',
      width: 1440,
      height: 1200,
    },
  });

  assert.equal(designIr.sourceArtifact.sourceKind, 'figma-api');
  assert.equal(designIr.sourceArtifact.sourceMode, 'manual-fallback');
  assert.equal(designIr.sourceArtifact.nodeTreePath, manualSourceArtifact.artifacts.nodeTree.path);
  assert.equal(designIr.sourceArtifact.baselineImagePath, manualSourceArtifact.artifacts.pngBaseline.path);
  assert.deepEqual(designIr.sourceArtifact.warnings, manualSourceArtifact.warnings);
});

test('converts a Cruip-like Figma node tree into multi-section Design IR', async () => {
  const nodeTree = JSON.parse(
    await readFile(path.join(import.meta.dirname, 'fixtures', 'figma-cruip-node-tree.json'), 'utf8')
  );
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree,
  });

  assert.equal(designIr.page.width, 720);
  assert.equal(designIr.page.height, 2042);
  assert.deepEqual(designIr.sections.map((section) => section.kind), [
    'header',
    'hero',
    'product-preview',
    'integration-graphic',
    'feature-section',
    'testimonial',
    'cta',
    'footer',
    'ambiguous',
  ]);
  assert.equal(designIr.sections.find((section) => section.kind === 'hero')?.text[0].text, 'The website builder you’re looking for');
  assert.ok(designIr.sections.find((section) => section.kind === 'product-preview')?.assets.some((asset) => asset.sourceRef === 'figma://image/terminal-preview'));
  assert.ok(designIr.sections.find((section) => section.kind === 'feature-section')?.text.some((node) => node.text === 'Instant Analytics'));
  assert.ok(designIr.tokens.colors['figma.color.dark-features.fill.0']);
  assert.equal(designIr.tokens.typography['figma.typography.hero-title'].fontSize, 42);
  assert.match(designIr.sections.find((section) => section.kind === 'ambiguous')?.layout.ambiguities.join('\n') ?? '', /Could not classify/i);
});

test('recursively expands generic Figma Sections containers with coverage evidence', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 2042 },
            children: [
              {
                id: 'header',
                name: 'Header',
                type: 'FRAME',
                absoluteBoundingBox: { x: 80, y: 24, width: 560, height: 40 },
                children: [{ id: 'login', name: 'Login', type: 'TEXT', characters: 'Login' }],
              },
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 80, y: 100, width: 560, height: 320 },
                children: [{ id: 'hero-title', name: 'Hero heading', type: 'TEXT', characters: 'Build faster' }],
              },
              {
                id: 'sections-wrapper',
                name: 'Sections',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 450, width: 720, height: 1200 },
                children: [
                  {
                    id: 'nested-preview-section',
                    name: 'Section 01',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 120, y: 500, width: 480, height: 260 },
                    children: [
                      { id: 'terminal-preview', name: 'Terminal product preview', type: 'RECTANGLE', fills: [{ type: 'IMAGE', imageRef: 'terminal-preview' }] },
                    ],
                  },
                  {
                    id: 'nested-feature-section',
                    name: 'Section 02',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 0, y: 800, width: 720, height: 400 },
                    children: [{ id: 'feature-copy', name: 'Feature heading', type: 'TEXT', characters: 'Powerful feature grid' }],
                  },
                  {
                    id: 'bottom-cta',
                    name: 'Bottom CTA',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 80, y: 1250, width: 560, height: 160 },
                    children: [{ id: 'cta-copy', name: 'CTA heading', type: 'TEXT', characters: 'Start Free Trial' }],
                  },
                  {
                    id: 'nested-unknown-region',
                    name: 'Overlapping decorative glows',
                    type: 'GROUP',
                    absoluteBoundingBox: { x: 100, y: 1450, width: 520, height: 180 },
                  },
                ],
              },
              {
                id: 'footer',
                name: 'Footer',
                type: 'FRAME',
                absoluteBoundingBox: { x: 80, y: 1820, width: 560, height: 160 },
                children: [{ id: 'footer-product', name: 'Product', type: 'TEXT', characters: 'Product' }],
              },
            ],
          },
        },
      },
    },
  });

  assert.deepEqual(designIr.sections.map((section) => section.kind), [
    'header',
    'hero',
    'product-preview',
    'feature-section',
    'cta',
    'footer',
    'ambiguous',
  ]);
  assert.equal(designIr.sections.some((section) => section.id === 'sections-wrapper'), false);
  assert.equal(designIr.sections[2].id, 'nested-preview-section');
  assert.deepEqual(designIr.sections[2].sourceNode?.bounds, { x: 120, y: 500, width: 480, height: 260 });
  assert.equal(designIr.coverage.sections.discovered, 7);
  assert.equal(designIr.coverage.sections.classified, 6);
  assert.equal(designIr.coverage.sections.ambiguous, 1);
  assert.deepEqual(designIr.coverage.sections.sourceBackedNodeIds, [
    'header',
    'hero',
    'nested-preview-section',
    'nested-feature-section',
    'bottom-cta',
    'footer',
    'nested-unknown-region',
  ]);
  assert.equal(designIr.coverage.text.total, 5);
  assert.equal(designIr.coverage.text.mapped, 5);
  assert.equal(designIr.coverage.text.unmapped, 0);
  assert.equal(designIr.coverage.assets.candidates, 1);
  assert.equal(designIr.coverage.assets.referenced, 1);
  assert.equal(designIr.coverage.ambiguities.count, 1);
  assert.deepEqual(designIr.coverage.ambiguities.nodeIds, ['nested-unknown-region']);
});

test('orders real Figma landing sections visually and classifies feature and footer sections', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 241, y: -1626, width: 1440, height: 4083 },
            children: [
              {
                id: '201:3',
                name: 'Sections',
                type: 'FRAME',
                absoluteBoundingBox: { x: 216, y: -125, width: 1489, height: 2094 },
                children: [
                  {
                    id: '201:4',
                    name: '1',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 241, y: -125, width: 1440, height: 1505 },
                    children: [
                      { id: 'feature-title', name: 'Title', type: 'TEXT', characters: 'Simple helps your teams work more efficiently together' },
                      { id: 'feature-analytics', name: 'Analytics', type: 'TEXT', characters: 'Instant Analytics' },
                      { id: 'feature-metadata', name: 'Metadata', type: 'TEXT', characters: 'Metadata' },
                      { id: 'feature-seo', name: 'SEO & Performance', type: 'TEXT', characters: 'SEO & Performance' },
                    ],
                  },
                  {
                    id: '201:250',
                    name: '2',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 216, y: 1180, width: 1489, height: 687 },
                    children: [{ id: 'testimonial-title', name: 'Title', type: 'TEXT', characters: 'Top startups love Simple' }],
                  },
                  {
                    id: '201:263',
                    name: 'Bottom CTA',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 391, y: 1669, width: 1140, height: 300 },
                    children: [{ id: 'cta-copy', name: 'CTA', type: 'TEXT', characters: 'Create your next project with Simple' }],
                  },
                ],
              },
              {
                id: '201:281',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 437, y: -1762, width: 1313, height: 1171 },
                children: [{ id: 'hero-title', name: 'Hero title', type: 'TEXT', characters: 'The website builder you’re looking for' }],
              },
              {
                id: '201:446',
                name: 'Header',
                type: 'FRAME',
                absoluteBoundingBox: { x: 409, y: -1606, width: 1104, height: 56 },
                children: [{ id: 'login', name: 'Login', type: 'TEXT', characters: 'Login' }],
              },
              {
                id: '201:458',
                name: 'Footer',
                type: 'FRAME',
                absoluteBoundingBox: { x: 241, y: 2017, width: 1440, height: 440 },
                children: [
                  { id: 'footer-product', name: 'Product', type: 'TEXT', characters: 'Product' },
                  { id: 'footer-integrations', name: 'Integrations', type: 'TEXT', characters: 'Integrations' },
                ],
              },
            ],
          },
        },
      },
    },
  });

  assert.deepEqual(designIr.sections.map((section) => section.kind), [
    'header',
    'hero',
    'feature-section',
    'testimonial',
    'cta',
    'footer',
  ]);
  assert.deepEqual(designIr.sections.map((section) => section.id), ['201:446', '201:281', '201:4', '201:250', '201:263', '201:458']);
  assert.deepEqual(designIr.sections.find((section) => section.id === '201:446')?.sourceNode?.bounds, {
    x: 168,
    y: 20,
    width: 1104,
    height: 56,
  });
});

test('classifies named Landwind sections before descendant labels and rejects prose as buttons', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landwind',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 1440, height: 5344 },
            children: [
              namedSection('customer-logos', 'Customer logos', 629, [
                textNode('google', 'Google'),
              ]),
              namedSection('social-proof', 'Social proof', 1961, [
                textNode('social-heading', 'Trusted by over 600 million users'),
              ]),
              namedSection('testimonials', 'Testimonials', 2485, [
                textNode('quote', 'Flowbite contains pages starting from login screen to complex dashboard.'),
              ]),
              namedSection('pricing', 'Pricing', 2911, [
                namedFrame('pricing-header', 'Pricing Card Header', [textNode('starter', 'Starter')]),
                namedFrame('pricing-button', 'Button', [textNode('pricing-cta', 'Get started')]),
              ]),
              namedSection('faq', 'FAQ', 3831, [
                namedFrame('faq-header', 'Header', [textNode('faq-title', 'Frequently asked questions')]),
              ]),
              namedSection('cta', 'CTA', 4444, [
                namedFrame('cta-button', 'Button', [textNode('cta-label', 'Free trial for 30 days')]),
              ]),
              namedSection('footer', 'Footer', 4807, [
                namedFrame('footer-header', 'Header', [textNode('company', 'Company')]),
              ]),
            ],
          },
        },
      },
    },
  });

  assert.equal(designIr.sections.find((section) => section.id === 'customer-logos')?.kind, 'integration-graphic');
  assert.equal(designIr.sections.find((section) => section.id === 'social-proof')?.kind, 'social-proof');
  assert.equal(designIr.sections.find((section) => section.id === 'pricing')?.kind, 'pricing');
  assert.equal(designIr.sections.find((section) => section.id === 'faq')?.kind, 'faq');
  assert.equal(designIr.sections.find((section) => section.id === 'footer')?.kind, 'footer');
  assert.deepEqual(designIr.sections.find((section) => section.id === 'testimonials')?.buttons, []);
  assert.equal(designIr.sections.find((section) => section.id === 'pricing')?.buttons[0]?.label, 'Get started');
  assert.equal(designIr.sections.find((section) => section.id === 'pricing')?.buttons[0]?.variant, 'primary');
  assert.equal(designIr.sections.find((section) => section.id === 'cta')?.buttons[0]?.label, 'Free trial for 30 days');
  assert.equal(designIr.sections.find((section) => section.id === 'cta')?.buttons[0]?.variant, 'primary');
});

test('links provider-exported Figma node assets to matching Design IR sections', async () => {
  const nodeTree = JSON.parse(
    await readFile(path.join(import.meta.dirname, 'fixtures', 'figma-cruip-node-tree.json'), 'utf8')
  );
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'product-preview',
          source: { fileKey: 'AbC123', nodeId: 'product-preview', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/product-preview.png',
          sizeBytes: 2048,
          sha256: 'd'.repeat(64),
        },
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: '201:2',
          source: { fileKey: 'AbC123', nodeId: '201:2', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/full-page.png',
          sizeBytes: 4096,
          sha256: 'e'.repeat(64),
        },
      ],
    }),
    nodeTree,
  });

  const productPreview = designIr.sections.find((section) => section.kind === 'product-preview');
  const exportedAsset = productPreview?.assets.find((asset) => asset.kind === 'node-export');

  assert.equal(exportedAsset?.nodeId, 'product-preview');
  assert.equal(exportedAsset?.sourceRef, '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/product-preview.png');
  assert.equal(exportedAsset?.path, '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/product-preview.png');
  assert.equal(exportedAsset?.format, 'png');
  assert.equal(exportedAsset?.status, 'available');
  assert.equal(exportedAsset?.evidence, 'provider-backed');
  assert.equal(exportedAsset?.sha256, 'd'.repeat(64));
  assert.equal(designIr.sections.some((section) => section.assets.some((asset) => asset.nodeId === '201:2')), false);
  assert.equal(designIr.coverage.assets.exported, 1);
});

test('links a provider-exported vector strip to an empty integration section', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'logos-container',
          source: { fileKey: 'AbC123', nodeId: 'logos-container', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-02-generalization-challenge/source/assets/logos-container.png',
          sizeBytes: 2048,
          sha256: 'e'.repeat(64),
        },
      ],
    }),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landwind',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 1440, height: 900 },
            children: [
              {
                id: 'customer-logos',
                name: 'Customer logos',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 100, width: 1440, height: 151 },
                children: [
                  {
                    id: 'logos-container',
                    name: 'Logos',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 80, y: 100, width: 1280, height: 55 },
                    children: [
                      { id: 'google-logo', name: 'Google', type: 'VECTOR' },
                      { id: 'microsoft-logo', name: 'Microsoft', type: 'VECTOR' },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const logos = designIr.sections.find((section) => section.id === 'customer-logos');
  const exportedAsset = logos?.assets.find((asset) => asset.nodeId === 'logos-container');

  assert.equal(logos?.kind, 'integration-graphic');
  assert.equal(exportedAsset?.renderRole, 'visual-region');
  assert.deepEqual(exportedAsset?.sourceBounds, { x: 80, y: 0, width: 1280, height: 55 });
  assert.equal(designIr.coverage.assets.exported, 1);
  assert.equal(designIr.coverage.assets.deferred, 0);
});

test('records failed provider-exported Figma node assets as section fallback evidence', async () => {
  const nodeTree = JSON.parse(
    await readFile(path.join(import.meta.dirname, 'fixtures', 'figma-cruip-node-tree.json'), 'utf8')
  );
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'failed',
          evidence: 'provider-backed-unavailable',
          nodeId: 'globe',
          source: { fileKey: 'AbC123', nodeId: 'globe', sourceUrl: null },
          format: 'png',
          reason: 'Figma export returned no URL',
        },
      ],
    }),
    nodeTree,
  });

  const featureSection = designIr.sections.find((section) => section.kind === 'feature-section');
  const failedAsset = featureSection?.assets.find((asset) => asset.kind === 'node-export' && asset.nodeId === 'globe');

  assert.equal(failedAsset?.status, 'failed');
  assert.equal(failedAsset?.evidence, 'provider-backed-unavailable');
  assert.equal(failedAsset?.sourceRef, 'figma://node/globe');
  assert.equal(failedAsset?.fallbackReason, 'Figma export returned no URL');
  assert.equal(designIr.coverage.assets.failed, 1);
  assert.match(featureSection?.layout.ambiguities.join('\n') ?? '', /Figma export returned no URL/);
});

test('records unlinked provider-exported Figma node assets as traceable deferred evidence', async () => {
  const nodeTree = JSON.parse(
    await readFile(path.join(import.meta.dirname, 'fixtures', 'figma-cruip-node-tree.json'), 'utf8')
  );
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'orphan-visual',
          source: { fileKey: 'AbC123', nodeId: 'orphan-visual', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/orphan-visual.png',
          sizeBytes: 1024,
          sha256: 'f'.repeat(64),
        },
        {
          status: 'failed',
          evidence: 'provider-backed-unavailable',
          nodeId: 'missing-visual',
          source: { fileKey: 'AbC123', nodeId: 'missing-visual', sourceUrl: null },
          format: 'png',
          reason: 'Figma export returned no URL',
        },
      ],
    }),
    nodeTree,
  });

  assert.equal(designIr.sections.some((section) => section.assets.some((asset) => asset.nodeId === 'orphan-visual')), false);
  assert.equal(designIr.coverage.assets.exported, 1);
  assert.equal(designIr.coverage.assets.failed, 1);
  assert.equal(designIr.coverage.assets.deferred, 1);
  assert.ok(designIr.coverage.ambiguities.nodeIds.includes('orphan-visual'));
  assert.ok(designIr.coverage.ambiguities.nodeIds.includes('missing-visual'));
  assert.match(designIr.coverage.ambiguities.reasons.join('\n'), /Could not link provider-exported Figma node asset orphan-visual/);
  assert.match(designIr.coverage.ambiguities.reasons.join('\n'), /Figma node asset export failed for missing-visual/);
});

test('marks semantic section exports as non-renderable and suppresses visual subtree text', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'hero',
          source: { fileKey: 'AbC123', nodeId: 'hero', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/hero.png',
          sizeBytes: 4096,
          sha256: 'a'.repeat(64),
        },
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'illustration',
          source: { fileKey: 'AbC123', nodeId: 'illustration', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/illustration.png',
          sizeBytes: 2048,
          sha256: 'b'.repeat(64),
        },
      ],
    }),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 1200 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 600 },
                children: [
                  { id: 'hero-title', name: 'Hero title', type: 'TEXT', characters: 'The website builder you’re looking for' },
                  { id: 'hero-primary', name: 'Start Free Trial', type: 'TEXT', characters: 'Start Free Trial' },
                  {
                    id: 'illustration',
                    name: 'Illustration',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 100, y: 220, width: 520, height: 260 },
                    children: [
                      { id: 'terminal-command', name: 'Terminal command', type: 'TEXT', characters: 'npm login --registry=https://npm.pkg.github.com' },
                      { id: 'terminal-image', name: 'Terminal image', type: 'RECTANGLE', fills: [{ type: 'IMAGE', imageRef: 'terminal-image' }] },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const hero = designIr.sections.find((section) => section.kind === 'hero');
  const semanticExport = hero?.assets.find((asset) => asset.nodeId === 'hero');
  const visualExport = hero?.assets.find((asset) => asset.nodeId === 'illustration');

  assert.equal(semanticExport?.renderRole, 'semantic-section-export');
  assert.equal(visualExport?.renderRole, 'visual-region');
  assert.deepEqual(visualExport?.coveredNodeIds, ['illustration', 'terminal-command', 'terminal-image']);
  assert.deepEqual(visualExport?.sourceBounds, { x: 100, y: 220, width: 520, height: 260 });
  assert.deepEqual(hero?.text.map((node) => node.text), ['The website builder you’re looking for', 'Start Free Trial']);
  assert.equal(hero?.assets.some((asset) => asset.id === 'terminal-image-asset'), false);
});

test('accounts text nodes covered by visual-region exports as mapped coverage', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'illustration',
          source: { fileKey: 'AbC123', nodeId: 'illustration', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/illustration.png',
          sizeBytes: 2048,
          sha256: 'b'.repeat(64),
        },
      ],
    }),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 1200 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 600 },
                children: [
                  { id: 'hero-title', name: 'Hero title', type: 'TEXT', characters: 'The website builder you’re looking for' },
                  {
                    id: 'illustration',
                    name: 'Illustration',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 100, y: 220, width: 520, height: 260 },
                    children: [
                      { id: 'terminal-command', name: 'Terminal command', type: 'TEXT', characters: 'npm login --registry=https://npm.pkg.github.com' },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  assert.deepEqual(designIr.sections[0].text.map((node) => node.id), ['hero-title']);
  assert.equal(designIr.sections[0].assets[0].renderRole, 'visual-region');
  assert.deepEqual(designIr.sections[0].assets[0].coveredNodeIds, ['illustration', 'terminal-command']);
  assert.equal(designIr.coverage.text.total, 2);
  assert.equal(designIr.coverage.text.mapped, 2);
  assert.equal(designIr.coverage.text.unmapped, 0);
  assert.deepEqual(designIr.coverage.text.unmappedNodeIds, []);
});

test('prefers enclosing visual-region exports over nested visual-region exports', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'illustration',
          source: { fileKey: 'AbC123', nodeId: 'illustration', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/illustration.png',
          sizeBytes: 4096,
          sha256: 'a'.repeat(64),
        },
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'globe',
          source: { fileKey: 'AbC123', nodeId: 'globe', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/globe.png',
          sizeBytes: 2048,
          sha256: 'b'.repeat(64),
        },
      ],
    }),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 1200 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 600 },
                children: [
                  { id: 'hero-title', name: 'Hero title', type: 'TEXT', characters: 'The website builder you’re looking for' },
                  {
                    id: 'illustration',
                    name: 'Illustration',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 100, y: 220, width: 520, height: 260 },
                    children: [
                      { id: 'popup-label', name: 'Popup label', type: 'TEXT', characters: 'mark-s/website-tweaks' },
                      {
                        id: 'globe',
                        name: 'Globe',
                        type: 'FRAME',
                        absoluteBoundingBox: { x: 180, y: 240, width: 220, height: 220 },
                        children: [
                          { id: 'globe-vector', name: 'Globe vector', type: 'VECTOR' },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const hero = designIr.sections.find((section) => section.kind === 'hero');

  assert.equal(hero?.assets.some((asset) => asset.nodeId === 'illustration'), true);
  assert.equal(hero?.assets.some((asset) => asset.nodeId === 'globe'), false);
  assert.deepEqual(hero?.text.map((node) => node.text), ['The website builder you’re looking for']);
  assert.equal(designIr.coverage.ambiguities.nodeIds.includes('globe'), false);
});

test('links overlapping composite provider exports to the strongest owning section', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'floating-composite',
          source: { fileKey: 'AbC123', nodeId: 'floating-composite', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/feature-composite.png',
          sizeBytes: 4096,
          sha256: 'c'.repeat(64),
        },
      ],
    }),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 1200 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 500 },
                children: [
                  { id: 'hero-title', name: 'Hero title', type: 'TEXT', characters: 'The website builder you’re looking for' },
                ],
              },
              {
                id: 'feature',
                name: 'Feature section',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 500, width: 720, height: 500 },
                children: [
                  { id: 'feature-title', name: 'Feature title', type: 'TEXT', characters: 'Simple helps your teams ship faster' },
                ],
              },
              {
                id: 'visual-layer',
                name: 'Visual layer',
                type: 'FRAME',
                absoluteBoundingBox: { x: 80, y: 520, width: 360, height: 260 },
                children: [
                  {
                    id: 'floating-composite',
                    name: 'Floating composite',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 100, y: 550, width: 240, height: 200 },
                    children: [
                      { id: 'orbit-vector', name: 'Orbit vector', type: 'VECTOR' },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const feature = designIr.sections.find((section) => section.kind === 'feature-section');
  const visualLayer = designIr.sections.find((section) => section.id === 'visual-layer');
  const compositeAsset = feature?.assets.find((asset) => asset.nodeId === 'floating-composite');

  assert.equal(visualLayer?.assets.some((asset) => asset.nodeId === 'floating-composite'), false);
  assert.equal(compositeAsset?.renderRole, 'visual-region');
  assert.deepEqual(compositeAsset?.coveredNodeIds, ['floating-composite', 'orbit-vector']);
  assert.deepEqual(compositeAsset?.sourceBounds, { x: 100, y: 50, width: 240, height: 200 });
  assert.equal(designIr.coverage.ambiguities.nodeIds.includes('floating-composite'), false);
});

test('records low-confidence overlapping provider exports as unresolved ambiguity', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration({
      nodeAssets: [
        {
          status: 'exported',
          evidence: 'provider-backed',
          nodeId: 'edge-decoration',
          source: { fileKey: 'AbC123', nodeId: 'edge-decoration', sourceUrl: null },
          format: 'png',
          path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/edge-decoration.png',
          sizeBytes: 2048,
          sha256: 'd'.repeat(64),
        },
      ],
    }),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 1200 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 500 },
                children: [
                  { id: 'hero-title', name: 'Hero title', type: 'TEXT', characters: 'The website builder you’re looking for' },
                ],
              },
              {
                id: 'feature',
                name: 'Feature section',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 500, width: 720, height: 500 },
                children: [
                  { id: 'feature-title', name: 'Feature title', type: 'TEXT', characters: 'Simple helps your teams ship faster' },
                ],
              },
              {
                id: 'visual-layer',
                name: 'Visual layer',
                type: 'FRAME',
                absoluteBoundingBox: { x: 640, y: 520, width: 180, height: 260 },
                children: [
                  {
                    id: 'edge-decoration',
                    name: 'Edge decoration',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 650, y: 560, width: 200, height: 180 },
                    children: [
                      { id: 'edge-vector', name: 'Edge vector', type: 'VECTOR' },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const owningSections = designIr.sections.filter((section) => (
    section.kind !== 'ambiguous'
    && section.assets.some((asset) => asset.nodeId === 'edge-decoration')
  ));

  assert.equal(owningSections.length, 0);
  assert.ok(designIr.coverage.ambiguities.nodeIds.includes('edge-decoration'));
  assert.match(designIr.coverage.ambiguities.reasons.join('\n'), /Could not link provider-exported Figma node asset edge-decoration/);
});

test('records fallback image source bounds relative to their containing section', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 50, y: 100, width: 720, height: 900 },
            children: [
              {
                id: 'feature',
                name: 'Feature section',
                type: 'FRAME',
                absoluteBoundingBox: { x: 70, y: 300, width: 640, height: 360 },
                children: [
                  {
                    id: 'feature-avatar',
                    name: 'Avatar image',
                    type: 'ELLIPSE',
                    absoluteBoundingBox: { x: 110, y: 420, width: 48, height: 48 },
                    fills: [{ type: 'IMAGE', imageRef: 'avatar-ref' }],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const featureAsset = designIr.sections[0].assets[0];

  assert.deepEqual(designIr.sections[0].sourceNode?.bounds, { x: 20, y: 200, width: 640, height: 360 });
  assert.deepEqual(featureAsset.sourceBounds, { x: 40, y: 120, width: 48, height: 48 });
});

test('records text and button source bounds relative to their containing section', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 50, y: 100, width: 720, height: 900 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 70, y: 300, width: 640, height: 500 },
                children: [
                  {
                    id: 'hero-title',
                    name: 'Hero heading',
                    type: 'TEXT',
                    characters: 'The website builder you’re looking for',
                    absoluteBoundingBox: { x: 110, y: 330, width: 480, height: 120 },
                    style: { fontSize: 64, fontWeight: 700, lineHeightPx: 64 },
                  },
                  {
                    id: 'hero-cta',
                    name: 'Start free trial',
                    type: 'TEXT',
                    characters: 'Start Free Trial',
                    absoluteBoundingBox: { x: 290, y: 520, width: 140, height: 44 },
                    style: { fontSize: 14, fontWeight: 600, lineHeightPx: 22 },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const hero = designIr.sections[0];

  assert.deepEqual(hero.text[0].sourceBounds, { x: 40, y: 30, width: 480, height: 120 });
  assert.deepEqual(hero.text[0].typography, { fontSize: 64, fontWeight: 700, lineHeight: 64 });
  assert.deepEqual(hero.buttons[0].sourceBounds, { x: 220, y: 220, width: 140, height: 44 });
});

test('records source visual style from Figma button container frames', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 50, y: 100, width: 1440, height: 900 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 100, y: 200, width: 720, height: 600 },
                children: [
                  {
                    id: 'cta-primary-frame',
                    name: '1',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 320, y: 500, width: 148, height: 44 },
                    cornerRadius: 8,
                    fills: [
                      {
                        type: 'GRADIENT_LINEAR',
                        visible: true,
                        gradientHandlePositions: [{ x: 0.5, y: 0 }, { x: 0.5, y: 1 }],
                        gradientStops: [
                          { color: { r: 0.23137255, g: 0.50980395, b: 0.96470588, a: 1 }, position: 0 },
                          { color: { r: 0.14509805, g: 0.3882353, b: 0.92156863, a: 1 }, position: 1 },
                        ],
                      },
                    ],
                    children: [
                      {
                        id: 'cta-primary-label',
                        name: 'Start free trial',
                        type: 'TEXT',
                        characters: 'Start Free Trial ->',
                        absoluteBoundingBox: { x: 336, y: 511, width: 116, height: 22 },
                        fills: [{ type: 'SOLID', visible: true, color: { r: 0.93725491, g: 0.96470588, b: 1, a: 1 } }],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  assert.deepEqual(designIr.sections[0].buttons[0], {
    id: 'cta-primary-label-button',
    label: 'Start Free Trial ->',
    variant: 'primary',
    sourceBounds: { x: 220, y: 300, width: 148, height: 44 },
    visualStyle: {
      color: '#eff6ff',
      backgroundLinearGradient: {
        direction: 'vertical',
        stops: [
          { color: '#3b82f6', opacity: 1, position: 0 },
          { color: '#2563eb', opacity: 1, position: 1 },
        ],
      },
      borderRadius: 8,
    },
  });
});

test('records source visual style for section frames and visible text fills', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 50, y: 100, width: 1440, height: 900 },
            children: [
              {
                id: 'cta',
                name: 'Bottom CTA',
                type: 'FRAME',
                absoluteBoundingBox: { x: 200, y: 400, width: 1140, height: 300 },
                cornerRadius: 16,
                effects: [
                  {
                    type: 'DROP_SHADOW',
                    visible: true,
                    color: { r: 0.011764706, g: 0.027450981, b: 0.070588239, a: 0.12 },
                    offset: { x: 0, y: 20 },
                    radius: 25,
                    spread: -5,
                  },
                  {
                    type: 'DROP_SHADOW',
                    visible: false,
                    color: { r: 1, g: 0, b: 0, a: 1 },
                    offset: { x: 0, y: 99 },
                    radius: 99,
                    spread: 0,
                  },
                ],
                fills: [
                  {
                    type: 'SOLID',
                    visible: true,
                    color: { r: 0.06666667, g: 0.09411765, b: 0.15294118, a: 1 },
                  },
                ],
                children: [
                  {
                    id: 'cta-heading',
                    name: 'CTA heading',
                    type: 'TEXT',
                    characters: 'Create your next project with Simple',
                    absoluteBoundingBox: { x: 476, y: 480, width: 589, height: 48 },
                    fills: [
                      {
                        type: 'SOLID',
                        visible: true,
                        color: { r: 0.89803922, g: 0.90588236, b: 0.92156863, a: 1 },
                      },
                    ],
                    style: { fontSize: 36, fontWeight: 700, lineHeightPx: 48 },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const cta = designIr.sections[0];

  assert.deepEqual(cta.sourceNode?.visualStyle, {
    backgroundColor: '#111827',
    borderRadius: 16,
    boxShadows: [
      {
        color: '#030712',
        opacity: 0.12,
        offsetX: 0,
        offsetY: 20,
        blurRadius: 25,
        spreadRadius: -5,
      },
    ],
  });
  assert.deepEqual(cta.text[0].visualStyle, { color: '#e5e7eb' });
});

test('records linear gradient fills for Figma text nodes with alpha stops', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 50, y: 100, width: 1440, height: 900 },
            children: [
              {
                id: 'footer',
                name: 'Footer',
                type: 'FRAME',
                absoluteBoundingBox: { x: 50, y: 500, width: 1440, height: 400 },
                children: [
                  {
                    id: 'footer-wordmark',
                    name: 'Text',
                    type: 'TEXT',
                    characters: 'Simple',
                    absoluteBoundingBox: { x: 212, y: 698, width: 1117, height: 348 },
                    fills: [
                      {
                        type: 'GRADIENT_LINEAR',
                        visible: true,
                        gradientStops: [
                          {
                            color: { r: 0.89803922, g: 0.90588236, b: 0.92156863, a: 1 },
                            position: 0,
                          },
                          {
                            color: { r: 0.95294118, g: 0.95686275, b: 0.96470588, a: 0.30980393 },
                            position: 0.965,
                          },
                        ],
                      },
                    ],
                    style: { fontSize: 348, fontWeight: 700, lineHeightPx: 348 },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  assert.deepEqual(designIr.sections[0].text[0].visualStyle, {
    linearGradient: {
      direction: 'vertical',
      stops: [
        { color: '#e5e7eb', opacity: 1, position: 0 },
        { color: '#f3f4f6', opacity: 0.31, position: 0.965 },
      ],
    },
  });
});

test('preserves Figma text font family and letter spacing in Design IR text typography', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 1440, height: 900 },
            children: [
              {
                id: 'hero',
                name: 'Hero',
                type: 'FRAME',
                absoluteBoundingBox: { x: 196, y: 0, width: 1024, height: 640 },
                children: [
                  {
                    id: 'hero-heading',
                    name: 'Hero heading',
                    type: 'TEXT',
                    characters: 'The website builder you’re looking for',
                    absoluteBoundingBox: { x: 208, y: 120, width: 1024, height: 128 },
                    style: {
                      fontFamily: 'Inter Display',
                      fontSize: 64,
                      fontWeight: 700,
                      lineHeightPx: 64,
                      letterSpacing: -0.5,
                      textAlignHorizontal: 'LEFT',
                    },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  assert.deepEqual(designIr.sections[0].text[0].typography, {
    fontFamily: 'Inter Display',
    fontSize: 64,
    lineHeight: 64,
    fontWeight: 700,
    letterSpacing: -0.5,
    textAlign: 'left',
  });
  assert.equal(designIr.tokens.typography['figma.typography.hero-heading'].textAlign, 'left');
});

test('records bounded solid background layers for section child Bg frames', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 50, y: 100, width: 1440, height: 1800 },
            children: [
              {
                id: 'feature',
                name: 'Feature section',
                type: 'FRAME',
                absoluteBoundingBox: { x: 50, y: 400, width: 1440, height: 1505 },
                children: [
                  {
                    id: 'feature-bg',
                    name: 'Bg',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 50, y: 400, width: 1440, height: 1305 },
                    fills: [
                      {
                        type: 'SOLID',
                        visible: true,
                        color: { r: 0.06666667, g: 0.09411765, b: 0.15294118, a: 1 },
                      },
                    ],
                  },
                  {
                    id: 'feature-heading',
                    name: 'Feature heading',
                    type: 'TEXT',
                    characters: 'Simple helps your teams work more efficiently together',
                    absoluteBoundingBox: { x: 386, y: 482, width: 768, height: 92 },
                    style: { fontSize: 36, fontWeight: 700, lineHeightPx: 46 },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const feature = designIr.sections[0];

  assert.deepEqual(feature.sourceNode?.visualStyle?.backgroundLayers, [
    {
      id: 'feature-bg',
      backgroundColor: '#111827',
      bounds: { x: 0, y: 0, width: 1440, height: 1305 },
    },
  ]);
});

test('records gradient and blurred glow background layers for section Bg containers', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 1440, height: 1200 },
            children: [
              {
                id: 'testimonial',
                name: 'Testimonial',
                type: 'FRAME',
                absoluteBoundingBox: { x: -25, y: 2806, width: 1489.856, height: 687 },
                children: [
                  {
                    id: 'testimonial-bg',
                    name: 'Bg',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 0, y: 2806, width: 1440, height: 639 },
                    fills: [
                      {
                        type: 'GRADIENT_LINEAR',
                        visible: true,
                        gradientHandlePositions: [{ x: 0.5, y: 0 }, { x: 0.5, y: 1 }],
                        gradientStops: [
                          { color: { r: 0.95294118, g: 0.95686275, b: 0.96470588, a: 1 }, position: 0 },
                          { color: { r: 0.95294118, g: 0.95686275, b: 0.96470588, a: 0 }, position: 1 },
                        ],
                      },
                    ],
                    children: [
                      {
                        id: 'testimonial-glow',
                        name: 'Circle',
                        type: 'ELLIPSE',
                        absoluteBoundingBox: { x: 672, y: 3100, width: 360, height: 360 },
                        fills: [
                          {
                            type: 'GRADIENT_LINEAR',
                            visible: true,
                            opacity: 0.24,
                            gradientHandlePositions: [{ x: 0.5, y: 0 }, { x: 0.5, y: 1 }],
                            gradientStops: [
                              { color: { r: 0.23137255, g: 0.50980395, b: 0.96470588, a: 1 }, position: 0 },
                              { color: { r: 0.23137255, g: 0.50980395, b: 0.96470588, a: 1 }, position: 1 },
                            ],
                          },
                        ],
                        effects: [{ type: 'LAYER_BLUR', visible: true, radius: 320 }],
                      },
                    ],
                  },
                  {
                    id: 'testimonial-heading',
                    name: 'Heading',
                    type: 'TEXT',
                    characters: 'Top startups love Simple',
                    absoluteBoundingBox: { x: 546, y: 2886, width: 398, height: 46 },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const testimonial = designIr.sections[0];

  assert.deepEqual(testimonial.sourceNode?.visualStyle?.backgroundLayers, [
    {
      id: 'testimonial-bg',
      backgroundLinearGradient: {
        direction: 'vertical',
        stops: [
          { color: '#f3f4f6', opacity: 1, position: 0 },
          { color: '#f3f4f6', opacity: 0, position: 1 },
        ],
      },
      bounds: { x: 25, y: 0, width: 1440, height: 639 },
    },
    {
      id: 'testimonial-glow',
      backgroundLinearGradient: {
        direction: 'vertical',
        stops: [
          { color: '#3b82f6', opacity: 0.24, position: 0 },
          { color: '#3b82f6', opacity: 0.24, position: 1 },
        ],
      },
      borderRadius: 9999,
      filterBlur: 320,
      bounds: { x: 697, y: 294, width: 360, height: 360 },
    },
  ]);
});

test('records direct decorative gradient blur layers as section background layers', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 1440, height: 2200 },
            children: [
              {
                id: 'feature',
                name: 'Feature section',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 1501, width: 1440, height: 1505 },
                children: [
                  {
                    id: 'feature-bg',
                    name: 'Bg',
                    type: 'FRAME',
                    absoluteBoundingBox: { x: 0, y: 1501, width: 1440, height: 1305 },
                    fills: [{ type: 'SOLID', visible: true, color: { r: 0.06666667, g: 0.09411765, b: 0.15294118, a: 1 } }],
                  },
                  {
                    id: 'feature-shape',
                    name: 'Shape',
                    type: 'VECTOR',
                    absoluteBoundingBox: { x: 547, y: 1856, width: 461, height: 427 },
                    fills: [
                      {
                        type: 'GRADIENT_LINEAR',
                        visible: true,
                        gradientHandlePositions: [{ x: 0.5, y: 0 }, { x: 0.5, y: 1 }],
                        gradientStops: [
                          { color: { r: 0.06666667, g: 0.09411765, b: 0.15294118, a: 1 }, position: 0 },
                          { color: { r: 0.23137255, g: 0.50980395, b: 0.96470588, a: 1 }, position: 1 },
                        ],
                      },
                    ],
                    effects: [{ type: 'LAYER_BLUR', visible: true, radius: 320 }],
                  },
                  {
                    id: 'feature-heading',
                    name: 'Feature heading',
                    type: 'TEXT',
                    characters: 'Simple helps your teams work more efficiently together',
                    absoluteBoundingBox: { x: 336, y: 1583, width: 768, height: 92 },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  });

  const feature = designIr.sections[0];

  assert.deepEqual(feature.sourceNode?.visualStyle?.backgroundLayers?.find((layer) => layer.id === 'feature-shape'), {
    id: 'feature-shape',
    backgroundLinearGradient: {
      direction: 'vertical',
      stops: [
        { color: '#111827', opacity: 1, position: 0 },
        { color: '#3b82f6', opacity: 1, position: 1 },
      ],
    },
    filterBlur: 320,
    bounds: { x: 547, y: 355, width: 461, height: 427 },
  });
});

test('preserves explicit ambiguity notes for unsupported Figma regions', async () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Cruip Simple Light',
            type: 'FRAME',
            absoluteBoundingBox: { width: 720, height: 2042 },
            children: [
              {
                id: 'unknown-region',
                name: 'Overlapping decorative region',
                type: 'GROUP',
                absoluteBoundingBox: { x: 10, y: 20, width: 50, height: 50 },
              },
            ],
          },
        },
      },
    },
  });

  assert.equal(designIr.sections[0].kind, 'ambiguous');
  assert.deepEqual(designIr.sections[0].layout.ambiguities, [
    'Could not classify Figma node "Overlapping decorative region" as a supported landing page section.',
  ]);
});

test('adds source-backed visual-region fallback facts for empty classified sections', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Cruip Simple Light',
            type: 'FRAME',
            absoluteBoundingBox: { x: 10, y: 20, width: 720, height: 2042 },
            children: [
              {
                id: 'feature-empty',
                name: 'Section - Feature Grid (Editorial Style)',
                type: 'FRAME',
                absoluteBoundingBox: { x: 10, y: 420, width: 720, height: 360 },
                children: [],
              },
            ],
          },
        },
      },
    },
  });

  assert.deepEqual(designIr.sections[0].visualRegionFallbacks, [
    {
      id: 'feature-empty-visual-region-fallback',
      kind: 'visual-region-fallback',
      sourceNodeId: 'feature-empty',
      bounds: { x: 0, y: 400, width: 720, height: 360 },
      assetPath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
      assetHash: 'c'.repeat(64),
      confidence: 'source-backed-page-crop',
      fallbackReason: 'empty-section',
      semanticStatus: 'degraded-visual-fallback',
      unclassified: ['internal component semantics unavailable'],
      canvas: { width: 720, height: 2042 },
    },
  ]);
  assert.equal(designIr.coverage.visualRegionFallbacks?.total, 1);
});

test('adds source-backed visual-region fallback facts for sparse ambiguous sections', () => {
  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifactWithGeneration(),
    nodeTree: {
      nodes: {
        '201:2': {
          document: {
            id: '201:2',
            name: 'Cruip Simple Light',
            type: 'FRAME',
            absoluteBoundingBox: { x: 0, y: 0, width: 720, height: 2042 },
            children: [
              {
                id: 'stats-unknown',
                name: 'Stats Section: The Blueprint of Precision',
                type: 'FRAME',
                absoluteBoundingBox: { x: 0, y: 820, width: 720, height: 360 },
                children: [],
              },
            ],
          },
        },
      },
    },
  });

  assert.equal(designIr.sections[0].kind, 'ambiguous');
  assert.equal(designIr.sections[0].visualRegionFallbacks?.[0]?.fallbackReason, 'source-semantics-missing');
  assert.deepEqual(designIr.sections[0].visualRegionFallbacks?.[0]?.unclassified, ['internal component semantics unavailable']);
  assert.equal(designIr.coverage.visualRegionFallbacks?.total, 1);
});

function figmaSourceArtifactWithGeneration(input?: { nodeAssets?: unknown[] }) {
  return {
    schemaVersion: 'source-adapters.figma-source.v0',
    capturedAt: '2026-08-21T00:00:00.000Z',
    sourceMode: 'figma-api',
    source: {
      id: 'cruip-simple-light',
      type: 'figma-api',
    },
    figma: {
      fileKey: 'AbC123',
      nodeId: '201:2',
      sourceUrl: 'https://www.figma.com/file/AbC123/Cruip-Simple-Light?node-id=201-2',
      version: 'generation-quality-fixture-v1',
    },
    artifacts: {
      nodeTree: {
        path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
        sizeBytes: 9000,
        sha256: 'b'.repeat(64),
      },
      pngBaseline: {
        path: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
        sizeBytes: 4321,
        sha256: 'c'.repeat(64),
      },
      ...(input?.nodeAssets ? { nodeAssets: input.nodeAssets } : {}),
    },
    generation: {
      confidence: 'api-node-tree',
      preservedNodeTreeFields: ['children', 'text', 'fills'],
      nodeCount: 20,
      textNodeCount: 12,
      imageReferenceCount: 5,
      componentReferenceCount: 1,
    },
    warnings: [],
  } as const;
}

function namedSection(id: string, name: string, y: number, children: Record<string, unknown>[]) {
  return {
    id,
    name,
    type: 'FRAME',
    absoluteBoundingBox: { x: 0, y, width: 1440, height: 400 },
    children,
  };
}

function namedFrame(id: string, name: string, children: Record<string, unknown>[]) {
  return {
    id,
    name,
    type: 'FRAME',
    absoluteBoundingBox: { x: 100, y: 100, width: 240, height: 48 },
    children,
  };
}

function textNode(id: string, characters: string) {
  return {
    id,
    name: 'Text',
    type: 'TEXT',
    characters,
    absoluteBoundingBox: { x: 110, y: 110, width: 200, height: 24 },
  };
}

test('preserves nested visible text from Figma component properties as section-local content', () => {
  const figmaSourceArtifact = {
    schemaVersion: 'source-adapters.figma-source.v0',
    capturedAt: '2026-09-08T00:00:00.000Z',
    sourceMode: 'figma-api',
    source: {
      id: 'synkra:1:1',
      type: 'figma-api',
    },
    figma: {
      fileKey: 'SynkraKey',
      nodeId: '1:1',
      sourceUrl: 'https://www.figma.com/design/SynkraKey/Synkra?node-id=1-1',
    },
    artifacts: {
      nodeTree: {
        path: '/workspace/artifacts/synkra/source/figma-selected-nodes.json',
        sizeBytes: 1234,
        sha256: 'b'.repeat(64),
      },
      pngBaseline: {
        path: '/workspace/artifacts/synkra/source/renders/1-1.png',
        sizeBytes: 4321,
        sha256: 'c'.repeat(64),
      },
    },
    warnings: [],
  } as const;

  const designIr = createDesignIrFromFigmaNodeTree({
    sourceArtifact: figmaSourceArtifact,
    nodeTree: {
      nodes: {
        '1:1': {
          document: {
            id: '1:1',
            name: 'Synkra Landing',
            type: 'FRAME',
            absoluteBoundingBox: { x: 100, y: 200, width: 1280, height: 600 },
            children: [
              {
                id: '1:2',
                name: 'Announcement Bar',
                type: 'INSTANCE',
                absoluteBoundingBox: { x: 100, y: 200, width: 1280, height: 68 },
                componentProperties: {
                  'Description#1:9': {
                    type: 'TEXT',
                    value: 'Synkra AI v6 is live',
                  },
                },
                children: [],
              },
            ],
          },
        },
      },
    },
  });

  assert.equal(designIr.sections[0].nestedContent?.[0]?.text, 'Synkra AI v6 is live');
  assert.equal(designIr.sections[0].nestedContent?.[0]?.kind, 'text');
  assert.deepEqual(designIr.sections[0].nestedContent?.[0]?.relativeBounds, {
    x: 0,
    y: 0,
    width: 1280,
    height: 68,
  });
  assert.equal(designIr.coverage.nestedContent?.total, 1);
});
