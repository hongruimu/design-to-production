export const VISUAL_REFINEMENT_LOOP_SCHEMA_VERSION = 'delivery-runner.visual-refinement-loop.v0' as const;

export const VISUAL_REFINEMENT_PHASES = [
  'workflow-readiness',
  'source-completeness',
  'structure-coverage',
  'asset-coverage',
  'layout-geometry',
  'text-typography',
  'runtime-viewport',
  'polish-stop',
] as const;

export const VISUAL_REFINEMENT_DECISION_ACTIONS = [
  'continue-same-phase',
  'advance-phase',
  'rollback-change',
  'request-human-review',
  'open-new-change',
  'stop-and-archive',
] as const;

const VISUAL_REFINEMENT_PHASE_ORDER: readonly VisualRefinementPhase[] = VISUAL_REFINEMENT_PHASES;

export type VisualRefinementPhase = (typeof VISUAL_REFINEMENT_PHASES)[number];

export type VisualRefinementDecisionAction = (typeof VISUAL_REFINEMENT_DECISION_ACTIONS)[number];

export interface VisualRefinementTarget {
  requirementId: string;
  changeId: string;
  sourceId: string;
}

export interface VisualRefinementLoopState {
  phase: VisualRefinementPhase;
  iteration: number;
  maxIterations: number;
  previousMismatchRatio?: number;
  currentMismatchRatio?: number;
  noImprovementCount: number;
}

export interface VisualRefinementArtifactReferences {
  sourceMetadataPath?: string;
  designIrPath?: string;
  generatedProjectPath?: string;
  environmentReportPath?: string;
  screenshotPath?: string;
  diffPath?: string;
  verificationReportPath?: string;
  deliveryReportPath?: string;
  deployDryRunPath?: string;
}

export interface VisualRefinementSourceEvidence {
  sourceMode: string;
  sourceMetadataPath?: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
  capturedAt?: string;
  warnings: string[];
  providerExportFailures: string[];
}

export interface VisualRefinementStructureEvidence {
  discoveredSections: number;
  classifiedSections: number;
  ambiguousSections: number;
  sourceBackedSectionNodeIds: string[];
  generatedSections: number;
}

export interface VisualRefinementTextEvidence {
  total: number;
  mapped: number;
  unmapped: number;
  unmappedNodeIds: string[];
}

export interface VisualRefinementAssetEvidence {
  candidates: number;
  referenced: number;
  exported: number;
  failed: number;
  deferred: number;
  generatedAssets: number;
  brokenAssetRequests: number;
}

export interface VisualRefinementRuntimeEvidence {
  buildStatus: string;
  browserStatus: string;
  screenshotStatus: string;
  previewUrl: string;
  viewport?: {
    width: number;
    height: number;
  };
  warnings: string[];
}

export interface VisualRefinementVisualEvidence {
  status: string;
  baselinePath?: string | null;
  screenshotPath?: string | null;
  diffPath?: string | null;
  mismatchPixels?: number | null;
  mismatchRatio?: number | null;
  maxMismatchRatio: number;
  reviewGate: boolean;
  knownDifferences: string[];
  manualFollowUps: string[];
  blockers: string[];
}

export interface VisualRefinementHandoffEvidence {
  deployDryRunPath?: string;
  provider: string;
  mode: string;
  artifactPath: string;
  expectedUrl: string;
}

export interface VisualRefinementEvidence {
  source?: VisualRefinementSourceEvidence;
  structure?: VisualRefinementStructureEvidence;
  text?: VisualRefinementTextEvidence;
  assets?: VisualRefinementAssetEvidence;
  runtime?: VisualRefinementRuntimeEvidence;
  visual?: VisualRefinementVisualEvidence;
  handoff?: VisualRefinementHandoffEvidence;
}

