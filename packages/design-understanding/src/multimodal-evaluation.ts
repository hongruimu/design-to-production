import type {
  SemanticAssetClassification,
  SemanticComponentFact,
  SemanticProvenance,
  SemanticSectionFacts,
  SemanticTextHierarchyFact,
} from './semantic-section-classification.ts';

export const multimodalDimensionOrder = [
  'section-role',
  'visual-hierarchy',
  'layout-intent',
  'text-roles',
  'action-roles',
  'primary-asset',
  'provenance',
  'confidence',
  'ambiguity',
] as const;

export const multimodalDimensionOutcomes = [
  'agreement',
  'missing-structure-fact',
  'incorrect-structure-fact',
  'structure-visual-conflict',
  'ambiguous',
  'unsupported',
] as const;

export type MultimodalDimension = typeof multimodalDimensionOrder[number];
export type MultimodalDimensionOutcome = typeof multimodalDimensionOutcomes[number];
export type MultimodalFactState = 'supported' | 'missing' | 'ambiguous' | 'unsupported';
export type MultimodalComparisonMode = 'exact' | 'conflict-expected';
export type MultimodalConfidence = 'high' | 'medium' | 'low';
export type JsonScalar = string | number | boolean | null;
export type JsonValue = JsonScalar | JsonValue[] | { [key: string]: JsonValue };

export interface MultimodalEvidenceReference {
  path: string;
  sha256: string;
}

export interface ResolvedMultimodalEvidenceReference extends MultimodalEvidenceReference {
  observedSha256: string;
}

export interface ResolvedMultimodalFixtureEvidence {
  screenshot: ResolvedMultimodalEvidenceReference;
  structure: ResolvedMultimodalEvidenceReference & {
    sectionId: string;
  };
}

export interface HumanAuthoredVisualTruth {
  schemaVersion: 'design-understanding.multimodal-fixture.v0';
  fixtureId: string;
  authoringMethod: 'human-authored';
  evidence: {
    screenshot: MultimodalEvidenceReference & {
      canvas?: RectSize;
      designBounds?: Rect;
      pixelCrop?: Rect;
      renderScale?: number;
    };
    structure: MultimodalEvidenceReference & {
      sectionId: string;
    };
  };
  truth: {
    schemaVersion: 'design-understanding.human-authored-visual-truth.v0';
    sectionRole: string;
    visualHierarchy: string[];
    layoutIntent: {
      intent: string;
      direction: string;
      alignment: string;
      comparisonMode: MultimodalComparisonMode;
      conflictReason?: string;
    };
    textRoles: string[];
    actionRoles: string[];
    primaryAssetRoles: string[];
    provenance: {
      source: string;
      screenshotPath: string;
      structurePath: string;
      sourceSectionId: string;
      authoredAt: string;
    };
    confidence: MultimodalConfidence;
    ambiguities: string[];
    expectedStructureVisualConflicts: string[];
  };
  claimBoundary: MultimodalClaimBoundary;
}

export interface MultimodalClaimBoundary {
  authority: 'offline-sidecar-evaluation-only';
  allowed: string[];
  forbidden: string[];
}

export interface StructureDerivedSectionObservation {
  schemaVersion: 'design-understanding.structure-derived-section-observation.v0';
  sectionId: string | null;
  status: SemanticSectionFacts['status'];
  sectionRole: string;
  visualHierarchy: string[];
  layoutIntent: string | null;
  textRoles: string[];
  actionRoles: string[];
  primaryAssetRoles: string[];
  provenance: NormalizedStructureProvenance | null;
  confidence: MultimodalConfidence | null;
  ambiguities: string[];
  missingFacts: MultimodalDimension[];
  unsupportedFacts: MultimodalDimension[];
}

export interface MultimodalDimensionResult {
  dimension: MultimodalDimension;
  outcome: MultimodalDimensionOutcome;
  expectedValue: JsonValue;
  observedValue: JsonValue;
  expectedProvenance: JsonValue;
  observedProvenance: JsonValue;
  reason: string;
}

export interface MultimodalCandidateVisualAddition {
  dimension: MultimodalDimension;
  value: JsonValue;
  provenance: JsonValue;
  reason: string;
}

export interface MultimodalEvaluationSummary {
  totalDimensions: number;
  counts: Record<MultimodalDimensionOutcome, number>;
}

export interface MultimodalDesignUnderstandingEvaluationReport {
  schemaVersion: 'design-understanding.multimodal-evaluation-report.v0';
  fixtureId: string;
  truthSchemaVersion: HumanAuthoredVisualTruth['truth']['schemaVersion'];
  observationSchemaVersion: StructureDerivedSectionObservation['schemaVersion'];
  truthSectionRole: string;
  inputProvenance: {
    truth: HumanAuthoredVisualTruth['truth']['provenance'];
    observation: NormalizedStructureProvenance | null;
  };
  dimensions: MultimodalDimensionResult[];
  summary: MultimodalEvaluationSummary;
  candidateVisualAdditions: MultimodalCandidateVisualAddition[];
  unresolvedAmbiguities: string[];
  futureProviderEffectiveness: 'unclassified';
  claimBoundary: MultimodalClaimBoundary;
}

export interface EvaluateMultimodalDesignUnderstandingInput {
  truth: unknown;
  observation: unknown;
  evidence?: unknown;
}

export class MultimodalDesignUnderstandingValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MultimodalDesignUnderstandingValidationError';
  }
}

interface RectSize {
  width: number;
  height: number;
}

interface Rect extends RectSize {
  x: number;
  y: number;
}

interface NormalizedStructureProvenance {
  sourceNodeId: string | null;
  sourceNodeName: string | null;
  sourceNodeType: string | null;
  extraction: string;
}

interface NormalizableStructureInput {
  sectionId?: string;
  semantic?: SemanticSectionFacts;
  layout?: {
    intent?: string;
  };
}

const providerSpecificKeyPattern = /provider|model|prompt|credential|responseId|responseIdentifier|tokenUsage|fileKey|experimentId/i;
const sha256Pattern = /^[a-f0-9]{64}$/;
const maximumArrayLength = 256;
const maximumStringLength = 4096;

