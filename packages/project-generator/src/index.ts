import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

import {
  compileLayoutStack,
  layoutStackAppliesToSection,
  type LayoutStackReport,
} from './layout-stack.ts';
import { renderLayoutStackCss } from './layout-stack-css.ts';
import {
  renderNestedContentNodes,
  type NestedContentNodeLike,
} from './nested-content.ts';
import {
  compileTextActionFallbackRetirement,
  textActionFallbackRetirementAppliesToSection,
  type TextActionFallbackRetirementReport,
} from './text-action-fallback-retirement.ts';
import {
  compileTextActionSemantics,
  renderTextActionSemanticNodes,
  textActionSemanticsAppliesToSection,
  type TextActionSemanticsReport,
} from './text-action-semantics.ts';
import {
  renderVisualRegionFallbacks,
  visualRegionFallbackAssets,
  type VisualRegionFallbackLike,
} from './visual-region-fallback.ts';
import {
  compileResponsiveConstraints,
  type ResponsiveConstraintsReport,
} from './responsive-constraints.ts';
import { renderResponsiveConstraintsCss } from './responsive-css.ts';
import {
  collectTypographyReport,
  compileTypographyStyle,
  fontAvailabilityKey,
  normalizeFontWeight,
  type FontAvailability,
  type TypographyReport,
} from './typography-capability.ts';
import { quoteStyleString, renderFontFaceCss, roundCssNumber } from './typography-css.ts';
import { createGeneratedRuntimeDependencies } from './generated-runtime-dependencies.ts';
import {
  resolveProjectGenerationProfile,
  type ProjectGenerationProfile,
  type ProjectGenerationProfileName,
} from './generation-profile.ts';

export {
  resolveProjectGenerationProfile,
  type ProjectGenerationProfile,
  type ProjectGenerationProfileName,
} from './generation-profile.ts';

export {
  compileLayoutStack,
  layoutStackAppliesToSection,
  type LayoutStackAppliedSection,
  type LayoutStackFinding,
  type LayoutStackReport,
  type LayoutStackUnsupportedSection,
} from './layout-stack.ts';

export interface DesignIrV0Like {
  schemaVersion: string;
  sourceArtifact: {
    sourceId: string;
    sourceKind: string;
    originalPath: string;
    rawPath: string;
    metadataPath: string;
    sha256: string;
    capturedAt: string;
    nodeTreePath?: string;
    baselineImagePath?: string;
    fontAssets?: DesignIrFontAssetReferenceLike[];
  };
  page: {
    id: string;
    name: string;
    width: number;
    height: number;
  };
  sections: DesignIrSectionLike[];
  tokens: {
    colors: Record<string, string>;
    spacing: Record<string, number>;
    typography: Record<string, TypographyToken>;
  };
}

export interface DesignIrSectionLike {
  id: string;
  name: string;
  kind?: string;
  layout: {
    intent: string;
    direction?: string;
    alignment?: string;
    gap?: number;
    ambiguities: string[];
  };
  spacing: {
    paddingTop: number;
    paddingRight: number;
    paddingBottom: number;
    paddingLeft: number;
  };
  text: Array<{
    id: string;
    text: string;
    role: string;
    tokenRefs: string[];
    sourceBounds?: SourceBounds;
    typography?: {
      fontFamily?: string;
      fallbackFamilies?: string[];
      fontSize: number;
      lineHeight: number;
      fontWeight: number;
      fontStyle?: 'normal' | 'italic';
      letterSpacing?: number;
      textAlign?: 'left' | 'center' | 'right' | 'justify';
      confidence?: number;
      ambiguities?: string[];
      provenance?: Array<{
        source: string;
        nodeId?: string;
        property?: string;
      }>;
    };
    visualStyle?: {
      color?: string;
      linearGradient?: {
        direction: 'horizontal' | 'vertical';
        stops: Array<{
          color: string;
          opacity: number;
          position: number;
        }>;
      };
    };
  }>;
  images: Array<{
    id: string;
    alt: string;
    sourceRef: string;
  }>;
  assets?: DesignIrAssetReferenceLike[];
  buttons: Array<{
    id: string;
    label: string;
    variant: string;
    sourceBounds?: SourceBounds;
    visualStyle?: {
      color?: string;
      backgroundColor?: string;
      backgroundLinearGradient?: {
        direction: 'horizontal' | 'vertical';
        stops: Array<{
          color: string;
          opacity: number;
          position: number;
        }>;
      };
      borderRadius?: number;
    };
  }>;
  nestedContent?: NestedContentNodeLike[];
  visualRegionFallbacks?: VisualRegionFallbackLike[];
  semantic?: {
    status: string;
    sectionRole: string;
    components: Array<{
      id: string;
      kind: string;
      label?: string;
      sourceNodeId?: string;
      confidence?: 'high' | 'medium' | 'low';
      ambiguities?: string[];
      provenance?: {
        sourceNodeId?: string;
        sourceNodeType?: string;
        extraction?: string;
      };
    }>;
    textHierarchy: Array<{
      nodeId: string;
      text: string;
      role: 'heading' | 'body' | 'eyebrow' | 'label' | 'other';
      confidence?: 'high' | 'medium' | 'low';
      ambiguities?: string[];
      provenance?: {
        sourceNodeId?: string;
        sourceNodeName?: string;
        sourceNodeType?: string;
        extraction?: string;
      };
    }>;
    actionLabels: string[];
    layoutIntent: string;
    confidence: 'high' | 'medium' | 'low';
    ambiguities: string[];
    unclassified: Array<{
      nodeId: string;
      reason: string;
      severity: string;
    }>;
  };
  sourceNode?: {
    id: string;
    name: string;
    type: string;
    bounds?: SourceBounds;
    visualStyle?: SourceSectionVisualStyle;
  };
}

export interface SourceSectionVisualStyle {
  backgroundColor?: string;
  borderRadius?: number;
  backgroundLayers?: Array<{
    id: string;
    backgroundColor?: string;
    backgroundLinearGradient?: {
      direction: 'horizontal' | 'vertical';
      stops: Array<{
        color: string;
        opacity: number;
        position: number;
      }>;
    };
    borderRadius?: number;
    filterBlur?: number;
    bounds: SourceBounds;
  }>;
  boxShadows?: Array<{
    color: string;
    opacity: number;
    offsetX: number;
    offsetY: number;
    blurRadius: number;
    spreadRadius: number;
  }>;
}

export interface SourceBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DesignIrFontAssetReferenceLike {
  family: string;
  weight: number;
  style?: 'normal' | 'italic';
  format?: 'woff2' | 'woff' | 'ttf' | 'otf';
  sourcePath: string;
}

export interface DesignIrAssetReferenceLike {
  id: string;
  name: string;
  kind: string;
  sourceRef: string;
  nodeId?: string;
  path?: string;
  format?: string;
  status?: string;
  evidence?: string;
  sizeBytes?: number;
  sha256?: string;
  fallbackReason?: string;
  renderRole?: string;
  coveredNodeIds?: string[];
  sourceBounds?: SourceBounds;
}

