import { readFile } from 'node:fs/promises';

import {
  resolveWorkspacePath,
  validateGovernedProbeManifest,
  type GovernedProbeManifest,
} from './governed-probe-manifest.ts';
import {
  preflightGovernedProbeDependencies,
  type GovernedProbeDependencyPreflightResult,
} from './governed-probe-preflight.ts';
import { captureGovernedProbeVisualEvidence } from './governed-probe-visual.ts';
import { applyLayoutStackProbe } from './governed-probe-layout.ts';
import { applyResponsiveConstraintsProbe } from './governed-probe-responsive.ts';
import { applyTypographyStabilizationProbe } from './governed-probe-typography.ts';
import {
  writeGovernedProbeReport,
  type GovernedProbeReport,
} from './governed-probe-report.ts';

type GovernedProbeVisualEvidence = NonNullable<GovernedProbeReport['visualDiff']>;

export interface RunGovernedProbeInput {
  workspaceRoot: string;
  manifest: GovernedProbeManifest | unknown;
  generatedAt?: string;
  executeVisualEvidence?: (input: {
    manifest: GovernedProbeManifest;
    workspaceRoot: string;
  }) => Promise<GovernedProbeVisualEvidence>;
}

export interface RunGovernedProbeFromManifestFileInput {
  workspaceRoot: string;
  manifestPath: string;
  generatedAt?: string;
}

export async function runGovernedProbeFromManifestFile(
  input: RunGovernedProbeFromManifestFileInput
): Promise<GovernedProbeReport> {
  const manifest = JSON.parse(await readFile(input.manifestPath, 'utf8')) as unknown;
  return runGovernedProbe({
    workspaceRoot: input.workspaceRoot,
    manifest,
    generatedAt: input.generatedAt,
  });
}

export async function runGovernedProbe(input: RunGovernedProbeInput): Promise<GovernedProbeReport> {
  let manifest: GovernedProbeManifest;
  const generatedAt = input.generatedAt ?? new Date().toISOString();
  try {
    manifest = validateGovernedProbeManifest(input.manifest, input.workspaceRoot);
  } catch (error) {
    return {
      schemaVersion: 'delivery-runner.governed-probe-report.v0',
      status: 'invalid-manifest',
      generatedAt,
      manifest: null,
      dependency: null,
      intervention: {
        mode: readManifestMode(input.manifest),
        applied: false,
        status: 'not-applicable',
      },
      sourceDiffClassification: {
        status: 'unclassified',
        details: ['Manifest validation failed before source diff classification could run.'],
      },
      visualDiff: null,
      allowedClaims: ['none; invalid manifest did not execute'],
      forbiddenClaims: ['capability selected', 'baseline replaced', 'stable mismatch reduction'],
      blockers: [error instanceof Error ? error.message : String(error)],
    };
  }
  const artifactRoot = resolveWorkspacePath(input.workspaceRoot, manifest.artifactRoot);
  const dependency = await preflightGovernedProbeDependencies({
    projectRoot: resolveWorkspacePath(input.workspaceRoot, manifest.generatedProjectRoot),
  });

  const report = await createReport({
    manifest,
    dependency,
    generatedAt,
    executeVisualEvidence: input.executeVisualEvidence ?? captureGovernedProbeVisualEvidence,
    workspaceRoot: input.workspaceRoot,
  });

  await writeGovernedProbeReport({ artifactRoot, report });
  return report;
}

function readManifestMode(value: unknown): string {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return 'unknown';
  }
  const mode = (value as Record<string, unknown>).mode;
  return typeof mode === 'string' && mode.trim() !== '' ? mode : 'unknown';
}

