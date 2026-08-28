import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import {
  createVisualRefinementLoopContract,
  evaluateVisualRefinementPhaseGate,
  projectVisualRefinementEvidence,
  type EvaluateVisualRefinementPhaseGateInput,
  type VisualRefinementArtifactReferences,
  type VisualRefinementDeliveryReportLike,
  type VisualRefinementGateSet,
  type VisualRefinementDecision,
  type VisualRefinementLoopContractV0,
  type VisualRefinementPhase,
  type VisualRefinementPhaseGateEvaluation,
} from './visual-refinement-loop.ts';
import {
  writeVisualRefinementIterationLedgerEntry,
  type VisualRefinementLedgerTestRun,
  type VisualRefinementNegativeProbeEvidence,
  type WriteVisualRefinementIterationLedgerEntryResult,
} from './visual-refinement-ledger.ts';
import { ownerPackageForVisualRefinementPhase } from './visual-refinement-ownership.ts';
import type { WorkflowEvidenceIdentity } from './workflow-run-identity.ts';

export interface Experiment01VisualRefinementDeliveryReportLike extends VisualRefinementDeliveryReportLike {
  evidenceIdentity?: WorkflowEvidenceIdentity;
  generatedAt: string;
  requirementId: string;
  changeId: string;
  sourceArtifact: VisualRefinementDeliveryReportLike['sourceArtifact'] & {
    sourceId: string;
  };
  designIr: VisualRefinementDeliveryReportLike['designIr'] & {
    path?: string;
  };
  generatedProject: VisualRefinementDeliveryReportLike['generatedProject'] & {
    path?: string;
  };
  environmentReport?: {
    path?: string;
  };
}

export interface CreateExperiment01VisualRefinementLoopEvaluationInput {
  deliveryReport: Experiment01VisualRefinementDeliveryReportLike;
  artifacts: VisualRefinementArtifactReferences;
  viewport?: {
    width: number;
    height: number;
  };
  phase?: VisualRefinementPhase;
  iteration?: number;
  maxIterations?: number;
  previousMismatchRatio?: number;
  gates?: Partial<VisualRefinementGateSet>;
  evidenceGeneratedAt?: string;
  lastOutputAffectingChangeAt?: string;
  sourceWarnings?: string[];
  providerExportFailures?: string[];
  runtimeWarnings?: string[];
}

export interface Experiment01VisualRefinementLoopEvaluation {
  schemaVersion: 'delivery-runner.experiment-01-visual-refinement-evaluation.v0';
  evidenceIdentity?: WorkflowEvidenceIdentity;
  contract: VisualRefinementLoopContractV0;
  gateEvaluation: VisualRefinementPhaseGateEvaluation;
}

export interface WriteExperiment01VisualRefinementLoopEvaluationInput
  extends CreateExperiment01VisualRefinementLoopEvaluationInput {
  outputPath: string;
}

export interface WriteExperiment01VisualRefinementLoopEvaluationResult {
  path: string;
  evaluation: Experiment01VisualRefinementLoopEvaluation;
}

export interface EvaluateExperiment01VisualRefinementArtifactsInput {
  deliveryReportPath: string;
  outputPath?: string;
  phase?: VisualRefinementPhase;
  iteration?: number;
  maxIterations?: number;
  previousMismatchRatio?: number;
  gates?: Partial<VisualRefinementGateSet>;
  evidenceGeneratedAt?: string;
  lastOutputAffectingChangeAt?: string;
  ledger?: {
    artifactRoot: string;
    timestamp?: string;
    previousMismatchRatio?: number | null;
    dominantVisualGap?: string;
    ownerPackage?: string;
    filesChanged?: string[];
    testsRun?: VisualRefinementLedgerTestRun[];
    negativeProbe?: VisualRefinementNegativeProbeEvidence;
  };
}

export interface EvaluateExperiment01VisualRefinementArtifactsResult {
  path?: string;
  evaluation: Experiment01VisualRefinementLoopEvaluation;
  ledger?: WriteVisualRefinementIterationLedgerEntryResult;
}

export interface CreateExperiment01VisualRefinementWorkflowOutputInput {
  status: 'passed' | 'blocked';
  readyForReview: boolean;
  blockers: string[];
  paths: Record<string, string | null | undefined>;
  visualRefinementLoopEvaluation: {
    path: string;
    evaluation: Experiment01VisualRefinementLoopEvaluation;
  };
}

export interface Experiment01VisualRefinementWorkflowOutput {
  status: 'passed' | 'blocked';
  readyForReview: boolean;
  blockers: string[];
  paths: Record<string, string | null | undefined> & {
    visualRefinementLoopEvaluation: string;
  };
  visualRefinementLoop: {
    evaluationPath: string;
    ownerPhase: VisualRefinementPhase;
    decision: VisualRefinementDecision;
    currentMismatchRatio?: number;
  };
}

const EXPERIMENT_01_DEFAULT_GATES: VisualRefinementGateSet = {
  maxMismatchRatio: 0.01,
  requireRealTokenForAcceptance: true,
  requireHumanReviewForWideViewport: true,
  forbidFullPageScreenshotSubstitution: true,
  forbidHandEditedGeneratedBusinessCode: true,
};

