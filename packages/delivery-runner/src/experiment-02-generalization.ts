import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import type { DeliveryReport, LocalDeliveryWorkflowInput } from './index.ts';
import type { ProjectGenerationProfileName } from '../../project-generator/src/index.ts';
import { evaluateExperiment02EvidenceIdentityConsistency } from './experiment-02-evidence-identity.ts';
import { ownerPackageForVisualRefinementPhase, recommendVisualRefinementNextStep } from './visual-refinement-ownership.ts';
import type { WorkflowEvidenceIdentity } from './workflow-run-identity.ts';
import {
  evaluateVisualRefinementPhaseGate,
  projectVisualRefinementEvidence,
  type VisualRefinementDecision,
  type VisualRefinementPhase,
} from './visual-refinement-loop.ts';

export const EXPERIMENT_02_GENERALIZATION_EVALUATION_SCHEMA_VERSION =
  'delivery-runner.experiment-02-generalization-evaluation.v0' as const;
export const EXPERIMENT_02_RESPONSIVE_REPORT_SCHEMA_VERSION =
  'delivery-runner.experiment-02-responsive-report.v0' as const;
export const EXPERIMENT_COMPARISON_SCHEMA_VERSION =
  'delivery-runner.experiment-comparison.v0' as const;
export const EXPERIMENT_02_FAILURE_TAXONOMY_SCHEMA_VERSION =
  'delivery-runner.experiment-02-failure-taxonomy.v0' as const;

export interface Experiment02Definition {
  schemaVersion: string;
  experimentId: string;
  requirementId: string;
  name: string;
  status: string;
  acceptanceIntent: string;
  source: {
    sourceId: string;
    sourceKind: 'figma-api' | string;
    sourceName: string;
    figmaUrl?: string | null;
    fileKey?: string | null;
    nodeId?: string | null;
    selectionStatus: string;
    finalAcceptanceBlockedUntilRealSource?: boolean;
    referenceImplementationPolicy?: string;
  };
  challengeFocus?: {
    primary?: string[];
    expectedReusableRegions?: string[];
    forbiddenGenerationInputs?: string[];
  };
  paths: {
    experimentRoot: string;
    artifactRoot: string;
    sourceRoot: string;
    generatedProjectRoot: string;
  };
  viewport: {
    width: number;
    height: number;
    status: string;
  };
  responsiveViewports?: Experiment02ResponsiveViewport[];
  acceptanceGates?: {
    requiresExperiment01BaselinePass?: boolean;
    requiresFigmaApiSourceForFinalAcceptance?: boolean;
    forbidFullPageScreenshotSubstitution?: boolean;
    forbidHandEditedGeneratedBusinessCode?: boolean;
    forbidReferenceImplementationAsGenerationInput?: boolean;
    requiresResponsiveEvidence?: boolean;
    firstRunMayFailIfEvidenceIsActionable?: boolean;
  };
}

export interface Experiment02ResponsiveViewport {
  id: string;
  width: number;
  height: number;
  role: 'primary-visual-baseline' | 'responsive-behavior';
}

export type Experiment02SourceMode = 'figma-api' | 'placeholder' | 'missing-token' | 'invalid-reference';

export interface Experiment02EvidencePaths {
  evaluationPath: string;
  artifactRoot: string;
  generatedProjectPath: string;
  sourceMetadataPath?: string;
  designIrPath?: string;
  environmentReportPath?: string;
  screenshotPath?: string;
  diffPath?: string;
  verificationReportPath?: string;
  deliveryReportPath?: string;
  deployDryRunPath?: string;
  responsiveReportPath?: string;
  comparisonPath?: string;
  failureTaxonomyPath?: string;
}

export interface Experiment02ResponsiveTarget extends Experiment02ResponsiveViewport {
  screenshotPath: string;
  deviceScaleFactor?: number;
}

export interface Experiment02ResponsivePlan {
  reportPath: string;
  targets: Experiment02ResponsiveTarget[];
}

export interface Experiment02ResponsiveObservation extends Experiment02ResponsiveTarget {
  renderStatus: 'captured' | 'failed';
  documentWidth: number | null;
  horizontalOverflow: boolean | null;
  error?: string;
}

export interface Experiment02ResponsiveReport {
  schemaVersion: typeof EXPERIMENT_02_RESPONSIVE_REPORT_SCHEMA_VERSION;
  generatedAt: string;
  evidenceIdentity?: WorkflowEvidenceIdentity;
  experimentId: string;
  status: 'passed' | 'blocked';
  targets: Experiment02ResponsiveObservation[];
  blockers: string[];
}

export interface CreateExperiment02ResponsiveReportInput {
  experimentId: string;
  generatedAt: string;
  evidenceIdentity?: WorkflowEvidenceIdentity;
  targets: Experiment02ResponsiveObservation[];
}

export interface CreateExperiment02ResponsivePlanOptions {
  definitionPath: string;
  repoRoot: string;
  artifactRoot?: string;
}

export interface Experiment02GeneralizationEvaluation {
  schemaVersion: typeof EXPERIMENT_02_GENERALIZATION_EVALUATION_SCHEMA_VERSION;
  generatedAt: string;
  evidenceIdentity?: WorkflowEvidenceIdentity;
  experimentId: string;
  requirementId: string;
  status: 'ready' | 'blocked';
  sourceName: string;
  sourceMode: Experiment02SourceMode;
  finalAcceptance: 'eligible' | 'blocked';
  ownerPhase: VisualRefinementPhase;
  ownerPackage: string;
  decision: VisualRefinementDecision;
  evidencePaths: Experiment02EvidencePaths;
  blockers: string[];
  knownDifferences: string[];
  maintainability?: Experiment02MaintainabilityEvidence;
  recommendedNextStep: string;
  mismatchRatio?: number;
}