function createReport(input: {
  manifest: GovernedProbeManifest;
  dependency: GovernedProbeDependencyPreflightResult;
  generatedAt: string;
  workspaceRoot: string;
  executeVisualEvidence?: (input: {
    manifest: GovernedProbeManifest;
    workspaceRoot: string;
  }) => Promise<GovernedProbeVisualEvidence>;
}): Promise<GovernedProbeReport> {
  if (
    input.manifest.mode !== 'noop-control'
    && input.manifest.mode !== 'typography-stabilization-probe'
    && input.manifest.mode !== 'layout-stack-probe'
    && input.manifest.mode !== 'responsive-constraints-probe'
  ) {
    return Promise.resolve({
      schemaVersion: 'delivery-runner.governed-probe-report.v0',
      status: 'unsupported-intervention-mode',
      generatedAt: input.generatedAt,
      manifest: input.manifest,
      dependency: input.dependency,
      intervention: {
        mode: input.manifest.mode,
        applied: false,
        status: 'unsupported',
      },
      sourceDiffClassification: {
        status: 'unclassified',
        details: [`Unsupported governed probe intervention mode: ${input.manifest.mode}.`],
      },
      visualDiff: null,
      allowedClaims: ['none; unsupported intervention mode did not execute'],
      forbiddenClaims: input.manifest.forbiddenClaims,
      blockers: [`Unsupported governed probe intervention mode: ${input.manifest.mode}.`],
    });
  }

  if (input.dependency.status !== 'passed') {
    return Promise.resolve({
      schemaVersion: 'delivery-runner.governed-probe-report.v0',
      status: 'dependency-action-required',
      generatedAt: input.generatedAt,
      manifest: input.manifest,
      dependency: input.dependency,
      intervention: {
        mode: input.manifest.mode,
        applied: false,
        status: 'not-applicable',
      },
      sourceDiffClassification: {
        status: 'control',
        details: ['Noop-control mode applies no candidate intervention; source diff classification is control-only.'],
      },
      visualDiff: null,
      allowedClaims: ['runner dependency preflight executed'],
      forbiddenClaims: input.manifest.forbiddenClaims,
      blockers: [
        'Generated project dependencies are unavailable; run the dependency commands before browser visual evidence can be claimed.',
      ],
    });
  }

  if (input.manifest.mode === 'typography-stabilization-probe') {
    return createInterventionReport({
      ...input,
      applyIntervention: applyTypographyStabilizationProbe,
      interventionLabel: 'typography probe',
    });
  }

  if (input.manifest.mode === 'layout-stack-probe') {
    return createInterventionReport({
      ...input,
      applyIntervention: applyLayoutStackProbe,
      interventionLabel: 'layout probe',
    });
  }

  if (input.manifest.mode === 'responsive-constraints-probe') {
    return createInterventionReport({
      ...input,
      applyIntervention: applyResponsiveConstraintsProbe,
      interventionLabel: 'responsive probe',
    });
  }

  return createPassedNoopControlReport(input);
}

async function createInterventionReport(input: {
  manifest: GovernedProbeManifest;
  dependency: GovernedProbeDependencyPreflightResult;
  generatedAt: string;
  workspaceRoot: string;
  interventionLabel: string;
  applyIntervention: (input: {
    manifest: GovernedProbeManifest;
    workspaceRoot: string;
  }) => Promise<{
    applied: boolean;
    status: 'applied' | 'not-applicable';
    changedFiles: string[];
    sourceDiffStatus: 'expected-capability-drift' | 'unclassified';
    details: string[];
    blockers: string[];
  }>;
  executeVisualEvidence?: (input: {
    manifest: GovernedProbeManifest;
    workspaceRoot: string;
  }) => Promise<GovernedProbeVisualEvidence>;
}): Promise<GovernedProbeReport> {
  const intervention = await input.applyIntervention({
    manifest: input.manifest,
    workspaceRoot: input.workspaceRoot,
  });

  if (!intervention.applied) {
    return {
      schemaVersion: 'delivery-runner.governed-probe-report.v0',
      status: 'failed',
      generatedAt: input.generatedAt,
      manifest: input.manifest,
      dependency: input.dependency,
      intervention: {
        mode: input.manifest.mode,
        applied: false,
        status: intervention.status,
        changedFiles: intervention.changedFiles,
      },
      sourceDiffClassification: {
        status: intervention.sourceDiffStatus,
        details: intervention.details,
      },
      visualDiff: null,
      allowedClaims: [`none; ${input.interventionLabel} intervention did not execute`],
      forbiddenClaims: input.manifest.forbiddenClaims,
      blockers: intervention.blockers,
    };
  }

  if (!input.executeVisualEvidence) {
    return {
      schemaVersion: 'delivery-runner.governed-probe-report.v0',
      status: 'failed',
      generatedAt: input.generatedAt,
      manifest: input.manifest,
      dependency: input.dependency,
      intervention: {
        mode: input.manifest.mode,
        applied: true,
        status: intervention.status,
        changedFiles: intervention.changedFiles,
      },
      sourceDiffClassification: {
        status: intervention.sourceDiffStatus,
        details: intervention.details,
      },
      visualDiff: null,
      allowedClaims: [`${input.interventionLabel} source intervention executed`],
      forbiddenClaims: input.manifest.forbiddenClaims,
      blockers: [`Visual evidence executor is not configured; ${input.interventionLabel} cannot be ranked.`],
    };
  }

  const visualDiff = await input.executeVisualEvidence({
    manifest: input.manifest,
    workspaceRoot: input.workspaceRoot,
  });

  return {
    schemaVersion: 'delivery-runner.governed-probe-report.v0',
    status: visualDiff.status === 'passed' ? 'passed' : 'failed',
    generatedAt: input.generatedAt,
    manifest: input.manifest,
    dependency: input.dependency,
    intervention: {
      mode: input.manifest.mode,
      applied: true,
      status: intervention.status,
      changedFiles: intervention.changedFiles,
    },
    sourceDiffClassification: {
      status: intervention.sourceDiffStatus,
      details: intervention.details,
    },
    visualDiff,
    allowedClaims: input.manifest.allowedClaims,
    forbiddenClaims: input.manifest.forbiddenClaims,
    blockers: visualDiff.status === 'passed' ? [] : [`Visual evidence did not pass; ${input.interventionLabel} cannot be ranked.`],
  };
}

