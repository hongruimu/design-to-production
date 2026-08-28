import { readFile } from 'node:fs/promises';

import { containsSecretLikeEvidence } from './experiment-evidence-secrets.ts';
import {
  readVisualRefinementBaselineEvidence,
  type VisualRefinementBaselineEvidenceFile,
  type VisualRefinementBaselineEvidenceIssue,
  type VisualRefinementBaselineEvidenceReference,
} from './visual-refinement-baseline-evidence.ts';
import type {
  Experiment01VisualRefinementLoopEvaluation,
} from './visual-refinement-experiment.ts';
import type {
  VisualRefinementArtifactReferences,
  VisualRefinementDecision,
  VisualRefinementPhase,
} from './visual-refinement-loop.ts';
import { ownerPackageForVisualRefinementPhase } from './visual-refinement-ownership.ts';

export interface VisualRefinementBaselineManifest {
  schemaVersion: 'delivery-runner.visual-refinement-baseline.v0';
  target: {
    requirementId: string;
    changeId: string;
    sourceId: string;
  };
  acceptedAt: string;
  gates: {
    source: {
      expectedSourceMode: 'figma-api';
      allowManualFallbackForAcceptance: boolean;
      requireSourceArtifactHash: boolean;
      requireBaselineHash: boolean;
      maxProviderExportFailures: number;
    };
    structure: {
      discoveredSections: number;
      classifiedSections: number;
      maxAmbiguousSections: number;
      sourceBackedSectionNodeIds: string[];
    };
    text: {
      total: number;
      mapped: number;
      unmapped: number;
    };
    assets: {
      candidates: number;
      referenced: number;
      exported: number;
      failed: number;
      deferred: number;
      generatedAssets: number;
      brokenAssetRequests: number;
    };
    runtime: {
      buildStatus: 'passed';
      browserStatus: 'passed';
      screenshotStatus: 'captured';
      viewport: {
        width: number;
        height: number;
      };
    };
    visual: {
      status: 'passed';
      maxMismatchRatio: number;
      acceptedMismatchRatio: number;
      reviewGate: boolean;
    };
    dailyRunner: {
      ownerPhase: 'polish-stop';
      acceptedActions: Array<'stop-and-archive'>;
    };
  };
  artifacts: {
    sourceMetadataPath: string;
    designIrPath: string;
    generatedProjectPath: string;
    environmentReportPath: string;
    screenshotPath: string;
    diffPath: string;
    verificationReportPath: string;
    deliveryReportPath: string;
    deployDryRunPath: string;
    evaluationPath: string;
  };
  artifactPolicy: {
    versionedEvidence: string[];
    localOnlyEvidence: string[];
    commitSafetyChecks: string[];
  };
  baselineUpdate: {
    allowedReasons: string[];
    requiredNotes: string[];
  };
  nextRecommendedChange: {
    id: string;
    goal: string;
  };
}

export interface EvaluateVisualRefinementBaselineInput {
  manifest: VisualRefinementBaselineManifest;
  evaluation: Experiment01VisualRefinementLoopEvaluation;
  evidenceFiles?: VisualRefinementBaselineEvidenceFile[];
  evidenceFileIssues?: VisualRefinementBaselineEvidenceIssue[];
  mode?: VisualRefinementBaselineMode;
  updateReason?: string;
}

export interface RunExperiment01RegressionBaselineInput {
  evaluationPath: string;
  manifest?: VisualRefinementBaselineManifest;
  mode?: VisualRefinementBaselineMode;
  updateReason?: string;
}

export type VisualRefinementBaselineMode = 'check' | 'update';

export interface VisualRefinementBaselineFailure {
  phase: VisualRefinementPhase;
  ownerPackage: string;
  reason: string;
  evidencePaths: VisualRefinementArtifactReferences;
}

export interface VisualRefinementBaselineResult {
  schemaVersion: 'delivery-runner.visual-refinement-baseline-result.v0';
  status: 'passed' | 'failed';
  ownerPhase: VisualRefinementPhase;
  ownerPackage: string;
  decision: VisualRefinementDecision;
  evidencePaths: VisualRefinementArtifactReferences;
  failures: VisualRefinementBaselineFailure[];
  baselineUpdate: {
    mode: VisualRefinementBaselineMode;
    manifestUpdated: false;
    reason?: string;
  };
  nextRecommendedChange?: VisualRefinementBaselineManifest['nextRecommendedChange'];
}

