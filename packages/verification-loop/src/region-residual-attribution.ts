import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import pngjs from 'pngjs';

import type {
  ComponentResidualAttributionEntry,
  ImageDimensions,
  RegionResidualAttributionEntry,
  RegionResidualAttributionInput,
  RegionResidualAttributionReport,
  RegionResidualBounds,
  RegionResidualCandidateCapability,
  RegionResidualCandidateHint,
  RegionResidualConfidence,
  RegionResidualUnclassifiedEntry,
  VerificationEvidenceIdentity,
} from './types.ts';
import { DEFAULT_PIXELMATCH_THRESHOLD, DEFAULT_RENDER_SCALE } from './visual-comparison-defaults.ts';

const { PNG } = pngjs;

interface VisualReportLike {
  evidenceIdentity?: VerificationEvidenceIdentity;
  checks?: {
    visualDiff?: {
      baselinePath?: string | null;
      screenshotPath?: string | null;
      diffPath?: string | null;
      logicalViewport?: ImageDimensions | null;
      renderScale?: number;
      pixelmatchThreshold?: number;
      mismatchPixels?: number | null;
    };
  };
}

interface DesignIrLike {
  page?: {
    id?: string;
    name?: string;
    width?: number;
    height?: number;
  };
  sections?: DesignIrSectionLike[];
  evidenceIdentity?: VerificationEvidenceIdentity;
}

interface DesignIrSectionLike {
  id?: string;
  name?: string;
  kind?: string;
  sourceNode?: {
    id?: string;
    name?: string;
    bounds?: Partial<RegionResidualBounds>;
  };
  text?: DesignIrComponentLike[];
  buttons?: DesignIrComponentLike[];
  assets?: DesignIrComponentLike[];
  images?: DesignIrComponentLike[];
}

interface DesignIrComponentLike {
  id?: string;
  nodeId?: string;
  name?: string;
  role?: string;
  kind?: string;
  renderRole?: string;
  sourceBounds?: Partial<RegionResidualBounds>;
}

interface LoadedInputs {
  visualReport: VisualReportLike | null;
  designIr: DesignIrLike | null;
  target: pngjs.PNG;
  generated: pngjs.PNG;
  viewport: ImageDimensions | null;
  renderScale: number;
  threshold: number;
  timestamp: string;
}

interface CountResult {
  mismatchPixels: number;
  areaPixels: number;
  boundingBox: RegionResidualBounds | null;
}