export interface TypographyToken {
  fontFamily: string;
  fallbackFamilies?: string[];
  fontSize: number;
  lineHeight: number;
  fontWeight: number;
  fontStyle?: 'normal' | 'italic';
  letterSpacing?: number;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  confidence?: number;
  ambiguities?: string[];
  provenance?: Array<{
    source: string;
    nodeId?: string;
    property?: string;
  }>;
}

export interface GenerateNextJsProjectInput {
  designIr: DesignIrV0Like;
  projectName: string;
  generationProfile?: ProjectGenerationProfileName;
}

export interface GeneratedProjectFile {
  path: string;
  contents?: string;
  sourcePath?: string;
  allowedSourceRoot?: string;
}

export interface GeneratedProject {
  framework: 'nextjs';
  projectName: string;
  files: GeneratedProjectFile[];
  layoutStackReport: LayoutStackReport;
  typographyReport: TypographyReport;
  responsiveConstraintsReport: ResponsiveConstraintsReport;
  textActionSemanticsReport: TextActionSemanticsReport;
  textActionFallbackRetirementReport: TextActionFallbackRetirementReport;
  generationProfile: ProjectGenerationProfile;
}

export interface ProjectGenerationStageInput {
  designIrPath: string;
  outputDirectory: string;
  projectName: string;
  generatedAt?: string;
  generationProfile?: ProjectGenerationProfileName;
}

export interface ProjectGenerationStageResult {
  status: 'passed';
  framework: 'nextjs';
  projectName: string;
  designIrPath: string;
  outputDirectory: string;
  generatedFiles: string[];
  layoutStackReport: LayoutStackReport;
  typographyReport: TypographyReport;
  responsiveConstraintsReport: ResponsiveConstraintsReport;
  textActionSemanticsReport: TextActionSemanticsReport;
  textActionFallbackRetirementReport: TextActionFallbackRetirementReport;
  generationProfile: ProjectGenerationProfile;
  generatedAt: string;
}

export function generateNextJsProject(input: GenerateNextJsProjectInput): GeneratedProject {
  const projectName = normalizePackageName(input.projectName);
  const generationProfile = resolveProjectGenerationProfile(input.generationProfile);
  const fontFiles = renderProjectFontFiles(input.designIr);
  const bundledInterWeights = collectBundledInterWeights(input.designIr);
  const fontAvailability = createFontAvailability(input.designIr, bundledInterWeights);
  const usePageCoordinates = shouldUsePageCoordinateLayout(input.designIr);
  const responsiveConstraintsReport = generationProfile.responsiveConstraints
    ? compileResponsiveConstraints({
        page: input.designIr.page,
        sections: input.designIr.sections,
        usePageCoordinates,
      })
    : createDisabledResponsiveConstraintsReport(generationProfile);
  const layoutStackReport = generationProfile.layoutStack
    ? compileLayoutStack({
        sections: input.designIr.sections,
        usePageCoordinates,
      })
    : createDisabledLayoutStackReport(generationProfile);
  const typographyReport = collectTypographyReport(
    input.designIr.sections.flatMap((section) => section.text.map((text) => ({
      typography: text.typography,
      sourceBounds: text.sourceBounds,
    }))),
    fontAvailability
  );
  const baseTextActionSemanticsReport = compileTextActionSemantics(input.designIr.sections);
  const textActionFallbackRetirementReport = compileTextActionFallbackRetirement(input.designIr.sections, baseTextActionSemanticsReport);
  const textActionSemanticsReport: TextActionSemanticsReport = {
    ...baseTextActionSemanticsReport,
    fallbackRetirement: textActionFallbackRetirementReport,
    appliedSections: baseTextActionSemanticsReport.appliedSections.map((section) => ({
      ...section,
      retainedRasterFallbacks: textActionFallbackRetirementAppliesToSection(textActionFallbackRetirementReport, section.sectionId)
        ? 0
        : section.retainedRasterFallbacks,
    })),
  };
  const assetFiles = renderProjectAssetFiles(input.designIr, textActionFallbackRetirementReport);

  return {
    framework: 'nextjs',
    projectName,
    generationProfile,
    layoutStackReport,
    typographyReport,
    responsiveConstraintsReport,
    textActionSemanticsReport,
    textActionFallbackRetirementReport,
    files: [
      {
        path: 'package.json',
        contents: `${JSON.stringify(createPackageJson(projectName, bundledInterWeights), null, 2)}\n`,
      },
      {
        path: 'next.config.mjs',
        contents: 'const nextConfig = {};\n\nexport default nextConfig;\n',
      },
      {
        path: 'tsconfig.json',
        contents: `${JSON.stringify(createTsConfig(), null, 2)}\n`,
      },
      {
        path: 'app/layout.tsx',
        contents: renderLayout(input.designIr.page.name, bundledInterWeights),
      },
      {
        path: 'app/page.tsx',
        contents: renderPage(input.designIr, fontAvailability, usePageCoordinates, layoutStackReport, responsiveConstraintsReport, textActionSemanticsReport, textActionFallbackRetirementReport),
      },
      {
        path: 'app/globals.css',
        contents: renderGlobalCss(input.designIr, responsiveConstraintsReport, layoutStackReport),
      },
      ...fontFiles,
      ...assetFiles,
    ],
  };
}

export async function writeGeneratedProject(project: GeneratedProject, outputDirectory: string): Promise<void> {
  const generatedAssetDirectory = path.join(outputDirectory, 'public/assets/design-ir');
  const generatedFontDirectory = path.join(outputDirectory, 'public/fonts');
  assertInsideDirectory(outputDirectory, generatedAssetDirectory);
  assertInsideDirectory(outputDirectory, generatedFontDirectory);
  await rm(generatedAssetDirectory, { recursive: true, force: true });
  await rm(generatedFontDirectory, { recursive: true, force: true });

  for (const file of project.files) {
    const destination = path.join(outputDirectory, file.path);
    assertInsideDirectory(outputDirectory, destination);
    await mkdir(path.dirname(destination), { recursive: true });

    if (file.sourcePath) {
      if (!file.allowedSourceRoot) {
        throw new Error(`Provider asset sourcePath must be inside the source artifact tree: ${file.sourcePath}`);
      }

      assertInsideSourceArtifactTree(file.allowedSourceRoot, file.sourcePath);
      await copyFile(file.sourcePath, destination);
    } else {
      await writeFile(destination, file.contents ?? '', 'utf8');
    }
  }
}

export async function runProjectGenerationStage(input: ProjectGenerationStageInput): Promise<ProjectGenerationStageResult> {
  const designIr = JSON.parse(await readFile(input.designIrPath, 'utf8')) as DesignIrV0Like;
  const project = generateNextJsProject({
    designIr,
    projectName: input.projectName,
    generationProfile: input.generationProfile,
  });

  await writeGeneratedProject(project, input.outputDirectory);

  return {
    status: 'passed',
    framework: project.framework,
    projectName: project.projectName,
    designIrPath: input.designIrPath,
    outputDirectory: input.outputDirectory,
    generatedFiles: project.files.map((file) => file.path),
    layoutStackReport: project.layoutStackReport,
    typographyReport: project.typographyReport,
    responsiveConstraintsReport: project.responsiveConstraintsReport,
    textActionSemanticsReport: project.textActionSemanticsReport,
    textActionFallbackRetirementReport: project.textActionFallbackRetirementReport,
    generationProfile: project.generationProfile,
    generatedAt: input.generatedAt ?? new Date().toISOString(),
  };
}

