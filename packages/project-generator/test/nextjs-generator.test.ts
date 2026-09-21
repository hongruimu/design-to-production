import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { generateNextJsProject, runProjectGenerationStage, writeGeneratedProject } from '../src/index.ts';
import { compileTypographyStyle } from '../src/typography-capability.ts';

const designIr = {
  schemaVersion: 'design-understanding.design-ir.v0',
  sourceArtifact: {
    sourceId: 'cruip-simple-light',
    sourceKind: 'figma-node-tree',
    originalPath: '/workspace/input/Cruip Simple Light.frame.json',
    rawPath: '/workspace/artifacts/raw/cruip-simple-light.json',
    metadataPath: '/workspace/artifacts/metadata/cruip-simple-light.json',
    sha256: 'a'.repeat(64),
    capturedAt: '2026-08-20T00:00:00.000Z',
  },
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
        ambiguities: [],
      },
      spacing: {
        paddingTop: 96,
        paddingRight: 24,
        paddingBottom: 96,
        paddingLeft: 24,
      },
      text: [
        {
          id: 'headline',
          text: 'Landing template for startups',
          role: 'heading',
          tokenRefs: ['typography.display', 'color.text.primary'],
        },
        {
          id: 'subhead',
          text: 'A simple light landing page generated from Design IR.',
          role: 'body',
          tokenRefs: ['color.text.primary'],
        },
      ],
      images: [
        {
          id: 'dashboard',
          alt: 'Dashboard preview',
          sourceRef: 'figma://node/dashboard',
        },
      ],
      buttons: [
        {
          id: 'primary',
          label: 'Start free trial',
          variant: 'primary',
        },
      ],
    },
  ],
  tokens: {
    colors: {
      'color.text.primary': '#0f172a',
      'color.background': '#ffffff',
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
} as const;

test('generates a maintainable Next.js project from Design IR', () => {
  const project = generateNextJsProject({ designIr, projectName: 'cruip-simple-light' });
  const paths = project.files.map((file) => file.path).sort();
  const packageJson = JSON.parse(project.files.find((file) => file.path === 'package.json')?.contents ?? '{}');
  const layout = project.files.find((file) => file.path === 'app/layout.tsx')?.contents ?? '';
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.deepEqual(paths, [
    'app/globals.css',
    'app/layout.tsx',
    'app/page.tsx',
    'next.config.mjs',
    'package.json',
    'public/assets/design-ir/dashboard.svg',
    'tsconfig.json',
  ]);
  assert.equal(packageJson.scripts.build, 'next build');
  assert.equal(packageJson.dependencies.next, '15.5.25');
  assert.equal(packageJson.dependencies['@fontsource/inter'], '5.3.0');
  assert.equal(packageJson.devDependencies.playwright, '1.63.0');
  assert.deepEqual(
    Object.entries({ ...packageJson.dependencies, ...packageJson.devDependencies })
      .filter(([, version]) => typeof version === 'string' && /^[~^]/.test(version as string)),
    []
  );
  assert.equal(packageJson.dependencies['@next/font'], undefined);
  assert.match(layout, /import '@fontsource\/inter\/400\.css';/);
  assert.match(layout, /import '@fontsource\/inter\/700\.css';/);
  assert.match(page, /<main className="page-shell">/);
  assert.match(page, /<section className="section section-hero">/);
  assert.match(page, /<h1>Landing template for startups<\/h1>/);
  assert.match(page, /<p>A simple light landing page generated from Design IR\.<\/p>/);
  assert.match(page, /<button className="button button-primary">Start free trial<\/button>/);
  assert.match(page, /alt="Dashboard preview"/);
  assert.match(page, /src="\/assets\/design-ir\/dashboard.svg"/);
  assert.doesNotMatch(page, /\/placeholder\.svg/);
  assert.doesNotMatch(page, /asset-visual-positioned/);
  assert.match(css, /--color-text-primary: #0f172a;/);
  assert.match(css, /gap: 24px;/);
});

test('writes generated files under the selected output directory', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'project-generator-'));

  try {
    const project = generateNextJsProject({ designIr, projectName: 'cruip-simple-light' });
    await writeGeneratedProject(project, workspace);

    const packageJson = JSON.parse(await readFile(path.join(workspace, 'package.json'), 'utf8'));
    const page = await readFile(path.join(workspace, 'app/page.tsx'), 'utf8');

    assert.equal(packageJson.name, 'cruip-simple-light');
    assert.match(page, /Generated from Design IR source cruip-simple-light/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('runs a stable project generation stage from a Design IR file', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'project-generator-stage-'));
  const designIrPath = path.join(workspace, 'design-ir.json');
  const outputDirectory = path.join(workspace, 'generated', 'cruip-simple-light');

  try {
    await writeFile(designIrPath, `${JSON.stringify(designIr, null, 2)}\n`, 'utf8');

    const result = await runProjectGenerationStage({
      designIrPath,
      outputDirectory,
      projectName: 'Cruip Simple Light',
      generatedAt: '2026-08-21T00:00:00.000Z',
    });

    const page = await readFile(path.join(outputDirectory, 'app/page.tsx'), 'utf8');

    assert.equal(result.status, 'passed');
    assert.equal(result.framework, 'nextjs');
    assert.equal(result.projectName, 'cruip-simple-light');
    assert.equal(result.designIrPath, designIrPath);
    assert.equal(result.outputDirectory, outputDirectory);
    assert.equal(result.generatedAt, '2026-08-21T00:00:00.000Z');
    assert.equal(result.typographyReport.capability, 'Font Metrics and Fallback');
    assert.equal(result.typographyReport.findings.length, 2);
    assert.equal(result.typographyReport.findings[0]?.code, 'typography-missing');
    assert.deepEqual(result.generatedFiles.sort(), [
      'app/globals.css',
      'app/layout.tsx',
      'app/page.tsx',
      'next.config.mjs',
      'package.json',
      'public/assets/design-ir/dashboard.svg',
      'tsconfig.json',
    ]);
    assert.match(page, /Generated from Design IR source cruip-simple-light/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('generates semantic major sections from multi-section Design IR', () => {
  const project = generateNextJsProject({ designIr: multiSectionDesignIr, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /<header className="section section-header" data-section-kind="header">/);
  assert.match(page, /<section className="section section-hero" data-section-kind="hero">/);
  assert.match(page, /<section className="section section-product-preview" data-section-kind="product-preview">/);
  assert.match(page, /<section className="section section-feature-section" data-section-kind="feature-section">/);
  assert.match(page, /<section className="section section-testimonial" data-section-kind="testimonial">/);
  assert.match(page, /<section className="section section-cta" data-section-kind="cta">/);
  assert.match(page, /<footer className="section section-footer" data-section-kind="footer">/);
  assert.match(page, /The website builder you’re looking for/);
  assert.match(page, /Instant Analytics/);
  assert.match(page, /Top startups love Simple/);
});

test('uses Design IR asset references instead of placeholder assets', () => {
  const project = generateNextJsProject({ designIr: multiSectionDesignIr, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const assetPaths = project.files.map((file) => file.path).filter((filePath) => filePath.startsWith('public/assets/design-ir/')).sort();

  assert.deepEqual(assetPaths, [
    'public/assets/design-ir/globe-asset.svg',
    'public/assets/design-ir/integration-asset.svg',
    'public/assets/design-ir/product-preview-asset.svg',
  ]);
  assert.match(page, /src="\/assets\/design-ir\/product-preview-asset.svg"/);
  assert.match(page, /data-source-ref="figma:\/\/image\/terminal-preview"/);
  assert.match(page, /data-source-ref="figma:\/\/image\/integration-network"/);
  assert.match(page, /data-source-ref="figma:\/\/image\/globe-visual"/);
  assert.doesNotMatch(page, /\/placeholder\.svg/);
});

test('references provider-exported Design IR node assets from generated public assets', () => {
  const project = generateNextJsProject({ designIr: designIrWithProviderExportedAssets, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const exportedAsset = project.files.find((file) => file.path === 'public/assets/design-ir/product-preview-node-export.png');

  assert.equal(exportedAsset?.sourcePath, '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/product-preview.png');
  assert.equal(exportedAsset?.contents, undefined);
  assert.match(page, /src="\/assets\/design-ir\/product-preview-node-export\.png"/);
  assert.match(page, /data-source-ref="figma:\/\/node\/product-preview"/);
  assert.match(page, /data-asset-kind="node-export"/);
  assert.doesNotMatch(page, /product-preview-node-export\.svg/);
  assert.doesNotMatch(page, /\/placeholder\.svg/);
});

test('copies provider-exported Design IR assets when writing a generated project', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'project-generator-assets-'));

  try {
    const sourceAssetPath = path.join(workspace, 'artifacts', 'experiment-01-cruip-simple-light', 'source', 'assets', 'product-preview.png');
    const outputDirectory = path.join(workspace, 'generated', 'cruip-simple-light');
    await mkdir(path.dirname(sourceAssetPath), { recursive: true });
    await writeFile(sourceAssetPath, new Uint8Array([137, 80, 78, 71]));

    const project = generateNextJsProject({
      designIr: designIrWithProviderExportedAssetsFrom(sourceAssetPath),
      projectName: 'Cruip Simple Light',
    });
    await writeGeneratedProject(project, outputDirectory);

    const copiedAsset = await readFile(path.join(outputDirectory, 'public/assets/design-ir/product-preview-node-export.png'));
    const page = await readFile(path.join(outputDirectory, 'app/page.tsx'), 'utf8');

    assert.equal(copiedAsset.toString('hex'), '89504e47');
    assert.match(page, /src="\/assets\/design-ir\/product-preview-node-export\.png"/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('rejects provider-exported Design IR assets outside the source artifact tree', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'project-generator-unsafe-assets-'));

  try {
    const unsafeAssetPath = path.join(workspace, 'outside-source', 'secret.png');
    const outputDirectory = path.join(workspace, 'generated', 'cruip-simple-light');
    await mkdir(path.dirname(unsafeAssetPath), { recursive: true });
    await writeFile(unsafeAssetPath, new Uint8Array([1, 2, 3]));

    const project = generateNextJsProject({
      designIr: designIrWithProviderExportedAssetsFrom(
        unsafeAssetPath,
        path.join(workspace, 'artifacts', 'experiment-01-cruip-simple-light', 'source')
      ),
      projectName: 'Cruip Simple Light',
    });

    await assert.rejects(
      writeGeneratedProject(project, outputDirectory),
      /Provider asset sourcePath must be inside the source artifact tree/
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('removes stale generated Design IR assets before writing regenerated output', async () => {
  const workspace = await mkdtemp(path.join(tmpdir(), 'project-generator-stale-assets-'));

  try {
    const sourceAssetPath = path.join(workspace, 'artifacts', 'experiment-01-cruip-simple-light', 'source', 'assets', 'product-preview.png');
    const outputDirectory = path.join(workspace, 'generated', 'cruip-simple-light');
    const staleAssetPath = path.join(outputDirectory, 'public/assets/design-ir/stale-asset.svg');
    await mkdir(path.dirname(sourceAssetPath), { recursive: true });
    await mkdir(path.dirname(staleAssetPath), { recursive: true });
    await writeFile(sourceAssetPath, new Uint8Array([137, 80, 78, 71]));
    await writeFile(staleAssetPath, '<svg />', 'utf8');

    const project = generateNextJsProject({
      designIr: designIrWithProviderExportedAssetsFrom(sourceAssetPath),
      projectName: 'Cruip Simple Light',
    });
    await writeGeneratedProject(project, outputDirectory);

    await assert.rejects(readFile(staleAssetPath), /ENOENT/);
    assert.equal(
      (await readFile(path.join(outputDirectory, 'public/assets/design-ir/product-preview-node-export.png'))).toString('hex'),
      '89504e47'
    );
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('keeps multi-section generated pages instead of full-page screenshot substitution', () => {
  const project = generateNextJsProject({ designIr: multiSectionDesignIr, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const majorSectionCount = (page.match(/data-section-kind=/g) ?? []).length;

  assert.equal(majorSectionCount, 8);
  assert.doesNotMatch(page, /figma-frame\.png/);
  assert.doesNotMatch(page, /full-page-node-export/);
  assert.doesNotMatch(page, /full-page-screenshot/);
});

test('does not collapse generated pages into a root-frame node export', () => {
  const project = generateNextJsProject({ designIr: designIrWithRootNodeExport, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const majorSectionCount = (page.match(/data-section-kind=/g) ?? []).length;

  assert.equal(majorSectionCount, 8);
  assert.doesNotMatch(page, /full-page-node-export/);
  assert.doesNotMatch(page, /figma-frame\.png/);
});

test('does not render full-section visual-region exports over semantic section content', () => {
  const project = generateNextJsProject({ designIr: designIrWithFullSectionVisualRegionExport, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const assetPaths = project.files.map((file) => file.path);

  assert.match(page, /The website builder you’re looking for/);
  assert.match(page, /Start Free Trial/);
  assert.doesNotMatch(page, /hero-full-section-node-export/);
  assert.equal(assetPaths.some((filePath) => filePath.includes('hero-full-section-node-export')), false);
});

test('renders full-section visual-region exports when the section has no semantic content', () => {
  const project = generateNextJsProject({ designIr: designIrWithEmptyFullSectionVisualRegionExport, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const assetPaths = project.files.map((file) => file.path);

  assert.match(page, /product-preview-node-export\.png/);
  assert.match(page, /data-source-ref="figma:\/\/node\/product-preview"/);
  assert.ok(assetPaths.includes('public/assets/design-ir/product-preview-node-export.png'));
});

test('renders explicit degraded visual-region fallback records without semantic promotion', () => {
  const project = generateNextJsProject({ designIr: designIrWithExplicitVisualRegionFallback, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const assetPaths = project.files.map((file) => file.path);

  assert.match(page, /className="visual-region-fallback"/);
  assert.match(page, /data-semantic-status="degraded-visual-fallback"/);
  assert.match(page, /data-fallback-reason="empty-section"/);
  assert.match(page, /backgroundImage: 'url\(\/assets\/design-ir\/feature-region-fallback\.png\)'/);
  assert.match(page, /backgroundPosition: '-0px -100px'/);
  assert.match(page, /backgroundSize: '720px 2042px'/);
  assert.ok(assetPaths.includes('public/assets/design-ir/feature-region-fallback.png'));
  assert.doesNotMatch(page, /Feature Grid content was recognized/);
});

test('compiles announcement fallback text and actions into source-backed DOM', () => {
  const project = generateNextJsProject({
    designIr: designIrWithAnnouncementTextActionSemantics,
    projectName: 'Generic Product',
  });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.doesNotMatch(page, /className="visual-region-fallback"/);
  assert.match(page, /className="text-action-semantic text-action-semantic-body text-action-semantic-positioned"/);
  assert.match(page, /data-text-action-semantic-id="generic-announcement-copy"/);
  assert.match(page, /Generic AI v6 is live/);
  assert.match(page, /<button type="button" className="text-action-semantic text-action-semantic-action text-action-semantic-positioned"/);
  assert.match(page, /data-text-action-semantic-id="generic-announcement-action"/);
  assert.match(page, /Read release notes/);
  assert.match(css, /\.text-action-semantic-positioned \{/);
  assert.equal(project.textActionSemanticsReport.capability, 'Text/Action Semantics');
  assert.equal(project.textActionSemanticsReport.applied, true);
  assert.deepEqual(project.textActionSemanticsReport.appliedSections.map((section) => section.sectionId), ['generic-announcement']);
  assert.equal(project.textActionSemanticsReport.appliedSections[0]?.retainedRasterFallbacks, 0);
  assert.equal(project.textActionSemanticsReport.findings.at(-1)?.code, 'text-action-semantics-applied');
  assert.equal(project.textActionSemanticsReport.fallbackRetirement?.applied, true);
});

test('retires announcement visual-region fallback when text/action facts are sufficient', () => {
  const project = generateNextJsProject({
    designIr: designIrWithAnnouncementTextActionSemantics,
    projectName: 'Generic Product',
  });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const assetPaths = project.files.map((file) => file.path);

  assert.doesNotMatch(page, /className="visual-region-fallback"/);
  assert.doesNotMatch(page, /generic-announcement-fallback\.png/);
  assert.equal(assetPaths.some((filePath) => filePath.includes('generic-announcement-fallback')), false);
  assert.match(page, /className="text-action-semantic text-action-semantic-body text-action-semantic-positioned"/);
  assert.match(page, /className="text-action-semantic text-action-semantic-action text-action-semantic-positioned"/);
  assert.equal(project.textActionSemanticsReport.appliedSections[0]?.retainedRasterFallbacks, 0);
  assert.equal(project.textActionSemanticsReport.fallbackRetirement.applied, true);
  assert.equal(project.textActionSemanticsReport.fallbackRetirement.retiredSections[0]?.sectionId, 'generic-announcement');
  assert.equal(project.textActionSemanticsReport.fallbackRetirement.preservedSections.length, 0);
});

test('preserves mobile announcement fallback when retirement would be visually unsafe', () => {
  const mobileAnnouncementDesignIr = {
    ...designIrWithAnnouncementTextActionSemantics,
    page: {
      ...designIrWithAnnouncementTextActionSemantics.page,
      width: 402,
      height: 106,
    },
    sections: [
      {
        ...designIrWithAnnouncementTextActionSemantics.sections[0],
        sourceNode: {
          ...designIrWithAnnouncementTextActionSemantics.sections[0].sourceNode,
          bounds: { x: 0, y: 0, width: 402, height: 106 },
        },
        visualRegionFallbacks: [
          {
            ...designIrWithAnnouncementTextActionSemantics.sections[0].visualRegionFallbacks[0],
            bounds: { x: 0, y: 0, width: 402, height: 106 },
            canvas: { width: 402, height: 106 },
          },
        ],
      },
    ],
  } as const;
  const project = generateNextJsProject({ designIr: mobileAnnouncementDesignIr, projectName: 'Generic Product' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /className="visual-region-fallback"/);
  assert.equal(project.textActionSemanticsReport.fallbackRetirement?.applied, false);
  assert.equal(project.textActionSemanticsReport.fallbackRetirement?.preservedSections[0]?.reason, 'small-viewport-visual-risk');
});

test('preserves unsupported fallback sections without text/action semantic compilation', () => {
  const unsupportedDesignIr = {
    ...designIrWithAnnouncementTextActionSemantics,
    sections: [
      {
        ...designIrWithAnnouncementTextActionSemantics.sections[0],
        id: 'generic-feature-card',
        name: 'Feature Card',
        sourceNode: {
          ...designIrWithAnnouncementTextActionSemantics.sections[0].sourceNode,
          id: 'generic-feature-card',
          name: 'Feature Card',
        },
      },
    ],
  } as const;
  const project = generateNextJsProject({ designIr: unsupportedDesignIr, projectName: 'Generic Product' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /className="visual-region-fallback"/);
  assert.doesNotMatch(page, /text-action-semantic/);
  assert.equal(project.textActionSemanticsReport.applied, false);
  assert.equal(project.textActionSemanticsReport.unsupportedSections[0]?.sectionId, 'generic-feature-card');
  assert.equal(project.textActionSemanticsReport.unsupportedSections[0]?.reason, 'unsupported-section-role');
});

test('applies text/action semantics from Design IR facts without benchmark-specific keys', () => {
  const genericCookieBannerDesignIr = {
    ...designIrWithAnnouncementTextActionSemantics,
    sourceArtifact: {
      ...designIrWithAnnouncementTextActionSemantics.sourceArtifact,
      sourceId: 'unrelated-local-fixture',
      originalPath: '/tmp/unrelated-design-source.json',
      rawPath: '/tmp/unrelated-raw.json',
      metadataPath: '/tmp/unrelated-metadata.json',
    },
    page: {
      id: 'unrelated-page-id',
      name: 'Unrelated Fixture',
      width: 1280,
      height: 96,
    },
    sections: [
      {
        ...designIrWithAnnouncementTextActionSemantics.sections[0],
        id: 'unrelated-cookie-banner',
        name: 'Cookie Banner',
        kind: 'ambiguous',
        sourceNode: {
          ...designIrWithAnnouncementTextActionSemantics.sections[0].sourceNode,
          id: 'unrelated-node-id',
          name: 'Cookie Banner',
        },
        semantic: {
          ...designIrWithAnnouncementTextActionSemantics.sections[0].semantic,
          provenance: {
            sourceNodeId: 'unrelated-node-id',
            sourceNodeName: 'Cookie Banner',
            sourceNodeType: 'INSTANCE',
            extraction: 'section-classification',
          },
        },
      },
    ],
  } as const;
  const project = generateNextJsProject({ designIr: genericCookieBannerDesignIr, projectName: 'Unrelated Fixture' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /data-text-action-semantic-section-id="unrelated-cookie-banner"/);
  assert.equal(project.textActionSemanticsReport.appliedSections[0]?.sectionId, 'unrelated-cookie-banner');
});

test('renders source-semantics-missing visual fallback without diagnostic or semantic overlays', () => {
  const project = generateNextJsProject({
    designIr: {
      ...multiSectionDesignIr,
      page: { id: '1:1', name: 'Synkra Landing', width: 402, height: 6623 },
      sections: [
        {
          ...section('stats-unknown', 'Stats Section: The Blueprint of Precision', 'ambiguous', ['Visible semantic copy'], [], []),
          layout: {
            intent: 'ambiguous',
            ambiguities: ['Could not classify Figma node "Stats Section" as a supported landing page section.'],
          },
          sourceNode: {
            id: 'stats-unknown',
            name: 'Stats Section',
            type: 'FRAME',
            bounds: { x: 0, y: 821, width: 402, height: 616 },
          },
          visualRegionFallbacks: [
            {
              id: 'stats-unknown-fallback',
              kind: 'visual-region-fallback',
              sourceNodeId: 'stats-unknown',
              viewportId: 'mobile',
              bounds: { x: 0, y: 821, width: 402, height: 616 },
              assetPath: '/workspace/artifacts/experiment-03/source/renders/landing-mobile.png',
              assetHash: 'f'.repeat(64),
              confidence: 'source-backed-page-crop',
              fallbackReason: 'source-semantics-missing',
              semanticStatus: 'degraded-visual-fallback',
              unclassified: ['internal component semantics unavailable'],
              canvas: { width: 564, height: 6624 },
            },
          ],
        },
        {
          ...section('footer', 'Footer', 'footer', [], [], []),
          sourceNode: {
            id: 'footer',
            name: 'Footer',
            type: 'FRAME',
            bounds: { x: 0, y: 1437, width: 402, height: 390 },
          },
          visualRegionFallbacks: [
            {
              id: 'footer-fallback',
              kind: 'visual-region-fallback',
              sourceNodeId: 'footer',
              viewportId: 'mobile',
              bounds: { x: 0, y: 1437, width: 402, height: 390 },
              assetPath: '/workspace/artifacts/experiment-03/source/renders/landing-mobile.png',
              assetHash: 'e'.repeat(64),
              confidence: 'source-backed-page-crop',
              fallbackReason: 'empty-section',
              semanticStatus: 'degraded-visual-fallback',
              unclassified: ['internal component semantics unavailable'],
              canvas: { width: 564, height: 6624 },
            },
          ],
        },
      ],
    },
    projectName: 'Synkra',
  });

  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /data-fallback-reason="source-semantics-missing"/);
  assert.match(page, /<main className="page-shell page-shell-bounds" style=\{\{ width: 564, minHeight: 6623 \}\}>/);
  assert.match(page, /<section className="section section-ambiguous section-bounds section-page-positioned section-visual-region-fallback" data-section-kind="ambiguous" style=\{\{ left: 0, top: 821, width: 564, minHeight: 616 \}\}>/);
  assert.match(page, /<footer className="section section-footer section-bounds section-page-positioned section-visual-region-fallback" data-section-kind="footer" style=\{\{ left: 0, top: 1437, width: 564, minHeight: 390 \}\}>/);
  assert.match(page, /style=\{\{ width: 564, height: 616/);
  assert.match(page, /style=\{\{ width: 564, height: 390/);
  assert.match(page, /backgroundPosition: '-0px -821px'/);
  assert.match(page, /backgroundSize: '564px 6624px'/);
  assert.doesNotMatch(page, /Visible semantic copy/);
  assert.doesNotMatch(page, /Layout needs review/);
});

test('skips semantic section exports and fallback assets covered by provider node exports', () => {
  const project = generateNextJsProject({ designIr: designIrWithHybridProviderAssets, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const assetPaths = project.files.map((file) => file.path).filter((filePath) => filePath.startsWith('public/assets/design-ir/')).sort();

  assert.ok(assetPaths.includes('public/assets/design-ir/illustration-node-export.png'));
  assert.equal(assetPaths.some((filePath) => filePath.includes('hero-node-export')), false);
  assert.equal(assetPaths.some((filePath) => filePath.includes('terminal-image-asset')), false);
  assert.match(page, /src="\/assets\/design-ir\/illustration-node-export\.png"/);
  assert.doesNotMatch(page, /hero-node-export\.png/);
  assert.doesNotMatch(page, /terminal-image-asset\.svg/);
  assert.doesNotMatch(page, /npm login --registry/);
  assert.doesNotMatch(page, /data-source-ref="\/workspace\//);
  assert.match(page, /data-source-ref="figma:\/\/node\/illustration"/);
});

test('suppresses covered decorative text while preserving primary semantic content', () => {
  const project = generateNextJsProject({ designIr: designIrWithCoveredDecorativeText, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /The website builder you’re looking for/);
  assert.match(page, /Simple is a modern website builder powered by AI\./);
  assert.match(page, /Start Free Trial/);
  assert.doesNotMatch(page, /npm login --registry/);
  assert.match(page, /src="\/assets\/design-ir\/illustration-node-export\.png"/);
});

test('renders Figma bounds-aware sections and visual assets without generic vertical stacking', () => {
  const project = generateNextJsProject({ designIr: designIrWithBoundsAwareProviderAssets, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /<section className="section section-hero section-bounds" data-section-kind="hero" style=\{\{ minHeight: 600 \}\}>/);
  assert.match(page, /<div className="section-content section-content-bounds" style=\{\{ maxWidth: 720 \}\}>/);
  assert.match(page, /className="asset-visual asset-visual-positioned asset-visual-source-backed" src="\/assets\/design-ir\/illustration-node-export\.png"/);
  assert.match(page, /style=\{\{ left: 100, top: 220, width: 520, height: 260, objectFit: 'fill' \}\}/);
  assert.match(css, /\.section-content-bounds/);
  assert.match(css, /\.asset-visual-positioned/);
});

test('renders source-backed provider assets without fallback image chrome', () => {
  const project = generateNextJsProject({ designIr: designIrWithBoundsAwareProviderAssets, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /className="asset-visual asset-visual-positioned asset-visual-source-backed" src="\/assets\/design-ir\/illustration-node-export\.png"/);
  assert.match(css, /\.asset-visual-source-backed \{\n  border: 0;\n  border-radius: 0;\n\}/);
  assert.match(css, /\.asset-visual \{\n  width: min\(100%, 720px\);\n  border: 1px solid #d1d5db;\n  border-radius: 24px;\n\}/);
});

test('keeps provider export failure diagnostics out of visible generated pages', () => {
  const project = generateNextJsProject({ designIr: designIrWithFailedProviderExportDiagnostic, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const assetPaths = project.files.map((file) => file.path).filter((filePath) => filePath.startsWith('public/assets/design-ir/'));

  assert.doesNotMatch(page, /Layout needs review/);
  assert.doesNotMatch(page, /Figma node asset export failed/);
  assert.doesNotMatch(page, /fetch failed/);
  assert.equal(assetPaths.some((filePath) => filePath.includes('failed-shapes-node-export')), false);
});

test('renders positioned semantic text and buttons when source bounds are available', () => {
  const project = generateNextJsProject({ designIr: designIrWithPositionedSemanticElements, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /<h1 className="text-node text-node-positioned" style=\{\{ left: 40, top: 30, width: 480, minHeight: 120, fontFamily: 'Inter Display, Inter, system-ui, sans-serif', fontSize: 64, lineHeight: '64px', fontWeight: 700, letterSpacing: '-0\.5px', textAlign: 'center' \}\}>The website builder you’re looking for<\/h1>/);
  assert.match(page, /<p className="text-node text-node-positioned" style=\{\{ left: 72, top: 170, width: 420, minHeight: 56, fontSize: 20, lineHeight: '28px', fontWeight: 400, textAlign: 'left' \}\}>Simple is powered by AI\.<\/p>/);
  assert.match(page, /<button className="button button-primary button-positioned" style=\{\{ left: 220, top: 260, width: 140, minHeight: 44 \}\}>Start Free Trial<\/button>/);
  assert.doesNotMatch(page, /<span className="text-label">Start Free Trial<\/span>/);
  assert.match(css, /\.text-node-positioned/);
  assert.match(css, /\.button-positioned \{[\s\S]*padding: 0;[\s\S]*display: flex;[\s\S]*align-items: center;[\s\S]*justify-content: center;/);
  assert.match(css, /\.section-content-bounds > :not\(\.section-source-background\):not\(\.section-decoration\):not\(\.asset-visual-positioned\):not\(\.visual-region-fallback\):not\(\.text-node-positioned\):not\(\.button-positioned\)/);
});

test('keeps centered text fallback offset when the requested font is unavailable', () => {
  const project = generateNextJsProject({ designIr: designIrWithUnavailableCenteredFont, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /fontFamily: 'Acme Sans, Inter, system-ui, sans-serif'[^}]*textAlign: 'center', transform: 'translateX\(-3px\)'/);
  assert.equal(project.typographyReport.findings[0]?.code, 'font-unavailable');
});

test('keeps typography fallback behavior independent from source identity', () => {
  const renamedDesignIr = {
    ...designIrWithUnavailableCenteredFont,
    sourceArtifact: {
      ...designIrWithUnavailableCenteredFont.sourceArtifact,
      sourceId: 'renamed-source',
      rawPath: '/workspace/artifacts/raw/renamed-source.json',
      metadataPath: '/workspace/artifacts/metadata/renamed-source.json',
    },
    page: {
      ...designIrWithUnavailableCenteredFont.page,
      id: 'renamed-page',
      name: 'Renamed Page',
    },
  };
  const originalProject = generateNextJsProject({ designIr: designIrWithUnavailableCenteredFont, projectName: 'Cruip Simple Light' });
  const renamedProject = generateNextJsProject({ designIr: renamedDesignIr, projectName: 'Renamed Source' });
  const originalPage = originalProject.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const renamedPage = renamedProject.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const typographyStyle = /fontFamily: 'Acme Sans, Inter, system-ui, sans-serif'[^}]*transform: 'translateX\(-3px\)'/;

  assert.match(originalPage, typographyStyle);
  assert.match(renamedPage, typographyStyle);
  assert.deepEqual(originalProject.typographyReport, renamedProject.typographyReport);
});

test('compiles explicit typography facts through a reportable capability seam', () => {
  const result = compileTypographyStyle({
    typography: {
      fontFamily: 'Acme Sans',
      fontSize: 32,
      lineHeight: 40,
      fontWeight: 600,
      fontStyle: 'italic',
      letterSpacing: -0.25,
      textAlign: 'center',
      confidence: 0.92,
      provenance: [{ source: 'figma', nodeId: '1:2', property: 'style.fontFamily' }],
    },
    sourceBounds: { x: 0, y: 0, width: 240, height: 40 },
    fontAvailability: {
      defaultFamily: 'Inter',
      sourceFontKeys: new Set(),
      bundledInterWeights: new Set([400, 700]),
    },
  });

  assert.deepEqual(result.styleEntries, [
    "fontFamily: 'Acme Sans, Inter, system-ui, sans-serif'",
    'fontSize: 32',
    "lineHeight: '40px'",
    'fontWeight: 600',
    "fontStyle: 'italic'",
    "letterSpacing: '-0.25px'",
    "textAlign: 'center'",
    "transform: 'translateX(-3px)'",
  ]);
  assert.deepEqual(result.report.findings, [
    {
      code: 'font-unavailable',
      stage: 'project-generator',
      category: 'Typography and text layout',
      candidateCapability: 'Font Metrics and Fallback',
      severity: 'degraded',
      message: "Font family 'Acme Sans' is not available; using fallback stack 'Inter, system-ui, sans-serif'.",
    },
  ]);
});

test('records unclassified typography findings when typography facts are missing', () => {
  const result = compileTypographyStyle({
    fontAvailability: {
      defaultFamily: 'Inter',
      sourceFontKeys: new Set(),
      bundledInterWeights: new Set([400]),
    },
  });

  assert.deepEqual(result.styleEntries, []);
  assert.equal(result.hasStableFont, false);
  assert.deepEqual(result.report.findings, [
    {
      code: 'typography-missing',
      stage: 'project-generator',
      category: 'unclassified',
      candidateCapability: 'Font Metrics and Fallback',
      severity: 'degraded',
      message: 'Typography facts are missing; generated output preserves legacy fallback behavior without inferring hidden text metrics.',
    },
  ]);
});

test('records unclassified typography findings for ambiguous facts', () => {
  const result = compileTypographyStyle({
    typography: {
      fontFamily: 'Inter',
      fontSize: 18,
      lineHeight: 24,
      fontWeight: 400,
      ambiguities: ['line-height inferred from source bounds'],
    },
    fontAvailability: {
      defaultFamily: 'Inter',
      sourceFontKeys: new Set(),
      bundledInterWeights: new Set([400]),
    },
  });

  assert.deepEqual(result.report.findings, [
    {
      code: 'typography-ambiguous',
      stage: 'project-generator',
      category: 'unclassified',
      candidateCapability: 'Font Metrics and Fallback',
      severity: 'degraded',
      message: 'Typography contains ambiguous facts: line-height inferred from source bounds.',
    },
  ]);
});

test('copies declared source font assets and emits font-face rules', () => {
  const project = generateNextJsProject({ designIr: designIrWithSourceFontAssets, projectName: 'Cruip Simple Light' });
  const packageJson = JSON.parse(project.files.find((file) => file.path === 'package.json')?.contents ?? '{}');
  const layout = project.files.find((file) => file.path === 'app/layout.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';
  const fontFiles = project.files.filter((file) => file.path.startsWith('public/fonts/')).sort((left, right) => left.path.localeCompare(right.path));

  assert.doesNotMatch(layout, /@fontsource\/inter\/400\.css/);
  assert.deepEqual(fontFiles.map((file) => file.path), [
    'public/fonts/Inter-Bold.woff2',
    'public/fonts/Inter-Regular.woff2',
    'public/fonts/InterTight-Bold.woff2',
  ]);
  assert.equal(fontFiles[0].sourcePath, '/workspace/artifacts/experiment-01-cruip-simple-light/source/fonts/Inter-Bold.woff2');
  assert.equal(fontFiles[0].allowedSourceRoot, '/workspace/artifacts/experiment-01-cruip-simple-light/source/fonts');
  assert.match(css, /@font-face \{\n  font-family: 'Inter';\n  font-style: normal;\n  font-weight: 400;\n  font-display: swap;\n  src: url\('\/fonts\/Inter-Regular\.woff2'\) format\('woff2'\);\n\}/);
  assert.match(css, /@font-face \{\n  font-family: 'Inter Display';\n  font-style: normal;\n  font-weight: 700;\n  font-display: swap;\n  src: url\('\/fonts\/Inter-Bold\.woff2'\) format\('woff2'\);\n\}/);
  assert.match(css, /@font-face \{\n  font-family: 'Inter Tight';\n  font-style: normal;\n  font-weight: 700;\n  font-display: swap;\n  src: url\('\/fonts\/InterTight-Bold\.woff2'\) format\('woff2'\);\n\}/);
});

test('preserves explicit Figma text line breaks in generated semantic text', () => {
  const project = generateNextJsProject({ designIr: designIrWithExplicitLineBreakText, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /The website builder you’re <br \/>looking for/);
  assert.match(page, /Simple is powered by AI <br \/>for startup teams\./);
  assert.match(css, /\.text-node-positioned \{[\s\S]*-webkit-font-smoothing: antialiased;[\s\S]*text-rendering: geometricPrecision;[\s\S]*font-synthesis: none;/);
});

test('renders source-styled buttons with Figma frame dimensions and visual fills', () => {
  const project = generateNextJsProject({ designIr: designIrWithSourceStyledButtons, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /<button className="button button-primary button-positioned" style=\{\{ left: 220, top: 300, width: 148, height: 44, backgroundImage: 'linear-gradient\(to bottom, rgba\(59, 130, 246, 1\) 0%, rgba\(37, 99, 235, 1\) 100%\)', borderRadius: 8, color: '#eff6ff' \}\}>Start Free Trial -&gt;<\/button>/);
  assert.match(css, /\.button \{[\s\S]*white-space: nowrap;/);
});

test('distinguishes plain text actions from outlined secondary buttons', () => {
  const project = generateNextJsProject({ designIr: designIrWithSecondaryButtonStyles, projectName: 'Responsive Landing Page' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /<button className="button button-secondary button-plain button-positioned"[^>]*>Log In<\/button>/);
  assert.match(page, /<button className="button button-secondary button-positioned"[^>]*borderRadius: 8[^>]*>Pricing &amp; FAQ<\/button>/);
  assert.match(css, /\.button-secondary \{[\s\S]*background: transparent;[\s\S]*border: 1px solid #e5e7eb;/);
  assert.match(css, /\.button-plain \{[\s\S]*border-color: transparent;[\s\S]*width: auto !important;/);
});

test('derives pricing cards and FAQ separators from semantic source bounds', () => {
  const project = generateNextJsProject({ designIr: designIrWithSemanticSectionDecorations, projectName: 'Responsive Landing Page' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.equal((page.match(/pricing-card-decoration/g) ?? []).length, 2);
  assert.match(page, /className="section-decoration pricing-card-decoration" aria-hidden="true" style=\{\{ left: 80, top: 265, width: 400, height: 559 \}\}/);
  assert.equal((page.match(/faq-separator-decoration/g) ?? []).length, 2);
  assert.match(css, /\.pricing-card-decoration \{[\s\S]*border: 1px solid #e5e7eb;[\s\S]*border-radius: 8px;[\s\S]*box-shadow:/);
  assert.match(css, /\.faq-separator-decoration \{[\s\S]*height: 1px;[\s\S]*background: #e5e7eb;/);
});

test('applies Layout Stack only to supported repeated sections with fallback findings', () => {
  const project = generateNextJsProject({ designIr: designIrWithSemanticSectionDecorations, projectName: 'Responsive Landing Page' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.equal(project.layoutStackReport.capability, 'Layout Stack / Repeated Section Composition');
  assert.equal(project.layoutStackReport.applied, true);
  assert.deepEqual(project.layoutStackReport.appliedSections.map((section) => section.sectionId), ['pricing']);
  assert.equal(project.layoutStackReport.unsupportedSections[0]?.sectionId, 'faq');
  assert.equal(project.layoutStackReport.findings.at(-1)?.code, 'layout-stack-applied');
  assert.match(page, /<section className="section section-pricing section-bounds section-page-positioned section-layout-stack" data-section-kind="pricing"/);
  assert.match(page, /<div className="section-content section-content-bounds section-layout-stack-content" style=\{\{ maxWidth: 1440 \}\}>/);
  assert.doesNotMatch(page, /section-faq section-bounds section-page-positioned section-layout-stack/);
  assert.match(css, /\.section-layout-stack-content \{[\s\S]*align-items: stretch;/);
  assert.match(css, /@media \(max-width: 900px\) \{[\s\S]*\.section-layout-stack-content \{[\s\S]*display: grid;/);
});

test('supports Font Metrics-only baseline candidate replay without changing default capabilities', () => {
  const defaultProject = generateNextJsProject({ designIr: designIrWithSemanticSectionDecorations, projectName: 'Responsive Landing Page' });
  const candidateProject = generateNextJsProject({
    designIr: designIrWithSemanticSectionDecorations,
    projectName: 'Responsive Landing Page',
    generationProfile: 'font-metrics-baseline-candidate',
  });
  const packageJson = JSON.parse(candidateProject.files.find((file) => file.path === 'package.json')?.contents ?? '{}');
  const page = candidateProject.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = candidateProject.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.equal(defaultProject.generationProfile.name, 'default');
  assert.equal(defaultProject.layoutStackReport.applied, true);
  assert.equal(defaultProject.responsiveConstraintsReport.applied, true);
  assert.equal(candidateProject.generationProfile.name, 'font-metrics-baseline-candidate');
  assert.equal(candidateProject.layoutStackReport.applied, false);
  assert.equal(candidateProject.layoutStackReport.findings[0]?.code, 'layout-stack-not-applied');
  assert.equal(candidateProject.responsiveConstraintsReport.applied, false);
  assert.equal(candidateProject.responsiveConstraintsReport.findings[0]?.code, 'responsive-not-applied');
  assert.equal(packageJson.dependencies['@fontsource/inter'], '5.3.0');
  assert.equal(packageJson.dependencies.next, '15.5.25');
  assert.equal(packageJson.devDependencies.playwright, '1.63.0');
  assert.doesNotMatch(page, /section-layout-stack/);
  assert.doesNotMatch(css, /section-layout-stack-content/);
  assert.doesNotMatch(css, /@media \(max-width: 900px\)/);
});

test('renders Figma text linear gradients as clipped text fills', () => {
  const project = generateNextJsProject({ designIr: designIrWithGradientText, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /<h2 className="text-node text-node-positioned" style=\{\{ left: 162, top: 198, width: 1117, minHeight: 348, fontSize: 348, lineHeight: '348px', fontWeight: 700, backgroundImage: 'linear-gradient\(to bottom, rgba\(229, 231, 235, 1\) 0%, rgba\(243, 244, 246, 0\.31\) 96\.5%\)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent', WebkitTextFillColor: 'transparent' \}\}>Simple<\/h2>/);
});

test('uses Figma source section bounds as page coordinates for multi-section pages', () => {
  const project = generateNextJsProject({ designIr: designIrWithPageCoordinateSections, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /<main className="page-shell page-shell-bounds page-responsive-constraints" style=\{\{ width: 1440, minHeight: 1600 \}\}>/);
  assert.match(css, /\.page-shell-bounds \{\n  position: relative;\n  width: 100%;\n  max-width: 100%;\n  margin: 0 auto;/);
  assert.match(page, /<header className="section section-header section-bounds section-page-positioned" data-section-kind="header" style=\{\{ left: 168, top: 20, width: 1104, minHeight: 56 \}\}>/);
  assert.match(page, /<section className="section section-hero section-bounds section-page-positioned" data-section-kind="hero" style=\{\{ left: 196, top: -136, width: 1313, minHeight: 1171 \}\}>/);
  assert.match(page, /<section className="section section-feature-section section-bounds section-page-positioned" data-section-kind="feature-section" style=\{\{ left: 0, top: 1501, width: 1440, minHeight: 99 \}\}>/);
  assert.match(page, /style=\{\{ left: 12, top: 351, width: 1024, minHeight: 128, fontSize: 64, lineHeight: '64px', fontWeight: 700 \}\}/);
  assert.match(page, /style=\{\{ left: 12, top: 659, width: 1024, height: 512, objectFit: 'fill' \}\}/);
  assert.match(css, /\.page-shell-bounds/);
  assert.match(css, /\.section-page-positioned/);
  assert.match(css, /\.section-header \.section-content:not\(\.section-content-bounds\),\n\.section-footer \.section-content:not\(\.section-content-bounds\)/);
});

test('restores bounded desktop pages to document flow on narrow screens', () => {
  const project = generateNextJsProject({ designIr: designIrWithPageCoordinateSections, projectName: 'Cruip Simple Light' });
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.equal(project.responsiveConstraintsReport.capability, 'Responsive Constraints');
  assert.equal(project.responsiveConstraintsReport.applied, true);
  assert.equal(project.responsiveConstraintsReport.breakpointPx, 900);
  assert.equal(project.responsiveConstraintsReport.findings.at(-1)?.code, 'responsive-applied');
  assert.match(css, /@media \(max-width: 900px\) \{[\s\S]*\.page-responsive-constraints\.page-shell-bounds \{[\s\S]*width: 100% !important;[\s\S]*min-height: 100vh !important;[\s\S]*overflow: visible;/);
  assert.match(css, /@media \(max-width: 900px\) \{[\s\S]*\.page-responsive-constraints \.section-page-positioned \{[\s\S]*position: relative;[\s\S]*left: auto !important;[\s\S]*top: auto !important;[\s\S]*width: 100% !important;[\s\S]*min-height: 0 !important;/);
  assert.match(css, /@media \(max-width: 900px\) \{[\s\S]*\.page-responsive-constraints \.section-content-bounds \{[\s\S]*padding: 48px 24px;[\s\S]*gap: 20px;/);
  assert.match(css, /@media \(max-width: 900px\) \{[\s\S]*\.page-responsive-constraints \.section-header \.section-content-bounds \{[\s\S]*flex-direction: row;[\s\S]*flex-wrap: wrap;/);
  assert.match(css, /@media \(max-width: 900px\) \{[\s\S]*\.page-responsive-constraints \.section-hero h1\.text-node-positioned \{[\s\S]*font-size: clamp\(2\.5rem, 12vw, 3\.75rem\) !important;[\s\S]*line-height: 1\.05 !important;/);
});

test('does not apply Responsive Constraints when page-coordinate facts are absent', () => {
  const project = generateNextJsProject({ designIr, projectName: 'Cruip Simple Light' });
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.equal(project.responsiveConstraintsReport.capability, 'Responsive Constraints');
  assert.equal(project.responsiveConstraintsReport.applied, false);
  assert.equal(project.responsiveConstraintsReport.findings[0]?.code, 'responsive-not-applied');
  assert.doesNotMatch(css, /@media \(max-width: 900px\)/);
});

test('does not apply Responsive Constraints to already-mobile source frames', () => {
  const mobileDesignIr = {
    ...designIrWithPageCoordinateSections,
    page: {
      ...designIrWithPageCoordinateSections.page,
      width: 402,
      height: 1200,
    },
    sections: designIrWithPageCoordinateSections.sections.map((section) => ({
      ...section,
      sourceNode: section.sourceNode ? {
        ...section.sourceNode,
        bounds: {
          ...section.sourceNode.bounds,
          width: Math.min(section.sourceNode.bounds.width, 402),
        },
      } : section.sourceNode,
    })),
  } as const;
  const project = generateNextJsProject({ designIr: mobileDesignIr, projectName: 'Synkra Mobile' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.equal(project.responsiveConstraintsReport.applied, false);
  assert.equal(project.responsiveConstraintsReport.findings[0]?.code, 'responsive-not-applied');
  assert.match(project.responsiveConstraintsReport.findings[0]?.message ?? '', /already at or below/);
  assert.match(page, /<main className="page-shell page-shell-bounds" style=\{\{ width: 402, minHeight: 1200 \}\}>/);
  assert.doesNotMatch(page, /page-responsive-constraints/);
  assert.doesNotMatch(css, /@media \(max-width: 900px\)/);
});

test('keeps ambiguous responsive findings unclassified', () => {
  const designIrWithAmbiguousResponsiveLayout = {
    ...designIrWithPageCoordinateSections,
    sections: [
      {
        ...designIrWithPageCoordinateSections.sections[0],
        layout: {
          ...designIrWithPageCoordinateSections.sections[0].layout,
          ambiguities: ['Responsive collapse order is ambiguous.'],
        },
      },
      ...designIrWithPageCoordinateSections.sections.slice(1),
    ],
  } as const;
  const project = generateNextJsProject({ designIr: designIrWithAmbiguousResponsiveLayout, projectName: 'Cruip Simple Light' });

  assert.equal(project.responsiveConstraintsReport.applied, true);
  assert.equal(project.responsiveConstraintsReport.findings[0]?.code, 'responsive-unclassified');
  assert.equal(project.responsiveConstraintsReport.findings[0]?.category, 'unclassified');
  assert.match(project.responsiveConstraintsReport.findings[0]?.message ?? '', /Responsive collapse order is ambiguous/);
});

test('orders page-positioned sections by vertical source position for responsive flow', () => {
  const unsortedDesignIr = {
    ...designIrWithPageCoordinateSections,
    sections: [...designIrWithPageCoordinateSections.sections].reverse(),
  } as const;
  const project = generateNextJsProject({ designIr: unsortedDesignIr, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.ok(page.indexOf('data-section-kind="hero"') < page.indexOf('data-section-kind="header"'));
  assert.ok(page.indexOf('data-section-kind="header"') < page.indexOf('data-section-kind="feature-section"'));
});

test('renders source visual style on bounded sections without conflicting CTA fallback background', () => {
  const project = generateNextJsProject({ designIr: designIrWithSourceVisualStyleSections, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /<section className="section section-cta section-bounds section-page-positioned section-source-visual" data-section-kind="cta" style=\{\{ left: 150, top: 3295, width: 1140, minHeight: 300, backgroundColor: '#111827', borderRadius: 16, boxShadow: '0px 20px 25px -5px rgba\(3, 7, 18, 0\.12\)' \}\}>/);
  assert.match(page, /<div className="section-content section-content-bounds section-content-source-visual" style=\{\{ maxWidth: 1140 \}\}>/);
  assert.match(page, /<h2 className="text-node text-node-positioned" style=\{\{ left: 276, top: 80, width: 589, minHeight: 48, fontSize: 36, lineHeight: '48px', fontWeight: 700, color: '#e5e7eb' \}\}>Create your next project with Simple<\/h2>/);
  assert.match(css, /\.section-source-visual\.section-cta \.section-content/);
});

test('renders bounded section background layers behind source-positioned content', () => {
  const project = generateNextJsProject({ designIr: designIrWithBoundedBackgroundLayer, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  const css = project.files.find((file) => file.path === 'app/globals.css')?.contents ?? '';

  assert.match(page, /<section className="section section-feature-section section-bounds section-page-positioned section-source-visual" data-section-kind="feature-section" style=\{\{ left: 0, top: 1501, width: 1440, minHeight: 1505 \}\}>/);
  assert.match(page, /<div className="section-source-background" aria-hidden="true" style=\{\{ left: 0, top: 0, width: 1440, height: 1305, backgroundColor: '#111827' \}\}><\/div>/);
  assert.match(css, /\.section-source-background/);
  assert.match(css, /\.section-source-visual\.section-feature-section/);
  assert.match(css, /\.section-content-bounds > :not\(\.section-source-background\):not\(\.section-decoration\):not\(\.asset-visual-positioned\):not\(\.visual-region-fallback\):not\(\.text-node-positioned\):not\(\.button-positioned\)/);
});

test('renders gradient and blurred section background layers behind content', () => {
  const project = generateNextJsProject({ designIr: designIrWithGradientBackgroundLayer, projectName: 'Cruip Simple Light' });
  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';

  assert.match(page, /<div className="section-source-background" aria-hidden="true" style=\{\{ left: 25, top: 0, width: 1440, height: 639, backgroundImage: 'linear-gradient\(to bottom, rgba\(243, 244, 246, 1\) 0%, rgba\(243, 244, 246, 0\) 100%\)' \}\}><\/div>/);
  assert.match(page, /<div className="section-source-background" aria-hidden="true" style=\{\{ left: 697, top: 294, width: 360, height: 360, backgroundImage: 'linear-gradient\(to bottom, rgba\(59, 130, 246, 0\.24\) 0%, rgba\(59, 130, 246, 0\.24\) 100%\)', borderRadius: 9999, filter: 'blur\(320px\)' \}\}><\/div>/);
});

const multiSectionDesignIr = {
  ...designIr,
  sourceArtifact: {
    ...designIr.sourceArtifact,
    sourceKind: 'figma-api',
    sourceMode: 'figma-api',
  },
  page: {
    id: '201:2',
    name: 'Cruip Simple Light',
    width: 720,
    height: 2042,
  },
  sections: [
    section('header', 'Header / Navigation', 'header', ['Login', 'Register'], [], [button('Login', 'secondary'), button('Register', 'primary')]),
    section('hero', 'Hero', 'hero', ['The website builder you’re looking for', 'Simple is a modern website builder powered by AI.'], [], [button('Start Free Trial', 'primary'), button('Learn More', 'secondary')]),
    section('product-preview', 'Terminal product preview', 'product-preview', [], [asset('product-preview-asset', 'Terminal product preview', 'figma://image/terminal-preview')], []),
    section('integration-graphic', 'Integration logo network', 'integration-graphic', [], [asset('integration-asset', 'Integration logo network', 'figma://image/integration-network')], []),
    section('dark-features', 'Dark feature section', 'feature-section', ['Simple helps your teams work more efficiently together', 'Instant Analytics', 'Metadata', 'SEO & Performance'], [asset('globe-asset', 'Globe visual', 'figma://image/globe-visual')], []),
    section('testimonial', 'Testimonial', 'testimonial', ['Top startups love Simple', 'Simple has simplified my life in more ways than one.'], [], []),
    section('cta', 'CTA panel', 'cta', ['Create your next project with Simple'], [], [button('Start Free Trial', 'primary')]),
    section('footer', 'Footer', 'footer', ['Product', 'Company', 'Resources', 'Social'], [], []),
  ],
} as const;

const designIrWithProviderExportedAssets = designIrWithProviderExportedAssetsFrom(
  '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/product-preview.png'
);

const designIrWithRootNodeExport = {
  ...multiSectionDesignIr,
  sections: [
    section('header', 'Header / Navigation', 'header', ['Login', 'Register'], [], [button('Login', 'secondary'), button('Register', 'primary')]),
    section('hero', 'Hero', 'hero', ['The website builder you’re looking for', 'Simple is a modern website builder powered by AI.'], [], [button('Start Free Trial', 'primary'), button('Learn More', 'secondary')]),
    section('product-preview', 'Terminal product preview', 'product-preview', [], [nodeExportAsset('full-page-node-export', 'Full page render', '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png', '201:2')], []),
    ...multiSectionDesignIr.sections.slice(3),
  ],
} as const;

const designIrWithFullSectionVisualRegionExport = {
  ...multiSectionDesignIr,
  sourceArtifact: {
    ...multiSectionDesignIr.sourceArtifact,
    nodeTreePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
    baselineImagePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
  },
  sections: [
    {
      ...section('hero', 'Hero', 'hero', ['The website builder you’re looking for'], [
        {
          ...nodeExportAsset('hero-full-section-node-export', 'Full hero visual region', '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/hero.png', 'hero'),
          sourceRef: 'figma://node/hero',
          renderRole: 'visual-region',
          coveredNodeIds: ['hero', 'hero-text-1'],
        },
      ], [button('Start Free Trial', 'primary')]),
      sourceNode: {
        id: 'hero',
        name: 'Hero',
        type: 'FRAME',
        bounds: { x: 0, y: 0, width: 720, height: 600 },
      },
    },
    ...multiSectionDesignIr.sections.slice(2),
  ],
} as const;

const designIrWithEmptyFullSectionVisualRegionExport = {
  ...multiSectionDesignIr,
  sourceArtifact: {
    ...multiSectionDesignIr.sourceArtifact,
    nodeTreePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
    baselineImagePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
  },
  sections: [
    section('product-preview', 'Terminal product preview', 'product-preview', [], [
      {
        ...nodeExportAsset('product-preview-node-export', 'Terminal product preview', '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/product-preview.png', 'product-preview'),
        sourceRef: 'figma://node/product-preview',
        renderRole: 'visual-region',
        coveredNodeIds: ['product-preview'],
      },
    ], []),
    ...multiSectionDesignIr.sections.slice(3),
  ],
} as const;

const designIrWithExplicitVisualRegionFallback = {
  ...multiSectionDesignIr,
  page: {
    ...multiSectionDesignIr.page,
    width: 720,
    height: 2042,
  },
  sections: [
    {
      ...section('feature-region', 'Feature Region', 'feature-section', [], [], []),
      sourceNode: {
        id: 'feature-region',
        name: 'Feature Region',
        type: 'FRAME',
        bounds: { x: 0, y: 100, width: 720, height: 360 },
      },
      visualRegionFallbacks: [
        {
          id: 'feature-region-fallback',
          kind: 'visual-region-fallback',
          sourceNodeId: 'feature-region',
          route: '/',
          viewportId: 'desktop',
          bounds: { x: 0, y: 100, width: 720, height: 360 },
          assetPath: '/workspace/artifacts/experiment-03/source/renders/landing.png',
          assetHash: 'e'.repeat(64),
          confidence: 'source-backed',
          fallbackReason: 'empty-section',
          semanticStatus: 'degraded-visual-fallback',
          unclassified: ['internal component semantics unavailable'],
          canvas: { width: 720, height: 2042 },
        },
      ],
    },
  ],
} as const;

const designIrWithAnnouncementTextActionSemantics = {
  ...multiSectionDesignIr,
  sourceArtifact: {
    sourceId: 'generic-product-announcement',
    sourceKind: 'figma-api',
    originalPath: '/workspace/generic-product/source.json',
    rawPath: '/workspace/generic-product/raw.json',
    metadataPath: '/workspace/generic-product/metadata.json',
    sha256: 'f'.repeat(64),
    capturedAt: '2026-09-10T00:00:00.000Z',
  },
  page: {
    id: 'generic-page',
    name: 'Generic Product Landing',
    width: 1280,
    height: 96,
  },
  sections: [
    {
      ...section('generic-announcement', 'Announcement Bar', 'ambiguous', [], [], []),
      layout: {
        intent: 'ambiguous',
        direction: 'vertical',
        alignment: 'center',
        ambiguities: ['Could not classify source node as a supported landing page section.'],
      },
      spacing: {
        paddingTop: 0,
        paddingRight: 0,
        paddingBottom: 0,
        paddingLeft: 0,
      },
      sourceNode: {
        id: 'generic-announcement',
        name: 'Announcement Bar',
        type: 'INSTANCE',
        bounds: { x: 0, y: 0, width: 1280, height: 68 },
        visualStyle: { backgroundColor: '#131210' },
      },
      nestedContent: [
        {
          id: 'generic-announcement-copy',
          kind: 'text',
          text: 'Generic AI v6 is live — event-based triggers, faster execution, full run logs.',
          role: 'body',
          sourceBounds: { x: 80, y: 22, width: 820, height: 24 },
          relativeBounds: { x: 80, y: 22, width: 820, height: 24 },
          typography: { fontSize: 16, lineHeight: 24, fontWeight: 500 },
          visualStyle: { color: '#ffffff' },
          provenance: {
            sourceNodeId: 'generic-announcement-copy-node',
            sourceNodeType: 'TEXT',
            extractionStrategy: 'component-property-text',
          },
          confidence: 'medium',
        },
        {
          id: 'generic-announcement-action',
          kind: 'button-like',
          text: 'Read release notes',
          role: 'label',
          sourceBounds: { x: 1024, y: 14, width: 176, height: 40 },
          relativeBounds: { x: 1024, y: 14, width: 176, height: 40 },
          typography: { fontSize: 14, lineHeight: 20, fontWeight: 700 },
          visualStyle: { color: '#ffffff' },
          provenance: {
            sourceNodeId: 'generic-announcement-action-node',
            sourceNodeType: 'INSTANCE',
            extractionStrategy: 'component-property-text',
          },
          confidence: 'medium',
        },
      ],
      semantic: {
        status: 'degraded-visual-fallback',
        sectionRole: 'unclassified',
        components: [
          {
            id: 'generic-announcement-copy',
            kind: 'nested-content',
            label: 'Generic AI v6 is live — event-based triggers, faster execution, full run logs.',
            sourceNodeId: 'generic-announcement-copy-node',
            confidence: 'medium',
            ambiguities: [],
          },
          {
            id: 'generic-announcement-action',
            kind: 'navigation-action',
            label: 'Read release notes',
            sourceNodeId: 'generic-announcement-action-node',
            confidence: 'medium',
            ambiguities: [],
          },
        ],
        textHierarchy: [
          {
            nodeId: 'generic-announcement-copy-node',
            text: 'Generic AI v6 is live — event-based triggers, faster execution, full run logs.',
            role: 'body',
            confidence: 'medium',
            ambiguities: [],
          },
          {
            nodeId: 'generic-announcement-action-node',
            text: 'Read release notes',
            role: 'label',
            confidence: 'medium',
            ambiguities: [],
          },
        ],
        actionLabels: ['Read release notes'],
        assetClassifications: [],
        repeatGroups: [],
        layoutIntent: 'ambiguous',
        provenance: {
          sourceNodeId: 'generic-announcement',
          sourceNodeName: 'Announcement Bar',
          sourceNodeType: 'INSTANCE',
          extraction: 'section-classification',
        },
        confidence: 'medium',
        ambiguities: [],
        unclassified: [{
          nodeId: 'generic-announcement',
          reason: 'source-semantics-missing: internal component semantics unavailable',
          severity: 'degraded-evidence',
        }],
      },
      visualRegionFallbacks: [
        {
          id: 'generic-announcement-fallback',
          kind: 'visual-region-fallback',
          sourceNodeId: 'generic-announcement',
          route: '/',
          viewportId: 'desktop',
          bounds: { x: 0, y: 0, width: 1280, height: 68 },
          assetPath: '/workspace/artifacts/generic/source/renders/announcement.png',
          assetHash: 'c'.repeat(64),
          confidence: 'source-backed-page-crop',
          fallbackReason: 'source-semantics-missing',
          semanticStatus: 'degraded-visual-fallback',
          unclassified: ['internal component semantics unavailable'],
          canvas: { width: 1280, height: 96 },
        },
      ],
    },
  ],
} as const;

const designIrWithHybridProviderAssets = {
  ...multiSectionDesignIr,
  sourceArtifact: {
    ...multiSectionDesignIr.sourceArtifact,
    nodeTreePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json',
    baselineImagePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png',
  },
  sections: [
    {
      ...section(
        'hero',
        'Hero',
        'hero',
        ['The website builder you’re looking for'],
        [
          {
            ...asset('terminal-image-asset', 'Terminal image', 'figma://image/terminal-image'),
            nodeId: 'terminal-image',
          },
          {
            ...nodeExportAsset('hero-node-export', 'Full hero render', '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/hero.png', 'hero'),
            sourceRef: 'figma://node/hero',
            renderRole: 'semantic-section-export',
            coveredNodeIds: ['hero', 'hero-title', 'illustration', 'terminal-command', 'terminal-image'],
          },
          {
            ...nodeExportAsset('illustration-node-export', 'Hero illustration', '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/illustration.png', 'illustration'),
            sourceRef: 'figma://node/illustration',
            renderRole: 'visual-region',
            coveredNodeIds: ['illustration', 'terminal-command', 'terminal-image'],
          },
        ],
        [button('Start Free Trial', 'primary')]
      ),
      text: [
        {
          id: 'hero-title',
          text: 'The website builder you’re looking for',
          role: 'heading',
          tokenRefs: [],
        },
      ],
    },
  ],
} as const;

const designIrWithCoveredDecorativeText = {
  ...designIrWithHybridProviderAssets,
  sections: [
    {
      ...designIrWithHybridProviderAssets.sections[0],
      text: [
        {
          id: 'hero-title',
          text: 'The website builder you’re looking for',
          role: 'heading',
          tokenRefs: [],
        },
        {
          id: 'hero-body',
          text: 'Simple is a modern website builder powered by AI.',
          role: 'body',
          tokenRefs: [],
        },
        {
          id: 'terminal-command',
          text: 'npm login --registry=https://npm.pkg.github.com',
          role: 'caption',
          tokenRefs: [],
        },
      ],
    },
  ],
} as const;

const designIrWithBoundsAwareProviderAssets = {
  ...designIrWithHybridProviderAssets,
  sections: [
    {
      ...designIrWithHybridProviderAssets.sections[0],
      sourceNode: {
        id: 'hero',
        name: 'Hero',
        type: 'FRAME',
        bounds: { x: 0, y: 0, width: 720, height: 600 },
      },
      assets: designIrWithHybridProviderAssets.sections[0].assets.map((assetValue) => assetValue.nodeId === 'illustration'
        ? {
            ...assetValue,
            sourceBounds: { x: 100, y: 220, width: 520, height: 260 },
          }
        : assetValue),
    },
  ],
} as const;

const designIrWithFailedProviderExportDiagnostic = {
  ...multiSectionDesignIr,
  sections: [
    {
      ...section('cta', 'CTA panel', 'cta', ['Create your next project with Simple'], [
        {
          ...nodeExportAsset('failed-shapes-node-export', 'Failed CTA shapes', '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/failed-shapes.png', 'cta-shapes'),
          status: 'failed',
          fallbackReason: 'fetch failed',
          renderRole: 'visual-region',
        },
      ], [button('Start Free Trial', 'primary')]),
      layout: {
        ...section('cta', 'CTA panel', 'cta', [], [], []).layout,
        ambiguities: ['Figma node asset export failed for cta-shapes: fetch failed'],
      },
    },
  ],
} as const;

const designIrWithPositionedSemanticElements = {
  ...multiSectionDesignIr,
  sections: [
    {
      ...section('hero', 'Hero', 'hero', [], [], [
        {
          ...button('Start Free Trial', 'primary'),
          sourceBounds: { x: 220, y: 260, width: 140, height: 44 },
        },
      ]),
      sourceNode: {
        id: 'hero',
        name: 'Hero',
        type: 'FRAME',
        bounds: { x: 0, y: 0, width: 640, height: 500 },
      },
      text: [
        {
          id: 'hero-title',
          text: 'The website builder you’re looking for',
          role: 'heading',
          tokenRefs: [],
          sourceBounds: { x: 40, y: 30, width: 480, height: 120 },
          typography: { fontFamily: 'Inter Display', fontSize: 64, lineHeight: 64, fontWeight: 700, letterSpacing: -0.5, textAlign: 'center' },
        },
        {
          id: 'hero-body',
          text: 'Simple is powered by AI.',
          role: 'body',
          tokenRefs: [],
          sourceBounds: { x: 72, y: 170, width: 420, height: 56 },
          typography: { fontSize: 20, lineHeight: 28, fontWeight: 400, textAlign: 'left' },
        },
        {
          id: 'hero-cta-label',
          text: 'Start Free Trial',
          role: 'label',
          tokenRefs: [],
          sourceBounds: { x: 220, y: 260, width: 140, height: 44 },
          typography: { fontSize: 14, lineHeight: 22, fontWeight: 600 },
        },
      ],
    },
  ],
} as const;

const designIrWithUnavailableCenteredFont = {
  ...designIrWithPositionedSemanticElements,
  tokens: {
    ...designIrWithPositionedSemanticElements.tokens,
    typography: {
      'typography.display': {
        ...designIrWithPositionedSemanticElements.tokens.typography['typography.display'],
        fontFamily: 'Acme Sans',
      },
    },
  },
  sections: [
    {
      ...designIrWithPositionedSemanticElements.sections[0],
      text: designIrWithPositionedSemanticElements.sections[0].text.map((text) => text.id === 'hero-title'
        ? {
            ...text,
            typography: {
              ...text.typography,
              fontFamily: 'Acme Sans',
            },
          }
        : text),
    },
  ],
} as const;

const designIrWithPageCoordinateSections = {
  ...multiSectionDesignIr,
  page: {
    id: 'landing-page',
    name: 'Cruip Simple Light',
    width: 1440,
    height: 1600,
  },
  sections: [
    {
      ...section('header', 'Header', 'header', [], [], [button('Register', 'primary')]),
      sourceNode: {
        id: 'header',
        name: 'Header',
        type: 'FRAME',
        bounds: { x: 168, y: 20, width: 1104, height: 56 },
      },
    },
    {
      ...section('hero', 'Hero', 'hero', [], [
        {
          ...nodeExportAsset('terminal-node-export', 'Terminal preview', '/workspace/artifacts/experiment-01-cruip-simple-light/source/assets/terminal.png', 'terminal'),
          renderRole: 'visual-region',
          sourceBounds: { x: 12, y: 659, width: 1024, height: 512 },
        },
      ], []),
      sourceNode: {
        id: 'hero',
        name: 'Hero',
        type: 'FRAME',
        bounds: { x: 196, y: -136, width: 1313, height: 1171 },
      },
      text: [
        {
          id: 'hero-title',
          text: 'The website builder you’re looking for',
          role: 'heading',
          tokenRefs: [],
          sourceBounds: { x: 12, y: 351, width: 1024, height: 128 },
          typography: { fontSize: 64, lineHeight: 64, fontWeight: 700 },
        },
      ],
    },
    {
      ...section('feature', 'Feature', 'feature-section', ['Simple helps your teams work more efficiently together'], [], []),
      sourceNode: {
        id: 'feature',
        name: 'Feature',
        type: 'FRAME',
        bounds: { x: 0, y: 1501, width: 1440, height: 99 },
      },
    },
  ],
} as const;

const designIrWithGradientText = {
  ...multiSectionDesignIr,
  page: {
    id: 'landing-page',
    name: 'Cruip Simple Light',
    width: 1440,
    height: 440,
  },
  sections: [
    {
      ...section('footer', 'Footer', 'footer', [], [], []),
      sourceNode: {
        id: 'footer',
        name: 'Footer',
        type: 'FRAME',
        bounds: { x: 0, y: 0, width: 1440, height: 440 },
      },
      text: [
        {
          id: 'footer-wordmark',
          text: 'Simple',
          role: 'heading',
          tokenRefs: [],
          sourceBounds: { x: 162, y: 198, width: 1117, height: 348 },
          typography: { fontSize: 348, lineHeight: 348, fontWeight: 700 },
          visualStyle: {
            linearGradient: {
              direction: 'vertical',
              stops: [
                { color: '#e5e7eb', opacity: 1, position: 0 },
                { color: '#f3f4f6', opacity: 0.31, position: 0.965 },
              ],
            },
          },
        },
      ],
    },
  ],
} as const;

const designIrWithExplicitLineBreakText = {
  ...designIrWithPositionedSemanticElements,
  sections: [
    {
      ...designIrWithPositionedSemanticElements.sections[0],
      text: [
        {
          ...designIrWithPositionedSemanticElements.sections[0].text[0],
          text: 'The website builder you’re \nlooking for',
        },
        {
          ...designIrWithPositionedSemanticElements.sections[0].text[1],
          text: 'Simple is powered by AI \nfor startup teams.',
        },
      ],
    },
  ],
} as const;

const designIrWithSourceFontAssets = {
  ...designIrWithPositionedSemanticElements,
  sourceArtifact: {
    ...designIrWithPositionedSemanticElements.sourceArtifact,
    fontAssets: [
      {
        family: 'Inter',
        weight: 400,
        style: 'normal',
        format: 'woff2',
        sourcePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/fonts/Inter-Regular.woff2',
      },
      {
        family: 'Inter Display',
        weight: 700,
        style: 'normal',
        format: 'woff2',
        sourcePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/fonts/Inter-Bold.woff2',
      },
      {
        family: 'Inter Tight',
        weight: 700,
        style: 'normal',
        format: 'woff2',
        sourcePath: '/workspace/artifacts/experiment-01-cruip-simple-light/source/fonts/InterTight-Bold.woff2',
      },
    ],
  },
} as const;

const designIrWithSourceStyledButtons = {
  ...multiSectionDesignIr,
  page: {
    id: 'landing-page',
    name: 'Cruip Simple Light',
    width: 720,
    height: 600,
  },
  sections: [
    {
      ...section('hero', 'Hero', 'hero', [], [], []),
      sourceNode: {
        id: 'hero',
        name: 'Hero',
        type: 'FRAME',
        bounds: { x: 0, y: 0, width: 720, height: 600 },
      },
      buttons: [
        {
          id: 'primary-button',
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
        },
      ],
    },
  ],
} as const;

const designIrWithSecondaryButtonStyles = {
  ...designIrWithSourceStyledButtons,
  sections: [
    {
      ...designIrWithSourceStyledButtons.sections[0],
      buttons: [
        {
          id: 'plain-secondary-button',
          label: 'Log In',
          variant: 'secondary',
          sourceBounds: { x: 520, y: 24, width: 96, height: 37 },
          visualStyle: {
            color: '#111928',
          },
        },
        {
          id: 'outlined-secondary-button',
          label: 'Pricing & FAQ',
          variant: 'secondary',
          sourceBounds: { x: 220, y: 370, width: 143, height: 48 },
          visualStyle: {
            color: '#1f2a37',
            borderRadius: 8,
          },
        },
      ],
    },
  ],
} as const;

const designIrWithSemanticSectionDecorations = {
  ...multiSectionDesignIr,
  page: {
    id: 'landing-page',
    name: 'Responsive Landing Page',
    width: 1440,
    height: 1600,
  },
  sections: [
    {
      ...section('pricing', 'Pricing', 'pricing', [], [], []),
      sourceNode: {
        id: 'pricing',
        name: 'Pricing',
        type: 'FRAME',
        bounds: { x: 0, y: 0, width: 1440, height: 920 },
      },
      text: [
        positionedText('pricing-heading', 'Pay as you grow', 'heading', 40, 96, 1360, 45, 800),
        positionedText('starter-title', 'Starter', 'body', 112, 297, 336, 36, 700),
        positionedText('starter-price', '$49', 'heading', 195, 435, 98, 48, 800),
        positionedText('company-title', 'Company', 'body', 552, 297, 336, 36, 700),
        positionedText('company-price', '$99', 'heading', 635, 435, 98, 48, 800),
      ],
      buttons: [
        positionedButton('starter-button', 'Get started', 112, 751, 336, 41),
        positionedButton('company-button', 'Get started', 552, 751, 336, 41),
      ],
    },
    {
      ...section('faq', 'Frequently asked questions', 'faq', [], [], []),
      sourceNode: {
        id: 'faq',
        name: 'Frequently asked questions',
        type: 'FRAME',
        bounds: { x: 0, y: 920, width: 1440, height: 613 },
      },
      text: [
        positionedText('faq-heading', 'Frequently asked questions', 'heading', 40, 0, 1360, 45, 800),
        positionedText('faq-question-1', 'Can I use this in open-source projects?', 'body', 372.5, 101, 679, 18, 500),
        positionedText('faq-answer-1', 'Yes, provided the generated page remains maintainable.', 'body', 372.5, 164, 655, 72, 400),
        positionedText('faq-question-2', 'Where can I access my files?', 'body', 372.5, 341, 679, 18, 500),
        positionedText('faq-question-3', 'Can I use it commercially?', 'body', 372.5, 408, 679, 18, 500),
      ],
    },
  ],
} as const;

const designIrWithSourceVisualStyleSections = {
  ...multiSectionDesignIr,
  page: {
    id: 'landing-page',
    name: 'Cruip Simple Light',
    width: 1440,
    height: 4083,
  },
  sections: [
    {
      ...section('cta', 'Bottom CTA', 'cta', [], [], [button('Start Free Trial', 'primary')]),
      sourceNode: {
        id: 'cta',
        name: 'Bottom CTA',
        type: 'FRAME',
        bounds: { x: 150, y: 3295, width: 1140, height: 300 },
        visualStyle: {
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
        },
      },
      text: [
        {
          id: 'cta-heading',
          text: 'Create your next project with Simple',
          role: 'heading',
          tokenRefs: [],
          sourceBounds: { x: 276, y: 80, width: 589, height: 48 },
          typography: { fontSize: 36, lineHeight: 48, fontWeight: 700 },
          visualStyle: { color: '#e5e7eb' },
        },
      ],
    },
    {
      ...section('footer', 'Footer', 'footer', ['Product'], [], []),
      sourceNode: {
        id: 'footer',
        name: 'Footer',
        type: 'FRAME',
        bounds: { x: 0, y: 3643, width: 1440, height: 440 },
      },
    },
  ],
} as const;

const designIrWithBoundedBackgroundLayer = {
  ...multiSectionDesignIr,
  page: {
    id: 'landing-page',
    name: 'Cruip Simple Light',
    width: 1440,
    height: 4083,
  },
  sections: [
    {
      ...section('feature', 'Feature', 'feature-section', [], [], []),
      sourceNode: {
        id: 'feature',
        name: 'Feature',
        type: 'FRAME',
        bounds: { x: 0, y: 1501, width: 1440, height: 1505 },
        visualStyle: {
          backgroundLayers: [
            {
              id: 'feature-bg',
              backgroundColor: '#111827',
              bounds: { x: 0, y: 0, width: 1440, height: 1305 },
            },
          ],
        },
      },
      text: [
        {
          id: 'feature-heading',
          text: 'Simple helps your teams work more efficiently together',
          role: 'heading',
          tokenRefs: [],
          sourceBounds: { x: 336, y: 82, width: 768, height: 92 },
          typography: { fontSize: 36, lineHeight: 46, fontWeight: 700 },
          visualStyle: { color: '#e5e7eb' },
        },
      ],
    },
    {
      ...section('testimonial', 'Testimonial', 'testimonial', ['Top startups love Simple'], [], []),
      sourceNode: {
        id: 'testimonial',
        name: 'Testimonial',
        type: 'FRAME',
        bounds: { x: -25, y: 2806, width: 1489.856, height: 687 },
      },
    },
  ],
} as const;

const designIrWithGradientBackgroundLayer = {
  ...multiSectionDesignIr,
  sections: [
    {
      ...section('testimonial', 'Testimonial', 'testimonial', ['Top startups love Simple'], [], []),
      sourceNode: {
        id: 'testimonial',
        name: 'Testimonial',
        type: 'FRAME',
        bounds: { x: -25, y: 2806, width: 1489.856, height: 687 },
        visualStyle: {
          backgroundLayers: [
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
          ],
        },
      },
    },
  ],
} as const;

function designIrWithProviderExportedAssetsFrom(sourcePath: string, sourceRoot = path.dirname(path.dirname(sourcePath))) {
  return {
    ...multiSectionDesignIr,
    sourceArtifact: {
      ...multiSectionDesignIr.sourceArtifact,
      nodeTreePath: path.join(sourceRoot, 'figma-node-tree.json'),
      baselineImagePath: path.join(sourceRoot, 'figma-frame.png'),
    },
    sections: [
      section('header', 'Header / Navigation', 'header', ['Login', 'Register'], [], [button('Login', 'secondary'), button('Register', 'primary')]),
      section('hero', 'Hero', 'hero', ['The website builder you’re looking for', 'Simple is a modern website builder powered by AI.'], [], [button('Start Free Trial', 'primary'), button('Learn More', 'secondary')]),
      section('product-preview', 'Terminal product preview', 'product-preview', [], [nodeExportAsset('product-preview-node-export', 'Terminal product preview', sourcePath, 'product-preview')], []),
      ...multiSectionDesignIr.sections.slice(3),
    ],
  } as const;
}

function section(id: string, name: string, kind: string, text: string[], assets: ReturnType<typeof asset>[], buttons: ReturnType<typeof button>[]) {
  return {
    id,
    name,
    kind,
    layout: {
      intent: kind === 'feature-section' ? 'feature-grid' : kind === 'footer' ? 'footer-columns' : kind === 'header' ? 'navigation-row' : 'centered-stack',
      direction: kind === 'feature-section' ? 'grid' : kind === 'header' || kind === 'footer' ? 'horizontal' : 'vertical',
      alignment: kind === 'header' ? 'space-between' : 'center',
      gap: 24,
      ambiguities: [],
    },
    spacing: {
      paddingTop: 64,
      paddingRight: 24,
      paddingBottom: 64,
      paddingLeft: 24,
    },
    text: text.map((textValue, index) => ({
      id: `${id}-text-${index + 1}`,
      text: textValue,
      role: index === 0 ? 'heading' : 'body',
      tokenRefs: [],
    })),
    images: assets.map((assetValue) => ({
      id: assetValue.id,
      alt: assetValue.name,
      sourceRef: assetValue.sourceRef,
    })),
    buttons,
    assets,
  };
}

function asset(id: string, name: string, sourceRef: string) {
  return {
    id,
    name,
    kind: 'image',
    sourceRef,
  };
}

function nodeExportAsset(id: string, name: string, sourceRef: string, nodeId: string) {
  return {
    id,
    name,
    kind: 'node-export',
    sourceRef,
    nodeId,
    path: sourceRef,
    format: 'png',
    status: 'available',
    evidence: 'provider-backed',
    sha256: 'd'.repeat(64),
  };
}

function button(label: string, variant: string) {
  return {
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    label,
    variant,
  };
}

function positionedText(
  id: string,
  text: string,
  role: string,
  x: number,
  y: number,
  width: number,
  height: number,
  fontWeight: number
) {
  return {
    id,
    text,
    role,
    tokenRefs: [],
    sourceBounds: { x, y, width, height },
    typography: {
      fontSize: height,
      lineHeight: height,
      fontWeight,
    },
  };
}

function positionedButton(id: string, label: string, x: number, y: number, width: number, height: number) {
  return {
    id,
    label,
    variant: 'primary',
    sourceBounds: { x, y, width, height },
    visualStyle: {
      color: '#ffffff',
      backgroundColor: '#7e3af2',
      borderRadius: 8,
    },
  };
}

test('renders section-local nested content candidates through fallback', () => {
  const project = generateNextJsProject({
    designIr: {
      schemaVersion: 'design-understanding.design-ir.v0',
      sourceArtifact: {
        sourceId: 'synkra:1:1',
        sourceKind: 'figma-api',
        originalPath: 'https://www.figma.com/design/SynkraKey/Synkra?node-id=1-1',
        rawPath: '/workspace/artifacts/synkra/source/figma-selected-nodes.json',
        metadataPath: '/workspace/artifacts/synkra/source/metadata.json',
        sha256: 'b'.repeat(64),
        capturedAt: '2026-09-08T00:00:00.000Z',
      },
      page: {
        id: '1:1',
        name: 'Synkra Landing',
        width: 1280,
        height: 600,
      },
      sections: [
        {
          id: '1:2',
          name: 'Announcement Bar',
          kind: 'ambiguous',
          layout: {
            intent: 'ambiguous',
            ambiguities: ['Could not classify Figma node "Announcement Bar" as a supported landing page section.'],
          },
          spacing: {
            paddingTop: 0,
            paddingRight: 0,
            paddingBottom: 0,
            paddingLeft: 0,
          },
          text: [],
          images: [],
          buttons: [],
          nestedContent: [
            {
              id: '1:2:component-property:Description-1-9',
              kind: 'text',
              text: 'Synkra AI v6 is live',
              role: 'body',
              relativeBounds: { x: 0, y: 0, width: 1280, height: 68 },
              sourceBounds: { x: 0, y: 0, width: 1280, height: 68 },
              provenance: {
                sourceNodeId: '1:2',
                sourceNodeType: 'INSTANCE',
                extractionStrategy: 'component-property-text',
              },
              confidence: 'medium',
            },
          ],
        },
      ],
      tokens: { colors: {}, spacing: {}, typography: {} },
    },
    projectName: 'Synkra',
  });

  const page = project.files.find((file) => file.path === 'app/page.tsx')?.contents ?? '';
  assert.match(page, /Synkra AI v6 is live/);
  assert.match(page, /nested-content nested-content-text/);
  assert.match(page, /data-source-node-id="1:2"/);
});