export interface VisualRefinementDeliveryReportLike {
  sourceArtifact: {
    sourceKind: string;
    sourceMode?: string;
    metadataPath: string;
    sha256: string;
    baselineSha256?: string;
    capturedAt: string;
  };
  designIr: {
    sectionCount?: number;
    coverage?: {
      sections?: {
        discovered?: number;
        classified?: number;
        ambiguous?: number;
        sourceBackedNodeIds?: string[];
      };
      text?: {
        total?: number;
        mapped?: number;
        unmapped?: number;
        unmappedNodeIds?: string[];
      };
      assets?: {
        candidates?: number;
        referenced?: number;
        exported?: number;
        failed?: number;
        deferred?: number;
      };
    };
  };
  generatedProject: {
    generatedSectionCount?: number;
    assetCount?: number;
    brokenAssetRequestCount?: number;
  };
  buildEvidence: {
    status: string;
  };
  browserEvidence: {
    status: string;
    url: string;
    screenshotStatus: string;
  };
  visualReview: VisualRefinementVisualEvidence;
  deploymentHandoff: {
    path: string;
    provider: string;
    mode: string;
    artifactPath: string;
    expectedUrl: string;
  };
}

export interface ProjectVisualRefinementEvidenceInput {
  deliveryReport: VisualRefinementDeliveryReportLike;
  viewport?: {
    width: number;
    height: number;
  };
  sourceWarnings?: string[];
  providerExportFailures?: string[];
  runtimeWarnings?: string[];
}

export function projectVisualRefinementEvidence(
  input: ProjectVisualRefinementEvidenceInput
): VisualRefinementEvidence {
  const { deliveryReport } = input;
  const coverage = deliveryReport.designIr.coverage;
  const discoveredSections = coverage?.sections?.discovered ?? deliveryReport.designIr.sectionCount ?? 0;
  const classifiedSections = coverage?.sections?.classified ?? deliveryReport.designIr.sectionCount ?? 0;
  const generatedSections = deliveryReport.generatedProject.generatedSectionCount ?? 0;

  return {
    source: {
      sourceMode: deliveryReport.sourceArtifact.sourceMode ?? deliveryReport.sourceArtifact.sourceKind,
      sourceMetadataPath: deliveryReport.sourceArtifact.metadataPath,
      sourceArtifactHash: deliveryReport.sourceArtifact.sha256,
      baselineHash: deliveryReport.sourceArtifact.baselineSha256,
      capturedAt: deliveryReport.sourceArtifact.capturedAt,
      warnings: input.sourceWarnings ?? [],
      providerExportFailures: input.providerExportFailures ?? [],
    },
    structure: {
      discoveredSections,
      classifiedSections,
      ambiguousSections: coverage?.sections?.ambiguous ?? Math.max(0, discoveredSections - classifiedSections),
      sourceBackedSectionNodeIds: coverage?.sections?.sourceBackedNodeIds ?? [],
      generatedSections,
    },
    text: {
      total: coverage?.text?.total ?? 0,
      mapped: coverage?.text?.mapped ?? 0,
      unmapped: coverage?.text?.unmapped ?? 0,
      unmappedNodeIds: coverage?.text?.unmappedNodeIds ?? [],
    },
    assets: {
      candidates: coverage?.assets?.candidates ?? 0,
      referenced: coverage?.assets?.referenced ?? 0,
      exported: coverage?.assets?.exported ?? 0,
      failed: coverage?.assets?.failed ?? 0,
      deferred: coverage?.assets?.deferred ?? 0,
      generatedAssets: deliveryReport.generatedProject.assetCount ?? 0,
      brokenAssetRequests: deliveryReport.generatedProject.brokenAssetRequestCount ?? 0,
    },
    runtime: {
      buildStatus: deliveryReport.buildEvidence.status,
      browserStatus: deliveryReport.browserEvidence.status,
      screenshotStatus: deliveryReport.browserEvidence.screenshotStatus,
      previewUrl: deliveryReport.browserEvidence.url,
      viewport: input.viewport,
      warnings: input.runtimeWarnings ?? [],
    },
    visual: {
      ...deliveryReport.visualReview,
    },
    handoff: {
      deployDryRunPath: deliveryReport.deploymentHandoff.path,
      provider: deliveryReport.deploymentHandoff.provider,
      mode: deliveryReport.deploymentHandoff.mode,
      artifactPath: deliveryReport.deploymentHandoff.artifactPath,
      expectedUrl: deliveryReport.deploymentHandoff.expectedUrl,
    },
  };
}