export function validateHumanAuthoredVisualTruth(input: unknown): HumanAuthoredVisualTruth {
  const fixture = requireRecord(input, 'truth fixture');
  assertAllowedKeys(fixture, ['schemaVersion', 'fixtureId', 'authoringMethod', 'evidence', 'truth', 'claimBoundary'], 'truth fixture');
  rejectProviderSpecificKeys(fixture, 'truth fixture');
  requireLiteral(fixture.schemaVersion, 'design-understanding.multimodal-fixture.v0', 'truth fixture.schemaVersion');
  const fixtureId = requireString(fixture.fixtureId, 'truth fixture.fixtureId');
  requireLiteral(fixture.authoringMethod, 'human-authored', 'truth fixture.authoringMethod');

  const evidence = validateFixtureEvidenceReferences(fixture.evidence);
  const truth = validateVisualTruthBody(fixture.truth);
  const claimBoundary = validateClaimBoundary(fixture.claimBoundary);

  if (evidence.screenshot.path !== truth.provenance.screenshotPath) {
    throw validationError(`fixture-evidence screenshot path mismatch: ${evidence.screenshot.path}`);
  }
  if (evidence.structure.path !== truth.provenance.structurePath) {
    throw validationError(`fixture-evidence structure path mismatch: ${evidence.structure.path}`);
  }
  if (evidence.structure.sectionId !== truth.provenance.sourceSectionId) {
    throw validationError(`fixture-evidence section mismatch: ${evidence.structure.sectionId}`);
  }

  return {
    schemaVersion: 'design-understanding.multimodal-fixture.v0',
    fixtureId,
    authoringMethod: 'human-authored',
    evidence,
    truth,
    claimBoundary,
  };
}

export function validateResolvedMultimodalFixtureEvidence(input: unknown): ResolvedMultimodalFixtureEvidence {
  const evidence = requireRecord(input, 'resolved fixture-evidence');
  assertAllowedKeys(evidence, ['screenshot', 'structure'], 'resolved fixture-evidence');
  const screenshot = validateResolvedEvidenceReference(evidence.screenshot, 'resolved fixture-evidence.screenshot');
  const structureRecord = requireRecord(evidence.structure, 'resolved fixture-evidence.structure');
  assertAllowedKeys(structureRecord, ['path', 'sha256', 'observedSha256', 'sectionId'], 'resolved fixture-evidence.structure');
  const structureBase = validateResolvedEvidenceReference({
    path: structureRecord.path,
    sha256: structureRecord.sha256,
    observedSha256: structureRecord.observedSha256,
  }, 'resolved fixture-evidence.structure');
  const sectionId = requireString(structureRecord.sectionId, 'resolved fixture-evidence.structure.sectionId');

  return {
    screenshot,
    structure: {
      ...structureBase,
      sectionId,
    },
  };
}

export function normalizeStructureDerivedSectionObservation(
  input: SemanticSectionFacts | NormalizableStructureInput | unknown,
): StructureDerivedSectionObservation {
  const inputRecord = requireRecord(input, 'structure observation input');
  const wrapper = 'semantic' in inputRecord;
  if (wrapper) assertAllowedKeys(inputRecord, ['sectionId', 'semantic', 'layout'], 'structure observation input');
  const semantic = wrapper
    ? requireRecord(inputRecord.semantic, 'structure observation input.semantic')
    : inputRecord;
  assertAllowedKeys(semantic, [
    'status',
    'sectionRole',
    'components',
    'textHierarchy',
    'actionLabels',
    'assetClassifications',
    'repeatGroups',
    'layoutIntent',
    'provenance',
    'confidence',
    'ambiguities',
    'unclassified',
  ], 'structure observation');
  const sectionId = wrapper
    ? optionalString(inputRecord.sectionId, 'structure observation input.sectionId')
      ?? provenanceSectionId(semantic.provenance)
    : provenanceSectionId(semantic.provenance);
  const status = requireOneOf(
    semantic.status,
    ['source-backed', 'degraded-visual-fallback', 'unsupported', 'unclassified'] as const,
    'structure observation.status',
  );
  const sectionRole = requireString(semantic.sectionRole, 'structure observation.sectionRole');
  const components = validateSemanticComponents(semantic.components);
  const textHierarchy = validateSemanticTextHierarchy(semantic.textHierarchy);
  const actionLabels = validateStringArray(semantic.actionLabels, 'structure observation.actionLabels', true);
  const assetClassifications = validateSemanticAssets(semantic.assetClassifications);
  validateSemanticRepeatGroups(semantic.repeatGroups);
  validateSemanticUnclassifiedFindings(semantic.unclassified);
  const layoutIntent = wrapper
    ? optionalNestedLayoutIntent(inputRecord.layout) ?? optionalString(semantic.layoutIntent, 'structure observation.layoutIntent')
    : optionalString(semantic.layoutIntent, 'structure observation.layoutIntent');
  const provenance = validateSemanticProvenance(semantic.provenance);
  const confidence = requireOneOf(semantic.confidence, ['high', 'medium', 'low'] as const, 'structure observation.confidence');
  const ambiguities = validateStringArray(semantic.ambiguities, 'structure observation.ambiguities', true);

  const visualHierarchy = normalizeVisualHierarchy(textHierarchy, components);
  const textRoles = sortedUnique(textHierarchy.map((fact) => fact.role));
  const actionRoles = sortedUnique([
    ...components
      .filter((component) => component.kind.endsWith('-action'))
      .map((component) => component.kind),
    ...actionLabels.map(() => 'action'),
  ]);
  const primaryAssetRoles = sortedUnique(assetClassifications
    .filter((asset) => asset.kind !== 'unclassified')
    .map((asset) => asset.kind));
  const missingFacts: MultimodalDimension[] = [];

  if (sectionRole === 'unclassified') missingFacts.push('section-role');
  if (visualHierarchy.length === 0) missingFacts.push('visual-hierarchy');
  if (!layoutIntent) missingFacts.push('layout-intent');
  if (textRoles.length === 0) missingFacts.push('text-roles');
  if (actionRoles.length === 0) missingFacts.push('action-roles');
  if (primaryAssetRoles.length === 0) missingFacts.push('primary-asset');
  if (!provenance) missingFacts.push('provenance');
  if (!confidence) missingFacts.push('confidence');
  if (ambiguities.length === 0) missingFacts.push('ambiguity');

  const unsupportedFacts = status === 'unsupported'
    ? [...multimodalDimensionOrder]
    : [];

  return {
    schemaVersion: 'design-understanding.structure-derived-section-observation.v0',
    sectionId,
    status,
    sectionRole,
    visualHierarchy,
    layoutIntent,
    textRoles,
    actionRoles,
    primaryAssetRoles,
    provenance,
    confidence,
    ambiguities,
    missingFacts: orderedDimensions(missingFacts),
    unsupportedFacts,
  };
}