export interface Experiment02MaintainabilityEvidence {
  fullPageScreenshotSubstitution: boolean;
  handEditedGeneratedBusinessCode: boolean;
  missingAssetPlaceholderCount: number;
  sourceArtifactsTraceable: boolean;
}

export interface ExperimentComparisonSummary {
  schemaVersion: typeof EXPERIMENT_COMPARISON_SCHEMA_VERSION;
  generatedAt: string;
  storage: {
    mode: 'file-based';
    requiresDatabase: false;
    requiresHostedDashboard: false;
  };
  experiments: ExperimentComparisonEntry[];
}

export interface ExperimentComparisonEntry {
  experimentId: string;
  role: 'baseline' | 'generalization-challenge';
  status: string;
  phase: VisualRefinementPhase;
  sourceMode: string;
  coverage: {
    sections: { discovered: number; classified: number; generated: number };
    text: { total: number; mapped: number; unmapped: number };
    assets: { candidates: number; referenced: number; exported: number; failed: number; deferred: number };
  };
  visual: {
    status: string;
    mismatchRatio: number | null;
    maxMismatchRatio: number;
  };
  ownerPackage: string;
  nextStep: string;
}

export type Experiment02FailureCategory =
  | 'workflow-readiness'
  | 'source-completeness'
  | 'structure-coverage'
  | 'asset-coverage'
  | 'layout-geometry'
  | 'text-typography'
  | 'runtime-viewport'
  | 'visual-polish'
  | 'maintainability-guardrail';

export interface Experiment02FailureTaxonomy {
  schemaVersion: typeof EXPERIMENT_02_FAILURE_TAXONOMY_SCHEMA_VERSION;
  generatedAt: string;
  experimentId: string;
  observedCategories: Array<{
    category: Experiment02FailureCategory;
    experimentId: string;
    ownerPhase: VisualRefinementPhase;
    ownerPackage: string;
    reasons: string[];
    evidencePaths: Experiment02EvidencePaths;
  }>;
}

interface Experiment01EvaluationLike {
  contract: {
    target: { changeId: string };
    state: { phase: VisualRefinementPhase };
    evidence: {
      source?: { sourceMode?: string };
      structure?: { discoveredSections?: number; classifiedSections?: number; generatedSections?: number };
      visual?: { status?: string; mismatchRatio?: number | null; maxMismatchRatio?: number };
    };
  };
  gateEvaluation: {
    ownerPhase: VisualRefinementPhase;
    status?: string;
    decision: VisualRefinementDecision;
  };
}

export interface CreateExperimentComparisonSummaryInput {
  generatedAt: string;
  experiment01Evaluation: Experiment01EvaluationLike;
  experiment01DeliveryReport: DeliveryReport;
  experiment02Evaluation: Experiment02GeneralizationEvaluation;
  experiment02DeliveryReport: DeliveryReport;
}

export interface WriteExperiment02GeneralizationSummariesInput {
  repoRoot: string;
  artifactRoot: string;
  generatedAt: string;
  evaluation: Experiment02GeneralizationEvaluation;
  deliveryReport: DeliveryReport;
}

export interface Experiment02GeneralizationPreflightInput {
  definitionPath: string;
  evaluationPath: string;
  repoRoot?: string;
  accessToken?: string;
  generatedAt?: string;
}

export interface CreateExperiment02GeneralizationWorkflowInputOptions {
  definitionPath: string;
  repoRoot: string;
  accessToken?: string;
  source?: Extract<LocalDeliveryWorkflowInput['source'], { mode: 'reuse' }>;
  artifactRoot?: string;
  generatedProjectRoot?: string;
  generatedAt?: string;
  previewUrl?: string;
  maxMismatchRatio?: number;
  projectGenerationProfile?: ProjectGenerationProfileName;
}

export interface WriteExperiment02PostRunEvaluationInput {
  definitionPath: string;
  evaluationPath: string;
  repoRoot: string;
  deliveryReport: DeliveryReport;
  responsiveReport?: Experiment02ResponsiveReport;
  maintainability?: Experiment02MaintainabilityEvidence;
  generatedAt?: string;
}