export async function createRegionResidualAttributionReport(
  input: RegionResidualAttributionInput
): Promise<RegionResidualAttributionReport> {
  const loaded = await loadInputs(input);
  const evidencePaths = collectEvidencePaths(input, loaded.visualReport);
  const unclassified: RegionResidualUnclassifiedEntry[] = [];

  if (loaded.target.width !== loaded.generated.width || loaded.target.height !== loaded.generated.height) {
    unclassified.push({
      reason: 'unsupported-image-dimensions',
      missingInput: 'matching target and generated screenshot dimensions',
      confidenceImpact: 'unclassified',
      requiredFollowUp: `Align target/generated screenshots before attribution: ${loaded.target.width}x${loaded.target.height} vs ${loaded.generated.width}x${loaded.generated.height}.`,
    });
  }

  const totalMismatch = loaded.target.width === loaded.generated.width && loaded.target.height === loaded.generated.height
    ? countMismatches(loaded.target, loaded.generated, fullImageBounds(loaded.target), loaded.threshold)
    : { mismatchPixels: 0, areaPixels: 0, boundingBox: null };

  const regions = buildRegionEntries({
    designIr: loaded.designIr,
    target: loaded.target,
    generated: loaded.generated,
    renderScale: loaded.renderScale,
    threshold: loaded.threshold,
    evidencePaths,
    unclassified,
  });
  const components = buildComponentEntries({
    designIr: loaded.designIr,
    target: loaded.target,
    generated: loaded.generated,
    renderScale: loaded.renderScale,
    threshold: loaded.threshold,
    evidencePaths,
    unclassified,
  });
  const attributedRegionMismatchPixels = Math.min(
    totalMismatch.mismatchPixels,
    regions.reduce((sum, region) => sum + region.mismatchPixels, 0)
  );
  const unattributedMismatchPixels = Math.max(
    0,
    totalMismatch.mismatchPixels - attributedRegionMismatchPixels
  );

  if (unattributedMismatchPixels > 0) {
    unclassified.push({
      reason: 'unattributed-mismatch-pixels',
      mismatchPixels: unattributedMismatchPixels,
      areaPixels: totalMismatch.areaPixels,
      confidenceImpact: 'low',
      requiredFollowUp: 'Add or align region bounds so residual pixels outside known regions can be attributed.',
    });
  }

  const candidateHints = dedupeHints([
    ...regions.flatMap((region) => region.candidateHints),
    ...components.flatMap((component) => component.candidateHints),
    ...unclassified.map((entry) => createHint('Source or Design IR Gap', entry.requiredFollowUp, entry.confidenceImpact, entry.reason)),
  ]);
  const blockingUnknowns = unclassified.map((entry) => entry.reason);
  const report: RegionResidualAttributionReport = {
    schemaVersion: 'verification-loop.region-residual-attribution.v0',
    generatedAt: loaded.timestamp,
    ...(input.artifactIdentity || loaded.visualReport?.evidenceIdentity || loaded.designIr?.evidenceIdentity
      ? { artifactIdentity: input.artifactIdentity ?? loaded.visualReport?.evidenceIdentity ?? loaded.designIr?.evidenceIdentity }
      : {}),
    inputs: {
      targetScreenshotPath: input.targetScreenshotPath,
      generatedScreenshotPath: input.generatedScreenshotPath,
      visualDiffReportPath: input.visualDiffReportPath ?? null,
      designIrPath: input.designIrPath ?? null,
      boundsSourcePath: input.boundsSourcePath ?? input.designIrPath ?? null,
      viewport: loaded.viewport,
      renderScale: loaded.renderScale,
      threshold: loaded.threshold,
      command: input.command ?? null,
      timestamp: loaded.timestamp,
    },
    regions,
    components,
    unclassified,
    candidateHints,
    summary: {
      totalMismatchPixels: totalMismatch.mismatchPixels,
      attributedRegionMismatchPixels,
      unattributedMismatchPixels,
      topResidualRegions: regions
        .filter((region) => region.mismatchPixels > 0)
        .sort((left, right) => right.mismatchPixels - left.mismatchPixels)
        .slice(0, 5)
        .map((region) => region.id),
      blockingUnknowns,
      canFeedCapabilityScoring: regions.length > 0 && unattributedMismatchPixels === 0 && !blockingUnknowns.includes('unsupported-image-dimensions'),
      allowedClaims: [
        'Region/component-level residual attribution evidence is produced from existing visual artifacts.',
      ],
      forbiddenClaims: [
        'Generated output changed or improved.',
        'Stable mismatch reduction is proven.',
        'A generator capability is selected, implemented, promoted, or globally improved.',
        'Accepted baseline replacement is justified.',
        'This derived report satisfies a future output-affecting Visual Diff Hard Gate.',
      ],
    },
  };

  if (input.outputPath) {
    await writeRegionResidualAttributionReport(report, input.outputPath);
  }

  return report;
}

export async function writeRegionResidualAttributionReport(
  report: RegionResidualAttributionReport,
  outputPath: string
): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

async function loadInputs(input: RegionResidualAttributionInput): Promise<LoadedInputs> {
  const [targetBuffer, generatedBuffer, visualReport, designIr] = await Promise.all([
    readFile(input.targetScreenshotPath),
    readFile(input.generatedScreenshotPath),
    readOptionalJson<VisualReportLike>(input.visualDiffReportPath),
    readOptionalJson<DesignIrLike>(input.designIrPath),
  ]);
  const visualDiff = visualReport?.checks?.visualDiff;

  return {
    visualReport,
    designIr,
    target: PNG.sync.read(targetBuffer),
    generated: PNG.sync.read(generatedBuffer),
    viewport: visualDiff?.logicalViewport ?? deriveViewportFromDesignIr(designIr),
    renderScale: input.renderScale ?? visualDiff?.renderScale ?? DEFAULT_RENDER_SCALE,
    threshold: input.threshold ?? visualDiff?.pixelmatchThreshold ?? DEFAULT_PIXELMATCH_THRESHOLD,
    timestamp: input.timestamp ?? new Date().toISOString(),
  };
}

async function readOptionalJson<T>(filePath?: string | null): Promise<T | null> {
  if (!filePath) {
    return null;
  }

  return JSON.parse(await readFile(filePath, 'utf8')) as T;
}

