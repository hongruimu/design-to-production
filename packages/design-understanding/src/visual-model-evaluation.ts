import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

import {
  multimodalDimensionOrder,
  validateHumanAuthoredVisualTruth,
  type HumanAuthoredVisualTruth,
  type JsonValue,
  type MultimodalDimension,
} from './multimodal-evaluation.ts';

const manifestSchemaVersion = 'design-understanding.visual-model-run-manifest.v0' as const;
const observationSchemaVersion = 'design-understanding.visual-model-observation.v0' as const;
const benchmarkSchemaVersion = 'design-understanding.visual-model-benchmark-report.v0' as const;
const sha256Pattern = /^[a-f0-9]{64}$/;
const secretPattern = /(?:sk-[A-Za-z0-9]|Bearer\s+[A-Za-z0-9._-]+)/i;
const completedLiveRunIds = new Set<string>();

type JsonRecord = Record<string, unknown>;
type ExecutionMode = 'live' | 'replay';
type ObservationState = 'supported' | 'missing' | 'ambiguous' | 'unsupported';
type BenchmarkOutcome = 'agreement' | 'incorrect' | 'missing' | 'ambiguous' | 'unsupported';

export interface VisualModelTargetRegionV0 {
  sectionId: string;
  designBounds: { x: number; y: number; width: number; height: number };
  pixelCrop: { x: number; y: number; width: number; height: number };
  canvas: { width: number; height: number };
  renderScale: number;
}

export interface RecordedVisualModelResponseReference {
  path: string;
  sha256: string;
}

export interface VisualModelRunManifestV0 {
  schemaVersion: typeof manifestSchemaVersion;
  runId: string;
  fixtureId: string;
  fixtureSha256: string;
  screenshot: {
    path: string;
    sha256: string;
    targetRegion: VisualModelTargetRegionV0;
  };
  providerId: string;
  adapterId: string;
  configuredModelId: string;
  responseModelIdRequirement: string;
  prompt: {
    id: string;
    version: string;
    sha256: string;
  };
  observationSchemaVersion: typeof observationSchemaVersion;
  executionMode: ExecutionMode;
  responseArtifact: RecordedVisualModelResponseReference;
  claimBoundary: string;
}

export interface VisualModelObservationDimensionV0 {
  dimension: MultimodalDimension;
  state: ObservationState;
  value: JsonValue;
  evidence: string;
  confidence: number;
  ambiguities: string[];
}

export interface VisualModelObservationV0 {
  schemaVersion: typeof observationSchemaVersion;
  fixtureId: string;
  provenance: {
    source: string;
    evidence: string;
    targetRegion: string;
  };
  dimensions: VisualModelObservationDimensionV0[];
  unsupportedClaims: string[];
}

export interface VisualModelAdapterResult {
  responseBytes: Uint8Array;
  responseModelId: string;
  usage?: VisualModelUsage | null;
}

export interface VisualModelAdapter {
  providerId: string;
  execute(input: { manifest: VisualModelRunManifestV0 }): Promise<VisualModelAdapterResult>;
}

export interface VisualModelUsage {
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
  costMicros?: number;
}

export type VisualModelExperimentFailureStatus =
  | 'credential-unavailable'
  | 'provider-failure'
  | 'persistence-failure'
  | 'response-evidence-failure'
  | 'observation-validation-failure';

export interface VisualModelExperimentResultBaseV0 {
  runId: string;
  fixtureId: string;
  providerId: string;
  configuredModelId: string;
  executionMode: ExecutionMode;
  responseArtifact: RecordedVisualModelResponseReference;
  replayStatus?: 'replayed';
  latencyMs?: number;
  observedResponseSha256?: string;
  responseSha256?: string;
  responseModelId?: string;
}

export interface VisualModelExperimentSuccessV0 extends VisualModelExperimentResultBaseV0 {
  status: 'success';
  observation: VisualModelObservationV0;
  usage?: VisualModelUsage | null;
}

export interface VisualModelExperimentFailureV0 extends VisualModelExperimentResultBaseV0 {
  status: VisualModelExperimentFailureStatus;
}

export type VisualModelExperimentResultV0 = VisualModelExperimentSuccessV0 | VisualModelExperimentFailureV0;