function createDisabledResponsiveConstraintsReport(
  generationProfile: ProjectGenerationProfile
): ResponsiveConstraintsReport {
  return {
    capability: 'Responsive Constraints',
    applied: false,
    breakpointPx: 900,
    findings: [{
      code: 'responsive-not-applied',
      stage: 'project-generator',
      category: 'Responsive behavior',
      candidateCapability: 'Responsive Constraints',
      severity: 'info',
      message: `Responsive Constraints disabled by project generation profile '${generationProfile.name}'.`,
    }],
  };
}

function createDisabledLayoutStackReport(generationProfile: ProjectGenerationProfile): LayoutStackReport {
  return {
    capability: 'Layout Stack / Repeated Section Composition',
    applied: false,
    appliedSections: [],
    unsupportedSections: [],
    findings: [{
      code: 'layout-stack-not-applied',
      stage: 'project-generator',
      category: 'Layout Stack / Repeated Section Composition',
      candidateCapability: 'Layout Stack / Repeated Section Composition',
      severity: 'info',
      message: `Layout Stack disabled by project generation profile '${generationProfile.name}'.`,
    }],
  };
}

function createPackageJson(projectName: string, bundledInterWeights: number[]): Record<string, unknown> {
  const runtimeDependencies = createGeneratedRuntimeDependencies({
    includeBundledInter: bundledInterWeights.length > 0,
  });

  return {
    name: projectName,
    private: true,
    scripts: {
      dev: 'next dev',
      build: 'next build',
      start: 'next start',
    },
    dependencies: runtimeDependencies.dependencies,
    devDependencies: runtimeDependencies.devDependencies,
  };
}

function createTsConfig(): Record<string, unknown> {
  return {
    compilerOptions: {
      target: 'ES2017',
      lib: ['dom', 'dom.iterable', 'esnext'],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: 'esnext',
      moduleResolution: 'bundler',
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: 'preserve',
      incremental: true,
      plugins: [{ name: 'next' }],
    },
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules'],
  };
}

function renderLayout(title: string, bundledInterWeights: number[]): string {
  const fontImports = bundledInterWeights
    .map((weight) => `import '@fontsource/inter/${weight}.css';`)
    .join('\n');

  return `${fontImports}${fontImports ? '\n' : ''}import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`;
}

function collectBundledInterWeights(designIr: DesignIrV0Like): number[] {
  const sourceFonts = designIr.sourceArtifact.fontAssets ?? [];
  const defaultFamily = firstTypographyValue(designIr.tokens.typography)?.fontFamily ?? 'Inter';
  const requestedFonts = [
    { family: defaultFamily, weight: 400 },
    ...Object.values(designIr.tokens.typography).map((typography) => ({
      family: typography.fontFamily,
      weight: typography.fontWeight,
    })),
    ...designIr.sections.flatMap((section) => section.text.map((text) => ({
      family: text.typography?.fontFamily ?? defaultFamily,
      weight: text.typography?.fontWeight ?? 400,
    }))),
  ];
  const weights = new Set<number>();

  for (const requestedFont of requestedFonts) {
    const family = requestedFont.family.trim().toLowerCase();
    if (family !== 'inter' && !family.startsWith('inter ')) {
      continue;
    }

    const normalizedWeight = normalizeFontWeight(requestedFont.weight);
    const hasSourceFont = sourceFonts.some((fontAsset) => (
      fontAsset.family.trim().toLowerCase() === family
      && normalizeFontWeight(fontAsset.weight) === normalizedWeight
    ));
    if (!hasSourceFont) {
      weights.add(normalizedWeight);
    }
  }

  return [...weights].sort((left, right) => left - right);
}

function createFontAvailability(designIr: DesignIrV0Like, bundledInterWeights: number[]): FontAvailability {
  return {
    defaultFamily: firstTypographyValue(designIr.tokens.typography)?.fontFamily ?? 'Inter',
    sourceFontKeys: new Set((designIr.sourceArtifact.fontAssets ?? []).map((fontAsset) => (
      fontAvailabilityKey(fontAsset.family, fontAsset.weight)
    ))),
    bundledInterWeights: new Set(bundledInterWeights),
  };
}

function renderPage(
  designIr: DesignIrV0Like,
  fontAvailability: FontAvailability,
  usePageCoordinates: boolean,
  layoutStackReport: LayoutStackReport,
  responsiveConstraintsReport: ResponsiveConstraintsReport,
  textActionSemanticsReport: TextActionSemanticsReport,
  textActionFallbackRetirementReport: TextActionFallbackRetirementReport
): string {
  const responsiveClassName = responsiveConstraintsReport.applied ? ' page-responsive-constraints' : '';
  const renderWidth = pageRenderWidth(designIr);
  const pageClassName = usePageCoordinates ? `page-shell page-shell-bounds${responsiveClassName}` : `page-shell${responsiveClassName}`;
  const pageStyle = usePageCoordinates
    ? ` style={{ width: ${roundCssNumber(renderWidth)}, minHeight: ${roundCssNumber(designIr.page.height)} }}`
    : '';
  const sections = sectionsForRendering(designIr.sections, usePageCoordinates)
    .map((section) => renderSection(section, designIr.page.id, usePageCoordinates, fontAvailability, layoutStackReport, textActionSemanticsReport, textActionFallbackRetirementReport))
    .join('\n\n');

  return `const sourceArtifact = ${JSON.stringify(designIr.sourceArtifact, null, 2)};

export default function Home() {
  return (
    <main className="${pageClassName}"${pageStyle}>
      {/* Generated from Design IR source ${escapeComment(designIr.sourceArtifact.sourceId)} */}
${indent(sections, 6)}
    </main>
  );
}
`;
}

function sectionsForRendering(sections: DesignIrSectionLike[], usePageCoordinates: boolean): DesignIrSectionLike[] {
  if (!usePageCoordinates) {
    return sections;
  }

  return sections
    .map((section, sourceIndex) => ({ section, sourceIndex }))
    .sort((left, right) => {
      const leftBounds = left.section.sourceNode?.bounds;
      const rightBounds = right.section.sourceNode?.bounds;

      if (!leftBounds || !rightBounds) {
        return leftBounds ? -1 : rightBounds ? 1 : left.sourceIndex - right.sourceIndex;
      }

      return leftBounds.y - rightBounds.y
        || leftBounds.x - rightBounds.x
        || left.sourceIndex - right.sourceIndex;
    })
    .map(({ section }) => section);
}