export async function runExperiment02GeneralizationPreflight(
  input: Experiment02GeneralizationPreflightInput
): Promise<Experiment02GeneralizationEvaluation> {
  const definition = await readExperiment02Definition(input.definitionPath);
  const repoRoot = input.repoRoot ?? path.dirname(input.definitionPath);
  const paths = createExperiment02EvidencePaths(definition, repoRoot, input.evaluationPath);
  const sourceIssues = collectExperiment02ExecutionIssues(definition);
  const acceptanceIssues = collectExperiment02AcceptanceIssues(definition);
  const generatedAt = input.generatedAt ?? new Date().toISOString();
  const hasToken = Boolean(input.accessToken?.trim());

  if (sourceIssues.length > 0) {
    return writeExperiment02GeneralizationEvaluation(input.evaluationPath, {
      schemaVersion: EXPERIMENT_02_GENERALIZATION_EVALUATION_SCHEMA_VERSION,
      generatedAt,
      experimentId: definition.experimentId,
      requirementId: definition.requirementId,
      status: 'blocked',
      sourceName: definition.source.sourceName,
      sourceMode: sourceIssues.some((issue) => issue.startsWith('Figma URL')) ? 'invalid-reference' : 'placeholder',
      finalAcceptance: 'blocked',
      ownerPhase: 'source-completeness',
      ownerPackage: ownerPackageForVisualRefinementPhase('source-completeness'),
      decision: {
        action: 'request-human-review',
        question: 'Provide the real Experiment 02 Figma source before running final acceptance.',
        reason: `Real Figma source is required: ${sourceIssues.join('; ')}.`,
      },
      evidencePaths: paths,
      blockers: sourceIssues,
      knownDifferences: ['Experiment 02 source is still a placeholder; no visual acceptance evidence exists yet.'],
      recommendedNextStep: 'Correct the Experiment 02 source registration before running token-backed delivery.',
    });
  }

  if (!hasToken) {
    const blocker = 'FIGMA_ACCESS_TOKEN is required for Experiment 02 figma-api acceptance evidence.';
    const decision: VisualRefinementDecision = {
      action: 'continue-same-phase',
      reason: blocker,
    };
    const ownerPhase: VisualRefinementPhase = 'source-completeness';
    const ownerPackage = ownerPackageForVisualRefinementPhase(ownerPhase);

    return writeExperiment02GeneralizationEvaluation(input.evaluationPath, {
      schemaVersion: EXPERIMENT_02_GENERALIZATION_EVALUATION_SCHEMA_VERSION,
      generatedAt,
      experimentId: definition.experimentId,
      requirementId: definition.requirementId,
      status: 'blocked',
      sourceName: definition.source.sourceName,
      sourceMode: 'missing-token',
      finalAcceptance: 'blocked',
      ownerPhase,
      ownerPackage,
      decision,
      evidencePaths: paths,
      blockers: [blocker, ...acceptanceIssues],
      knownDifferences: ['Experiment 02 source metadata is selected, but token-backed Figma API evidence has not been captured.'],
      recommendedNextStep: recommendVisualRefinementNextStep({ ownerPhase, ownerPackage, decision }),
    });
  }

  const decision: VisualRefinementDecision = {
    action: 'advance-phase',
    nextPhase: 'structure-coverage',
    reason: 'Experiment 02 has a selected Figma source and token-backed source ingest can run.',
  };

  return writeExperiment02GeneralizationEvaluation(input.evaluationPath, {
    schemaVersion: EXPERIMENT_02_GENERALIZATION_EVALUATION_SCHEMA_VERSION,
    generatedAt,
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    status: 'ready',
    sourceName: definition.source.sourceName,
    sourceMode: 'figma-api',
    finalAcceptance: acceptanceIssues.length === 0 ? 'eligible' : 'blocked',
    ownerPhase: 'source-completeness',
    ownerPackage: ownerPackageForVisualRefinementPhase('source-completeness'),
    decision,
    evidencePaths: paths,
    blockers: acceptanceIssues,
    knownDifferences: acceptanceIssues.length > 0
      ? ['Token-backed source ingest may run, but final acceptance remains blocked until experiment acceptance metadata is complete.']
      : [],
    recommendedNextStep: recommendVisualRefinementNextStep({
      ownerPhase: 'source-completeness',
      ownerPackage: ownerPackageForVisualRefinementPhase('source-completeness'),
      decision,
    }),
  });
}

export function createExperimentComparisonSummary(
  input: CreateExperimentComparisonSummaryInput
): ExperimentComparisonSummary {
  const experiment01Phase = input.experiment01Evaluation.gateEvaluation.ownerPhase;
  const experiment01OwnerPackage = ownerPackageForVisualRefinementPhase(experiment01Phase);

  return {
    schemaVersion: EXPERIMENT_COMPARISON_SCHEMA_VERSION,
    generatedAt: input.generatedAt,
    storage: {
      mode: 'file-based',
      requiresDatabase: false,
      requiresHostedDashboard: false,
    },
    experiments: [
      createExperimentComparisonEntry({
        experimentId: input.experiment01Evaluation.contract.target.changeId,
        role: 'baseline',
        status: input.experiment01Evaluation.gateEvaluation.status ?? 'unknown',
        phase: experiment01Phase,
        sourceMode: input.experiment01Evaluation.contract.evidence.source?.sourceMode
          ?? input.experiment01DeliveryReport.sourceArtifact.sourceMode
          ?? input.experiment01DeliveryReport.sourceArtifact.sourceKind,
        deliveryReport: input.experiment01DeliveryReport,
        visual: input.experiment01Evaluation.contract.evidence.visual,
        ownerPackage: experiment01OwnerPackage,
        nextStep: input.experiment01Evaluation.gateEvaluation.decision.action === 'stop-and-archive'
          ? 'Stop and archive the accepted Experiment 01 baseline.'
          : recommendVisualRefinementNextStep({
              ownerPhase: experiment01Phase,
              ownerPackage: experiment01OwnerPackage,
              decision: input.experiment01Evaluation.gateEvaluation.decision,
            }),
      }),
      createExperimentComparisonEntry({
        experimentId: input.experiment02Evaluation.experimentId,
        role: 'generalization-challenge',
        status: input.experiment02Evaluation.status,
        phase: input.experiment02Evaluation.ownerPhase,
        sourceMode: input.experiment02Evaluation.sourceMode,
        deliveryReport: input.experiment02DeliveryReport,
        visual: input.experiment02DeliveryReport.visualReview,
        ownerPackage: input.experiment02Evaluation.ownerPackage,
        nextStep: input.experiment02Evaluation.recommendedNextStep.replace(/: .+$/, '.'),
      }),
    ],
  };
}

