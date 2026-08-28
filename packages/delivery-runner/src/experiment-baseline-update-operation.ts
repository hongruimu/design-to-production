export interface ExperimentBaselineUpdateOperation {
  mode: 'baseline-update';
  readOnly: false;
  providerAccess: 'disabled';
  regeneration: false;
  acceptedEvidenceWrites: true;
  automaticAcceptance: false;
  candidateRunId: string;
  reason: string;
}

export function createExperimentBaselineUpdateOperation(input: {
  candidateRunId: string;
  reason: string;
}): ExperimentBaselineUpdateOperation {
  const candidateRunId = input.candidateRunId.trim();
  const reason = input.reason.trim();

  if (!candidateRunId) {
    throw new Error('Candidate run id is required for baseline update.');
  }
  if (!reason) {
    throw new Error('Baseline update reason is required.');
  }

  return {
    mode: 'baseline-update',
    readOnly: false,
    providerAccess: 'disabled',
    regeneration: false,
    acceptedEvidenceWrites: true,
    automaticAcceptance: false,
    candidateRunId,
    reason,
  };
}
