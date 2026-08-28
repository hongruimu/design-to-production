export interface ExperimentBaselineOperation {
  mode: 'archive-check';
  readOnly: true;
  providerAccess: 'disabled';
  regeneration: false;
  acceptedEvidenceWrites: false;
}

export function createExperimentBaselineOperation(): ExperimentBaselineOperation {
  return {
    mode: 'archive-check',
    readOnly: true,
    providerAccess: 'disabled',
    regeneration: false,
    acceptedEvidenceWrites: false,
  };
}