export async function writeExperimentComparisonSummary(
  outputPath: string,
  summary: ExperimentComparisonSummary
): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
}

export function createExperiment02FailureTaxonomy(input: {
  generatedAt: string;
  evaluation: Pick<
    Experiment02GeneralizationEvaluation,
    'experimentId' | 'ownerPhase' | 'ownerPackage' | 'blockers' | 'knownDifferences' | 'evidencePaths'
  >;
}): Experiment02FailureTaxonomy {
  const reasons = [...new Set([...input.evaluation.blockers, ...input.evaluation.knownDifferences])];
  const groupedReasons = new Map<Experiment02FailureCategory, string[]>();

  for (const reason of reasons) {
    const category = classifyExperiment02Failure(reason, input.evaluation.ownerPhase);
    groupedReasons.set(category, [...(groupedReasons.get(category) ?? []), reason]);
  }

  return {
    schemaVersion: EXPERIMENT_02_FAILURE_TAXONOMY_SCHEMA_VERSION,
    generatedAt: input.generatedAt,
    experimentId: input.evaluation.experimentId,
    observedCategories: [...groupedReasons.entries()].map(([category, categoryReasons]) => ({
      category,
      experimentId: input.evaluation.experimentId,
      ownerPhase: input.evaluation.ownerPhase,
      ownerPackage: input.evaluation.ownerPackage,
      reasons: categoryReasons,
      evidencePaths: input.evaluation.evidencePaths,
    })),
  };
}