export function createExperiment01VisualRefinementLoopEvaluation(
  input: CreateExperiment01VisualRefinementLoopEvaluationInput
): Experiment01VisualRefinementLoopEvaluation {
  const phase = input.phase ?? 'polish-stop';
  const gates = {
    ...EXPERIMENT_01_DEFAULT_GATES,
    ...input.gates,
  };
  const evidence = projectVisualRefinementEvidence({
    deliveryReport: input.deliveryReport,
    viewport: input.viewport,
    sourceWarnings: input.sourceWarnings,
    providerExportFailures: input.providerExportFailures,
    runtimeWarnings: input.runtimeWarnings,
  });
  const gateInput: EvaluateVisualRefinementPhaseGateInput = {
    phase,
    artifacts: input.artifacts,
    evidence,
    gates,
    previousMismatchRatio: input.previousMismatchRatio,
    currentMismatchRatio: evidence.visual?.mismatchRatio ?? undefined,
    evidenceGeneratedAt: input.evidenceGeneratedAt ?? input.deliveryReport.generatedAt,
    lastOutputAffectingChangeAt: input.lastOutputAffectingChangeAt,
  };
  const gateEvaluation = evaluateVisualRefinementPhaseGate(gateInput);

  return {
    schemaVersion: 'delivery-runner.experiment-01-visual-refinement-evaluation.v0',
    ...(input.deliveryReport.evidenceIdentity
      ? { evidenceIdentity: { ...input.deliveryReport.evidenceIdentity } }
      : {}),
    contract: createVisualRefinementLoopContract({
      target: {
        requirementId: input.deliveryReport.requirementId,
        changeId: input.deliveryReport.changeId,
        sourceId: input.deliveryReport.sourceArtifact.sourceId,
      },
      state: {
        phase,
        iteration: input.iteration ?? 1,
        maxIterations: input.maxIterations ?? 20,
        previousMismatchRatio: input.previousMismatchRatio,
        currentMismatchRatio: evidence.visual?.mismatchRatio ?? undefined,
        noImprovementCount: 0,
      },
      artifacts: input.artifacts,
      evidence,
      gates,
      decision: gateEvaluation.decision,
    }),
    gateEvaluation,
  };
}

export async function writeExperiment01VisualRefinementLoopEvaluation(
  input: WriteExperiment01VisualRefinementLoopEvaluationInput
): Promise<WriteExperiment01VisualRefinementLoopEvaluationResult> {
  const evaluation = createExperiment01VisualRefinementLoopEvaluation(input);

  await mkdir(path.dirname(input.outputPath), { recursive: true });
  await writeFile(input.outputPath, `${JSON.stringify(evaluation, null, 2)}\n`, 'utf8');

  return {
    path: input.outputPath,
    evaluation,
  };
}

export async function evaluateExperiment01VisualRefinementArtifacts(
  input: EvaluateExperiment01VisualRefinementArtifactsInput
): Promise<EvaluateExperiment01VisualRefinementArtifactsResult> {
  const deliveryReport = await readJsonFile<Experiment01VisualRefinementDeliveryReportLike>(input.deliveryReportPath);
  const sourceMetadata = await readOptionalJsonFile<Experiment01SourceMetadataLike>(deliveryReport.sourceArtifact.metadataPath);
  const designIr = await readOptionalDesignIr(deliveryReport);
  const evaluation = createExperiment01VisualRefinementLoopEvaluation({
    deliveryReport,
    artifacts: createArtifactReferencesFromDeliveryReport(deliveryReport, input.deliveryReportPath),
    viewport: extractViewport(designIr),
    phase: input.phase,
    iteration: input.iteration,
    maxIterations: input.maxIterations,
    previousMismatchRatio: input.previousMismatchRatio ?? input.ledger?.previousMismatchRatio ?? undefined,
    gates: input.gates,
    evidenceGeneratedAt: input.evidenceGeneratedAt,
    lastOutputAffectingChangeAt: input.lastOutputAffectingChangeAt,
    sourceWarnings: sourceMetadata?.warnings,
    providerExportFailures: extractProviderExportFailures(sourceMetadata),
  });

  const ledger = input.ledger
    ? await writeVisualRefinementIterationLedgerEntry({
        artifactRoot: input.ledger.artifactRoot,
        entry: {
          target: evaluation.contract.target,
          phase: evaluation.gateEvaluation.ownerPhase,
          iteration: evaluation.contract.state.iteration,
          timestamp: input.ledger.timestamp ?? new Date().toISOString(),
          source: {
            sourceMode: evaluation.contract.evidence.source?.sourceMode ?? 'unknown',
            sourceArtifactHash: evaluation.contract.evidence.source?.sourceArtifactHash,
            baselineHash: evaluation.contract.evidence.source?.baselineHash,
          },
          mismatch: {
            before: input.ledger.previousMismatchRatio,
            after: evaluation.contract.state.currentMismatchRatio,
          },
          dominantVisualGap: input.ledger.dominantVisualGap ?? dominantVisualGapFromEvaluation(evaluation),
          ownerPackage: input.ledger.ownerPackage ?? ownerPackageForVisualRefinementPhase(evaluation.gateEvaluation.ownerPhase),
          filesChanged: input.ledger.filesChanged ?? [],
          testsRun: input.ledger.testsRun ?? [],
          decision: evaluation.gateEvaluation.decision,
          evidencePaths: evaluation.contract.artifacts,
          negativeProbe: input.ledger.negativeProbe,
        },
      })
    : undefined;

  if (!input.outputPath) {
    return { evaluation, ledger };
  }

  await mkdir(path.dirname(input.outputPath), { recursive: true });
  await writeFile(input.outputPath, `${JSON.stringify(evaluation, null, 2)}\n`, 'utf8');

  return {
    path: input.outputPath,
    evaluation,
    ledger,
  };
}