export function evaluateMultimodalDesignUnderstanding(
  input: EvaluateMultimodalDesignUnderstandingInput,
): MultimodalDesignUnderstandingEvaluationReport {
  const inputRecord = requireRecord(input, 'evaluation input');
  assertAllowedKeys(inputRecord, ['truth', 'observation', 'evidence'], 'evaluation input');
  const truth = validateHumanAuthoredVisualTruth(inputRecord.truth);
  const observation = validateStructureDerivedSectionObservation(inputRecord.observation);
  if (inputRecord.evidence !== undefined) {
    const resolvedEvidence = validateResolvedMultimodalFixtureEvidence(inputRecord.evidence);
    assertResolvedEvidenceMatchesTruth(resolvedEvidence, truth);
  }

  const dimensions = multimodalDimensionOrder.map((dimension) => compareDimension(dimension, truth, observation));
  const counts = Object.fromEntries(multimodalDimensionOutcomes.map((outcome) => [outcome, 0])) as Record<MultimodalDimensionOutcome, number>;
  for (const dimension of dimensions) counts[dimension.outcome] += 1;
  const candidateVisualAdditions = dimensions
    .filter((dimension) => dimension.outcome === 'missing-structure-fact')
    .map((dimension) => ({
      dimension: dimension.dimension,
      value: dimension.expectedValue,
      provenance: dimension.expectedProvenance,
      reason: dimension.reason,
    }));

  return canonicalizeReport({
    schemaVersion: 'design-understanding.multimodal-evaluation-report.v0',
    fixtureId: truth.fixtureId,
    truthSchemaVersion: truth.truth.schemaVersion,
    observationSchemaVersion: observation.schemaVersion,
    truthSectionRole: truth.truth.sectionRole,
    inputProvenance: {
      truth: truth.truth.provenance,
      observation: observation.provenance,
    },
    dimensions,
    summary: {
      totalDimensions: dimensions.length,
      counts,
    },
    candidateVisualAdditions,
    unresolvedAmbiguities: sortedUnique([
      ...truth.truth.ambiguities,
      ...observation.ambiguities,
    ]),
    futureProviderEffectiveness: 'unclassified',
    claimBoundary: truth.claimBoundary,
  });
}

export function serializeMultimodalDesignUnderstandingReport(input: unknown): string {
  return JSON.stringify(canonicalizeReport(validateReport(input)));
}

function validateVisualTruthBody(input: unknown): HumanAuthoredVisualTruth['truth'] {
  const truth = requireRecord(input, 'truth fixture.truth');
  assertAllowedKeys(truth, [
    'schemaVersion',
    'sectionRole',
    'visualHierarchy',
    'layoutIntent',
    'textRoles',
    'actionRoles',
    'primaryAssetRoles',
    'provenance',
    'confidence',
    'ambiguities',
    'expectedStructureVisualConflicts',
  ], 'truth fixture.truth');
  rejectProviderSpecificKeys(truth, 'truth fixture.truth');
  requireLiteral(truth.schemaVersion, 'design-understanding.human-authored-visual-truth.v0', 'truth fixture.truth.schemaVersion');
  const sectionRole = requireString(truth.sectionRole, 'truth fixture.truth.sectionRole');
  const visualHierarchy = validateStringArray(truth.visualHierarchy, 'truth fixture.truth.visualHierarchy', false);
  const layoutIntent = validateTruthLayoutIntent(truth.layoutIntent);
  const textRoles = validateStringArray(truth.textRoles, 'truth fixture.truth.textRoles', true);
  const actionRoles = validateStringArray(truth.actionRoles, 'truth fixture.truth.actionRoles', true);
  const primaryAssetRoles = validateStringArray(truth.primaryAssetRoles, 'truth fixture.truth.primaryAssetRoles', true);
  const provenance = validateTruthProvenance(truth.provenance);
  const confidence = requireOneOf(truth.confidence, ['high', 'medium', 'low'] as const, 'truth fixture.truth.confidence');
  const ambiguities = validateStringArray(truth.ambiguities, 'truth fixture.truth.ambiguities', true);
  const expectedStructureVisualConflicts = validateStringArray(
    truth.expectedStructureVisualConflicts,
    'truth fixture.truth.expectedStructureVisualConflicts',
    true,
  );

  if (layoutIntent.comparisonMode === 'conflict-expected'
    && !expectedStructureVisualConflicts.includes('layout-intent')) {
    throw validationError('truth fixture.truth expected conflict must include layout-intent');
  }

  return {
    schemaVersion: 'design-understanding.human-authored-visual-truth.v0',
    sectionRole,
    visualHierarchy,
    layoutIntent,
    textRoles,
    actionRoles,
    primaryAssetRoles,
    provenance,
    confidence,
    ambiguities,
    expectedStructureVisualConflicts,
  };
}

function validateFixtureEvidenceReferences(input: unknown): HumanAuthoredVisualTruth['evidence'] {
  const evidence = requireRecord(input, 'truth fixture.evidence');
  assertAllowedKeys(evidence, ['screenshot', 'structure'], 'truth fixture.evidence');
  const screenshotRecord = requireRecord(evidence.screenshot, 'truth fixture.evidence.screenshot');
  assertAllowedKeys(
    screenshotRecord,
    ['path', 'sha256', 'canvas', 'designBounds', 'pixelCrop', 'renderScale'],
    'truth fixture.evidence.screenshot',
  );
  const screenshot = {
    path: validateWorkspaceRelativePath(screenshotRecord.path, 'truth fixture.evidence.screenshot.path'),
    sha256: validateSha256(screenshotRecord.sha256, 'truth fixture.evidence.screenshot.sha256'),
    ...(screenshotRecord.canvas === undefined ? {} : { canvas: validateRectSize(screenshotRecord.canvas, 'truth fixture.evidence.screenshot.canvas') }),
    ...(screenshotRecord.designBounds === undefined ? {} : { designBounds: validateRect(screenshotRecord.designBounds, 'truth fixture.evidence.screenshot.designBounds') }),
    ...(screenshotRecord.pixelCrop === undefined ? {} : { pixelCrop: validateRect(screenshotRecord.pixelCrop, 'truth fixture.evidence.screenshot.pixelCrop') }),
    ...(screenshotRecord.renderScale === undefined ? {} : { renderScale: requirePositiveNumber(screenshotRecord.renderScale, 'truth fixture.evidence.screenshot.renderScale') }),
  };
  const structureRecord = requireRecord(evidence.structure, 'truth fixture.evidence.structure');
  assertAllowedKeys(structureRecord, ['path', 'sha256', 'sectionId'], 'truth fixture.evidence.structure');
  const structure = {
    path: validateWorkspaceRelativePath(structureRecord.path, 'truth fixture.evidence.structure.path'),
    sha256: validateSha256(structureRecord.sha256, 'truth fixture.evidence.structure.sha256'),
    sectionId: requireString(structureRecord.sectionId, 'truth fixture.evidence.structure.sectionId'),
  };
  return { screenshot, structure };
}