function renderSection(
  section: DesignIrSectionLike,
  rootNodeId: string | undefined,
  usePageCoordinates: boolean,
  fontAvailability: FontAvailability,
  layoutStackReport: LayoutStackReport,
  textActionSemanticsReport: TextActionSemanticsReport,
  textActionFallbackRetirementReport: TextActionFallbackRetirementReport
): string {
  const tagName = section.kind === 'header' ? 'header' : section.kind === 'footer' ? 'footer' : 'section';
  const sectionKind = section.kind ? ` data-section-kind="${escapeAttribute(section.kind)}"` : '';
  const textActionSemanticsApplied = textActionSemanticsAppliesToSection(textActionSemanticsReport, section.id);
  const textActionFallbackRetired = textActionFallbackRetirementAppliesToSection(textActionFallbackRetirementReport, section.id);
  const hasVisualRegionFallback = !textActionFallbackRetired && shouldRenderVisualRegionFallback(section);
  const renderFallbackOnly = !textActionFallbackRetired && shouldRenderOnlyVisualRegionFallback(section);
  const renderBounds = sectionBoundsForRendering(section, renderFallbackOnly);
  const sourceVisualClass = section.sourceNode?.visualStyle ? ' section-source-visual' : '';
  const layoutStackClass = layoutStackAppliesToSection(layoutStackReport, section.id) ? ' section-layout-stack' : '';
  const textActionSemanticsClass = textActionSemanticsApplied ? ' section-text-action-semantics' : '';
  const textActionFallbackRetiredClass = textActionFallbackRetired ? ' section-text-action-fallback-retired' : '';
  const visualRegionFallbackClass = hasVisualRegionFallback ? ' section-visual-region-fallback' : '';
  const className = `section ${sectionClassName(section)}${renderBounds ? ' section-bounds' : ''}${usePageCoordinates && renderBounds ? ' section-page-positioned' : ''}${sourceVisualClass}${layoutStackClass}${textActionSemanticsClass}${textActionFallbackRetiredClass}${visualRegionFallbackClass}`;
  const sectionStyle = sectionStyleFromBounds(renderBounds, usePageCoordinates, section.sourceNode?.visualStyle);
  const contentClassName = `${renderBounds?.width ? 'section-content section-content-bounds' : 'section-content'}${section.sourceNode?.visualStyle ? ' section-content-source-visual' : ''}${layoutStackClass ? ' section-layout-stack-content' : ''}`;
  const contentStyle = renderBounds?.width ? ` style={{ maxWidth: ${roundCssNumber(renderBounds.width)} }}` : '';
  const backgrounds = renderFallbackOnly ? '' : renderSectionBackgroundLayers(section.sourceNode?.visualStyle).join('\n');
  const decorations = renderFallbackOnly ? '' : renderSectionDecorations(section).join('\n');
  const buttonLabels = new Set(section.buttons.map((button) => button.label));
  const coveredNodeIds = visualRegionCoveredNodeIds(section.assets ?? [], section);
  const suppressLegacySemanticNodes = renderFallbackOnly || textActionFallbackRetired;
  const textNodes = suppressLegacySemanticNodes ? '' : section.text
    .filter((node) => !isCoveredTextNode(node, coveredNodeIds))
    .filter((node) => !(node.role === 'label' && buttonLabels.has(node.text)))
    .map((node, nodeIndex) => renderTextNode(node, section, nodeIndex, fontAvailability))
    .join('\n');
  const images = suppressLegacySemanticNodes ? '' : renderableAssets(section, rootNodeId).map(renderImageNode).join('\n');
  const visualRegionFallbacks = hasVisualRegionFallback
    ? renderVisualRegionFallbacks(section.visualRegionFallbacks, visualRegionFallbackPublicPath)
    : '';
  const textActionSemanticNodes = textActionSemanticsApplied
    ? renderTextActionSemanticNodes(section, fontAvailability, renderTextContent)
    : '';
  const buttons = suppressLegacySemanticNodes ? '' : section.buttons.map(renderButtonNode).join('\n');
  const nestedContent = suppressLegacySemanticNodes ? '' : renderNestedContentNodes(section.nestedContent, {
    text: section.text.map((node) => node.text),
    buttonLabels: section.buttons.map((button) => button.label),
  }, fontAvailability, renderTextContent);
  const visibleAmbiguities = suppressLegacySemanticNodes ? [] : section.layout.ambiguities.filter(isVisibleLayoutAmbiguity);
  const ambiguity = visibleAmbiguities.length > 0
    ? `\n      <p className="layout-note">Layout needs review: ${escapeText(visibleAmbiguities.join(' '))}</p>`
    : '';

  return `<${tagName} className="${className}"${sectionKind}${sectionStyle}>
  <div className="${contentClassName}"${contentStyle}>
${indent([backgrounds, decorations, visualRegionFallbacks, textActionSemanticNodes, textNodes, images, buttons, nestedContent].filter(Boolean).join('\n'), 4)}${ambiguity}
  </div>
</${tagName}>`;
}

function isVisibleLayoutAmbiguity(ambiguity: string): boolean {
  return !/^Figma node asset export failed for /.test(ambiguity);
}

function renderSectionBackgroundLayers(visualStyle?: SourceSectionVisualStyle): string[] {
  return (visualStyle?.backgroundLayers ?? []).map((layer) => {
    const style = [
      `left: ${roundCssNumber(layer.bounds.x)}`,
      `top: ${roundCssNumber(layer.bounds.y)}`,
      `width: ${roundCssNumber(layer.bounds.width)}`,
      `height: ${roundCssNumber(layer.bounds.height)}`,
      ...(layer.backgroundColor ? [`backgroundColor: ${quoteStyleString(layer.backgroundColor)}`] : []),
      ...(layer.backgroundLinearGradient ? [`backgroundImage: ${quoteStyleString(cssLinearGradient(layer.backgroundLinearGradient))}`] : []),
      ...(typeof layer.borderRadius === 'number' ? [`borderRadius: ${roundCssNumber(layer.borderRadius)}`] : []),
      ...(typeof layer.filterBlur === 'number' ? [`filter: ${quoteStyleString(`blur(${roundCssNumber(layer.filterBlur)}px)`)}`] : []),
    ];

    return `<div className="section-source-background" aria-hidden="true" style={{ ${style.join(', ')} }}></div>`;
  });
}

function renderSectionDecorations(section: DesignIrSectionLike): string[] {
  if (section.kind === 'pricing') {
    return renderPricingCardDecorations(section);
  }

  if (section.kind === 'faq') {
    return renderFaqSeparatorDecorations(section);
  }

  return [];
}

function renderPricingCardDecorations(section: DesignIrSectionLike): string[] {
  return section.buttons.flatMap((button) => {
    const buttonBounds = button.sourceBounds;
    if (!buttonBounds) {
      return [];
    }

    const columnText = section.text.filter((node) => {
      const bounds = node.sourceBounds;
      if (!bounds || bounds.y >= buttonBounds.y || bounds.width > buttonBounds.width) {
        return false;
      }

      const centerX = bounds.x + bounds.width / 2;
      return centerX >= buttonBounds.x && centerX <= buttonBounds.x + buttonBounds.width;
    });
    if (columnText.length === 0) {
      return [];
    }

    const cardPadding = 32;
    const top = Math.max(0, Math.min(...columnText.map((node) => node.sourceBounds?.y ?? buttonBounds.y)) - cardPadding);
    const left = Math.max(0, buttonBounds.x - cardPadding);
    const width = buttonBounds.width + cardPadding * 2;
    const height = buttonBounds.y + buttonBounds.height + cardPadding - top;

    return [`<div className="section-decoration pricing-card-decoration" aria-hidden="true" style={{ left: ${roundCssNumber(left)}, top: ${roundCssNumber(top)}, width: ${roundCssNumber(width)}, height: ${roundCssNumber(height)} }}></div>`];
  });
}

