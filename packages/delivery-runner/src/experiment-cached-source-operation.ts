export interface ExperimentCachedSourceOperation {
  mode: 'cached-source';
  providerAccess: 'disabled';
  sourceExecution: 'reuse';
  sourceProvenance: 'provider-backed';
  acceptedEvidenceWrites: false;
}

export function createExperimentCachedSourceOperation(): ExperimentCachedSourceOperation {
  return {
    mode: 'cached-source',
    providerAccess: 'disabled',
    sourceExecution: 'reuse',
    sourceProvenance: 'provider-backed',
    acceptedEvidenceWrites: false,
  };
}