function validateTruthLayoutIntent(input: unknown): HumanAuthoredVisualTruth['truth']['layoutIntent'] {
  const layout = requireRecord(input, 'truth fixture.truth.layoutIntent');
  assertAllowedKeys(layout, ['intent', 'direction', 'alignment', 'comparisonMode', 'conflictReason'], 'truth fixture.truth.layoutIntent');
  const comparisonMode = requireOneOf(layout.comparisonMode, ['exact', 'conflict-expected'] as const, 'truth fixture.truth.layoutIntent.comparisonMode');
  const conflictReason = optionalString(layout.conflictReason, 'truth fixture.truth.layoutIntent.conflictReason');
  if (comparisonMode === 'conflict-expected' && !conflictReason) {
    throw validationError('truth fixture.truth.layoutIntent.conflictReason is required for conflict-expected');
  }
  if (comparisonMode === 'exact' && conflictReason) {
    throw validationError('truth fixture.truth.layoutIntent.conflictReason is only allowed for conflict-expected');
  }
  return {
    intent: requireString(layout.intent, 'truth fixture.truth.layoutIntent.intent'),
    direction: requireString(layout.direction, 'truth fixture.truth.layoutIntent.direction'),
    alignment: requireString(layout.alignment, 'truth fixture.truth.layoutIntent.alignment'),
    comparisonMode,
    ...(conflictReason ? { conflictReason } : {}),
  };
}

function validateTruthProvenance(input: unknown): HumanAuthoredVisualTruth['truth']['provenance'] {
  const provenance = requireRecord(input, 'truth fixture.truth.provenance');
  assertAllowedKeys(
    provenance,
    ['source', 'screenshotPath', 'structurePath', 'sourceSectionId', 'authoredAt'],
    'truth fixture.truth.provenance',
  );
  return {
    source: requireString(provenance.source, 'truth fixture.truth.provenance.source'),
    screenshotPath: validateWorkspaceRelativePath(provenance.screenshotPath, 'truth fixture.truth.provenance.screenshotPath'),
    structurePath: validateWorkspaceRelativePath(provenance.structurePath, 'truth fixture.truth.provenance.structurePath'),
    sourceSectionId: requireString(provenance.sourceSectionId, 'truth fixture.truth.provenance.sourceSectionId'),
    authoredAt: requireString(provenance.authoredAt, 'truth fixture.truth.provenance.authoredAt'),
  };
}

function validateClaimBoundary(input: unknown): MultimodalClaimBoundary {
  const boundary = requireRecord(input, 'truth fixture.claimBoundary');
  assertAllowedKeys(boundary, ['authority', 'allowed', 'forbidden'], 'truth fixture.claimBoundary');
  requireLiteral(boundary.authority, 'offline-sidecar-evaluation-only', 'truth fixture.claimBoundary.authority');
  return {
    authority: 'offline-sidecar-evaluation-only',
    allowed: validateStringArray(boundary.allowed, 'truth fixture.claimBoundary.allowed', false),
    forbidden: validateStringArray(boundary.forbidden, 'truth fixture.claimBoundary.forbidden', false),
  };
}

function validateStructureDerivedSectionObservation(input: unknown): StructureDerivedSectionObservation {
  const observation = requireRecord(input, 'structure observation');
  assertAllowedKeys(observation, [
    'schemaVersion',
    'sectionId',
    'status',
    'sectionRole',
    'visualHierarchy',
    'layoutIntent',
    'textRoles',
    'actionRoles',
    'primaryAssetRoles',
    'provenance',
    'confidence',
    'ambiguities',
    'missingFacts',
    'unsupportedFacts',
  ], 'structure observation');
  requireLiteral(
    observation.schemaVersion,
    'design-understanding.structure-derived-section-observation.v0',
    'structure observation.schemaVersion',
  );
  const provenance = observation.provenance === null ? null : validateNormalizedProvenance(observation.provenance);
  const confidence = observation.confidence === null
    ? null
    : requireOneOf(observation.confidence, ['high', 'medium', 'low'] as const, 'structure observation.confidence');
  return {
    schemaVersion: 'design-understanding.structure-derived-section-observation.v0',
    sectionId: observation.sectionId === null ? null : requireString(observation.sectionId, 'structure observation.sectionId'),
    status: requireOneOf(observation.status, ['source-backed', 'degraded-visual-fallback', 'unsupported', 'unclassified'] as const, 'structure observation.status'),
    sectionRole: requireString(observation.sectionRole, 'structure observation.sectionRole'),
    visualHierarchy: validateStringArray(observation.visualHierarchy, 'structure observation.visualHierarchy', false),
    layoutIntent: observation.layoutIntent === null ? null : requireString(observation.layoutIntent, 'structure observation.layoutIntent'),
    textRoles: validateStringArray(observation.textRoles, 'structure observation.textRoles', true),
    actionRoles: validateStringArray(observation.actionRoles, 'structure observation.actionRoles', true),
    primaryAssetRoles: validateStringArray(observation.primaryAssetRoles, 'structure observation.primaryAssetRoles', true),
    provenance,
    confidence,
    ambiguities: validateStringArray(observation.ambiguities, 'structure observation.ambiguities', true),
    missingFacts: validateDimensionArray(observation.missingFacts, 'structure observation.missingFacts'),
    unsupportedFacts: validateDimensionArray(observation.unsupportedFacts, 'structure observation.unsupportedFacts'),
  };
}

function compareDimension(
  dimension: MultimodalDimension,
  truth: HumanAuthoredVisualTruth,
  observation: StructureDerivedSectionObservation,
): MultimodalDimensionResult {
  const values = dimensionValues(dimension, truth, observation);
  const truthState = truthDimensionState(dimension, truth);
  const observationState = observationDimensionState(dimension, observation);
  let outcome: MultimodalDimensionOutcome;
  let reason: string;

  if (truthState === 'unsupported' || observationState === 'unsupported') {
    outcome = 'unsupported';
    reason = `${dimension} is unsupported by the declared input contract.`;
  } else if (dimension === 'ambiguity' && truth.truth.ambiguities.length > 0) {
    outcome = 'ambiguous';
    reason = 'Human-authored visual truth declares unresolved ambiguity for this fixture.';
  } else if (dimension === 'confidence' && !jsonValuesEqual(values.expectedValue, values.observedValue)) {
    outcome = 'ambiguous';
    reason = 'Truth and structure confidence differ; the evaluator preserves both without transferring authority.';
  } else if (observationState === 'missing') {
    outcome = 'missing-structure-fact';
    reason = `Structure-derived understanding does not provide a supported ${dimension} fact.`;
  } else if (jsonValuesEqual(values.expectedValue, values.observedValue)) {
    outcome = 'agreement';
    reason = `Truth and structure-derived understanding agree for ${dimension}.`;
  } else if (dimension === 'provenance' && values.expectedValue !== null && values.observedValue !== null) {
    outcome = 'agreement';
    reason = 'Both inputs preserve traceable provenance without requiring identical authority sources.';
  } else if (dimension === 'layout-intent' && truth.truth.layoutIntent.comparisonMode === 'conflict-expected') {
    outcome = 'structure-visual-conflict';
    reason = truth.truth.layoutIntent.conflictReason ?? 'A declared structure/visual conflict was observed.';
  } else if (truthState === 'ambiguous' || observationState === 'ambiguous') {
    outcome = 'ambiguous';
    reason = `${dimension} remains ambiguous in at least one input.`;
  } else {
    outcome = 'incorrect-structure-fact';
    reason = `Structure-derived ${dimension} is incompatible with supported human-authored visual truth.`;
  }

  return {
    dimension,
    outcome,
    expectedValue: values.expectedValue,
    observedValue: values.observedValue,
    expectedProvenance: truth.truth.provenance,
    observedProvenance: observation.provenance,
    reason,
  };
}