const experiment01ArtifactRoot = 'examples/experiment-01-cruip-simple-light/artifacts';
const experiment01GeneratedRoot = 'examples/experiment-01-cruip-simple-light/generated/cruip-simple-light';
const experiment01SourceRoot = `${experiment01ArtifactRoot}/experiment-01-cruip-simple-light/source`;

export const experiment01RegressionBaselineManifest: VisualRefinementBaselineManifest = {
  schemaVersion: 'delivery-runner.visual-refinement-baseline.v0',
  target: {
    requirementId: 'REQ-EXP01-CRUIP',
    changeId: 'experiment-01-cruip-simple-light',
    sourceId: 'cruip-simple-light',
  },
  acceptedAt: '2026-08-27T01:12:45.290Z',
  gates: {
    source: {
      expectedSourceMode: 'figma-api',
      allowManualFallbackForAcceptance: false,
      requireSourceArtifactHash: true,
      requireBaselineHash: true,
      maxProviderExportFailures: 0,
    },
    structure: {
      discoveredSections: 6,
      classifiedSections: 6,
      maxAmbiguousSections: 0,
      sourceBackedSectionNodeIds: ['201:446', '201:281', '201:4', '201:250', '201:263', '201:458'],
    },
    text: {
      total: 54,
      mapped: 54,
      unmapped: 0,
    },
    assets: {
      candidates: 25,
      referenced: 25,
      exported: 14,
      failed: 0,
      deferred: 0,
      generatedAssets: 13,
      brokenAssetRequests: 0,
    },
    runtime: {
      buildStatus: 'passed',
      browserStatus: 'passed',
      screenshotStatus: 'captured',
      viewport: {
        width: 1440,
        height: 4083,
      },
    },
    visual: {
      status: 'passed',
      acceptedMismatchRatio: 0.00924021008517702,
      maxMismatchRatio: 0.01,
      reviewGate: false,
    },
    dailyRunner: {
      ownerPhase: 'polish-stop',
      acceptedActions: ['stop-and-archive'],
    },
  },
  artifacts: {
    sourceMetadataPath: `${experiment01SourceRoot}/metadata.json`,
    designIrPath: `${experiment01ArtifactRoot}/design-ir.json`,
    generatedProjectPath: experiment01GeneratedRoot,
    environmentReportPath: `${experiment01ArtifactRoot}/environment-report.json`,
    screenshotPath: `${experiment01ArtifactRoot}/screenshots/home-workflow.png`,
    diffPath: `${experiment01ArtifactRoot}/diff/home-workflow.png`,
    verificationReportPath: `${experiment01ArtifactRoot}/verification-report.json`,
    deliveryReportPath: `${experiment01ArtifactRoot}/delivery-report.json`,
    deployDryRunPath: `${experiment01ArtifactRoot}/deploy-dry-run.json`,
    evaluationPath: `${experiment01ArtifactRoot}/visual-refinement-loop/evaluation.json`,
  },
  artifactPolicy: {
    versionedEvidence: [
      'source/metadata.json',
      'source/figma-node-tree.json',
      'source/assets/*',
      'design-ir.json',
      'generated/cruip-simple-light/**',
      'verification-report.json',
      'delivery-report.json',
      'deploy-dry-run.json',
      'visual-refinement-loop/evaluation.json',
      'screenshots/home-workflow.png',
      'diff/home-workflow.png',
    ],
    localOnlyEvidence: [
      'no-token fallback runs',
      'ad-hoc screenshots',
      'temporary preview logs',
      'debug-only diff experiments',
      'files containing bearer tokens or API keys',
    ],
    commitSafetyChecks: [
      'reject token-like secrets',
      'require figma-api source mode',
      'require stop-and-archive daily runner decision',
      'require internally consistent artifact set',
    ],
  },
  baselineUpdate: {
    allowedReasons: [
      'upstream Figma design changed',
      'accepted viewport changed',
      'visual threshold changed with rationale',
      'generation strategy changed intentionally',
      'verification algorithm changed with explainable diff output',
    ],
    requiredNotes: [
      'reason for baseline change',
      'changed artifact list',
      'old and new mismatch ratio',
      'old and new source or baseline hashes when available',
      'maintainability impact',
      'Experiment 02 applicability',
    ],
  },
  nextRecommendedChange: {
    id: 'add-experiment-02-generalization-challenge',
    goal: 'Use a structurally different design to expose overfitting in source extraction, Design IR generation, asset handling, layout generation, typography, responsive assumptions, and verification gates.',
  },
};