export interface RunVisualModelExperimentInput {
  manifest: unknown;
  adapter: VisualModelAdapter;
  normalizer: (bytes: Uint8Array) => unknown;
  repositoryRoot: string;
  credentialAvailable?: boolean;
}

export interface ReplayVisualModelExperimentInput {
  manifest: unknown;
  responseBytes: Uint8Array;
  normalizer: (bytes: Uint8Array) => unknown;
}

export interface VisualModelBenchmarkDimensionV0 {
  dimension: MultimodalDimension;
  outcome: BenchmarkOutcome;
  expectedValue: JsonValue;
  observedValue: JsonValue;
  evidence: string;
  confidence: number;
  ambiguities: string[];
}

export interface VisualModelBenchmarkReportV0 {
  schemaVersion: typeof benchmarkSchemaVersion;
  fixtureId: string;
  runId: string;
  provenance: {
    fixtureSha256: string;
    screenshotSha256: string;
    responseArtifact: RecordedVisualModelResponseReference;
    providerId: string;
    configuredModelId: string;
    responseModelIdRequirement: string;
    prompt: VisualModelRunManifestV0['prompt'];
  };
  executionMode: ExecutionMode;
  replayStatus: 'replayed' | 'not-replayed';
  latencyMs: number | null;
  usage: VisualModelUsage | null;
  evidenceCategories: {
    humanTruth: HumanAuthoredVisualTruth;
    structure: unknown;
    model: {
      authority: 'untrusted-sidecar-observation-only';
      observation: VisualModelObservationV0;
    };
  };
  dimensions: VisualModelBenchmarkDimensionV0[];
  unsupportedModelClaims: string[];
  unresolvedAmbiguities: string[];
  summary: {
    totalDimensions: number;
    counts: Record<BenchmarkOutcome, number>;
  };
  claimBoundary: {
    authority: 'offline-sidecar-evaluation-only';
    allowed: string[];
    forbidden: string[];
    unclassified: string[];
  };
}

export interface EvaluateVisualModelObservationInput {
  truth: unknown;
  observation: unknown;
  manifest: unknown;
  structureObservation?: unknown;
  executionMode?: ExecutionMode;
  replayStatus?: string;
  latencyMs?: number;
  usage?: VisualModelUsage | null;
}

export class VisualModelEvaluationValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'VisualModelEvaluationValidationError';
  }
}

export function validateVisualModelRunManifestV0(input: unknown): VisualModelRunManifestV0 {
  const manifest = requireRecord(input, 'manifest');
  assertAllowedKeys(manifest, [
    'schemaVersion',
    'runId',
    'fixtureId',
    'fixtureSha256',
    'screenshot',
    'providerId',
    'adapterId',
    'configuredModelId',
    'responseModelIdRequirement',
    'prompt',
    'observationSchemaVersion',
    'executionMode',
    'responseArtifact',
    'claimBoundary',
  ], 'manifest');

  const screenshot = requireRecord(manifest.screenshot, 'manifest.screenshot');
  assertAllowedKeys(screenshot, ['path', 'sha256', 'targetRegion'], 'manifest.screenshot');
  const prompt = requireRecord(manifest.prompt, 'manifest.prompt');
  assertAllowedKeys(prompt, ['id', 'version', 'sha256'], 'manifest.prompt');
  const responseArtifact = requireRecord(manifest.responseArtifact, 'manifest.responseArtifact');
  assertAllowedKeys(responseArtifact, ['path', 'sha256'], 'manifest.responseArtifact');

  return {
    schemaVersion: requireLiteral(manifest.schemaVersion, manifestSchemaVersion, 'manifest.schemaVersion'),
    runId: requireSafeString(manifest.runId, 'manifest.runId'),
    fixtureId: requireSafeString(manifest.fixtureId, 'manifest.fixtureId'),
    fixtureSha256: requireSha256(manifest.fixtureSha256, 'manifest.fixtureSha256', true),
    screenshot: {
      path: requireWorkspaceRelativePath(screenshot.path, 'manifest.screenshot.path'),
      sha256: requireSha256(screenshot.sha256, 'manifest.screenshot.sha256'),
      targetRegion: validateTargetRegion(screenshot.targetRegion),
    },
    providerId: requireSafeString(manifest.providerId, 'manifest.providerId'),
    adapterId: requireSafeString(manifest.adapterId, 'manifest.adapterId'),
    configuredModelId: requireSafeString(manifest.configuredModelId, 'manifest.configuredModelId'),
    responseModelIdRequirement: requireSafeString(manifest.responseModelIdRequirement, 'manifest.responseModelIdRequirement'),
    prompt: {
      id: requireSafeString(prompt.id, 'manifest.prompt.id'),
      version: requireSafeString(prompt.version, 'manifest.prompt.version'),
      sha256: requireSha256(prompt.sha256, 'manifest.prompt.sha256'),
    },
    observationSchemaVersion: requireLiteral(
      manifest.observationSchemaVersion,
      observationSchemaVersion,
      'manifest.observationSchemaVersion',
    ),
    executionMode: requireOneOf(manifest.executionMode, ['live', 'replay'] as const, 'manifest.executionMode'),
    responseArtifact: {
      path: requireWorkspaceRelativePath(responseArtifact.path, 'manifest.responseArtifact.path'),
      sha256: requireSha256(responseArtifact.sha256, 'manifest.responseArtifact.sha256'),
    },
    claimBoundary: requireSafeString(manifest.claimBoundary, 'manifest.claimBoundary'),
  };
}

