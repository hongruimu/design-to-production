import path from 'node:path';

export const GOVERNED_PROBE_MANIFEST_SCHEMA_VERSION =
  'delivery-runner.governed-probe-manifest.v0' as const;

export type GovernedProbeMode = 'noop-control';
export type GovernedProbeSourceMode = 'reuse-source';

export interface GovernedProbeManifest {
  schemaVersion: typeof GOVERNED_PROBE_MANIFEST_SCHEMA_VERSION;
  probeId: string;
  changeId: string;
  phaseId: string;
  experimentId: string;
  candidateCapability: string;
  problemSpaceCategory: string;
  hypothesis: string;
  mode: GovernedProbeMode | string;
  sourceMode: GovernedProbeSourceMode | string;
  runId: string;
  artifactRoot: string;
  generatedProjectRoot: string;
  baselineScreenshotPath: string;
  previewUrl?: string;
  screenshotPath?: string;
  diffPath?: string;
  visualReportPath?: string;
  viewport: {
    width: number;
    height: number;
  };
  maxMismatchRatio: number;
  forbiddenWriteRoots: string[];
  requiredDesignIrFacts: string[];
  allowedClaims: string[];
  forbiddenClaims: string[];
}

export function validateGovernedProbeManifest(
  value: unknown,
  workspaceRoot = process.cwd()
): GovernedProbeManifest {
  const record = asRecord(value, 'Probe manifest');
  assertEqual(record.schemaVersion, GOVERNED_PROBE_MANIFEST_SCHEMA_VERSION, 'schemaVersion');

  const manifest: GovernedProbeManifest = {
    schemaVersion: GOVERNED_PROBE_MANIFEST_SCHEMA_VERSION,
    probeId: requiredString(record, 'probeId'),
    changeId: requiredString(record, 'changeId'),
    phaseId: requiredString(record, 'phaseId'),
    experimentId: requiredString(record, 'experimentId'),
    candidateCapability: requiredString(record, 'candidateCapability'),
    problemSpaceCategory: requiredString(record, 'problemSpaceCategory'),
    hypothesis: requiredString(record, 'hypothesis'),
    mode: requiredString(record, 'mode'),
    sourceMode: requiredString(record, 'sourceMode'),
    runId: requiredString(record, 'runId'),
    artifactRoot: requiredString(record, 'artifactRoot'),
    generatedProjectRoot: requiredString(record, 'generatedProjectRoot'),
    baselineScreenshotPath: requiredString(record, 'baselineScreenshotPath'),
    ...(optionalString(record, 'previewUrl') ? { previewUrl: optionalString(record, 'previewUrl') } : {}),
    ...(optionalString(record, 'screenshotPath') ? { screenshotPath: optionalString(record, 'screenshotPath') } : {}),
    ...(optionalString(record, 'diffPath') ? { diffPath: optionalString(record, 'diffPath') } : {}),
    ...(optionalString(record, 'visualReportPath') ? { visualReportPath: optionalString(record, 'visualReportPath') } : {}),
    viewport: readViewport(record.viewport),
    maxMismatchRatio: requiredNumber(record, 'maxMismatchRatio'),
    forbiddenWriteRoots: requiredStringArray(record, 'forbiddenWriteRoots'),
    requiredDesignIrFacts: requiredStringArray(record, 'requiredDesignIrFacts'),
    allowedClaims: requiredStringArray(record, 'allowedClaims'),
    forbiddenClaims: requiredStringArray(record, 'forbiddenClaims'),
  };

  if (manifest.sourceMode !== 'reuse-source') {
    throw new Error(`Unsupported governed probe sourceMode: ${manifest.sourceMode}.`);
  }
  if (manifest.maxMismatchRatio < 0 || manifest.maxMismatchRatio > 1) {
    throw new Error('Probe manifest maxMismatchRatio must be between 0 and 1.');
  }

  assertProbePathIsolation(manifest, workspaceRoot);
  return manifest;
}