function renderFaqSeparatorDecorations(section: DesignIrSectionLike): string[] {
  const questions = section.text
    .filter((node) => node.role !== 'heading' && node.sourceBounds && (node.typography?.fontWeight ?? 0) >= 500)
    .sort((left, right) => (left.sourceBounds?.y ?? 0) - (right.sourceBounds?.y ?? 0));

  return questions.slice(1).map((question) => {
    const bounds = question.sourceBounds as SourceBounds;
    return `<div className="section-decoration faq-separator-decoration" aria-hidden="true" style={{ left: ${roundCssNumber(bounds.x)}, top: ${roundCssNumber(Math.max(0, bounds.y - 25))}, width: ${roundCssNumber(bounds.width)} }}></div>`;
  });
}

function renderTextNode(
  node: DesignIrSectionLike['text'][number],
  section: DesignIrSectionLike,
  nodeIndex: number,
  fontAvailability: FontAvailability
): string {
  const content = renderTextContent(node.text);
  const className = node.sourceBounds ? ' className="text-node text-node-positioned"' : '';
  const style = semanticNodeStyle(
    node.sourceBounds,
    node.typography,
    node.visualStyle,
    fontAvailability
  );

  if (node.role === 'heading') {
    return section.kind === 'hero' || (!section.kind && nodeIndex === 0)
      ? `<h1${className}${style}>${content}</h1>`
      : `<h2${className}${style}>${content}</h2>`;
  }

  if (node.role === 'label') {
    return node.sourceBounds
      ? `<span className="text-label text-node text-node-positioned"${style}>${content}</span>`
      : `<span className="text-label">${content}</span>`;
  }

  return `<p${className}${style}>${content}</p>`;
}

function renderImageNode(asset: RenderableAsset): string {
  const className = ['asset-visual', asset.positioned ? 'asset-visual-positioned' : null, asset.sourceBacked ? 'asset-visual-source-backed' : null]
    .filter(Boolean)
    .join(' ');
  const style = asset.sourceBounds
    ? ` style={{ left: ${roundCssNumber(asset.sourceBounds.x)}, top: ${roundCssNumber(asset.sourceBounds.y)}, width: ${roundCssNumber(asset.sourceBounds.width)}, height: ${roundCssNumber(asset.sourceBounds.height)}${asset.sourceBacked ? `, objectFit: 'fill'` : ''} }}`
    : '';

  return `<img className="${className}" src="${escapeAttribute(assetPublicPath(asset))}" alt="${escapeAttribute(asset.name)}" data-source-ref="${escapeAttribute(asset.sourceRef)}" data-asset-kind="${escapeAttribute(asset.kind)}"${style} />`;
}

function renderButtonNode(node: DesignIrSectionLike['buttons'][number]): string {
  const positionedClass = node.sourceBounds ? ' button-positioned' : '';
  const plainClass = node.sourceBounds
    && node.variant === 'secondary'
    && node.visualStyle?.color
    && !node.visualStyle.backgroundColor
    && !node.visualStyle.backgroundLinearGradient
    && typeof node.visualStyle.borderRadius !== 'number'
    ? ' button-plain'
    : '';
  return `<button className="button ${className(`button-${node.variant}`)}${plainClass}${positionedClass}"${buttonNodeStyle(node.sourceBounds, node.visualStyle)}>${escapeText(node.label)}</button>`;
}

function buttonNodeStyle(
  sourceBounds?: SourceBounds,
  visualStyle?: DesignIrSectionLike['buttons'][number]['visualStyle']
): string {
  if (!sourceBounds && !visualStyle) {
    return '';
  }

  const styleEntries = [
    ...(sourceBounds ? [
      `left: ${roundCssNumber(sourceBounds.x)}`,
      `top: ${roundCssNumber(sourceBounds.y)}`,
      `width: ${roundCssNumber(sourceBounds.width)}`,
      visualStyle ? `height: ${roundCssNumber(sourceBounds.height)}` : `minHeight: ${roundCssNumber(sourceBounds.height)}`,
    ] : []),
    ...(visualStyle?.backgroundLinearGradient ? [`backgroundImage: ${quoteStyleString(cssLinearGradient(visualStyle.backgroundLinearGradient))}`] : []),
    ...(visualStyle?.backgroundColor ? [`backgroundColor: ${quoteStyleString(visualStyle.backgroundColor)}`] : []),
    ...(typeof visualStyle?.borderRadius === 'number' ? [`borderRadius: ${roundCssNumber(visualStyle.borderRadius)}`] : []),
    ...(visualStyle?.color ? [`color: ${quoteStyleString(visualStyle.color)}`] : []),
  ];

  return ` style={{ ${styleEntries.join(', ')} }}`;
}

function shouldUsePageCoordinateLayout(designIr: DesignIrV0Like): boolean {
  const boundedSections = designIr.sections.filter((section) => Boolean(section.sourceNode?.bounds));
  return boundedSections.length > 1 && designIr.page.height > 0;
}

function sectionStyleFromBounds(
  bounds: SourceBounds | undefined,
  usePageCoordinates: boolean,
  visualStyle?: SourceSectionVisualStyle
): string {
  if (!bounds && !visualStyle) {
    return '';
  }

  const styleEntries = usePageCoordinates && bounds
    ? [
        `left: ${roundCssNumber(bounds.x)}`,
        `top: ${roundCssNumber(bounds.y)}`,
        `width: ${roundCssNumber(bounds.width)}`,
        `minHeight: ${roundCssNumber(bounds.height)}`,
      ]
    : bounds
      ? [`minHeight: ${roundCssNumber(bounds.height)}`]
      : [];

  if (visualStyle?.backgroundColor) {
    styleEntries.push(`backgroundColor: ${quoteStyleString(visualStyle.backgroundColor)}`);
  }

  if (typeof visualStyle?.borderRadius === 'number') {
    styleEntries.push(`borderRadius: ${roundCssNumber(visualStyle.borderRadius)}`);
  }

  if (visualStyle?.boxShadows?.length) {
    styleEntries.push(`boxShadow: ${quoteStyleString(cssBoxShadow(visualStyle.boxShadows))}`);
  }

  return ` style={{ ${styleEntries.join(', ')} }}`;
}

function cssBoxShadow(boxShadows: NonNullable<SourceSectionVisualStyle['boxShadows']>): string {
  return boxShadows
    .map((shadow) => [
      `${roundCssNumber(shadow.offsetX)}px`,
      `${roundCssNumber(shadow.offsetY)}px`,
      `${roundCssNumber(shadow.blurRadius)}px`,
      `${roundCssNumber(shadow.spreadRadius)}px`,
      hexToRgba(shadow.color, shadow.opacity),
    ].join(' '))
    .join(', ');
}