function dimensionValues(
  dimension: MultimodalDimension,
  truth: HumanAuthoredVisualTruth,
  observation: StructureDerivedSectionObservation,
): { expectedValue: JsonValue; observedValue: JsonValue } {
  switch (dimension) {
    case 'section-role':
      return { expectedValue: truth.truth.sectionRole, observedValue: observation.sectionRole };
    case 'visual-hierarchy':
      return { expectedValue: truth.truth.visualHierarchy, observedValue: observation.visualHierarchy };
    case 'layout-intent':
      return { expectedValue: truth.truth.layoutIntent.intent, observedValue: observation.layoutIntent };
    case 'text-roles':
      return { expectedValue: truth.truth.textRoles, observedValue: observation.textRoles };
    case 'action-roles':
      return { expectedValue: truth.truth.actionRoles, observedValue: observation.actionRoles };
    case 'primary-asset':
      return { expectedValue: truth.truth.primaryAssetRoles, observedValue: observation.primaryAssetRoles };
    case 'provenance':
      return { expectedValue: truth.truth.provenance, observedValue: observation.provenance };
    case 'confidence':
      return { expectedValue: truth.truth.confidence, observedValue: observation.confidence };
    case 'ambiguity':
      return { expectedValue: truth.truth.ambiguities, observedValue: observation.ambiguities };
  }
}

function truthDimensionState(
  dimension: MultimodalDimension,
  truth: HumanAuthoredVisualTruth,
): MultimodalFactState {
  if (dimension === 'ambiguity' && truth.truth.ambiguities.length > 0) return 'ambiguous';
  return 'supported';
}

function observationDimensionState(
  dimension: MultimodalDimension,
  observation: StructureDerivedSectionObservation,
): MultimodalFactState {
  if (observation.unsupportedFacts.includes(dimension)) return 'unsupported';
  if (observation.missingFacts.includes(dimension)) return 'missing';
  if (dimension === 'ambiguity' && observation.ambiguities.length > 0) return 'ambiguous';
  return 'supported';
}

function validateReport(input: unknown): MultimodalDesignUnderstandingEvaluationReport {
  const report = requireRecord(input, 'evaluation report');
  assertAllowedKeys(report, [
    'schemaVersion',
    'fixtureId',
    'truthSchemaVersion',
    'observationSchemaVersion',
    'truthSectionRole',
    'inputProvenance',
    'dimensions',
    'summary',
    'candidateVisualAdditions',
    'unresolvedAmbiguities',
    'futureProviderEffectiveness',
    'claimBoundary',
  ], 'evaluation report');
  requireLiteral(report.schemaVersion, 'design-understanding.multimodal-evaluation-report.v0', 'evaluation report.schemaVersion');
  const dimensions = validateDimensionResults(report.dimensions);
  const summary = validateSummary(report.summary, dimensions);
  return {
    schemaVersion: 'design-understanding.multimodal-evaluation-report.v0',
    fixtureId: requireString(report.fixtureId, 'evaluation report.fixtureId'),
    truthSchemaVersion: requireLiteral(
      report.truthSchemaVersion,
      'design-understanding.human-authored-visual-truth.v0',
      'evaluation report.truthSchemaVersion',
    ),
    observationSchemaVersion: requireLiteral(
      report.observationSchemaVersion,
      'design-understanding.structure-derived-section-observation.v0',
      'evaluation report.observationSchemaVersion',
    ),
    truthSectionRole: requireString(report.truthSectionRole, 'evaluation report.truthSectionRole'),
    inputProvenance: validateReportInputProvenance(report.inputProvenance),
    dimensions,
    summary,
    candidateVisualAdditions: validateCandidateVisualAdditions(report.candidateVisualAdditions),
    unresolvedAmbiguities: validateStringArray(report.unresolvedAmbiguities, 'evaluation report.unresolvedAmbiguities', true),
    futureProviderEffectiveness: requireLiteral(
      report.futureProviderEffectiveness,
      'unclassified',
      'evaluation report.futureProviderEffectiveness',
    ),
    claimBoundary: validateClaimBoundary(report.claimBoundary),
  };
}

function canonicalizeReport(
  report: MultimodalDesignUnderstandingEvaluationReport,
): MultimodalDesignUnderstandingEvaluationReport {
  const dimensionsByName = new Map(report.dimensions.map((dimension) => [dimension.dimension, dimension]));
  const dimensions = multimodalDimensionOrder.map((dimension) => {
    const result = dimensionsByName.get(dimension);
    if (!result) throw validationError(`evaluation report missing dimension: ${dimension}`);
    return {
      dimension: result.dimension,
      outcome: result.outcome,
      expectedValue: result.expectedValue,
      observedValue: result.observedValue,
      expectedProvenance: result.expectedProvenance,
      observedProvenance: result.observedProvenance,
      reason: result.reason,
    };
  });
  const counts = Object.fromEntries(multimodalDimensionOutcomes.map((outcome) => [outcome, report.summary.counts[outcome]])) as Record<MultimodalDimensionOutcome, number>;
  const candidatesByDimension = new Map(report.candidateVisualAdditions.map((candidate) => [candidate.dimension, candidate]));
  const candidateVisualAdditions = multimodalDimensionOrder.flatMap((dimension) => {
    const candidate = candidatesByDimension.get(dimension);
    return candidate ? [{
      dimension: candidate.dimension,
      value: candidate.value,
      provenance: candidate.provenance,
      reason: candidate.reason,
    }] : [];
  });

  return {
    schemaVersion: 'design-understanding.multimodal-evaluation-report.v0',
    fixtureId: report.fixtureId,
    truthSchemaVersion: report.truthSchemaVersion,
    observationSchemaVersion: report.observationSchemaVersion,
    truthSectionRole: report.truthSectionRole,
    inputProvenance: {
      truth: report.inputProvenance.truth,
      observation: report.inputProvenance.observation,
    },
    dimensions,
    summary: {
      totalDimensions: dimensions.length,
      counts,
    },
    candidateVisualAdditions,
    unresolvedAmbiguities: sortedUnique(report.unresolvedAmbiguities),
    futureProviderEffectiveness: 'unclassified',
    claimBoundary: {
      authority: 'offline-sidecar-evaluation-only',
      allowed: deduplicatePreservingOrder(report.claimBoundary.allowed),
      forbidden: deduplicatePreservingOrder(report.claimBoundary.forbidden),
    },
  };
}