export function validateVisualModelObservationV0(input: unknown): VisualModelObservationV0 {
  const observation = requireRecord(input, 'observation');
  assertAllowedKeys(
    observation,
    ['schemaVersion', 'fixtureId', 'provenance', 'dimensions', 'unsupportedClaims'],
    'observation',
  );
  const provenance = requireRecord(observation.provenance, 'observation.provenance');
  assertAllowedKeys(provenance, ['source', 'evidence', 'targetRegion'], 'observation.provenance');
  if (!Array.isArray(observation.dimensions)) {
    throw validationError('observation.dimensions must be an array');
  }
  if (observation.dimensions.length !== multimodalDimensionOrder.length) {
    throw validationError('observation.dimensions must contain every dimension exactly once in fixed order');
  }

  const seen = new Set<string>();
  const dimensions = observation.dimensions.map((entry, index) => {
    const dimension = requireRecord(entry, `observation.dimensions[${index}]`);
    assertAllowedKeys(
      dimension,
      ['dimension', 'state', 'value', 'evidence', 'confidence', 'ambiguities'],
      `observation.dimensions[${index}]`,
    );
    const dimensionName = requireOneOf(
      dimension.dimension,
      multimodalDimensionOrder,
      `observation.dimensions[${index}].dimension`,
    );
    if (seen.has(dimensionName)) {
      throw validationError(`observation.dimensions[${index}].dimension is duplicate`);
    }
    seen.add(dimensionName);
    if (dimensionName !== multimodalDimensionOrder[index]) {
      throw validationError(`observation.dimensions[${index}].dimension violates fixed order`);
    }
    return {
      dimension: dimensionName,
      state: requireOneOf(
        dimension.state,
        ['supported', 'missing', 'ambiguous', 'unsupported'] as const,
        `observation.dimensions[${index}].state`,
      ),
      value: requireObservationJsonValue(dimension.value, `observation.dimensions[${index}].value`),
      evidence: requireSafeString(dimension.evidence, `observation.dimensions[${index}].evidence`),
      confidence: requireConfidence(dimension.confidence, `observation.dimensions[${index}].confidence`),
      ambiguities: requireSafeStringArray(dimension.ambiguities, `observation.dimensions[${index}].ambiguities`),
    };
  });

  return {
    schemaVersion: requireLiteral(observation.schemaVersion, observationSchemaVersion, 'observation.schemaVersion'),
    fixtureId: requireSafeString(observation.fixtureId, 'observation.fixtureId'),
    provenance: {
      source: requireSafeString(provenance.source, 'observation.provenance.source'),
      evidence: requireSafeString(provenance.evidence, 'observation.provenance.evidence'),
      targetRegion: requireSafeString(provenance.targetRegion, 'observation.provenance.targetRegion'),
    },
    dimensions,
    unsupportedClaims: requireSafeStringArray(observation.unsupportedClaims, 'observation.unsupportedClaims'),
  };
}

