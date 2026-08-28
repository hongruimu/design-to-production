export interface ExperimentProviderRefreshOperation {
  mode: 'provider-refresh';
  providerAccess: 'required';
  sourceExecution: 'provider-refresh';
  sourceProvenance: 'provider-backed-pending';
  acceptedEvidenceWrites: false;
  automaticAcceptance: false;
}

export function createExperimentProviderRefreshOperation(): ExperimentProviderRefreshOperation {
  return {
    mode: 'provider-refresh',
    providerAccess: 'required',
    sourceExecution: 'provider-refresh',
    sourceProvenance: 'provider-backed-pending',
    acceptedEvidenceWrites: false,
    automaticAcceptance: false,
  };
}