export async function writeExperiment02FailureTaxonomy(
  outputPath: string,
  taxonomy: Experiment02FailureTaxonomy
): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(taxonomy, null, 2)}\n`, 'utf8');
}

export async function writeExperiment02GeneralizationSummaries(
  input: WriteExperiment02GeneralizationSummariesInput
): Promise<{ comparisonPath: string; failureTaxonomyPath: string }> {
  const experiment01EvaluationPath = path.join(
    input.repoRoot,
    'examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json'
  );
  const experiment01DeliveryReportPath = path.join(
    input.repoRoot,
    'examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json'
  );
  const comparisonPath = path.join(input.artifactRoot, 'generalization', 'comparison.json');
  const failureTaxonomyPath = path.join(input.artifactRoot, 'generalization', 'failure-taxonomy.json');
  const experiment01Evaluation = JSON.parse(
    await readFile(experiment01EvaluationPath, 'utf8')
  ) as Experiment01EvaluationLike;
  const experiment01DeliveryReport = JSON.parse(
    await readFile(experiment01DeliveryReportPath, 'utf8')
  ) as DeliveryReport;
  const comparison = createExperimentComparisonSummary({
    generatedAt: input.generatedAt,
    experiment01Evaluation,
    experiment01DeliveryReport,
    experiment02Evaluation: input.evaluation,
    experiment02DeliveryReport: input.deliveryReport,
  });
  const taxonomy = createExperiment02FailureTaxonomy({
    generatedAt: input.generatedAt,
    evaluation: input.evaluation,
  });

  await writeExperimentComparisonSummary(comparisonPath, comparison);
  await writeExperiment02FailureTaxonomy(failureTaxonomyPath, taxonomy);

  return { comparisonPath, failureTaxonomyPath };
}

function createExperimentComparisonEntry(input: {
  experimentId: string;
  role: ExperimentComparisonEntry['role'];
  status: string;
  phase: VisualRefinementPhase;
  sourceMode: string;
  deliveryReport: DeliveryReport;
  visual?: { status?: string; mismatchRatio?: number | null; maxMismatchRatio?: number };
  ownerPackage: string;
  nextStep: string;
}): ExperimentComparisonEntry {
  const coverage = input.deliveryReport.generationQuality.coverage ?? input.deliveryReport.designIr.coverage;

  return {
    experimentId: input.experimentId,
    role: input.role,
    status: input.status,
    phase: input.phase,
    sourceMode: input.sourceMode,
    coverage: {
      sections: {
        discovered: coverage?.sections.discovered ?? input.deliveryReport.designIr.sectionCount ?? 0,
        classified: coverage?.sections.classified ?? input.deliveryReport.designIr.sectionCount ?? 0,
        generated: input.deliveryReport.generatedProject.generatedSectionCount ?? 0,
      },
      text: {
        total: coverage?.text.total ?? 0,
        mapped: coverage?.text.mapped ?? 0,
        unmapped: coverage?.text.unmapped ?? 0,
      },
      assets: {
        candidates: coverage?.assets.candidates ?? 0,
        referenced: coverage?.assets.referenced ?? 0,
        exported: coverage?.assets.exported ?? 0,
        failed: coverage?.assets.failed ?? 0,
        deferred: coverage?.assets.deferred ?? 0,
      },
    },
    visual: {
      status: input.visual?.status ?? input.deliveryReport.visualReview.status,
      mismatchRatio: input.visual?.mismatchRatio ?? input.deliveryReport.visualReview.mismatchRatio,
      maxMismatchRatio: input.visual?.maxMismatchRatio ?? input.deliveryReport.visualReview.maxMismatchRatio,
    },
    ownerPackage: input.ownerPackage,
    nextStep: input.nextStep,
  };
}

function classifyExperiment02Failure(
  reason: string,
  ownerPhase: VisualRefinementPhase
): Experiment02FailureCategory {
  if (/maintainability guardrail|full-page screenshot|hand-edited generated business code|not traceable/i.test(reason)) {
    return 'maintainability-guardrail';
  }

  if (/asset|export|placeholder/i.test(reason)) {
    return 'asset-coverage';
  }

  if (/text|typography|font/i.test(reason)) {
    return 'text-typography';
  }

  if (/viewport|browser|build|screenshot capture|responsive/i.test(reason)) {
    return 'runtime-viewport';
  }

  if (/layout|geometry|visual mismatch/i.test(reason)) {
    return 'layout-geometry';
  }

  if (/section|structure|component/i.test(reason)) {
    return 'structure-coverage';
  }

  if (/source|figma|token/i.test(reason)) {
    return 'source-completeness';
  }

  switch (ownerPhase) {
    case 'polish-stop':
      return 'visual-polish';
    default:
      return ownerPhase;
  }
}

export async function createExperiment02GeneralizationWorkflowInput(
  options: CreateExperiment02GeneralizationWorkflowInputOptions
): Promise<LocalDeliveryWorkflowInput> {
  const definition = await readExperiment02Definition(options.definitionPath);
  const sourceIssues = collectExperiment02ExecutionIssues(definition);

  if (sourceIssues.length > 0) {
    throw new Error(`Experiment 02 source is incomplete: ${sourceIssues.join('; ')}`);
  }

  if (!options.source && !options.accessToken?.trim()) {
    throw new Error('FIGMA_ACCESS_TOKEN is required for Experiment 02 figma-api workflow runs.');
  }

  if (options.source) {
    validateExperiment02ReuseSource(definition, options.source);
  }

  const artifactRoot = options.artifactRoot
    ? path.resolve(options.artifactRoot)
    : resolveRepoPath(options.repoRoot, definition.paths.artifactRoot);
  const generatedProjectRoot = options.generatedProjectRoot
    ? path.resolve(options.generatedProjectRoot)
    : resolveRepoPath(options.repoRoot, definition.paths.generatedProjectRoot);
  const previewUrl = options.previewUrl ?? 'http://127.0.0.1:3202/';
  const sourceFileKey = requiredSourceLocator(definition);

  return {
    requirementId: definition.requirementId,
    changeId: definition.experimentId,
    generatedAt: options.generatedAt,
    artifactRoot,
    source: options.source ?? {
      mode: 'figma-api',
      sourceId: definition.source.sourceId,
      figmaUrl: definition.source.figmaUrl ?? undefined,
      fileKey: sourceFileKey,
      nodeId: requiredString(definition.source.nodeId, 'source.nodeId'),
      includeSvg: true,
      autoExportImageFillNodes: true,
      autoExportVectorGroups: true,
      accessToken: options.accessToken,
    },
    design: {
      outputPath: path.join(artifactRoot, 'design-ir.json'),
      fromSourceNodeTree: true,
      page: {
        id: definition.source.nodeId ?? definition.source.sourceId,
        name: definition.source.sourceName,
        width: definition.viewport.width,
        height: definition.viewport.height,
      },
    },
    project: {
      name: definition.experimentId,
      outputDirectory: generatedProjectRoot,
      generationProfile: options.projectGenerationProfile,
    },
    environment: {
      reportPath: path.join(artifactRoot, 'environment-report.json'),
      previewUrl,
    },
    verification: {
      routePath: '/',
      screenshotPath: path.join(artifactRoot, 'screenshots', 'home-workflow.png'),
      diffPath: path.join(artifactRoot, 'diff', 'home-workflow.png'),
      reportPath: path.join(artifactRoot, 'verification-report.json'),
      maxMismatchRatio: options.maxMismatchRatio ?? 0.01,
    },
    deployment: {
      provider: 'self-hosted-preview',
      expectedUrl: previewUrl,
      manifestPath: path.join(artifactRoot, 'deploy-dry-run.json'),
    },
    deliveryReportPath: path.join(artifactRoot, 'delivery-report.json'),
  };
}

export async function writeExperiment02PostRunEvaluation(
  input: WriteExperiment02PostRunEvaluationInput
): Promise<Experiment02GeneralizationEvaluation> {
  const definition = await readExperiment02Definition(input.definitionPath);
  const defaultPaths = createExperiment02EvidencePaths(definition, input.repoRoot, input.evaluationPath);
  const evidencePaths: Experiment02EvidencePaths = {
    ...defaultPaths,
    sourceMetadataPath: input.deliveryReport.sourceArtifact.metadataPath,
    designIrPath: input.deliveryReport.designIr.path,
    generatedProjectPath: input.deliveryReport.generatedProject.path,
    environmentReportPath: input.deliveryReport.environmentReport.path,
    screenshotPath: input.deliveryReport.browserEvidence.screenshotPath ?? defaultPaths.screenshotPath,
    diffPath: input.deliveryReport.visualReview.diffPath ?? defaultPaths.diffPath,
    deliveryReportPath: defaultPaths.deliveryReportPath,
    deployDryRunPath: input.deliveryReport.deploymentHandoff.path,
    responsiveReportPath: defaultPaths.responsiveReportPath,
  };
  const evidence = projectVisualRefinementEvidence({
    deliveryReport: input.deliveryReport,
    viewport: definition.viewport,
  });
  const gateEvaluation = evaluateVisualRefinementPhaseGate({
    phase: 'polish-stop',
    artifacts: evidencePaths,
    evidence,
    gates: {
      maxMismatchRatio: input.deliveryReport.visualReview.maxMismatchRatio,
      requireRealTokenForAcceptance: definition.acceptanceGates?.requiresFigmaApiSourceForFinalAcceptance,
      forbidFullPageScreenshotSubstitution: definition.acceptanceGates?.forbidFullPageScreenshotSubstitution,
      forbidHandEditedGeneratedBusinessCode: definition.acceptanceGates?.forbidHandEditedGeneratedBusinessCode,
    },
    currentMismatchRatio: input.deliveryReport.visualReview.mismatchRatio ?? undefined,
    evidenceGeneratedAt: input.deliveryReport.generatedAt,
  });
  const acceptanceIssues = collectExperiment02AcceptanceIssues(definition);
  const responsiveBlockers = input.responsiveReport?.blockers ?? ['Responsive evidence report was not produced.'];
  const maintainability = input.maintainability ?? createExperiment02MaintainabilityEvidence(input.deliveryReport);
  const maintainabilityBlockers = collectExperiment02MaintainabilityBlockers(definition, maintainability);
  const identityConsistency = evaluateExperiment02EvidenceIdentityConsistency({
    deliveryIdentity: input.deliveryReport.evidenceIdentity,
    responsiveIdentity: input.responsiveReport?.evidenceIdentity,
  });
  const blockers = [
    ...identityConsistency.blockers,
    ...gateEvaluation.blockers,
    ...responsiveBlockers,
    ...acceptanceIssues,
    ...maintainabilityBlockers,
  ];
  const fallbackDecision: VisualRefinementDecision = responsiveBlockers.length > 0
    ? {
        action: 'continue-same-phase',
        reason: responsiveBlockers[0] ?? 'Responsive evidence is blocked.',
      }
    : gateEvaluation.decision;
  const ownerPhase: VisualRefinementPhase = identityConsistency.blockers.length > 0
    ? 'workflow-readiness'
    : gateEvaluation.blockers.length > 0
    ? gateEvaluation.ownerPhase
    : responsiveBlockers.length > 0
      ? 'runtime-viewport'
      : maintainabilityBlockers.length > 0
        ? 'workflow-readiness'
      : acceptanceIssues.length > 0
        ? 'workflow-readiness'
        : gateEvaluation.ownerPhase;
  const ownerPackage = ownerPackageForVisualRefinementPhase(ownerPhase);
  const decision: VisualRefinementDecision = identityConsistency.blockers.length > 0
    ? {
        action: 'continue-same-phase',
        reason: identityConsistency.blockers[0] ?? 'Experiment evidence identity is inconsistent.',
      }
    : maintainabilityBlockers.length > 0
    ? {
        action: 'continue-same-phase',
        reason: maintainabilityBlockers[0] ?? 'Maintainability evidence is blocked.',
      }
    : acceptanceIssues.length > 0 && gateEvaluation.blockers.length === 0 && responsiveBlockers.length === 0
    ? {
        action: 'continue-same-phase',
        reason: acceptanceIssues[0] ?? 'Experiment acceptance metadata is incomplete.',
      }
    : fallbackDecision;

  return writeExperiment02GeneralizationEvaluation(input.evaluationPath, {
    schemaVersion: EXPERIMENT_02_GENERALIZATION_EVALUATION_SCHEMA_VERSION,
    generatedAt: input.generatedAt ?? input.deliveryReport.generatedAt,
    ...(identityConsistency.evidenceIdentity
      ? { evidenceIdentity: { ...identityConsistency.evidenceIdentity } }
      : {}),
    experimentId: definition.experimentId,
    requirementId: definition.requirementId,
    status: blockers.length === 0 ? 'ready' : 'blocked',
    sourceName: definition.source.sourceName,
    sourceMode: input.deliveryReport.sourceArtifact.sourceMode === 'figma-api' ? 'figma-api' : 'placeholder',
    finalAcceptance: blockers.length === 0 ? 'eligible' : 'blocked',
    ownerPhase,
    ownerPackage,
    decision,
    evidencePaths,
    blockers,
    knownDifferences: input.deliveryReport.visualReview.knownDifferences,
    maintainability,
    recommendedNextStep: recommendVisualRefinementNextStep({ ownerPhase, ownerPackage, decision }),
    mismatchRatio: input.deliveryReport.visualReview.mismatchRatio ?? undefined,
  });
}

function createExperiment02MaintainabilityEvidence(
  deliveryReport: DeliveryReport
): Experiment02MaintainabilityEvidence {
  return {
    fullPageScreenshotSubstitution: Boolean(
      deliveryReport.visualReview.baselinePath
      && deliveryReport.visualReview.screenshotPath
      && deliveryReport.visualReview.baselinePath === deliveryReport.visualReview.screenshotPath
    ),
    handEditedGeneratedBusinessCode: false,
    missingAssetPlaceholderCount: deliveryReport.generatedProject.brokenAssetRequestCount ?? 0,
    sourceArtifactsTraceable: Boolean(
      deliveryReport.sourceArtifact.metadataPath
      && deliveryReport.sourceArtifact.sha256
      && deliveryReport.sourceArtifact.baselineSha256
    ),
  };
}

function collectExperiment02MaintainabilityBlockers(
  definition: Experiment02Definition,
  evidence: Experiment02MaintainabilityEvidence
): string[] {
  const blockers: string[] = [];

  if (definition.acceptanceGates?.forbidFullPageScreenshotSubstitution && evidence.fullPageScreenshotSubstitution) {
    blockers.push('Maintainability guardrail rejected full-page screenshot substitution.');
  }

  if (definition.acceptanceGates?.forbidHandEditedGeneratedBusinessCode && evidence.handEditedGeneratedBusinessCode) {
    blockers.push('Maintainability guardrail rejected hand-edited generated business code.');
  }

  if (evidence.missingAssetPlaceholderCount > 0) {
    blockers.push(`Maintainability guardrail found ${evidence.missingAssetPlaceholderCount} missing asset placeholder(s).`);
  }

  if (!evidence.sourceArtifactsTraceable) {
    blockers.push('Maintainability guardrail rejected output because source artifacts are not traceable.');
  }

  return blockers;
}

export async function createExperiment02ResponsivePlan(
  options: CreateExperiment02ResponsivePlanOptions
): Promise<Experiment02ResponsivePlan> {
  const definition = await readExperiment02Definition(options.definitionPath);
  const viewports = definition.responsiveViewports ?? [];
  const viewportIssues = collectResponsiveViewportIssues(viewports);

  if (viewportIssues.length > 0) {
    throw new Error(`Experiment 02 responsive viewports are invalid: ${viewportIssues.join('; ')}`);
  }

  const artifactRoot = options.artifactRoot
    ? path.resolve(options.artifactRoot)
    : resolveRepoPath(options.repoRoot, definition.paths.artifactRoot);

  return {
    reportPath: path.join(artifactRoot, 'responsive', 'report.json'),
    targets: viewports.map((viewport) => ({
      ...viewport,
      screenshotPath: viewport.role === 'primary-visual-baseline'
        ? path.join(artifactRoot, 'screenshots', 'home-workflow.png')
        : path.join(artifactRoot, 'screenshots', `${viewport.id}-workflow.png`),
    })),
  };
}

function validateExperiment02ReuseSource(
  definition: Experiment02Definition,
  source: Extract<LocalDeliveryWorkflowInput['source'], { mode: 'reuse' }>
): void {
  if (
    source.sourceId !== definition.source.sourceId
    || source.fileKey !== requiredSourceLocator(definition)
    || normalizeFigmaNodeId(source.nodeId) !== normalizeFigmaNodeId(requiredString(definition.source.nodeId, 'source.nodeId'))
  ) {
    throw new Error('Experiment 02 cached source does not match the selected source definition.');
  }
}

export function createExperiment02ResponsiveReport(
  input: CreateExperiment02ResponsiveReportInput
): Experiment02ResponsiveReport {
  const blockers = input.targets.flatMap((target) => {
    if (target.renderStatus !== 'captured') {
      return [`${target.id} viewport screenshot was not captured${target.error ? `: ${target.error}` : ''}`];
    }

    if (target.horizontalOverflow) {
      return [`${target.id} viewport has horizontal overflow: document width ${target.documentWidth} exceeds viewport width ${target.width}`];
    }

    return [];
  });

  return {
    schemaVersion: EXPERIMENT_02_RESPONSIVE_REPORT_SCHEMA_VERSION,
    generatedAt: input.generatedAt,
    ...(input.evidenceIdentity ? { evidenceIdentity: { ...input.evidenceIdentity } } : {}),
    experimentId: input.experimentId,
    status: blockers.length === 0 ? 'passed' : 'blocked',
    targets: input.targets,
    blockers,
  };
}

export async function writeExperiment02ResponsiveReport(
  outputPath: string,
  report: Experiment02ResponsiveReport
): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

export async function readExperiment02BaselineRenderScale(metadataPath: string): Promise<number> {
  const metadata = JSON.parse(await readFile(metadataPath, 'utf8')) as {
    figma?: { renderScale?: unknown };
  };
  const renderScale = metadata.figma?.renderScale;

  return typeof renderScale === 'number' && Number.isFinite(renderScale) && renderScale > 0
    ? renderScale
    : 1;
}

async function readExperiment02Definition(definitionPath: string): Promise<Experiment02Definition> {
  return JSON.parse(await readFile(definitionPath, 'utf8')) as Experiment02Definition;
}

async function writeExperiment02GeneralizationEvaluation(
  outputPath: string,
  evaluation: Experiment02GeneralizationEvaluation
): Promise<Experiment02GeneralizationEvaluation> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(evaluation, null, 2)}\n`, 'utf8');

  return evaluation;
}