export function serializeVisualModelObservationV0(input: unknown): string {
  const observation = validateVisualModelObservationV0(input);
  return `${JSON.stringify({
    schemaVersion: observation.schemaVersion,
    fixtureId: observation.fixtureId,
    provenance: {
      source: observation.provenance.source,
      evidence: observation.provenance.evidence,
      targetRegion: observation.provenance.targetRegion,
    },
    dimensions: observation.dimensions.map((dimension) => ({
      dimension: dimension.dimension,
      state: dimension.state,
      value: dimension.value,
      evidence: dimension.evidence,
      confidence: dimension.confidence,
      ambiguities: dimension.ambiguities,
    })),
    unsupportedClaims: observation.unsupportedClaims,
  }, null, 2)}\n`;
}

export async function runVisualModelExperiment(
  input: RunVisualModelExperimentInput,
): Promise<VisualModelExperimentResultV0> {
  const manifest = validateVisualModelRunManifestV0(input.manifest);
  if (manifest.executionMode !== 'live') {
    throw validationError('manifest.executionMode must be live for runVisualModelExperiment');
  }
  const baseResult = resultIdentity(manifest, 'live');
  if (input.credentialAvailable === false) return { ...baseResult, status: 'credential-unavailable' };
  if (input.adapter.providerId !== manifest.providerId) return { ...baseResult, status: 'response-evidence-failure' };
  if (completedLiveRunIds.has(manifest.runId)) return { ...baseResult, status: 'response-evidence-failure' };
  completedLiveRunIds.add(manifest.runId);

  let adapterResult: VisualModelAdapterResult;
  const startedAt = performance.now();
  try {
    adapterResult = await input.adapter.execute({ manifest });
  } catch {
    return { ...baseResult, status: 'provider-failure', latencyMs: elapsedMilliseconds(startedAt) };
  }
  const latencyMs = elapsedMilliseconds(startedAt);

  if (!(adapterResult.responseBytes instanceof Uint8Array)) {
    return { ...baseResult, status: 'response-evidence-failure', latencyMs };
  }
  const responseBytes = new Uint8Array(adapterResult.responseBytes);
  const observedSha256 = sha256(responseBytes);
  let persistedBytes: Uint8Array;
  try {
    const responsePath = resolveInsideRepository(input.repositoryRoot, manifest.responseArtifact.path);
    writeFileSync(responsePath, responseBytes, { flag: 'wx' });
    persistedBytes = readFileSync(responsePath);
  } catch {
    return { ...baseResult, status: 'persistence-failure', latencyMs, observedResponseSha256: observedSha256 };
  }
  const persistedSha256 = sha256(persistedBytes);
  if (observedSha256 !== manifest.responseArtifact.sha256 || persistedSha256 !== observedSha256) {
    return { ...baseResult, status: 'response-evidence-failure', latencyMs, observedResponseSha256: persistedSha256 };
  }
  if (!adapterResult.responseModelId || adapterResult.responseModelId !== manifest.responseModelIdRequirement) {
    return { ...baseResult, status: 'response-evidence-failure', latencyMs, observedResponseSha256: persistedSha256 };
  }

  let observation: VisualModelObservationV0;
  try {
    observation = validateVisualModelObservationV0(input.normalizer(persistedBytes));
    assertObservationIdentity(manifest, observation);
  } catch {
    return {
      ...baseResult,
      status: 'observation-validation-failure',
      latencyMs,
      responseModelId: adapterResult.responseModelId,
      observedResponseSha256: persistedSha256,
    };
  }

  return {
    ...baseResult,
    status: 'success',
    responseModelId: adapterResult.responseModelId,
    responseSha256: persistedSha256,
    latencyMs,
    usage: validateUsage(adapterResult.usage),
    observation,
  };
}