function renderGlobalCss(
  designIr: DesignIrV0Like,
  responsiveConstraintsReport: ResponsiveConstraintsReport,
  layoutStackReport: LayoutStackReport
): string {
  const primaryTextColor = designIr.tokens.colors['color.text.primary'] ?? '#111827';
  const backgroundColor = designIr.tokens.colors['color.background'] ?? '#ffffff';
  const defaultGap = firstSpacingValue(designIr.tokens.spacing) ?? 24;
  const displayTypography = firstTypographyValue(designIr.tokens.typography);
  const fontFaceCss = renderFontFaceCss(designIr.sourceArtifact.fontAssets ?? []);
  const responsiveConstraintsCss = renderResponsiveConstraintsCss(responsiveConstraintsReport);
  const layoutStackCss = renderLayoutStackCss(layoutStackReport);

  return `${fontFaceCss}:root {
  --color-text-primary: ${primaryTextColor};
  --color-background: ${backgroundColor};
  --section-gap: ${defaultGap}px;
  --display-font-size: ${displayTypography?.fontSize ?? 56}px;
  --display-line-height: ${displayTypography?.lineHeight ?? 64}px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  color: var(--color-text-primary);
  background: var(--color-background);
  font-family: ${displayTypography?.fontFamily ?? 'Inter'}, system-ui, sans-serif;
}

.page-shell {
  min-height: 100vh;
}

.page-shell-bounds {
  position: relative;
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  overflow: hidden;
}

.section {
  display: flex;
  justify-content: center;
  padding: 96px 24px;
  position: relative;
}

.section-bounds {
  padding: 0;
}

.section-page-positioned {
  position: absolute;
}

.section-source-visual {
  overflow: hidden;
}

.section-source-background {
  position: absolute;
  z-index: 0;
  pointer-events: none;
}

.section-decoration {
  position: absolute;
  z-index: 0;
  pointer-events: none;
}

.pricing-card-decoration {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(17, 25, 40, 0.08);
}

.faq-separator-decoration {
  height: 1px;
  background: #e5e7eb;
}

.section-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${defaultGap}px;
  max-width: 960px;
  text-align: center;
  position: relative;
  width: min(100%, 100vw);
}

.section-content-bounds {
  width: 100%;
  isolation: isolate;
}

.section-header .section-content:not(.section-content-bounds),
.section-footer .section-content:not(.section-content-bounds) {
  width: min(100%, 1120px);
  flex-direction: row;
  justify-content: space-between;
  text-align: left;
}

.section-feature-section {
  color: #f8fafc;
  background: #0a0f1f;
}

.section-source-visual.section-feature-section {
  background: transparent;
}

.section-cta .section-content {
  border-radius: 24px;
  background: #eef2ff;
  padding: 48px;
}

.section-source-visual.section-cta .section-content {
  border-radius: 0;
  background: transparent;
  padding: 0;
}

.section-source-visual .button-primary {
  background: #3b82f6;
}

h1 {
  margin: 0;
  font-size: var(--display-font-size);
  line-height: var(--display-line-height);
}

h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.1;
}

p {
  margin: 0;
}

.text-label {
  font-size: 14px;
  font-weight: 600;
}

.text-node-positioned {
  position: absolute;
  z-index: 1;
  text-align: center;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
  font-synthesis: none;
}

.button {
  border: 0;
  border-radius: 999px;
  padding: 12px 20px;
  white-space: nowrap;
}

.button-primary {
  color: white;
  background: var(--color-text-primary);
}

.button-secondary {
  color: var(--color-text-primary);
  background: transparent;
  border: 1px solid #e5e7eb;
}

.button-plain {
  border-color: transparent;
  width: auto !important;
}

.button-positioned {
  position: absolute;
  z-index: 2;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nested-content {
  margin: 0;
  position: relative;
  z-index: 1;
}

.nested-content-positioned {
  position: absolute;
}

.nested-content-button-like {
  align-items: center;
  border-radius: 999px;
  display: inline-flex;
  justify-content: center;
  padding: 12px 20px;
}

.text-action-semantic {
  margin: 0;
  position: relative;
  z-index: 1;
}

.text-action-semantic-positioned {
  position: absolute;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}

.text-action-semantic-action {
  align-items: center;
  background: transparent;
  border: 0;
  display: inline-flex;
  justify-content: center;
  padding: 0;
}

.asset-visual {
  width: min(100%, 720px);
  border: 1px solid #d1d5db;
  border-radius: 24px;
}

.asset-visual-positioned {
  position: absolute;
  max-width: none;
  object-fit: contain;
  z-index: 0;
}

.asset-visual-source-backed {
  border: 0;
  border-radius: 0;
}

.section-visual-region-fallback .section-content {
  align-items: stretch;
  background: transparent;
  border-radius: 0;
  gap: 0;
  max-width: none;
  padding: 0;
}

.visual-region-fallback {
  background-repeat: no-repeat;
  flex: none;
  max-width: 100%;
  position: relative;
  z-index: 2;
}

.section-content-bounds > :not(.section-source-background):not(.section-decoration):not(.asset-visual-positioned):not(.visual-region-fallback):not(.text-node-positioned):not(.button-positioned):not(.nested-content-positioned):not(.text-action-semantic-positioned) {
  position: relative;
  z-index: 1;
}
${responsiveConstraintsCss}
${layoutStackCss}

.layout-note {
  color: #92400e;
}
`;
}

interface RenderableAsset {
  id: string;
  name: string;
  kind: string;
  sourceRef: string;
  sourcePath?: string;
  format?: string;
  sourceBounds?: SourceBounds;
  positioned?: boolean;
  sourceBacked?: boolean;
}

function renderProjectFontFiles(designIr: DesignIrV0Like): GeneratedProjectFile[] {
  const fontAssetsByPath = new Map<string, DesignIrFontAssetReferenceLike>();
  for (const fontAsset of designIr.sourceArtifact.fontAssets ?? []) {
    fontAssetsByPath.set(`public/fonts/${path.basename(fontAsset.sourcePath)}`, fontAsset);
  }

  return [...fontAssetsByPath.entries()].map(([fontPath, fontAsset]) => ({
    path: fontPath,
    sourcePath: fontAsset.sourcePath,
    allowedSourceRoot: path.dirname(fontAsset.sourcePath),
  }));
}

function renderProjectAssetFiles(
  designIr: DesignIrV0Like,
  textActionFallbackRetirementReport?: TextActionFallbackRetirementReport
): GeneratedProjectFile[] {
  const assetsByPath = new Map<string, RenderableAsset>();
  const allowedSourceRoot = sourceArtifactRoot(designIr);

  for (const section of designIr.sections) {
    const fallbackRetired = textActionFallbackRetirementAppliesToSection(textActionFallbackRetirementReport, section.id);
    for (const fallbackAsset of visualRegionFallbackAssets(fallbackRetired ? [] : section.visualRegionFallbacks)) {
      assetsByPath.set(visualRegionFallbackAssetFilePath(fallbackAsset.id, fallbackAsset.format), fallbackAsset);
    }

    for (const asset of renderableAssets(section, designIr.page.id)) {
      assetsByPath.set(assetFilePath(asset), asset);
    }
  }

  return [...assetsByPath.entries()].map(([assetPath, asset]) => asset.sourcePath
    ? { path: assetPath, sourcePath: asset.sourcePath, ...(allowedSourceRoot ? { allowedSourceRoot } : {}) }
    : { path: assetPath, contents: renderAssetSvg(asset) });
}