export interface VisualRefinementGateSet {
  maxMismatchRatio: number;
  requireRealTokenForAcceptance?: boolean;
  requireHumanReviewForWideViewport?: boolean;
  forbidFullPageScreenshotSubstitution?: boolean;
  forbidHandEditedGeneratedBusinessCode?: boolean;
}

export type VisualRefinementDecision =
  | {
      action: 'continue-same-phase';
      reason: string;
    }
  | {
      action: 'advance-phase';
      nextPhase: VisualRefinementPhase;
      reason: string;
    }
  | {
      action: 'rollback-change';
      reason: string;
    }
  | {
      action: 'request-human-review';
      question: string;
      reason?: string;
    }
  | {
      action: 'open-new-change';
      proposedScope: string;
      reason: string;
    }
  | {
      action: 'stop-and-archive';
      reason: string;
    };

export interface VisualRefinementLoopContractV0 {
  schemaVersion: typeof VISUAL_REFINEMENT_LOOP_SCHEMA_VERSION;
  target: VisualRefinementTarget;
  state: VisualRefinementLoopState;
  artifacts: VisualRefinementArtifactReferences;
  evidence: VisualRefinementEvidence;
  gates: VisualRefinementGateSet;
  decision?: VisualRefinementDecision;
}

export type VisualRefinementPhaseGateStatus =
  | 'can-advance'
  | 'blocked'
  | 'requires-rollback'
  | 'requires-human-review'
  | 'should-open-new-change'
  | 'ready-to-archive';

export interface EvaluateVisualRefinementPhaseGateInput {
  phase: VisualRefinementPhase;
  artifacts: VisualRefinementArtifactReferences;
  evidence: VisualRefinementEvidence;
  gates: VisualRefinementGateSet;
  evidenceGeneratedAt?: string;
  lastOutputAffectingChangeAt?: string;
  previousMismatchRatio?: number;
  currentMismatchRatio?: number;
  proposedNewChangeScope?: string;
}

export interface VisualRefinementPhaseGateEvaluation {
  phase: VisualRefinementPhase;
  ownerPhase: VisualRefinementPhase;
  status: VisualRefinementPhaseGateStatus;
  canAdvance: boolean;
  blockers: string[];
  decision: VisualRefinementDecision;
}

export type CreateVisualRefinementLoopContractInput = Omit<VisualRefinementLoopContractV0, 'schemaVersion'>;

export function createVisualRefinementLoopContract(
  input: CreateVisualRefinementLoopContractInput
): VisualRefinementLoopContractV0 {
  return {
    schemaVersion: VISUAL_REFINEMENT_LOOP_SCHEMA_VERSION,
    ...input,
  };
}

export function evaluateVisualRefinementPhaseGate(
  input: EvaluateVisualRefinementPhaseGateInput
): VisualRefinementPhaseGateEvaluation {
  const blocker = findFirstPhaseBlocker(input);

  if (blocker) {
    return {
      phase: input.phase,
      ownerPhase: blocker.ownerPhase,
      status: blocker.status,
      canAdvance: false,
      blockers: [blocker.reason],
      decision: blocker.decision,
    };
  }

  if (input.phase === 'polish-stop') {
    return {
      phase: input.phase,
      ownerPhase: 'polish-stop',
      status: 'ready-to-archive',
      canAdvance: true,
      blockers: [],
      decision: {
        action: 'stop-and-archive',
        reason: 'Visual refinement evidence satisfies polish-stop acceptance gates.',
      },
    };
  }

  return {
    phase: input.phase,
    ownerPhase: input.phase,
    status: 'can-advance',
    canAdvance: true,
    blockers: [],
    decision: {
      action: 'advance-phase',
      nextPhase: nextVisualRefinementPhase(input.phase),
      reason: `${formatPhaseName(input.phase)} evidence satisfies its gate.`,
    },
  };
}