export function replayVisualModelExperiment(input: ReplayVisualModelExperimentInput): VisualModelExperimentResultV0 {
  const manifest = validateVisualModelRunManifestV0(input.manifest);
  if (manifest.executionMode !== 'replay') {
    throw validationError('manifest.executionMode must be replay for replayVisualModelExperiment');
  }
  const baseResult = { ...resultIdentity(manifest, 'replay'), replayStatus: 'replayed' };
  const responseBytes = new Uint8Array(input.responseBytes);
  const observedSha256 = sha256(responseBytes);
  if (observedSha256 !== manifest.responseArtifact.sha256) {
    return { ...baseResult, status: 'response-evidence-failure', observedResponseSha256: observedSha256 };
  }
  try {
    const observation = validateVisualModelObservationV0(input.normalizer(responseBytes));
    assertObservationIdentity(manifest, observation);
    return {
      ...baseResult,
      status: 'success',
      responseSha256: observedSha256,
      observation,
    };
  } catch {
    return { ...baseResult, status: 'observation-validation-failure', responseSha256: observedSha256 };
  }
}

export function evaluateVisualModelObservation(
  input: EvaluateVisualModelObservationInput,
): VisualModelBenchmarkReportV0 {
  const truth = validateHumanAuthoredVisualTruth(input.truth);
  const observation = validateVisualModelObservationV0(input.observation);
  const manifest = validateVisualModelRunManifestV0(input.manifest);
  if (truth.fixtureId !== manifest.fixtureId || observation.fixtureId !== manifest.fixtureId) {
    throw validationError('fixture identity does not match manifest.fixtureId');
  }

  const dimensions = observation.dimensions.map((dimension) => {
    const expectedValue = expectedDimensionValue(truth, dimension.dimension);
    return {
      dimension: dimension.dimension,
      outcome: compareObservationDimension(dimension, expectedValue),
      expectedValue,
      observedValue: dimension.value,
      evidence: dimension.evidence,
      confidence: dimension.confidence,
      ambiguities: [...dimension.ambiguities],
    };
  });
  const counts = Object.fromEntries(
    ['agreement', 'incorrect', 'missing', 'ambiguous', 'unsupported'].map((outcome) => [
      outcome,
      dimensions.filter((dimension) => dimension.outcome === outcome).length,
    ]),
  ) as Record<BenchmarkOutcome, number>;
  const executionMode = input.executionMode ?? manifest.executionMode;
  return {
    schemaVersion: benchmarkSchemaVersion,
    fixtureId: truth.fixtureId,
    runId: manifest.runId,
    provenance: {
      fixtureSha256: manifest.fixtureSha256,
      screenshotSha256: manifest.screenshot.sha256,
      responseArtifact: { ...manifest.responseArtifact },
      providerId: manifest.providerId,
      configuredModelId: manifest.configuredModelId,
      responseModelIdRequirement: manifest.responseModelIdRequirement,
      prompt: { ...manifest.prompt },
    },
    executionMode,
    replayStatus: input.replayStatus === 'replayed' || executionMode === 'replay' ? 'replayed' : 'not-replayed',
    latencyMs: input.latencyMs ?? null,
    usage: validateUsage(input.usage),
    evidenceCategories: {
      humanTruth: truth,
      structure: input.structureObservation ?? null,
      model: {
        authority: 'untrusted-sidecar-observation-only',
        observation,
      },
    },
    dimensions,
    unsupportedModelClaims: [...observation.unsupportedClaims],
    unresolvedAmbiguities: observation.dimensions.flatMap((dimension) => dimension.ambiguities),
    summary: {
      totalDimensions: multimodalDimensionOrder.length,
      counts,
    },
    claimBoundary: {
      authority: 'offline-sidecar-evaluation-only',
      allowed: [manifest.claimBoundary],
      forbidden: [
        'production-multimodal-inference',
        'default-design-ir-improvement',
        'generated-output-improvement',
        'stable-visual-mismatch-reduction',
        'provider-superiority',
        'broad-design-understanding',
        'baseline-replacement',
        'generator-promotion',
      ],
      unclassified: [
        'provider-model-effectiveness',
        'prompt-sensitivity',
        'live-repeatability',
        'responsive-inference',
        'cost-latency-acceptability',
        'default-design-ir-merge-policy',
      ],
    },
  };
}

