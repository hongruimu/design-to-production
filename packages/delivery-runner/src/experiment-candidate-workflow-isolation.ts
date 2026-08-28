import path from 'node:path';

import type { LocalDeliveryWorkflowInput } from './index.ts';

export interface ExperimentCandidateAdditionalOutput {
  label: string;
  path: string;
}

export function assertExperimentCandidateWorkflowOutputs(input: {
  candidateRoot: string;
  workflowInput: LocalDeliveryWorkflowInput;
  additionalOutputPaths?: ExperimentCandidateAdditionalOutput[];
  rootLabel?: string;
}): void {
  const outputPaths = [
    ['artifact root', input.workflowInput.artifactRoot],
    ['design IR path', input.workflowInput.design.outputPath],
    ['generated project path', input.workflowInput.project.outputDirectory],
    ['environment report path', input.workflowInput.environment.reportPath],
    ['screenshot path', input.workflowInput.verification.screenshotPath],
    ['visual diff path', input.workflowInput.verification.diffPath],
    ['verification report path', input.workflowInput.verification.reportPath],
    ['deployment manifest path', input.workflowInput.deployment.manifestPath],
    ['delivery report path', input.workflowInput.deliveryReportPath],
  ] as const;

  for (const [label, outputPath] of outputPaths) {
    assertInsideCandidateRoot(
      input.candidateRoot,
      outputPath,
      label,
      input.rootLabel ?? 'candidate root'
    );
  }
  for (const output of input.additionalOutputPaths ?? []) {
    assertInsideCandidateRoot(
      input.candidateRoot,
      output.path,
      output.label,
      input.rootLabel ?? 'candidate root'
    );
  }
}

function assertInsideCandidateRoot(
  candidateRoot: string,
  outputPath: string,
  label: string,
  rootLabel: string
): void {
  const relativePath = path.relative(path.resolve(candidateRoot), path.resolve(outputPath));

  if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${path.sep}`)) {
    throw new Error(`${capitalize(label)} must be inside ${rootLabel}.`);
  }
}

function capitalize(value: string): string {
  return `${value.slice(0, 1).toUpperCase()}${value.slice(1)}`;
}