function buildRegionEntries(input: {
  designIr: DesignIrLike | null;
  target: pngjs.PNG;
  generated: pngjs.PNG;
  renderScale: number;
  threshold: number;
  evidencePaths: string[];
  unclassified: RegionResidualUnclassifiedEntry[];
}): RegionResidualAttributionEntry[] {
  if (!input.designIr) {
    input.unclassified.push({
      reason: 'missing-design-ir',
      missingInput: 'designIrPath',
      confidenceImpact: 'unclassified',
      requiredFollowUp: 'Provide Design IR with section bounds before region attribution can classify ownership.',
    });
    return [];
  }

  if (!Array.isArray(input.designIr.sections) || input.designIr.sections.length === 0) {
    input.unclassified.push({
      reason: 'missing-sections',
      missingInput: 'designIr.sections',
      confidenceImpact: 'unclassified',
      requiredFollowUp: 'Add Design IR sections with source bounds before region attribution can classify ownership.',
    });
    return [];
  }

  return input.designIr.sections.flatMap((section) => {
    const logicalBounds = normalizeBounds(section.sourceNode?.bounds);

    if (!logicalBounds) {
      input.unclassified.push({
        reason: 'missing-section-bounds',
        sourceId: section.id,
        missingInput: 'section.sourceNode.bounds',
        confidenceImpact: 'unclassified',
        requiredFollowUp: `Add source bounds for section ${section.id ?? section.name ?? 'unknown'} before assigning residual pixels.`,
      });
      return [];
    }

    const screenshotBounds = scaleAndClipBounds(logicalBounds, input.renderScale, input.target);

    if (!screenshotBounds) {
      input.unclassified.push({
        reason: 'ambiguous-component-bounds',
        sourceId: section.id,
        missingInput: 'section.sourceNode.bounds aligned to screenshot coordinates',
        confidenceImpact: 'unclassified',
        requiredFollowUp: `Align bounds for section ${section.id ?? section.name ?? 'unknown'} with screenshot coordinates.`,
      });
      return [];
    }

    const count = countMismatches(input.target, input.generated, screenshotBounds, input.threshold);
    const id = section.id ?? section.sourceNode?.id ?? section.name ?? 'unknown-section';

    return [{
      id,
      name: section.name ?? id,
      kind: section.kind ?? null,
      logicalBounds,
      screenshotBounds,
      mismatchPixels: count.mismatchPixels,
      areaPixels: count.areaPixels,
      mismatchRatio: ratio(count.mismatchPixels, count.areaPixels),
      boundingBox: count.boundingBox,
      confidence: 'high' as RegionResidualConfidence,
      evidencePaths: input.evidencePaths,
      candidateHints: count.mismatchPixels > 0
        ? [createHint(hintCapabilityForSection(section), `Residual pixels observed in region ${id}.`, 'medium', id)]
        : [],
    }];
  });
}

function buildComponentEntries(input: {
  designIr: DesignIrLike | null;
  target: pngjs.PNG;
  generated: pngjs.PNG;
  renderScale: number;
  threshold: number;
  evidencePaths: string[];
  unclassified: RegionResidualUnclassifiedEntry[];
}): ComponentResidualAttributionEntry[] {
  const sections = input.designIr?.sections;

  if (!Array.isArray(sections)) {
    return [];
  }

  return sections.flatMap((section) => {
    const sectionBounds = normalizeBounds(section.sourceNode?.bounds);

    return collectComponents(section).flatMap((component) => {
      const rawBounds = normalizeBounds(component.sourceBounds);
      const componentId = component.id ?? component.nodeId ?? component.name ?? 'unknown-component';
      const ownerRegionId = section.id ?? section.sourceNode?.id ?? section.name ?? 'unknown-section';

      if (!rawBounds) {
        input.unclassified.push({
          reason: 'missing-component-bounds',
          sourceId: componentId,
          ownerRegionId,
          missingInput: 'component.sourceBounds',
          confidenceImpact: 'low',
          requiredFollowUp: `Add source bounds for component ${componentId} before component-level attribution.`,
        });
        return [];
      }

      const resolved = resolveComponentBounds(rawBounds, sectionBounds);

      if (!resolved) {
        input.unclassified.push({
          reason: 'ambiguous-component-bounds',
          sourceId: componentId,
          ownerRegionId,
          missingInput: 'component.sourceBounds aligned to owner region',
          confidenceImpact: 'unclassified',
          requiredFollowUp: `Resolve coordinate space for component ${componentId} before assigning residual pixels.`,
        });
        return [];
      }

      const screenshotBounds = scaleAndClipBounds(resolved.bounds, input.renderScale, input.target);

      if (!screenshotBounds) {
        input.unclassified.push({
          reason: 'ambiguous-component-bounds',
          sourceId: componentId,
          ownerRegionId,
          missingInput: 'component.sourceBounds clipped to screenshot',
          confidenceImpact: 'unclassified',
          requiredFollowUp: `Align component ${componentId} bounds with screenshot coordinates.`,
        });
        return [];
      }

      const count = countMismatches(input.target, input.generated, screenshotBounds, input.threshold);
      const role = component.role ?? component.kind ?? component.renderRole ?? null;

      return [{
        id: componentId,
        sourceId: component.nodeId ?? component.id ?? componentId,
        role,
        ownerRegionId,
        logicalBounds: resolved.bounds,
        screenshotBounds,
        coordinateSpace: resolved.coordinateSpace,
        mismatchPixels: count.mismatchPixels,
        areaPixels: count.areaPixels,
        mismatchRatio: ratio(count.mismatchPixels, count.areaPixels),
        boundingBox: count.boundingBox,
        confidence: resolved.coordinateSpace === 'page' ? 'medium' : 'low',
        evidencePaths: input.evidencePaths,
        candidateHints: count.mismatchPixels > 0
          ? [createHint(hintCapabilityForComponent(component), `Residual pixels observed in component ${componentId}.`, 'medium', componentId)]
          : [],
      }];
    });
  });
}