export function serializeVisualModelBenchmarkReport(input: unknown): string {
  const report = requireRecord(input, 'benchmark report');
  const provenance = requireRecord(report.provenance, 'benchmark report.provenance');
  const evidenceCategories = requireRecord(report.evidenceCategories, 'benchmark report.evidenceCategories');
  const modelEvidence = requireRecord(evidenceCategories.model, 'benchmark report.evidenceCategories.model');
  const summary = requireRecord(report.summary, 'benchmark report.summary');
  const claimBoundary = requireRecord(report.claimBoundary, 'benchmark report.claimBoundary');
  const dimensions = Array.isArray(report.dimensions) ? report.dimensions : [];
  return `${JSON.stringify({
    schemaVersion: report.schemaVersion,
    fixtureId: report.fixtureId,
    runId: report.runId,
    provenance: {
      fixtureSha256: provenance.fixtureSha256,
      screenshotSha256: provenance.screenshotSha256,
      responseArtifact: provenance.responseArtifact,
      providerId: provenance.providerId,
      configuredModelId: provenance.configuredModelId,
      responseModelIdRequirement: provenance.responseModelIdRequirement,
      prompt: provenance.prompt,
    },
    executionMode: report.executionMode,
    replayStatus: report.replayStatus,
    latencyMs: report.latencyMs,
    usage: report.usage,
    evidenceCategories: {
      humanTruth: evidenceCategories.humanTruth,
      structure: evidenceCategories.structure,
      model: {
        authority: modelEvidence.authority,
        observation: modelEvidence.observation,
      },
    },
    dimensions: dimensions.map((entry, index) => {
      const dimension = requireRecord(entry, `benchmark report.dimensions[${index}]`);
      return {
        dimension: dimension.dimension,
        outcome: dimension.outcome,
        expectedValue: dimension.expectedValue,
        observedValue: dimension.observedValue,
        evidence: dimension.evidence,
        confidence: dimension.confidence,
        ambiguities: dimension.ambiguities,
      };
    }),
    unsupportedModelClaims: report.unsupportedModelClaims,
    unresolvedAmbiguities: report.unresolvedAmbiguities,
    summary: {
      totalDimensions: summary.totalDimensions,
      counts: summary.counts,
    },
    claimBoundary: {
      authority: claimBoundary.authority,
      allowed: claimBoundary.allowed,
      forbidden: claimBoundary.forbidden,
      unclassified: claimBoundary.unclassified,
    },
  }, null, 2)}\n`;
}

function resultIdentity(
  manifest: VisualModelRunManifestV0,
  executionMode: ExecutionMode,
): VisualModelExperimentResultBaseV0 {
  return {
    runId: manifest.runId,
    fixtureId: manifest.fixtureId,
    providerId: manifest.providerId,
    configuredModelId: manifest.configuredModelId,
    executionMode,
    responseArtifact: { ...manifest.responseArtifact },
  };
}

function assertObservationIdentity(manifest: VisualModelRunManifestV0, observation: VisualModelObservationV0): void {
  if (observation.fixtureId !== manifest.fixtureId) {
    throw validationError('observation.fixtureId does not match manifest.fixtureId');
  }
}

function expectedDimensionValue(truth: HumanAuthoredVisualTruth, dimension: MultimodalDimension): JsonValue {
  switch (dimension) {
    case 'section-role': return truth.truth.sectionRole;
    case 'visual-hierarchy': return truth.truth.visualHierarchy;
    case 'layout-intent': return {
      intent: truth.truth.layoutIntent.intent,
      direction: truth.truth.layoutIntent.direction,
      alignment: truth.truth.layoutIntent.alignment,
    };
    case 'text-roles': return truth.truth.textRoles;
    case 'action-roles': return truth.truth.actionRoles;
    case 'primary-asset': return truth.truth.primaryAssetRoles;
    case 'provenance': return truth.truth.provenance;
    case 'confidence': return truth.truth.confidence;
    case 'ambiguity': return truth.truth.ambiguities;
  }
}

function compareObservationDimension(
  dimension: VisualModelObservationDimensionV0,
  expectedValue: JsonValue,
): BenchmarkOutcome {
  if (dimension.state === 'missing') return 'missing';
  if (dimension.state === 'ambiguous') return 'ambiguous';
  if (dimension.state === 'unsupported') return 'unsupported';
  return JSON.stringify(dimension.value) === JSON.stringify(expectedValue) ? 'agreement' : 'incorrect';
}