function shouldRenderVisualRegionFallback(section: DesignIrSectionLike): boolean {
  return (!hasSemanticSectionContent(section) || shouldRenderOnlyVisualRegionFallback(section))
    && (section.visualRegionFallbacks?.length ?? 0) > 0;
}

function shouldRenderOnlyVisualRegionFallback(section: DesignIrSectionLike): boolean {
  return (section.visualRegionFallbacks ?? []).some((fallback) => (
    fallback.fallbackReason === 'source-semantics-missing'
    || fallback.fallbackReason === 'sparse-section'
    || (fallback.fallbackReason === 'empty-section' && !hasSemanticSectionContent(section))
  ));
}

function pageRenderWidth(designIr: DesignIrV0Like): number {
  return Math.max(
    designIr.page.width,
    ...designIr.sections.flatMap((section) => (
      section.visualRegionFallbacks ?? []
    ).map((fallback) => fallback.canvas?.width ?? fallback.bounds.width))
  );
}

function sectionBoundsForRendering(
  section: DesignIrSectionLike,
  renderFallbackOnly: boolean
): DesignIrSectionLike['sourceNode']['bounds'] | undefined {
  const bounds = section.sourceNode?.bounds;
  if (!bounds || !renderFallbackOnly) {
    return bounds;
  }

  const fallbackCanvasWidth = Math.max(
    bounds.width,
    ...(section.visualRegionFallbacks ?? []).map((fallback) => fallback.canvas?.width ?? fallback.bounds.width)
  );
  return {
    ...bounds,
    x: 0,
    width: fallbackCanvasWidth,
  };
}

function visualRegionFallbackPublicPath(fallback: VisualRegionFallbackLike): string {
  return `/assets/design-ir/${className(fallback.id)}.${fallbackAssetExtension(fallback.assetPath)}`;
}

function visualRegionFallbackAssetFilePath(fallbackId: string, format?: string): string {
  return `public/assets/design-ir/${className(fallbackId)}.${format ?? 'png'}`;
}

function fallbackAssetExtension(assetPath: string): string {
  const extension = path.extname(assetPath).replace(/^\./, '').toLowerCase();
  return extension || 'png';
}

function renderableAssets(section: DesignIrSectionLike, rootNodeId?: string): RenderableAsset[] {
  const assetsBySourceRef = new Map<string, RenderableAsset>();
  const skippedSourceRefs = new Set<string>();
  const coveredNodeIds = visualRegionCoveredNodeIds(section.assets ?? [], section);

  for (const asset of section.assets ?? []) {
    if (isCoveredFallbackAsset(asset, coveredNodeIds)) {
      skippedSourceRefs.add(asset.sourceRef || asset.id);
      skippedSourceRefs.add(asset.id);
      continue;
    }

    if (isFullSectionVisualRegionExport(asset, section)) {
      skippedSourceRefs.add(asset.sourceRef || asset.id);
      skippedSourceRefs.add(asset.id);
      continue;
    }

    if (!isRenderableDesignAsset(asset, rootNodeId)) {
      skippedSourceRefs.add(asset.sourceRef || asset.id);
      continue;
    }

    assetsBySourceRef.set(asset.sourceRef || asset.id, {
      id: asset.id,
      name: asset.name,
      kind: asset.kind,
      sourceRef: publicAssetSourceRef(asset),
      ...(asset.kind === 'node-export' && asset.path ? { sourcePath: asset.path } : {}),
      ...(asset.format ? { format: asset.format } : {}),
      ...(asset.sourceBounds ? { sourceBounds: asset.sourceBounds, positioned: true } : {}),
      ...(asset.kind === 'node-export' && asset.path ? { sourceBacked: true } : {}),
    });
  }

  for (const image of section.images) {
    const sourceRef = image.sourceRef || image.id;
    if (!assetsBySourceRef.has(sourceRef) && !skippedSourceRefs.has(sourceRef) && !isCoveredImage(image, coveredNodeIds)) {
      const sourceBounds = imageBoundsFromAsset(section.assets ?? [], image.id);
      assetsBySourceRef.set(sourceRef, {
        id: image.id,
        name: image.alt || image.id,
        kind: 'image',
        sourceRef,
        ...(sourceBounds ? { sourceBounds, positioned: true } : {}),
      });
    }
  }

  return [...assetsBySourceRef.values()];
}

function assetFilePath(asset: RenderableAsset): string {
  return `public/assets/design-ir/${assetSlug(asset)}.${assetExtension(asset)}`;
}

function assetPublicPath(asset: RenderableAsset): string {
  return `/assets/design-ir/${assetSlug(asset)}.${assetExtension(asset)}`;
}

function isRenderableDesignAsset(asset: DesignIrAssetReferenceLike, rootNodeId?: string): boolean {
  if (asset.status === 'failed') {
    return false;
  }

  if (asset.kind === 'node-export' && asset.renderRole === 'semantic-section-export') {
    return false;
  }

  if (asset.kind === 'node-export' && rootNodeId && asset.nodeId === rootNodeId) {
    return false;
  }

  return true;
}

function visualRegionCoveredNodeIds(assets: DesignIrAssetReferenceLike[], section?: DesignIrSectionLike): Set<string> {
  return new Set(assets
    .filter((asset) => asset.kind === 'node-export' && asset.renderRole === 'visual-region' && asset.status !== 'failed')
    .filter((asset) => !isFullSectionVisualRegionExport(asset, section))
    .flatMap((asset) => asset.coveredNodeIds ?? (asset.nodeId ? [asset.nodeId] : []))
    .map(normalizeFigmaNodeId));
}

function isFullSectionVisualRegionExport(asset: DesignIrAssetReferenceLike, section?: DesignIrSectionLike): boolean {
  if (!section || asset.kind !== 'node-export' || asset.renderRole !== 'visual-region' || !asset.nodeId) {
    return false;
  }

  if (!hasSemanticSectionContent(section)) {
    return false;
  }

  const nodeId = normalizeFigmaNodeId(asset.nodeId);
  return nodeId === normalizeFigmaNodeId(section.sourceNode?.id ?? '') || nodeId === normalizeFigmaNodeId(section.id);
}

function hasSemanticSectionContent(section: DesignIrSectionLike): boolean {
  return section.text.length > 0 || section.buttons.length > 0;
}

function isCoveredFallbackAsset(asset: DesignIrAssetReferenceLike, coveredNodeIds: Set<string>): boolean {
  return asset.kind !== 'node-export' && Boolean(asset.nodeId && coveredNodeIds.has(normalizeFigmaNodeId(asset.nodeId)));
}

function isCoveredImage(image: DesignIrSectionLike['images'][number], coveredNodeIds: Set<string>): boolean {
  return coveredNodeIds.has(normalizeFigmaNodeId(image.id.replace(/-asset$/, '')));
}

