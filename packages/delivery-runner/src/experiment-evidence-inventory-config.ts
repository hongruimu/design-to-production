import type {
  ExperimentEvidenceInventoryPolicy,
  ExperimentEvidenceInventoryRule,
} from './experiment-evidence-inventory.ts';

export const experimentEvidenceInventoryPolicies: ExperimentEvidenceInventoryPolicy[] = [
  createExperiment01InventoryPolicy(),
  createExperiment02InventoryPolicy(),
];

function createExperiment01InventoryPolicy(): ExperimentEvidenceInventoryPolicy {
  return {
    experimentId: 'experiment-01-cruip-simple-light',
    experimentRoot: 'examples/experiment-01-cruip-simple-light',
    scanRoots: ['artifacts', 'generated', 'source'],
    rules: [
      requiredPrefix(
        'source/fonts',
        'evidence/accepted/source/fonts',
        'Bundled fonts required for deterministic offline rendering.'
      ),
      requiredPrefix(
        'artifacts/experiment-01-cruip-simple-light/source',
        'evidence/accepted/source',
        'Frozen provider-backed source evidence.'
      ),
      requiredFile('artifacts/design-ir.json', 'evidence/accepted/reports/design-ir.json', 'design-ir'),
      requiredFile(
        'artifacts/environment-report.json',
        'evidence/accepted/reports/environment-report.json',
        'environment-report'
      ),
      requiredFile(
        'artifacts/verification-report.json',
        'evidence/accepted/reports/verification-report.json',
        'verification-report'
      ),
      requiredFile(
        'artifacts/delivery-report.json',
        'evidence/accepted/reports/delivery-report.json',
        'delivery-report'
      ),
      requiredFile(
        'artifacts/deploy-dry-run.json',
        'evidence/accepted/reports/deploy-dry-run.json',
        'deployment-report'
      ),
      requiredFile(
        'artifacts/visual-refinement-loop/evaluation.json',
        'evidence/accepted/reports/evaluation.json',
        'evaluation-report'
      ),
      requiredFile(
        'artifacts/screenshots/home-workflow.png',
        'evidence/accepted/visual/home.png',
        'screenshot'
      ),
      requiredFile(
        'artifacts/diff/home-workflow.png',
        'evidence/accepted/visual/home-diff.png',
        'visual-diff'
      ),
      optionalFile(
        'artifacts/build.log',
        'evidence/accepted/reports/build.log',
        'build-log',
        'Persisted build diagnostics are optional evidence.'
      ),
      regenerablePrefix('generated/cruip-simple-light'),
    ],
  };
}

function createExperiment02InventoryPolicy(): ExperimentEvidenceInventoryPolicy {
  return {
    experimentId: 'experiment-02-generalization-challenge',
    experimentRoot: 'examples/experiment-02-generalization-challenge',
    scanRoots: ['artifacts', 'generated'],
    rules: [
      requiredPrefix(
        'artifacts/experiment-02-generalization-challenge/source',
        'evidence/accepted/source',
        'Frozen provider-backed source evidence.'
      ),
      requiredFile('artifacts/design-ir.json', 'evidence/accepted/reports/design-ir.json', 'design-ir'),
      requiredFile(
        'artifacts/environment-report.json',
        'evidence/accepted/reports/environment-report.json',
        'environment-report'
      ),
      requiredFile(
        'artifacts/verification-report.json',
        'evidence/accepted/reports/verification-report.json',
        'verification-report'
      ),
      requiredFile(
        'artifacts/delivery-report.json',
        'evidence/accepted/reports/delivery-report.json',
        'delivery-report'
      ),
      requiredFile(
        'artifacts/deploy-dry-run.json',
        'evidence/accepted/reports/deploy-dry-run.json',
        'deployment-report'
      ),
      requiredFile(
        'artifacts/responsive/report.json',
        'evidence/accepted/reports/responsive-report.json',
        'responsive-report'
      ),
      requiredFile(
        'artifacts/generalization/comparison.json',
        'evidence/accepted/reports/generalization-comparison.json',
        'other'
      ),
      requiredFile(
        'artifacts/generalization/evaluation.json',
        'evidence/accepted/reports/evaluation.json',
        'evaluation-report'
      ),
      requiredFile(
        'artifacts/generalization/failure-taxonomy.json',
        'evidence/accepted/reports/failure-taxonomy.json',
        'other'
      ),
      requiredFile(
        'artifacts/screenshots/home-workflow.png',
        'evidence/accepted/visual/home.png',
        'screenshot'
      ),
      requiredFile(
        'artifacts/screenshots/mobile-workflow.png',
        'evidence/accepted/visual/mobile.png',
        'screenshot'
      ),
      requiredFile(
        'artifacts/diff/home-workflow.png',
        'evidence/accepted/visual/home-diff.png',
        'visual-diff'
      ),
      optionalFile(
        'artifacts/experiment-02-generalization-challenge/build.log',
        'evidence/accepted/reports/build.log',
        'build-log',
        'The legacy report references this missing diagnostic log; migration must not fabricate it.'
      ),
      regenerablePrefix('generated/app'),
    ],
  };
}

function requiredPrefix(
  source: string,
  acceptedTarget: string,
  reason: string
): ExperimentEvidenceInventoryRule {
  return {
    source,
    match: 'prefix',
    classification: 'required',
    storage: 'git',
    acceptedTarget,
    reason,
  };
}

function requiredFile(
  source: string,
  acceptedTarget: string,
  role: NonNullable<ExperimentEvidenceInventoryRule['role']>
): ExperimentEvidenceInventoryRule {
  return {
    source,
    match: 'file',
    classification: 'required',
    storage: 'git',
    acceptedTarget,
    role,
    reason: 'Required accepted workflow evidence.',
  };
}

function optionalFile(
  source: string,
  acceptedTarget: string,
  role: NonNullable<ExperimentEvidenceInventoryRule['role']>,
  reason: string
): ExperimentEvidenceInventoryRule {
  return {
    source,
    match: 'file',
    classification: 'optional',
    storage: 'git',
    acceptedTarget,
    role,
    reason,
  };
}

function regenerablePrefix(source: string): ExperimentEvidenceInventoryRule {
  return {
    source,
    match: 'prefix',
    classification: 'regenerable',
    storage: 'regenerable',
    reason: 'Generated project source is reproduced and verified by deterministic tree hash.',
  };
}