export function assertProbePathIsolation(
  manifest: Pick<
    GovernedProbeManifest,
    'artifactRoot' | 'generatedProjectRoot' | 'forbiddenWriteRoots' | 'screenshotPath' | 'diffPath' | 'visualReportPath'
  >,
  workspaceRoot = process.cwd()
): void {
  const artifactRoot = resolveWorkspacePath(workspaceRoot, manifest.artifactRoot);
  const generatedProjectRoot = resolveWorkspacePath(workspaceRoot, manifest.generatedProjectRoot);

  const outputPaths = [
    artifactRoot,
    generatedProjectRoot,
    ...(manifest.screenshotPath ? [resolveWorkspacePath(workspaceRoot, manifest.screenshotPath)] : []),
    ...(manifest.diffPath ? [resolveWorkspacePath(workspaceRoot, manifest.diffPath)] : []),
    ...(manifest.visualReportPath ? [resolveWorkspacePath(workspaceRoot, manifest.visualReportPath)] : []),
  ];

  for (const outputPath of outputPaths) {
    if (isAcceptedEvidencePath(outputPath)) {
      throw new Error(`Probe output path targets accepted evidence: ${outputPath}`);
    }
    if (isPromotedSpecPath(outputPath)) {
      throw new Error(`Probe output path targets promoted specs: ${outputPath}`);
    }
    for (const forbiddenRoot of manifest.forbiddenWriteRoots) {
      const resolvedForbidden = resolveWorkspacePath(workspaceRoot, forbiddenRoot);
      if (outputPath === resolvedForbidden || isInside(resolvedForbidden, outputPath)) {
        throw new Error(`Probe output path is inside forbidden write root: ${forbiddenRoot}`);
      }
    }
  }

  if (!isInside(artifactRoot, generatedProjectRoot)) {
    throw new Error('Generated project root must be inside the governed probe artifact root.');
  }
  for (const outputPath of outputPaths.slice(2)) {
    if (!isInside(artifactRoot, outputPath)) {
      throw new Error('Probe evidence output paths must be inside the governed probe artifact root.');
    }
  }
}

export function resolveWorkspacePath(workspaceRoot: string, candidatePath: string): string {
  return path.isAbsolute(candidatePath)
    ? path.resolve(candidatePath)
    : path.resolve(workspaceRoot, candidatePath);
}

function readViewport(value: unknown): GovernedProbeManifest['viewport'] {
  const viewport = asRecord(value, 'viewport');
  const width = requiredNumber(viewport, 'width');
  const height = requiredNumber(viewport, 'height');
  if (!Number.isInteger(width) || width <= 0 || !Number.isInteger(height) || height <= 0) {
    throw new Error('Probe manifest viewport width and height must be positive integers.');
  }
  return { width, height };
}

function requiredString(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Probe manifest ${key} must be a non-empty string.`);
  }
  return value;
}

function requiredNumber(record: Record<string, unknown>, key: string): number {
  const value = record[key];
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Probe manifest ${key} must be a finite number.`);
  }
  return value;
}

function optionalString(record: Record<string, unknown>, key: string): string | undefined {
  const value = record[key];
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Probe manifest ${key} must be a non-empty string when provided.`);
  }
  return value;
}

function requiredStringArray(record: Record<string, unknown>, key: string): string[] {
  const value = record[key];
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string' || item.trim() === '')) {
    throw new Error(`Probe manifest ${key} must be a non-empty string array.`);
  }
  return value;
}

function assertEqual(value: unknown, expected: string, key: string): void {
  if (value !== expected) {
    throw new Error(`Probe manifest ${key} must be ${expected}.`);
  }
}

function asRecord(value: unknown, label: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} must be an object.`);
  }
  return value as Record<string, unknown>;
}

function isInside(root: string, candidatePath: string): boolean {
  const relativePath = path.relative(root, candidatePath);
  return Boolean(relativePath) && relativePath !== '..' && !relativePath.startsWith(`..${path.sep}`) && !path.isAbsolute(relativePath);
}

function isAcceptedEvidencePath(candidatePath: string): boolean {
  return candidatePath.split(path.sep).includes('accepted')
    && candidatePath.split(path.sep).includes('evidence');
}

function isPromotedSpecPath(candidatePath: string): boolean {
  const normalized = candidatePath.split(path.sep).join('/');
  return normalized.includes('/openspec/specs/') || normalized.endsWith('/openspec/specs');
}