function collectComponents(section: DesignIrSectionLike): DesignIrComponentLike[] {
  return [
    ...normalizeComponentArray(section.text),
    ...normalizeComponentArray(section.buttons),
    ...normalizeComponentArray(section.assets),
    ...normalizeComponentArray(section.images).filter((image) => normalizeBounds(image.sourceBounds)),
  ];
}

function normalizeComponentArray(components?: DesignIrComponentLike[]): DesignIrComponentLike[] {
  return Array.isArray(components) ? components : [];
}

function resolveComponentBounds(
  rawBounds: RegionResidualBounds,
  sectionBounds: RegionResidualBounds | null
): { bounds: RegionResidualBounds; coordinateSpace: 'page' | 'section-local' } | null {
  if (!sectionBounds) {
    return { bounds: rawBounds, coordinateSpace: 'page' };
  }

  if (overlaps(rawBounds, sectionBounds)) {
    return { bounds: rawBounds, coordinateSpace: 'page' };
  }

  const sectionLocalBounds = {
    x: sectionBounds.x + rawBounds.x,
    y: sectionBounds.y + rawBounds.y,
    width: rawBounds.width,
    height: rawBounds.height,
  };

  if (overlaps(sectionLocalBounds, sectionBounds)) {
    return { bounds: sectionLocalBounds, coordinateSpace: 'section-local' };
  }

  return null;
}

function normalizeBounds(bounds?: Partial<RegionResidualBounds>): RegionResidualBounds | null {
  if (!bounds || !isFiniteNumber(bounds.x) || !isFiniteNumber(bounds.y) || !isFiniteNumber(bounds.width) || !isFiniteNumber(bounds.height)) {
    return null;
  }

  if (bounds.width <= 0 || bounds.height <= 0) {
    return null;
  }

  return {
    x: bounds.x,
    y: bounds.y,
    width: bounds.width,
    height: bounds.height,
  };
}

function scaleAndClipBounds(
  bounds: RegionResidualBounds,
  renderScale: number,
  image: pngjs.PNG
): RegionResidualBounds | null {
  const x1 = Math.max(0, Math.floor(bounds.x * renderScale));
  const y1 = Math.max(0, Math.floor(bounds.y * renderScale));
  const x2 = Math.min(image.width, Math.ceil((bounds.x + bounds.width) * renderScale));
  const y2 = Math.min(image.height, Math.ceil((bounds.y + bounds.height) * renderScale));

  if (x2 <= x1 || y2 <= y1) {
    return null;
  }

  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}