function collectExperiment02ExecutionIssues(definition: Experiment02Definition): string[] {
  const issues: string[] = [];

  if (definition.source.selectionStatus === 'placeholder') {
    issues.push('source.selectionStatus is placeholder');
  }

  if (definition.source.finalAcceptanceBlockedUntilRealSource) {
    issues.push('source.finalAcceptanceBlockedUntilRealSource is true');
  }

  if (!definition.source.sourceName || /^TBD\b/i.test(definition.source.sourceName)) {
    issues.push('source.sourceName is not selected');
  }

  if (!definition.source.figmaUrl && !definition.source.fileKey) {
    issues.push('source.figmaUrl or source.fileKey is required');
  }

  if (!definition.source.nodeId) {
    issues.push('source.nodeId is required');
  }

  if (!Number.isFinite(definition.viewport.width) || !Number.isFinite(definition.viewport.height)) {
    issues.push('viewport.width and viewport.height must be finite numbers');
  }

  issues.push(...collectFigmaReferenceIssues(definition));

  return issues;
}

function collectExperiment02AcceptanceIssues(definition: Experiment02Definition): string[] {
  const issues: string[] = [];

  if (definition.viewport.status !== 'confirmed') {
    issues.push('viewport.status must be confirmed');
  }

  if (definition.source.referenceImplementationPolicy !== 'validation-only') {
    issues.push('source.referenceImplementationPolicy must be validation-only');
  }

  if (!definition.challengeFocus?.primary?.includes('component-reuse')) {
    issues.push('challengeFocus.primary must include component-reuse');
  }

  if (!definition.challengeFocus?.primary?.includes('responsive-layout')) {
    issues.push('challengeFocus.primary must include responsive-layout');
  }

  issues.push(...collectResponsiveViewportIssues(definition.responsiveViewports ?? []));

  return issues;
}