async function createPassedNoopControlReport(input: {
  manifest: GovernedProbeManifest;
  dependency: GovernedProbeDependencyPreflightResult;
  generatedAt: string;
  workspaceRoot: string;
  executeVisualEvidence?: (input: {
    manifest: GovernedProbeManifest;
    workspaceRoot: string;
  }) => Promise<GovernedProbeVisualEvidence>;
}): Promise<GovernedProbeReport> {
  if (!input.executeVisualEvidence) {
    return {
      schemaVersion: 'delivery-runner.governed-probe-report.v0',
      status: 'failed',
      generatedAt: input.generatedAt,
      manifest: input.manifest,
      dependency: input.dependency,
      intervention: {
        mode: input.manifest.mode,
        applied: false,
        status: 'not-applicable',
      },
      sourceDiffClassification: {
        status: 'control',
        details: ['Noop-control mode applies no candidate intervention; generated output remains default behavior.'],
      },
      visualDiff: null,
      allowedClaims: ['runner dependency preflight passed'],
      forbiddenClaims: input.manifest.forbiddenClaims,
      blockers: ['Visual evidence executor is not configured; noop-control cannot be reported as passed.'],
    };
  }

  const visualDiff = await input.executeVisualEvidence({
    manifest: input.manifest,
    workspaceRoot: input.workspaceRoot,
  });
  if (visualDiff.status !== 'passed') {
    return {
      schemaVersion: 'delivery-runner.governed-probe-report.v0',
      status: 'failed',
      generatedAt: input.generatedAt,
      manifest: input.manifest,
      dependency: input.dependency,
      intervention: {
        mode: input.manifest.mode,
        applied: false,
        status: 'not-applicable',
      },
      sourceDiffClassification: {
        status: 'control',
        details: ['Noop-control mode applies no candidate intervention; generated output remains default behavior.'],
      },
      visualDiff,
      allowedClaims: ['runner dependency preflight passed'],
      forbiddenClaims: input.manifest.forbiddenClaims,
      blockers: ['Visual evidence did not pass; noop-control cannot be reported as passed.'],
    };
  }

  return {
    schemaVersion: 'delivery-runner.governed-probe-report.v0',
    status: 'passed',
    generatedAt: input.generatedAt,
    manifest: input.manifest,
    dependency: input.dependency,
    intervention: {
      mode: input.manifest.mode,
      applied: false,
      status: 'not-applicable',
    },
    sourceDiffClassification: {
      status: 'control',
      details: ['Noop-control mode applies no candidate intervention; generated output remains default behavior.'],
    },
    visualDiff,
    allowedClaims: input.manifest.allowedClaims,
    forbiddenClaims: input.manifest.forbiddenClaims,
    blockers: [],
  };
}