function validateResolvedEvidenceReference(input: unknown, path: string): ResolvedMultimodalEvidenceReference {
  const reference = requireRecord(input, path);
  assertAllowedKeys(reference, ['path', 'sha256', 'observedSha256'], path);
  const declaredSha256 = validateSha256(reference.sha256, `${path}.sha256`);
  const observedSha256 = validateSha256(reference.observedSha256, `${path}.observedSha256`);
  if (declaredSha256 !== observedSha256) {
    throw validationError(`${path} fixture-evidence SHA-256 mismatch`);
  }
  return {
    path: validateWorkspaceRelativePath(reference.path, `${path}.path`),
    sha256: declaredSha256,
    observedSha256,
  };
}

function assertResolvedEvidenceMatchesTruth(
  evidence: ResolvedMultimodalFixtureEvidence,
  truth: HumanAuthoredVisualTruth,
): void {
  if (evidence.screenshot.path !== truth.evidence.screenshot.path
    || evidence.screenshot.sha256 !== truth.evidence.screenshot.sha256) {
    throw validationError('resolved fixture-evidence screenshot does not match truth fixture');
  }
  if (evidence.structure.path !== truth.evidence.structure.path
    || evidence.structure.sha256 !== truth.evidence.structure.sha256
    || evidence.structure.sectionId !== truth.evidence.structure.sectionId) {
    throw validationError('resolved fixture-evidence structure does not match truth fixture');
  }
}

function validateSemanticComponents(input: unknown): SemanticComponentFact[] {
  if (!Array.isArray(input)) throw validationError('structure observation.components must be an array');
  if (input.length > maximumArrayLength) throw validationError('structure observation.components exceeds the bounded limit');
  return input.map((entry, index) => {
    const component = requireRecord(entry, `structure observation.components[${index}]`);
    assertAllowedKeys(
      component,
      ['id', 'kind', 'label', 'sourceNodeId', 'provenance', 'confidence', 'ambiguities'],
      `structure observation.components[${index}]`,
    );
    if (component.provenance !== undefined) validateSemanticProvenance(component.provenance);
    if (component.confidence !== undefined) {
      requireOneOf(component.confidence, ['high', 'medium', 'low'] as const, `structure observation.components[${index}].confidence`);
    }
    if (component.ambiguities !== undefined) {
      validateStringArray(component.ambiguities, `structure observation.components[${index}].ambiguities`, true);
    }
    return {
      id: requireString(component.id, `structure observation.components[${index}].id`),
      kind: requireString(component.kind, `structure observation.components[${index}].kind`) as SemanticComponentFact['kind'],
      ...(component.label === undefined ? {} : { label: requireString(component.label, `structure observation.components[${index}].label`) }),
      ...(component.sourceNodeId === undefined ? {} : { sourceNodeId: requireString(component.sourceNodeId, `structure observation.components[${index}].sourceNodeId`) }),
    };
  });
}

function validateSemanticTextHierarchy(input: unknown): SemanticTextHierarchyFact[] {
  if (!Array.isArray(input)) throw validationError('structure observation.textHierarchy must be an array');
  if (input.length > maximumArrayLength) throw validationError('structure observation.textHierarchy exceeds the bounded limit');
  return input.map((entry, index) => {
    const fact = requireRecord(entry, `structure observation.textHierarchy[${index}]`);
    assertAllowedKeys(
      fact,
      ['nodeId', 'text', 'role', 'provenance', 'confidence', 'ambiguities'],
      `structure observation.textHierarchy[${index}]`,
    );
    if (fact.provenance !== undefined) validateSemanticProvenance(fact.provenance);
    if (fact.confidence !== undefined) {
      requireOneOf(fact.confidence, ['high', 'medium', 'low'] as const, `structure observation.textHierarchy[${index}].confidence`);
    }
    if (fact.ambiguities !== undefined) {
      validateStringArray(fact.ambiguities, `structure observation.textHierarchy[${index}].ambiguities`, true);
    }
    return {
      nodeId: requireString(fact.nodeId, `structure observation.textHierarchy[${index}].nodeId`),
      text: requireString(fact.text, `structure observation.textHierarchy[${index}].text`),
      role: requireString(fact.role, `structure observation.textHierarchy[${index}].role`) as SemanticTextHierarchyFact['role'],
    };
  });
}

function validateSemanticAssets(input: unknown): SemanticAssetClassification[] {
  if (!Array.isArray(input)) throw validationError('structure observation.assetClassifications must be an array');
  if (input.length > maximumArrayLength) throw validationError('structure observation.assetClassifications exceeds the bounded limit');
  return input.map((entry, index) => {
    const asset = requireRecord(entry, `structure observation.assetClassifications[${index}]`);
    assertAllowedKeys(asset, ['assetId', 'kind', 'sourceRef', 'provenance'], `structure observation.assetClassifications[${index}]`);
    return {
      assetId: requireString(asset.assetId, `structure observation.assetClassifications[${index}].assetId`),
      kind: requireString(asset.kind, `structure observation.assetClassifications[${index}].kind`) as SemanticAssetClassification['kind'],
      sourceRef: requireString(asset.sourceRef, `structure observation.assetClassifications[${index}].sourceRef`),
      provenance: validateSemanticProvenance(asset.provenance) as SemanticProvenance,
    };
  });
}

function validateSemanticRepeatGroups(input: unknown): void {
  if (!Array.isArray(input)) throw validationError('structure observation.repeatGroups must be an array');
  if (input.length > maximumArrayLength) throw validationError('structure observation.repeatGroups exceeds the bounded limit');
  input.forEach((entry, index) => {
    const group = requireRecord(entry, `structure observation.repeatGroups[${index}]`);
    assertAllowedKeys(group, ['kind', 'itemIds', 'evidence'], `structure observation.repeatGroups[${index}]`);
    requireOneOf(group.kind, ['list-group', 'repeated-content'] as const, `structure observation.repeatGroups[${index}].kind`);
    validateStringArray(group.itemIds, `structure observation.repeatGroups[${index}].itemIds`, false);
    requireString(group.evidence, `structure observation.repeatGroups[${index}].evidence`);
  });
}