function collectFigmaReferenceIssues(definition: Experiment02Definition): string[] {
  if (!definition.source.figmaUrl) {
    return [];
  }

  try {
    const url = new URL(definition.source.figmaUrl);
    const match = url.pathname.match(/^\/(?:design|file)\/([^/]+)/);
    const urlFileKey = match?.[1];
    const urlNodeId = normalizeFigmaNodeId(url.searchParams.get('node-id'));
    const configuredNodeId = normalizeFigmaNodeId(definition.source.nodeId);
    const issues: string[] = [];

    if (!urlFileKey) {
      issues.push('Figma URL does not contain a file key');
    } else if (definition.source.fileKey && definition.source.fileKey !== urlFileKey) {
      issues.push(`Figma URL file key ${urlFileKey} does not match source.fileKey ${definition.source.fileKey}`);
    }

    if (!urlNodeId) {
      issues.push('Figma URL does not contain a node id');
    } else if (configuredNodeId && configuredNodeId !== urlNodeId) {
      issues.push(`Figma URL node id ${urlNodeId} does not match source.nodeId ${configuredNodeId}`);
    }

    return issues;
  } catch {
    return ['Figma URL is invalid'];
  }
}

function collectResponsiveViewportIssues(viewports: Experiment02ResponsiveViewport[]): string[] {
  const issues: string[] = [];
  const ids = new Set<string>();

  for (const viewport of viewports) {
    if (!/^[a-z0-9-]+$/.test(viewport.id)) {
      issues.push(`responsive viewport id ${viewport.id} is not path-safe`);
    }

    if (ids.has(viewport.id)) {
      issues.push(`responsive viewport id ${viewport.id} is duplicated`);
    }
    ids.add(viewport.id);

    if (!Number.isFinite(viewport.width) || viewport.width <= 0 || !Number.isFinite(viewport.height) || viewport.height <= 0) {
      issues.push(`responsive viewport ${viewport.id} must have positive finite dimensions`);
    }
  }

  if (!viewports.some((viewport) => viewport.role === 'primary-visual-baseline')) {
    issues.push('responsiveViewports must include a primary-visual-baseline target');
  }

  if (!viewports.some((viewport) => viewport.role === 'responsive-behavior')) {
    issues.push('responsiveViewports must include a responsive-behavior target');
  }

  return issues;
}