export function evaluateVisualRefinementBaseline(
  input: EvaluateVisualRefinementBaselineInput
): VisualRefinementBaselineResult {
  const evidencePaths = input.evaluation.contract.artifacts;
  const mode = input.mode ?? 'check';
  const failures = [
    ...baselineOperationFailures(input, evidencePaths),
    ...baselineEvidenceFileFailures(input.evidenceFileIssues ?? [], evidencePaths),
    ...baselineArtifactSafetyFailures(input.evidenceFiles ?? [], evidencePaths),
    ...baselineArtifactConsistencyFailures(input.evaluation, evidencePaths),
    ...baselineFailures(input.manifest, input.evaluation, evidencePaths),
  ];
  const ownerPhase = failures[0]?.phase ?? input.evaluation.gateEvaluation.ownerPhase;
  const ownerPackage = failures[0]?.ownerPackage ?? ownerPackageForVisualRefinementPhase(ownerPhase);
  const decision = failures.length > 0
    ? {
        action: 'continue-same-phase' as const,
        reason: failures[0].reason,
      }
    : input.evaluation.gateEvaluation.decision;

  return {
    schemaVersion: 'delivery-runner.visual-refinement-baseline-result.v0',
    status: failures.length > 0 ? 'failed' : 'passed',
    ownerPhase,
    ownerPackage,
    decision,
    evidencePaths,
    failures,
    baselineUpdate: {
      mode,
      manifestUpdated: false,
      ...(input.updateReason ? { reason: input.updateReason } : {}),
    },
    ...(failures.length === 0 ? { nextRecommendedChange: input.manifest.nextRecommendedChange } : {}),
  };
}

export async function runExperiment01RegressionBaseline(
  input: RunExperiment01RegressionBaselineInput
): Promise<VisualRefinementBaselineResult> {
  const evaluation = JSON.parse(await readFile(input.evaluationPath, 'utf8')) as Experiment01VisualRefinementLoopEvaluation;
  const evidence = await readVisualRefinementBaselineEvidence(
    visualRefinementEvidenceReferences(input.evaluationPath, evaluation.contract.artifacts)
  );

  return evaluateVisualRefinementBaseline({
    manifest: input.manifest ?? experiment01RegressionBaselineManifest,
    evaluation,
    evidenceFiles: evidence.files,
    evidenceFileIssues: evidence.issues,
    mode: input.mode,
    updateReason: input.updateReason,
  });
}

function visualRefinementEvidenceReferences(
  evaluationPath: string,
  artifactPaths: VisualRefinementArtifactReferences
): VisualRefinementBaselineEvidenceReference[] {
  return [
    { path: evaluationPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.sourceMetadataPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.designIrPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.generatedProjectPath, kind: 'directory', classification: 'required' },
    { path: artifactPaths.environmentReportPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.screenshotPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.diffPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.verificationReportPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.deliveryReportPath, kind: 'file', classification: 'required' },
    { path: artifactPaths.deployDryRunPath, kind: 'file', classification: 'required' },
  ].filter((reference): reference is VisualRefinementBaselineEvidenceReference => Boolean(reference.path));
}

function baselineOperationFailures(
  input: EvaluateVisualRefinementBaselineInput,
  evidencePaths: VisualRefinementArtifactReferences
): VisualRefinementBaselineFailure[] {
  if (input.mode === 'update' && !input.updateReason?.trim()) {
    return [failure('workflow-readiness', 'An explicit baseline update reason is required in update mode.', evidencePaths)];
  }

  return [];
}

function baselineEvidenceFileFailures(
  issues: VisualRefinementBaselineEvidenceIssue[],
  evidencePaths: VisualRefinementArtifactReferences
): VisualRefinementBaselineFailure[] {
  return issues.map((issue) => failure('workflow-readiness', issue.reason, evidencePaths));
}

function baselineArtifactSafetyFailures(
  evidenceFiles: VisualRefinementBaselineEvidenceFile[],
  evidencePaths: VisualRefinementArtifactReferences
): VisualRefinementBaselineFailure[] {
  const unsafeFile = evidenceFiles.find((file) => containsSecretLikeEvidence(file.content));

  if (!unsafeFile) {
    return [];
  }

  return [failure(
    'workflow-readiness',
    `Secret-like evidence was detected in ${unsafeFile.path}; remove or redact the value before accepting the baseline.`,
    evidencePaths
  )];
}

