export interface GovernedProbeInterventionResult {
  applied: boolean;
  status: 'applied' | 'not-applicable';
  changedFiles: string[];
  sourceDiffStatus: 'expected-capability-drift' | 'unclassified';
  details: string[];
  blockers: string[];
}