function validateSemanticUnclassifiedFindings(input: unknown): void {
  if (!Array.isArray(input)) throw validationError('structure observation.unclassified must be an array');
  if (input.length > maximumArrayLength) throw validationError('structure observation.unclassified exceeds the bounded limit');
  input.forEach((entry, index) => {
    const finding = requireRecord(entry, `structure observation.unclassified[${index}]`);
    assertAllowedKeys(finding, ['nodeId', 'reason', 'severity'], `structure observation.unclassified[${index}]`);
    requireString(finding.nodeId, `structure observation.unclassified[${index}].nodeId`);
    requireString(finding.reason, `structure observation.unclassified[${index}].reason`);
    requireOneOf(
      finding.severity,
      ['blocks-semantic-coverage', 'degraded-evidence', 'unsupported-source'] as const,
      `structure observation.unclassified[${index}].severity`,
    );
  });
}

function validateSemanticProvenance(input: unknown): NormalizedStructureProvenance {
  const provenance = requireRecord(input, 'structure observation.provenance');
  assertAllowedKeys(provenance, ['sourceNodeId', 'sourceNodeName', 'sourceNodeType', 'extraction'], 'structure observation.provenance');
  return {
    sourceNodeId: optionalString(provenance.sourceNodeId, 'structure observation.provenance.sourceNodeId') ?? null,
    sourceNodeName: optionalString(provenance.sourceNodeName, 'structure observation.provenance.sourceNodeName') ?? null,
    sourceNodeType: optionalString(provenance.sourceNodeType, 'structure observation.provenance.sourceNodeType') ?? null,
    extraction: requireString(provenance.extraction, 'structure observation.provenance.extraction'),
  };
}

function validateNormalizedProvenance(input: unknown): NormalizedStructureProvenance {
  const provenance = requireRecord(input, 'structure observation.provenance');
  assertAllowedKeys(provenance, ['sourceNodeId', 'sourceNodeName', 'sourceNodeType', 'extraction'], 'structure observation.provenance');
  return {
    sourceNodeId: provenance.sourceNodeId === null ? null : requireString(provenance.sourceNodeId, 'structure observation.provenance.sourceNodeId'),
    sourceNodeName: provenance.sourceNodeName === null ? null : requireString(provenance.sourceNodeName, 'structure observation.provenance.sourceNodeName'),
    sourceNodeType: provenance.sourceNodeType === null ? null : requireString(provenance.sourceNodeType, 'structure observation.provenance.sourceNodeType'),
    extraction: requireString(provenance.extraction, 'structure observation.provenance.extraction'),
  };
}

function normalizeVisualHierarchy(
  textHierarchy: SemanticTextHierarchyFact[],
  components: SemanticComponentFact[],
): string[] {
  if (textHierarchy.length > 0) return textHierarchy.map((fact) => fact.role);
  return components
    .filter((component) => ['eyebrow', 'heading', 'body-copy'].includes(component.kind))
    .map((component) => component.kind);
}

function validateDimensionResults(input: unknown): MultimodalDimensionResult[] {
  if (!Array.isArray(input) || input.length !== multimodalDimensionOrder.length) {
    throw validationError('evaluation report.dimensions must contain every required dimension exactly once');
  }
  const results = input.map((entry, index) => {
    const result = requireRecord(entry, `evaluation report.dimensions[${index}]`);
    assertAllowedKeys(result, ['dimension', 'outcome', 'expectedValue', 'observedValue', 'expectedProvenance', 'observedProvenance', 'reason'], `evaluation report.dimensions[${index}]`);
    const dimension = requireOneOf(result.dimension, multimodalDimensionOrder, `evaluation report.dimensions[${index}].dimension`);
    const outcome = requireOneOf(result.outcome, multimodalDimensionOutcomes, `evaluation report.dimensions[${index}].outcome`);
    return {
      dimension,
      outcome,
      expectedValue: validateJsonValue(result.expectedValue, `evaluation report.dimensions[${index}].expectedValue`),
      observedValue: validateJsonValue(result.observedValue, `evaluation report.dimensions[${index}].observedValue`),
      expectedProvenance: validateJsonValue(result.expectedProvenance, `evaluation report.dimensions[${index}].expectedProvenance`),
      observedProvenance: validateJsonValue(result.observedProvenance, `evaluation report.dimensions[${index}].observedProvenance`),
      reason: requireString(result.reason, `evaluation report.dimensions[${index}].reason`),
    };
  });
  if (new Set(results.map((result) => result.dimension)).size !== multimodalDimensionOrder.length) {
    throw validationError('evaluation report.dimensions contains duplicate or missing dimensions');
  }
  return results;
}

function validateSummary(input: unknown, dimensions: MultimodalDimensionResult[]): MultimodalEvaluationSummary {
  const summary = requireRecord(input, 'evaluation report.summary');
  assertAllowedKeys(summary, ['totalDimensions', 'counts'], 'evaluation report.summary');
  if (summary.totalDimensions !== multimodalDimensionOrder.length) {
    throw validationError('evaluation report.summary.totalDimensions is invalid');
  }
  const countsRecord = requireRecord(summary.counts, 'evaluation report.summary.counts');
  assertAllowedKeys(countsRecord, multimodalDimensionOutcomes, 'evaluation report.summary.counts');
  const expectedCounts = Object.fromEntries(multimodalDimensionOutcomes.map((outcome) => [outcome, 0])) as Record<MultimodalDimensionOutcome, number>;
  for (const dimension of dimensions) expectedCounts[dimension.outcome] += 1;
  for (const outcome of multimodalDimensionOutcomes) {
    if (countsRecord[outcome] !== expectedCounts[outcome]) {
      throw validationError(`evaluation report.summary.counts.${outcome} is inconsistent`);
    }
  }
  return { totalDimensions: multimodalDimensionOrder.length, counts: expectedCounts };
}

function validateCandidateVisualAdditions(input: unknown): MultimodalCandidateVisualAddition[] {
  if (!Array.isArray(input) || input.length > multimodalDimensionOrder.length) {
    throw validationError('evaluation report.candidateVisualAdditions must be a bounded array');
  }
  return input.map((entry, index) => {
    const candidate = requireRecord(entry, `evaluation report.candidateVisualAdditions[${index}]`);
    assertAllowedKeys(candidate, ['dimension', 'value', 'provenance', 'reason'], `evaluation report.candidateVisualAdditions[${index}]`);
    return {
      dimension: requireOneOf(candidate.dimension, multimodalDimensionOrder, `evaluation report.candidateVisualAdditions[${index}].dimension`),
      value: validateJsonValue(candidate.value, `evaluation report.candidateVisualAdditions[${index}].value`),
      provenance: validateJsonValue(candidate.provenance, `evaluation report.candidateVisualAdditions[${index}].provenance`),
      reason: requireString(candidate.reason, `evaluation report.candidateVisualAdditions[${index}].reason`),
    };
  });
}