function baselineArtifactConsistencyFailures(
  evaluation: Experiment01VisualRefinementLoopEvaluation,
  evidencePaths: VisualRefinementArtifactReferences
): VisualRefinementBaselineFailure[] {
  const evidence = evaluation.contract.evidence;
  const mismatches = [
    pathMismatch('source metadata', evidence.source?.sourceMetadataPath, evidencePaths.sourceMetadataPath),
    pathMismatch('screenshot', evidence.visual?.screenshotPath, evidencePaths.screenshotPath),
    pathMismatch('diff', evidence.visual?.diffPath, evidencePaths.diffPath),
    pathMismatch('deploy dry-run', evidence.handoff?.deployDryRunPath, evidencePaths.deployDryRunPath),
  ].filter((mismatch): mismatch is string => Boolean(mismatch));

  if (mismatches.length === 0) {
    return [];
  }

  return [failure('workflow-readiness', `Stale or mixed artifact evidence detected: ${mismatches.join('; ')}.`, evidencePaths)];
}

function pathMismatch(label: string, evidencePath: string | undefined | null, artifactPath: string | undefined | null): string | null {
  if (!evidencePath || !artifactPath || evidencePath === artifactPath) {
    return null;
  }

  return `${label} path differs`;
}

function baselineFailures(
  manifest: VisualRefinementBaselineManifest,
  evaluation: Experiment01VisualRefinementLoopEvaluation,
  evidencePaths: VisualRefinementArtifactReferences
): VisualRefinementBaselineFailure[] {
  const evidence = evaluation.contract.evidence;
  const source = evidence.source;

  if (!source) {
    return [failure('source-completeness', 'Source evidence is missing.', evidencePaths)];
  }

  if (!manifest.gates.source.allowManualFallbackForAcceptance && source.sourceMode !== manifest.gates.source.expectedSourceMode) {
    return [failure(
      'source-completeness',
      `Expected ${manifest.gates.source.expectedSourceMode} source evidence, received ${source.sourceMode ?? 'unknown'}.`,
      evidencePaths
    )];
  }

  if (manifest.gates.source.requireSourceArtifactHash && !source.sourceArtifactHash) {
    return [failure('source-completeness', 'Source artifact hash is required.', evidencePaths)];
  }

  if (manifest.gates.source.requireBaselineHash && !source.baselineHash) {
    return [failure('source-completeness', 'Baseline hash is required.', evidencePaths)];
  }

  if (source.providerExportFailures.length > manifest.gates.source.maxProviderExportFailures) {
    return [failure('source-completeness', `Provider export failures exceeded baseline: ${source.providerExportFailures.length}/${manifest.gates.source.maxProviderExportFailures}.`, evidencePaths)];
  }

  const structure = evidence.structure;
  if (!structure) {
    return [failure('structure-coverage', 'Structure coverage evidence is missing.', evidencePaths)];
  }

  if (structure.discoveredSections < manifest.gates.structure.discoveredSections) {
    return [failure('structure-coverage', `Discovered sections regressed: ${structure.discoveredSections}/${manifest.gates.structure.discoveredSections}.`, evidencePaths)];
  }

  if (structure.classifiedSections < manifest.gates.structure.classifiedSections) {
    return [failure('structure-coverage', `Classified sections regressed: ${structure.classifiedSections}/${manifest.gates.structure.classifiedSections}.`, evidencePaths)];
  }

  if (structure.ambiguousSections > manifest.gates.structure.maxAmbiguousSections) {
    return [failure('structure-coverage', `Ambiguous sections exceeded baseline: ${structure.ambiguousSections}/${manifest.gates.structure.maxAmbiguousSections}.`, evidencePaths)];
  }

  const text = evidence.text;
  if (!text) {
    return [failure('text-typography', 'Text coverage evidence is missing.', evidencePaths)];
  }

  if (text.total < manifest.gates.text.total || text.mapped < manifest.gates.text.mapped || text.unmapped > manifest.gates.text.unmapped || text.unmappedNodeIds.length > manifest.gates.text.unmapped) {
    return [failure('text-typography', `Text coverage regressed: total ${text.total}/${manifest.gates.text.total}, mapped ${text.mapped}/${manifest.gates.text.mapped}, unmapped ${text.unmapped}/${manifest.gates.text.unmapped}.`, evidencePaths)];
  }

  const assets = evidence.assets;
  if (!assets) {
    return [failure('asset-coverage', 'Asset coverage evidence is missing.', evidencePaths)];
  }

  if (assets.candidates < manifest.gates.assets.candidates) {
    return [failure('asset-coverage', `Asset candidates regressed: ${assets.candidates}/${manifest.gates.assets.candidates}.`, evidencePaths)];
  }

  if (assets.referenced < manifest.gates.assets.referenced) {
    return [failure('asset-coverage', `Referenced assets regressed: ${assets.referenced}/${manifest.gates.assets.referenced}.`, evidencePaths)];
  }

  if (assets.exported < manifest.gates.assets.exported || assets.failed > manifest.gates.assets.failed || assets.deferred > manifest.gates.assets.deferred || assets.generatedAssets < manifest.gates.assets.generatedAssets || assets.brokenAssetRequests > manifest.gates.assets.brokenAssetRequests) {
    return [failure('asset-coverage', `Asset coverage regressed: exported ${assets.exported}/${manifest.gates.assets.exported}, failed ${assets.failed}/${manifest.gates.assets.failed}, deferred ${assets.deferred}/${manifest.gates.assets.deferred}, generated ${assets.generatedAssets}/${manifest.gates.assets.generatedAssets}, broken ${assets.brokenAssetRequests}/${manifest.gates.assets.brokenAssetRequests}.`, evidencePaths)];
  }

  const runtime = evidence.runtime;
  if (!runtime) {
    return [failure('runtime-viewport', 'Runtime evidence is missing.', evidencePaths)];
  }

  if (runtime.buildStatus !== manifest.gates.runtime.buildStatus) {
    return [failure('runtime-viewport', `Build status regressed: ${runtime.buildStatus}.`, evidencePaths)];
  }

  if (runtime.browserStatus !== manifest.gates.runtime.browserStatus) {
    return [failure('runtime-viewport', `Browser render status regressed: ${runtime.browserStatus}.`, evidencePaths)];
  }

  if (runtime.screenshotStatus !== manifest.gates.runtime.screenshotStatus) {
    return [failure('runtime-viewport', `Screenshot status regressed: ${runtime.screenshotStatus}.`, evidencePaths)];
  }

  if (runtime.viewport?.width !== manifest.gates.runtime.viewport.width || runtime.viewport.height !== manifest.gates.runtime.viewport.height) {
    return [failure('runtime-viewport', `Viewport regressed or changed: ${runtime.viewport?.width ?? 'unknown'}x${runtime.viewport?.height ?? 'unknown'}.`, evidencePaths)];
  }

  const visual = evidence.visual;
  if (!visual) {
    return [failure('polish-stop', 'Visual evidence is missing.', evidencePaths)];
  }

  if (visual.status !== manifest.gates.visual.status) {
    return [failure('polish-stop', `Visual diff status regressed: ${visual.status}.`, evidencePaths)];
  }

  if (visual.reviewGate !== manifest.gates.visual.reviewGate) {
    return [failure('polish-stop', 'Visual review gate is active.', evidencePaths)];
  }

  if (typeof visual.mismatchRatio !== 'number' || visual.mismatchRatio > manifest.gates.visual.maxMismatchRatio) {
    return [failure('polish-stop', `Visual mismatch ratio regressed: ${visual.mismatchRatio ?? 'missing'} exceeds ${manifest.gates.visual.maxMismatchRatio}.`, evidencePaths)];
  }

  if (!manifest.gates.dailyRunner.acceptedActions.includes(evaluation.gateEvaluation.decision.action as 'stop-and-archive')) {
    return [failure('polish-stop', `Daily runner decision ${evaluation.gateEvaluation.decision.action} is not accepted for the baseline.`, evidencePaths)];
  }

  if (evaluation.gateEvaluation.ownerPhase !== manifest.gates.dailyRunner.ownerPhase) {
    return [failure('polish-stop', `Daily runner owner phase regressed: ${evaluation.gateEvaluation.ownerPhase}.`, evidencePaths)];
  }

  return [];
}

function failure(
  phase: VisualRefinementPhase,
  reason: string,
  evidencePaths: VisualRefinementArtifactReferences
): VisualRefinementBaselineFailure {
  return {
    phase,
    ownerPackage: ownerPackageForVisualRefinementPhase(phase),
    reason,
    evidencePaths,
  };
}