function validateUsage(input: unknown): VisualModelUsage | null {
  if (input === undefined || input === null) return null;
  const usage = requireRecord(input, 'usage');
  assertAllowedKeys(usage, ['inputTokens', 'outputTokens', 'totalTokens', 'costMicros'], 'usage');
  const result: VisualModelUsage = {};
  for (const key of ['inputTokens', 'outputTokens', 'totalTokens', 'costMicros'] as const) {
    if (usage[key] !== undefined) result[key] = requireNonNegativeNumber(usage[key], `usage.${key}`);
  }
  return result;
}

function validateTargetRegion(input: unknown): VisualModelTargetRegionV0 {
  const targetRegion = requireRecord(input, 'manifest.screenshot.targetRegion');
  assertAllowedKeys(
    targetRegion,
    ['sectionId', 'designBounds', 'pixelCrop', 'canvas', 'renderScale'],
    'manifest.screenshot.targetRegion',
  );
  return {
    sectionId: requireSafeString(targetRegion.sectionId, 'manifest.screenshot.targetRegion.sectionId'),
    designBounds: validateRect(targetRegion.designBounds, 'manifest.screenshot.targetRegion.designBounds'),
    pixelCrop: validateRect(targetRegion.pixelCrop, 'manifest.screenshot.targetRegion.pixelCrop'),
    canvas: validateSize(targetRegion.canvas, 'manifest.screenshot.targetRegion.canvas'),
    renderScale: requirePositiveNumber(targetRegion.renderScale, 'manifest.screenshot.targetRegion.renderScale'),
  };
}

function validateRect(
  input: unknown,
  fieldPath: string,
): { x: number; y: number; width: number; height: number } {
  const rect = requireRecord(input, fieldPath);
  assertAllowedKeys(rect, ['x', 'y', 'width', 'height'], fieldPath);
  return {
    x: requireNonNegativeNumber(rect.x, `${fieldPath}.x`),
    y: requireNonNegativeNumber(rect.y, `${fieldPath}.y`),
    width: requirePositiveNumber(rect.width, `${fieldPath}.width`),
    height: requirePositiveNumber(rect.height, `${fieldPath}.height`),
  };
}

function validateSize(input: unknown, fieldPath: string): { width: number; height: number } {
  const size = requireRecord(input, fieldPath);
  assertAllowedKeys(size, ['width', 'height'], fieldPath);
  return {
    width: requirePositiveNumber(size.width, `${fieldPath}.width`),
    height: requirePositiveNumber(size.height, `${fieldPath}.height`),
  };
}

function elapsedMilliseconds(startedAt: number): number {
  return Math.max(0, Number((performance.now() - startedAt).toFixed(3)));
}

function sha256(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function resolveInsideRepository(repositoryRoot: string, relativePath: string): string {
  const root = path.resolve(repositoryRoot);
  const resolved = path.resolve(root, requireWorkspaceRelativePath(relativePath, 'manifest.responseArtifact.path'));
  if (!resolved.startsWith(`${root}${path.sep}`)) {
    throw validationError('manifest.responseArtifact.path escapes repository root');
  }
  return resolved;
}

function requireRecord(input: unknown, fieldPath: string): JsonRecord {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw validationError(`${fieldPath} must be an object`);
  }
  return input as JsonRecord;
}

function requireJsonRecord(input: unknown, fieldPath: string): JsonRecord {
  const record = requireRecord(input, fieldPath);
  requireJsonValue(record, fieldPath);
  return record;
}

function assertAllowedKeys(record: JsonRecord, allowed: readonly string[], fieldPath: string): void {
  const allowedKeys = new Set(allowed);
  for (const key of Object.keys(record)) {
    if (!allowedKeys.has(key)) throw validationError(`${fieldPath}.${key} is unknown`);
  }
}

function requireLiteral<const Value extends string>(input: unknown, expected: Value, fieldPath: string): Value {
  if (input !== expected) throw validationError(`${fieldPath} must use the supported schema version`);
  return expected;
}

function requireString(input: unknown, fieldPath: string): string {
  if (typeof input !== 'string' || input.length === 0) throw validationError(`${fieldPath} must be a non-empty string`);
  return input;
}