function normalizeFigmaNodeId(nodeId: string | null | undefined): string | null {
  return nodeId?.trim().replace(/-/g, ':') || null;
}

function createExperiment02EvidencePaths(
  definition: Experiment02Definition,
  repoRoot: string,
  evaluationPath: string
): Experiment02EvidencePaths {
  const artifactRoot = resolveRepoPath(repoRoot, definition.paths.artifactRoot);
  const generatedProjectPath = resolveRepoPath(repoRoot, definition.paths.generatedProjectRoot);

  return {
    evaluationPath,
    artifactRoot,
    generatedProjectPath,
    sourceMetadataPath: path.join(artifactRoot, definition.experimentId, 'source', 'metadata.json'),
    designIrPath: path.join(artifactRoot, 'design-ir.json'),
    environmentReportPath: path.join(artifactRoot, 'environment-report.json'),
    screenshotPath: path.join(artifactRoot, 'screenshots', 'home-workflow.png'),
    diffPath: path.join(artifactRoot, 'diff', 'home-workflow.png'),
    verificationReportPath: path.join(artifactRoot, 'verification-report.json'),
    deliveryReportPath: path.join(artifactRoot, 'delivery-report.json'),
    deployDryRunPath: path.join(artifactRoot, 'deploy-dry-run.json'),
    responsiveReportPath: path.join(artifactRoot, 'responsive', 'report.json'),
    comparisonPath: path.join(artifactRoot, 'generalization', 'comparison.json'),
    failureTaxonomyPath: path.join(artifactRoot, 'generalization', 'failure-taxonomy.json'),
  };
}

function resolveRepoPath(repoRoot: string, inputPath: string): string {
  return path.isAbsolute(inputPath) ? inputPath : path.join(repoRoot, inputPath);
}

function requiredSourceLocator(definition: Experiment02Definition): string {
  if (definition.source.fileKey) {
    return definition.source.fileKey;
  }

  return requiredString(definition.source.figmaUrl, 'source.figmaUrl');
}

function requiredString(value: string | null | undefined, name: string): string {
  if (!value) {
    throw new Error(`${name} is required`);
  }

  return value;
}
