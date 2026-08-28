import type { WorkflowEvidenceIdentity } from './workflow-run-identity.ts';

export interface Experiment02EvidenceIdentityConsistency {
  evidenceIdentity?: WorkflowEvidenceIdentity;
  blockers: string[];
}

export function evaluateExperiment02EvidenceIdentityConsistency(input: {
  deliveryIdentity?: WorkflowEvidenceIdentity;
  responsiveIdentity?: WorkflowEvidenceIdentity;
}): Experiment02EvidenceIdentityConsistency {
  const evidenceIdentity = input.deliveryIdentity ?? input.responsiveIdentity;

  if (!input.deliveryIdentity && !input.responsiveIdentity) {
    return { blockers: [] };
  }

  if (!input.deliveryIdentity) {
    return {
      evidenceIdentity,
      blockers: ['Delivery evidence identity is missing while responsive evidence has an identity.'],
    };
  }

  if (!input.responsiveIdentity) {
    return {
      evidenceIdentity,
      blockers: ['Responsive evidence identity is missing while delivery evidence has an identity.'],
    };
  }

  if (!sameEvidenceIdentity(input.deliveryIdentity, input.responsiveIdentity)) {
    return {
      evidenceIdentity,
      blockers: ['Responsive evidence identity does not match the delivery evidence identity.'],
    };
  }

  return { evidenceIdentity, blockers: [] };
}

function sameEvidenceIdentity(
  left: WorkflowEvidenceIdentity,
  right: WorkflowEvidenceIdentity
): boolean {
  return left.runId === right.runId
    && left.sourceId === right.sourceId
    && left.sourceArtifactHash === right.sourceArtifactHash
    && left.baselineHash === right.baselineHash;
}