function requireSafeString(input: unknown, fieldPath: string): string {
  const value = requireString(input, fieldPath);
  if (secretPattern.test(value)) throw validationError(`${fieldPath} contains a forbidden secret-shaped value`);
  return value;
}

function requireWorkspaceRelativePath(input: unknown, fieldPath: string): string {
  const value = requireSafeString(input, fieldPath);
  if (path.isAbsolute(value) || value.includes('\\') || value.split('/').includes('..')) {
    throw validationError(`${fieldPath} must be a safe workspace-relative path`);
  }
  return value;
}

function requireSha256(input: unknown, fieldPath: string, rejectZero = false): string {
  const value = requireSafeString(input, fieldPath);
  if (!sha256Pattern.test(value) || (rejectZero && /^0{64}$/.test(value))) {
    throw validationError(`${fieldPath} must be a valid SHA-256 identity`);
  }
  return value;
}

function requireOneOf<const Value extends string>(
  input: unknown,
  allowed: readonly Value[],
  fieldPath: string,
): Value {
  if (typeof input !== 'string' || !allowed.includes(input as Value)) {
    throw validationError(`${fieldPath} is not an allowed value`);
  }
  return input as Value;
}

function requireConfidence(input: unknown, fieldPath: string): number {
  if (typeof input !== 'number' || !Number.isFinite(input) || input < 0 || input > 1) {
    throw validationError(`${fieldPath} must be a finite number from 0 to 1`);
  }
  return input;
}

function requireNonNegativeNumber(input: unknown, fieldPath: string): number {
  if (typeof input !== 'number' || !Number.isFinite(input) || input < 0) {
    throw validationError(`${fieldPath} must be a finite non-negative number`);
  }
  return input;
}

function requirePositiveNumber(input: unknown, fieldPath: string): number {
  const value = requireNonNegativeNumber(input, fieldPath);
  if (value === 0) throw validationError(`${fieldPath} must be greater than zero`);
  return value;
}

function requireStringArray(input: unknown, fieldPath: string): string[] {
  if (!Array.isArray(input)) throw validationError(`${fieldPath} must be an array`);
  return input.map((entry, index) => requireString(entry, `${fieldPath}[${index}]`));
}

function requireSafeStringArray(input: unknown, fieldPath: string): string[] {
  if (!Array.isArray(input)) throw validationError(`${fieldPath} must be an array`);
  return input.map((entry, index) => requireSafeString(entry, `${fieldPath}[${index}]`));
}

function requireObservationJsonValue(input: unknown, fieldPath: string): JsonValue {
  if (input === null || typeof input === 'boolean') return input;
  if (typeof input === 'string') return requireSafeString(input, fieldPath);
  if (typeof input === 'number' && Number.isFinite(input)) return input;
  if (Array.isArray(input)) {
    return input.map((entry, index) => requireObservationJsonValue(entry, `${fieldPath}[${index}]`));
  }
  if (input && typeof input === 'object') {
    return Object.fromEntries(Object.entries(input).map(([key, value]) => {
      if (/provider|configuredModel|responseModel|adapter|credential|apiKey|usage|latency|request|response|tool|command|authority|claimBoundary|allowedClaims/i.test(key)) {
        throw validationError(`${fieldPath}.${key} is a provider-coupled or authority-bearing semantic field`);
      }
      return [key, requireObservationJsonValue(value, `${fieldPath}.${key}`)];
    }));
  }
  throw validationError(`${fieldPath} must be JSON-compatible data`);
}

function requireJsonValue(input: unknown, fieldPath: string): JsonValue {
  if (input === null || typeof input === 'string' || typeof input === 'boolean') return input;
  if (typeof input === 'number' && Number.isFinite(input)) return input;
  if (Array.isArray(input)) return input.map((entry, index) => requireJsonValue(entry, `${fieldPath}[${index}]`));
  if (input && typeof input === 'object') {
    return Object.fromEntries(
      Object.entries(input).map(([key, value]) => [key, requireJsonValue(value, `${fieldPath}.${key}`)]),
    );
  }
  throw validationError(`${fieldPath} must be JSON-compatible data`);
}

function validationError(message: string): VisualModelEvaluationValidationError {
  return new VisualModelEvaluationValidationError(message);
}