export function createExperiment01VisualRefinementWorkflowOutput(
  input: CreateExperiment01VisualRefinementWorkflowOutputInput
): Experiment01VisualRefinementWorkflowOutput {
  return {
    status: input.status,
    readyForReview: input.readyForReview,
    blockers: input.blockers,
    paths: {
      ...input.paths,
      visualRefinementLoopEvaluation: input.visualRefinementLoopEvaluation.path,
    },
    visualRefinementLoop: {
      evaluationPath: input.visualRefinementLoopEvaluation.path,
      ownerPhase: input.visualRefinementLoopEvaluation.evaluation.gateEvaluation.ownerPhase,
      decision: input.visualRefinementLoopEvaluation.evaluation.gateEvaluation.decision,
      currentMismatchRatio: input.visualRefinementLoopEvaluation.evaluation.contract.state.currentMismatchRatio,
    },
  };
}

interface Experiment01SourceMetadataLike {
  warnings?: string[];
  artifacts?: {
    nodeAssets?: Array<{
      status?: string;
      nodeId?: string;
    }>;
  };
}

interface Experiment01DesignIrLike {
  page?: {
    width?: number;
    height?: number;
  };
}

interface Experiment01ArtifactPathCarrier {
  path?: string;
}

function createArtifactReferencesFromDeliveryReport(
  deliveryReport: Experiment01VisualRefinementDeliveryReportLike,
  deliveryReportPath: string
): VisualRefinementArtifactReferences {
  const visualReview = deliveryReport.visualReview;

  return {
    sourceMetadataPath: deliveryReport.sourceArtifact.metadataPath,
    designIrPath: pathFrom(deliveryReport.designIr),
    generatedProjectPath: pathFrom(deliveryReport.generatedProject),
    environmentReportPath: pathFrom(deliveryReport.environmentReport),
    screenshotPath: visualReview.screenshotPath ?? undefined,
    diffPath: visualReview.diffPath ?? undefined,
    verificationReportPath: inferVerificationReportPath(deliveryReportPath),
    deliveryReportPath,
    deployDryRunPath: deliveryReport.deploymentHandoff.path,
  };
}

async function readOptionalDesignIr(
  deliveryReport: Experiment01VisualRefinementDeliveryReportLike
): Promise<Experiment01DesignIrLike | undefined> {
  const designIrPath = pathFrom(deliveryReport.designIr);

  return designIrPath ? readOptionalJsonFile<Experiment01DesignIrLike>(designIrPath) : undefined;
}

function extractViewport(designIr: Experiment01DesignIrLike | undefined): { width: number; height: number } | undefined {
  if (typeof designIr?.page?.width !== 'number' || typeof designIr.page.height !== 'number') {
    return undefined;
  }

  return {
    width: designIr.page.width,
    height: designIr.page.height,
  };
}

function extractProviderExportFailures(sourceMetadata: Experiment01SourceMetadataLike | undefined): string[] | undefined {
  const failedNodeIds = sourceMetadata?.artifacts?.nodeAssets
    ?.filter((asset) => asset.status === 'failed' && typeof asset.nodeId === 'string')
    .map((asset) => asset.nodeId as string);

  return failedNodeIds && failedNodeIds.length > 0 ? failedNodeIds : undefined;
}

function inferVerificationReportPath(deliveryReportPath: string): string {
  return path.join(path.dirname(deliveryReportPath), 'verification-report.json');
}

function dominantVisualGapFromEvaluation(evaluation: Experiment01VisualRefinementLoopEvaluation): string {
  return (
    evaluation.contract.evidence.visual?.blockers[0]
    ?? evaluation.contract.evidence.visual?.knownDifferences[0]
    ?? evaluation.gateEvaluation.decision.reason
  );
}

function pathFrom(value: Experiment01ArtifactPathCarrier | undefined): string | undefined {
  return typeof value?.path === 'string' && value.path.length > 0 ? value.path : undefined;
}

async function readJsonFile<T>(inputPath: string): Promise<T> {
  return JSON.parse(await readFile(inputPath, 'utf8')) as T;
}

async function readOptionalJsonFile<T>(inputPath: string): Promise<T | undefined> {
  try {
    return await readJsonFile<T>(inputPath);
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return undefined;
    }

    throw error;
  }
}
