import {
  evaluateExperiment01VisualRefinementArtifacts,
  type EvaluateExperiment01VisualRefinementArtifactsInput,
} from './visual-refinement-experiment.ts';
import {
  ownerPackageForVisualRefinementPhase,
  recommendVisualRefinementNextStep,
} from './visual-refinement-ownership.ts';
import type {
  VisualRefinementArtifactReferences,
  VisualRefinementDecision,
  VisualRefinementPhase,
} from './visual-refinement-loop.ts';

export const VISUAL_REFINEMENT_DAILY_HANDOFF_SCHEMA_VERSION = 'delivery-runner.visual-refinement-daily-handoff.v0' as const;

export interface RunExperiment01VisualRefinementDailyRunnerInput
  extends Omit<EvaluateExperiment01VisualRefinementArtifactsInput, 'outputPath'> {
  evaluationOutputPath: string;
}

export interface Experiment01VisualRefinementDailyHandoff {
  schemaVersion: typeof VISUAL_REFINEMENT_DAILY_HANDOFF_SCHEMA_VERSION;
  evaluationPath: string;
  ownerPhase: VisualRefinementPhase;
  ownerPackage: string;
  decision: VisualRefinementDecision;
  evidencePaths: VisualRefinementArtifactReferences;
  recommendedNextStep: string;
  currentMismatchRatio?: number;
  ledgerPath?: string;
}

export async function runExperiment01VisualRefinementDailyRunner(
  input: RunExperiment01VisualRefinementDailyRunnerInput
): Promise<Experiment01VisualRefinementDailyHandoff> {
  const result = await evaluateExperiment01VisualRefinementArtifacts({
    ...input,
    outputPath: input.evaluationOutputPath,
  });
  const ownerPhase = result.evaluation.gateEvaluation.ownerPhase;
  const ownerPackage = ownerPackageForVisualRefinementPhase(ownerPhase);
  const decision = result.evaluation.gateEvaluation.decision;

  return {
    schemaVersion: VISUAL_REFINEMENT_DAILY_HANDOFF_SCHEMA_VERSION,
    evaluationPath: result.path ?? input.evaluationOutputPath,
    ownerPhase,
    ownerPackage,
    decision,
    evidencePaths: result.evaluation.contract.artifacts,
    recommendedNextStep: recommendVisualRefinementNextStep({ ownerPhase, ownerPackage, decision }),
    currentMismatchRatio: result.evaluation.contract.state.currentMismatchRatio,
    ledgerPath: result.ledger?.path,
  };
}