interface PhaseBlocker {
  ownerPhase: VisualRefinementPhase;
  status: VisualRefinementPhaseGateStatus;
  reason: string;
  decision: VisualRefinementDecision;
}

function findFirstPhaseBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  return workflowReadinessBlocker(input)
    ?? sourceCompletenessBlocker(input)
    ?? structureCoverageBlocker(input)
    ?? assetCoverageBlocker(input)
    ?? textTypographyBlocker(input)
    ?? runtimeViewportBlocker(input)
    ?? rollbackBlocker(input)
    ?? visualReviewBlocker(input)
    ?? staleFinalEvidenceBlocker(input)
    ?? openNewChangeBlocker(input);
}

function workflowReadinessBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  if (!input.artifacts.deliveryReportPath) {
    return continueBlocker('workflow-readiness', 'Missing delivery report artifact path.');
  }

  if (!input.artifacts.verificationReportPath) {
    return continueBlocker('workflow-readiness', 'Missing verification report artifact path.');
  }

  return null;
}

function sourceCompletenessBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  const source = input.evidence.source;

  if (!source?.sourceMetadataPath || !source.sourceArtifactHash || !source.baselineHash) {
    return continueBlocker('source-completeness', 'Source metadata, node-tree hash, and baseline hash are required.');
  }

  if (input.gates.requireRealTokenForAcceptance && source.sourceMode !== 'figma-api') {
    return continueBlocker('source-completeness', 'Figma API-backed source evidence is required for acceptance.');
  }

  if (source.providerExportFailures.length > 0) {
    return continueBlocker('source-completeness', `Provider export evidence has ${source.providerExportFailures.length} failure(s).`);
  }

  return null;
}

function structureCoverageBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  const structure = input.evidence.structure;

  if (!structure) {
    return continueBlocker('structure-coverage', 'Structure coverage evidence is missing.');
  }

  if (structure.classifiedSections < structure.discoveredSections || structure.ambiguousSections > 0) {
    return continueBlocker(
      'structure-coverage',
      `Structure coverage is incomplete: ${structure.classifiedSections}/${structure.discoveredSections} sections classified; ${structure.ambiguousSections} ambiguous.`
    );
  }

  if (structure.generatedSections < structure.classifiedSections) {
    return continueBlocker(
      'structure-coverage',
      `Generated structure is incomplete: ${structure.generatedSections}/${structure.classifiedSections} classified sections generated.`
    );
  }

  return null;
}

function assetCoverageBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  const assets = input.evidence.assets;

  if (!assets) {
    return continueBlocker('asset-coverage', 'Asset coverage evidence is missing.');
  }

  if (assets.failed > 0 || assets.deferred > 0 || assets.brokenAssetRequests > 0) {
    return continueBlocker(
      'asset-coverage',
      `Asset coverage is incomplete: ${assets.failed} failed exports, ${assets.deferred} deferred assets, ${assets.brokenAssetRequests} broken generated asset requests.`
    );
  }

  return null;
}

function textTypographyBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  const text = input.evidence.text;

  if (!text) {
    return continueBlocker('text-typography', 'Text and typography evidence is missing.');
  }

  if (text.unmapped > 0 || text.unmappedNodeIds.length > 0) {
    const unmapped = Math.max(text.unmapped, text.unmappedNodeIds.length);

    return continueBlocker('text-typography', `Text and typography coverage is incomplete: ${unmapped} unmapped text node(s).`);
  }

  return null;
}

function runtimeViewportBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  const runtime = input.evidence.runtime;
  const visual = input.evidence.visual;

  if (!runtime) {
    return continueBlocker('runtime-viewport', 'Runtime evidence is missing.');
  }

  if (runtime.buildStatus !== 'passed') {
    return continueBlocker('runtime-viewport', `Build status is ${runtime.buildStatus}.`);
  }

  if (runtime.browserStatus !== 'passed') {
    return continueBlocker('runtime-viewport', `Browser render status is ${runtime.browserStatus}.`);
  }

  if (runtime.screenshotStatus !== 'captured') {
    return continueBlocker('runtime-viewport', `Screenshot status is ${runtime.screenshotStatus}.`);
  }

  if (!visual || visual.status === 'failed' || visual.status === 'not-run' || !visual.screenshotPath || !visual.baselinePath) {
    return continueBlocker('runtime-viewport', visual?.blockers[0] ?? 'Visual comparison evidence is missing or failed.');
  }

  if (
    input.gates.forbidFullPageScreenshotSubstitution
    && visual.baselinePath
    && visual.screenshotPath
    && visual.baselinePath === visual.screenshotPath
  ) {
    return continueBlocker('runtime-viewport', 'Generated screenshot must not be substituted with the Figma baseline image.');
  }

  if (visual.mismatchRatio !== null && visual.mismatchRatio !== undefined && visual.mismatchRatio > input.gates.maxMismatchRatio) {
    return continueBlocker(
      'layout-geometry',
      `Visual mismatch ratio ${formatRatio(visual.mismatchRatio)} exceeds threshold ${formatRatio(input.gates.maxMismatchRatio)}.`
    );
  }

  return null;
}

function rollbackBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  if (typeof input.previousMismatchRatio !== 'number' || typeof input.currentMismatchRatio !== 'number') {
    return null;
  }

  if (input.currentMismatchRatio <= input.previousMismatchRatio) {
    return null;
  }

  const reason = `Current mismatch ratio ${formatRatio(input.currentMismatchRatio)} is worse than previous ratio ${formatRatio(input.previousMismatchRatio)}.`;

  return {
    ownerPhase: input.phase,
    status: 'requires-rollback',
    reason,
    decision: {
      action: 'rollback-change',
      reason,
    },
  };
}

function visualReviewBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  const visual = input.evidence.visual;

  if (visual?.reviewGate) {
    return {
      ownerPhase: 'polish-stop',
      status: 'requires-human-review',
      reason: 'Visual review gate is active.',
      decision: {
        action: 'request-human-review',
        question: 'Visual evidence passed automation but review gate is still active.',
        reason: 'Visual review gate is active.',
      },
    };
  }

  return null;
}

function staleFinalEvidenceBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  if (!input.evidenceGeneratedAt || !input.lastOutputAffectingChangeAt) {
    return null;
  }

  if (Date.parse(input.evidenceGeneratedAt) < Date.parse(input.lastOutputAffectingChangeAt)) {
    return continueBlocker('polish-stop', 'Final acceptance evidence is stale after output-affecting changes.');
  }

  return null;
}

function openNewChangeBlocker(input: EvaluateVisualRefinementPhaseGateInput): PhaseBlocker | null {
  if (!input.proposedNewChangeScope) {
    return null;
  }

  return {
    ownerPhase: input.phase,
    status: 'should-open-new-change',
    reason: 'Remaining work changes the product goal or scope of this refinement loop.',
    decision: {
      action: 'open-new-change',
      proposedScope: input.proposedNewChangeScope,
      reason: 'Remaining work changes the product goal or scope of this refinement loop.',
    },
  };
}

function continueBlocker(ownerPhase: VisualRefinementPhase, reason: string): PhaseBlocker {
  return {
    ownerPhase,
    status: 'blocked',
    reason,
    decision: {
      action: 'continue-same-phase',
      reason,
    },
  };
}

function nextVisualRefinementPhase(phase: VisualRefinementPhase): VisualRefinementPhase {
  const phaseIndex = VISUAL_REFINEMENT_PHASE_ORDER.indexOf(phase);

  return VISUAL_REFINEMENT_PHASE_ORDER[Math.min(phaseIndex + 1, VISUAL_REFINEMENT_PHASE_ORDER.length - 1)];
}

function formatPhaseName(phase: VisualRefinementPhase): string {
  return phase.replaceAll('-', ' ');
}

function formatRatio(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
}