function isCoveredTextNode(node: DesignIrSectionLike['text'][number], coveredNodeIds: Set<string>): boolean {
  return coveredNodeIds.has(normalizeFigmaNodeId(node.id));
}

function publicAssetSourceRef(asset: DesignIrAssetReferenceLike): string {
  if (asset.kind === 'node-export' && asset.nodeId) {
    return `figma://node/${normalizeFigmaNodeId(asset.nodeId)}`;
  }

  return asset.sourceRef;
}

function normalizeFigmaNodeId(nodeId: string): string {
  return /^\d+-\d+$/.test(nodeId) ? nodeId.replace('-', ':') : nodeId;
}

function imageBoundsFromAsset(assets: DesignIrAssetReferenceLike[], imageId: string): SourceBounds | undefined {
  const imageNodeId = normalizeFigmaNodeId(imageId.replace(/-asset$/, ''));
  return assets.find((asset) => asset.kind !== 'node-export' && asset.nodeId && normalizeFigmaNodeId(asset.nodeId) === imageNodeId)?.sourceBounds;
}

function semanticNodeStyle(
  sourceBounds?: SourceBounds,
  typography?: DesignIrSectionLike['text'][number]['typography'],
  visualStyle?: DesignIrSectionLike['text'][number]['visualStyle'],
  fontAvailability?: FontAvailability
): string {
  if (!sourceBounds && !visualStyle) {
    return '';
  }

  const typographyStyle = fontAvailability
    ? compileTypographyStyle({ typography, sourceBounds, fontAvailability })
    : undefined;

  const styleEntries = [
    ...(sourceBounds ? [
      `left: ${roundCssNumber(sourceBounds.x)}`,
      `top: ${roundCssNumber(sourceBounds.y)}`,
      `width: ${roundCssNumber(sourceBounds.width)}`,
      `minHeight: ${roundCssNumber(sourceBounds.height)}`,
    ] : []),
    ...(typographyStyle?.styleEntries ?? []),
    ...(visualStyle?.linearGradient ? gradientTextStyleEntries(visualStyle.linearGradient) : []),
    ...(visualStyle?.color ? [`color: ${quoteStyleString(visualStyle.color)}`] : []),
  ];

  return ` style={{ ${styleEntries.join(', ')} }}`;
}

function gradientTextStyleEntries(gradient: NonNullable<NonNullable<DesignIrSectionLike['text'][number]['visualStyle']>['linearGradient']>): string[] {
  return [
    `backgroundImage: ${quoteStyleString(cssLinearGradient(gradient))}`,
    `backgroundClip: 'text'`,
    `WebkitBackgroundClip: 'text'`,
    `color: 'transparent'`,
    `WebkitTextFillColor: 'transparent'`,
  ];
}

function cssLinearGradient(gradient: NonNullable<NonNullable<DesignIrSectionLike['text'][number]['visualStyle']>['linearGradient']>): string {
  const direction = gradient.direction === 'horizontal' ? 'to right' : 'to bottom';
  const stops = gradient.stops.map((stop) => `${hexToRgba(stop.color, stop.opacity)} ${roundCssNumber(stop.position * 100)}%`);
  return `linear-gradient(${direction}, ${stops.join(', ')})`;
}

function hexToRgba(color: string, opacity: number): string {
  const match = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color);
  if (!match) {
    return color;
  }

  const [, red, green, blue] = match;
  return `rgba(${parseInt(red, 16)}, ${parseInt(green, 16)}, ${parseInt(blue, 16)}, ${roundCssNumber(opacity)})`;
}

function assetExtension(asset: RenderableAsset): string {
  return asset.kind === 'node-export' && asset.format === 'png' ? 'png' : 'svg';
}

function assetSlug(asset: RenderableAsset): string {
  return className(asset.id || asset.sourceRef || asset.name) || 'asset';
}

function sourceArtifactRoot(designIr: DesignIrV0Like): string | undefined {
  const sourcePath = designIr.sourceArtifact.nodeTreePath
    ?? designIr.sourceArtifact.baselineImagePath
    ?? designIr.sourceArtifact.rawPath
    ?? designIr.sourceArtifact.metadataPath;

  return sourcePath ? path.dirname(sourcePath) : undefined;
}

function renderAssetSvg(asset: RenderableAsset): string {
  const title = escapeXml(asset.name);
  const sourceRef = escapeXml(asset.sourceRef);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" role="img" aria-labelledby="title desc">
  <title id="title">${title}</title>
  <desc id="desc">Generated local asset reference for ${sourceRef}</desc>
  <defs>
    <linearGradient id="asset-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="54%" stop-color="#312e81"/>
      <stop offset="100%" stop-color="#e0e7ff"/>
    </linearGradient>
  </defs>
  <rect width="960" height="540" rx="36" fill="url(#asset-bg)"/>
  <circle cx="760" cy="120" r="96" fill="#ffffff" opacity="0.16"/>
  <circle cx="170" cy="390" r="132" fill="#818cf8" opacity="0.22"/>
  <rect x="96" y="108" width="768" height="324" rx="24" fill="#ffffff" opacity="0.12" stroke="#ffffff" stroke-opacity="0.32"/>
  <text x="120" y="252" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="700">${title}</text>
  <text x="120" y="306" fill="#c7d2fe" font-family="Inter, Arial, sans-serif" font-size="22">${sourceRef}</text>
</svg>
`;
}

function normalizePackageName(projectName: string): string {
  return projectName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'generated-project';
}

function assertInsideDirectory(root: string, destination: string): void {
  const relativePath = path.relative(path.resolve(root), path.resolve(destination));

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new Error(`Refusing to write outside output directory: ${destination}`);
  }
}

function assertInsideSourceArtifactTree(root: string, sourcePath: string): void {
  const relativePath = path.relative(path.resolve(root), path.resolve(sourcePath));

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new Error(`Provider asset sourcePath must be inside the source artifact tree: ${sourcePath}`);
  }
}

function firstSpacingValue(spacing: Record<string, number>): number | undefined {
  return Object.values(spacing)[0];
}

function firstTypographyValue(typography: Record<string, TypographyToken>): TypographyToken | undefined {
  return Object.values(typography)[0];
}

function className(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
}

function sectionClassName(section: DesignIrSectionLike): string {
  const sectionIdentifier = section.kind ?? section.id;
  const normalizedIdentifier = sectionIdentifier.startsWith('section-') ? sectionIdentifier : `section-${sectionIdentifier}`;

  return className(normalizedIdentifier);
}

function indent(value: string, spaces: number): string {
  const prefix = ' '.repeat(spaces);
  return value.split('\n').map((line) => `${prefix}${line}`).join('\n');
}

function escapeText(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderTextContent(value: string): string {
  return value.split(/\r?\n/).map((line) => escapeText(line)).join('<br />');
}

function escapeAttribute(value: string): string {
  return escapeText(value).replaceAll('"', '&quot;');
}

function escapeXml(value: string): string {
  return escapeAttribute(value).replaceAll("'", '&apos;');
}

function escapeComment(value: string): string {
  return value.replaceAll('--', '—');
}