function countMismatches(
  target: pngjs.PNG,
  generated: pngjs.PNG,
  bounds: RegionResidualBounds,
  threshold: number
): CountResult {
  const targetCrop = new Uint8Array(bounds.width * bounds.height * 4);
  const generatedCrop = new Uint8Array(bounds.width * bounds.height * 4);
  const diffCrop = new Uint8Array(bounds.width * bounds.height * 4);
  let mismatchMinX = Number.POSITIVE_INFINITY;
  let mismatchMinY = Number.POSITIVE_INFINITY;
  let mismatchMaxX = Number.NEGATIVE_INFINITY;
  let mismatchMaxY = Number.NEGATIVE_INFINITY;

  for (let y = 0; y < bounds.height; y += 1) {
    for (let x = 0; x < bounds.width; x += 1) {
      const sourceOffset = ((bounds.y + y) * target.width + bounds.x + x) * 4;
      const targetOffset = (y * bounds.width + x) * 4;
      targetCrop[targetOffset] = target.data[sourceOffset];
      targetCrop[targetOffset + 1] = target.data[sourceOffset + 1];
      targetCrop[targetOffset + 2] = target.data[sourceOffset + 2];
      targetCrop[targetOffset + 3] = target.data[sourceOffset + 3];
      generatedCrop[targetOffset] = generated.data[sourceOffset];
      generatedCrop[targetOffset + 1] = generated.data[sourceOffset + 1];
      generatedCrop[targetOffset + 2] = generated.data[sourceOffset + 2];
      generatedCrop[targetOffset + 3] = generated.data[sourceOffset + 3];
    }
  }

  const mismatchPixels = pixelmatch(targetCrop, generatedCrop, diffCrop, bounds.width, bounds.height, { threshold });

  for (let y = 0; y < bounds.height; y += 1) {
    for (let x = 0; x < bounds.width; x += 1) {
      const offset = (y * bounds.width + x) * 4;
      const isMismatch = diffCrop[offset] === 255 && diffCrop[offset + 1] === 0 && diffCrop[offset + 2] === 0;

      if (isMismatch) {
        mismatchMinX = Math.min(mismatchMinX, bounds.x + x);
        mismatchMinY = Math.min(mismatchMinY, bounds.y + y);
        mismatchMaxX = Math.max(mismatchMaxX, bounds.x + x);
        mismatchMaxY = Math.max(mismatchMaxY, bounds.y + y);
      }
    }
  }

  return {
    mismatchPixels,
    areaPixels: bounds.width * bounds.height,
    boundingBox: Number.isFinite(mismatchMinX)
      ? {
          x: mismatchMinX,
          y: mismatchMinY,
          width: mismatchMaxX - mismatchMinX + 1,
          height: mismatchMaxY - mismatchMinY + 1,
        }
      : null,
  };
}

function collectEvidencePaths(
  input: RegionResidualAttributionInput,
  visualReport: VisualReportLike | null
): string[] {
  const visualDiff = visualReport?.checks?.visualDiff;

  return Array.from(new Set([
    input.targetScreenshotPath,
    input.generatedScreenshotPath,
    input.visualDiffReportPath ?? null,
    input.designIrPath ?? null,
    input.boundsSourcePath ?? null,
    visualDiff?.diffPath ?? null,
  ].filter((value): value is string => Boolean(value))));
}

function fullImageBounds(image: pngjs.PNG): RegionResidualBounds {
  return { x: 0, y: 0, width: image.width, height: image.height };
}

function deriveViewportFromDesignIr(designIr: DesignIrLike | null): ImageDimensions | null {
  if (!designIr?.page || !isFiniteNumber(designIr.page.width) || !isFiniteNumber(designIr.page.height)) {
    return null;
  }

  return { width: designIr.page.width, height: designIr.page.height };
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function overlaps(left: RegionResidualBounds, right: RegionResidualBounds): boolean {
  return left.x < right.x + right.width
    && left.x + left.width > right.x
    && left.y < right.y + right.height
    && left.y + left.height > right.y;
}

function ratio(count: number, area: number): number {
  return area === 0 ? 0 : count / area;
}

function hintCapabilityForSection(section: DesignIrSectionLike): RegionResidualCandidateCapability {
  const kind = (section.kind ?? '').toLowerCase();

  if (kind.includes('grid') || kind.includes('pricing') || kind.includes('testimonial') || kind.includes('feature')) {
    return 'Layout Stack';
  }

  if (kind.includes('header') || kind.includes('hero') || kind.includes('footer')) {
    return 'Responsive Constraints';
  }

  return 'Unclassified';
}

function hintCapabilityForComponent(component: DesignIrComponentLike): RegionResidualCandidateCapability {
  const role = `${component.role ?? ''} ${component.kind ?? ''} ${component.renderRole ?? ''}`.toLowerCase();

  if (role.includes('heading') || role.includes('body') || role.includes('text')) {
    return 'Typography';
  }

  if (role.includes('asset') || role.includes('image') || role.includes('visual') || component.nodeId) {
    return 'Asset and Vector Handling';
  }

  if (role.includes('button')) {
    return 'Token and Theme Emission';
  }

  return 'Unclassified';
}

function createHint(
  capability: RegionResidualCandidateCapability,
  evidence: string,
  confidence: RegionResidualConfidence,
  source: string
): RegionResidualCandidateHint {
  return { capability, evidence, confidence, source };
}

function dedupeHints(hints: RegionResidualCandidateHint[]): RegionResidualCandidateHint[] {
  const seen = new Set<string>();
  const result: RegionResidualCandidateHint[] = [];

  for (const hint of hints) {
    const key = `${hint.capability}\0${hint.source}\0${hint.evidence}`;

    if (!seen.has(key)) {
      seen.add(key);
      result.push(hint);
    }
  }

  return result;
}