function validateReportInputProvenance(input: unknown): MultimodalDesignUnderstandingEvaluationReport['inputProvenance'] {
  const provenance = requireRecord(input, 'evaluation report.inputProvenance');
  assertAllowedKeys(provenance, ['truth', 'observation'], 'evaluation report.inputProvenance');
  return {
    truth: validateTruthProvenance(provenance.truth),
    observation: provenance.observation === null ? null : validateNormalizedProvenance(provenance.observation),
  };
}

function validateJsonValue(input: unknown, path: string): JsonValue {
  if (input === null || typeof input === 'string' || typeof input === 'boolean') return input;
  if (typeof input === 'number' && Number.isFinite(input)) return input;
  if (Array.isArray(input)) {
    if (input.length > maximumArrayLength) throw validationError(`${path} exceeds the bounded array limit`);
    return input.map((entry, index) => validateJsonValue(entry, `${path}[${index}]`));
  }
  if (isRecord(input)) {
    const result: Record<string, JsonValue> = {};
    for (const key of Object.keys(input).sort()) result[key] = validateJsonValue(input[key], `${path}.${key}`);
    return result;
  }
  throw validationError(`${path} must be JSON-compatible`);
}

function validateDimensionArray(input: unknown, path: string): MultimodalDimension[] {
  if (!Array.isArray(input)) throw validationError(`${path} must be an array`);
  return orderedDimensions(input.map((entry, index) => requireOneOf(entry, multimodalDimensionOrder, `${path}[${index}]`)));
}

function validateStringArray(input: unknown, path: string, sort: boolean): string[] {
  if (!Array.isArray(input)) throw validationError(`${path} must be an array`);
  if (input.length > maximumArrayLength) throw validationError(`${path} exceeds the bounded array limit`);
  const values = input.map((entry, index) => requireString(entry, `${path}[${index}]`));
  return sort ? sortedUnique(values) : deduplicatePreservingOrder(values);
}

function validateWorkspaceRelativePath(input: unknown, path: string): string {
  const value = requireString(input, path);
  if (value.startsWith('/') || /^[A-Za-z]:[\\/]/.test(value)) throw validationError(`${path} must be workspace-relative`);
  if (value.includes('\\')) throw validationError(`${path} must use normalized forward slashes`);
  const segments = value.split('/');
  if (segments.some((segment) => segment === '' || segment === '.' || segment === '..')) {
    throw validationError(`${path} must be a normalized workspace-relative path`);
  }
  return value;
}

function validateSha256(input: unknown, path: string): string {
  const value = requireString(input, path).toLowerCase();
  if (!sha256Pattern.test(value)) throw validationError(`${path} must be a SHA-256 hex digest`);
  return value;
}

function validateRectSize(input: unknown, path: string): RectSize {
  const value = requireRecord(input, path);
  assertAllowedKeys(value, ['width', 'height'], path);
  return {
    width: requirePositiveNumber(value.width, `${path}.width`),
    height: requirePositiveNumber(value.height, `${path}.height`),
  };
}

function validateRect(input: unknown, path: string): Rect {
  const value = requireRecord(input, path);
  assertAllowedKeys(value, ['x', 'y', 'width', 'height'], path);
  return {
    x: requireFiniteNumber(value.x, `${path}.x`),
    y: requireFiniteNumber(value.y, `${path}.y`),
    width: requirePositiveNumber(value.width, `${path}.width`),
    height: requirePositiveNumber(value.height, `${path}.height`),
  };
}

function optionalNestedLayoutIntent(input: unknown): string | null {
  if (input === undefined) return null;
  const layout = requireRecord(input, 'structure observation input.layout');
  return optionalString(layout.intent, 'structure observation input.layout.intent') ?? null;
}

function provenanceSectionId(input: unknown): string | null {
  if (!isRecord(input)) return null;
  return optionalString(input.sourceNodeId, 'structure observation.provenance.sourceNodeId') ?? null;
}

function orderedDimensions(values: MultimodalDimension[]): MultimodalDimension[] {
  const included = new Set(values);
  return multimodalDimensionOrder.filter((dimension) => included.has(dimension));
}

function sortedUnique(values: string[]): string[] {
  return [...new Set(values)].sort((left, right) => left.localeCompare(right));
}

function deduplicatePreservingOrder(values: string[]): string[] {
  return [...new Set(values)];
}

function jsonValuesEqual(left: JsonValue, right: JsonValue): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function rejectProviderSpecificKeys(input: unknown, path: string): void {
  if (Array.isArray(input)) {
    input.forEach((entry, index) => rejectProviderSpecificKeys(entry, `${path}[${index}]`));
    return;
  }
  if (!isRecord(input)) return;
  for (const [key, value] of Object.entries(input)) {
    if (providerSpecificKeyPattern.test(key)) {
      throw validationError(`provider-specific field ${path}.${key} is not allowed`);
    }
    rejectProviderSpecificKeys(value, `${path}.${key}`);
  }
}

function assertAllowedKeys(record: Record<string, unknown>, allowed: readonly string[], path: string): void {
  const allowedKeys = new Set(allowed);
  for (const key of Object.keys(record)) {
    if (!allowedKeys.has(key)) throw validationError(`${path}.${key} is not allowed`);
  }
}

function requireRecord(input: unknown, path: string): Record<string, unknown> {
  if (!isRecord(input)) throw validationError(`${path} must be an object`);
  return input;
}

function isRecord(input: unknown): input is Record<string, unknown> {
  return Boolean(input) && typeof input === 'object' && !Array.isArray(input);
}

function requireString(input: unknown, path: string): string {
  if (typeof input !== 'string' || input.length === 0 || input.length > maximumStringLength) {
    throw validationError(`${path} must be a non-empty bounded string`);
  }
  return input;
}

function optionalString(input: unknown, path: string): string | undefined {
  if (input === undefined) return undefined;
  return requireString(input, path);
}

function requireFiniteNumber(input: unknown, path: string): number {
  if (typeof input !== 'number' || !Number.isFinite(input)) throw validationError(`${path} must be a finite number`);
  return input;
}

function requirePositiveNumber(input: unknown, path: string): number {
  const value = requireFiniteNumber(input, path);
  if (value <= 0) throw validationError(`${path} must be positive`);
  return value;
}

function requireLiteral<T extends string>(input: unknown, literal: T, path: string): T {
  if (input !== literal) throw validationError(`${path} must equal ${literal}`);
  return literal;
}

function requireOneOf<T extends string>(input: unknown, values: readonly T[], path: string): T {
  if (typeof input !== 'string' || !values.includes(input as T)) {
    throw validationError(`${path} must be one of: ${values.join(', ')}`);
  }
  return input as T;
}

function validationError(message: string): MultimodalDesignUnderstandingValidationError {
  return new MultimodalDesignUnderstandingValidationError(message);
}
