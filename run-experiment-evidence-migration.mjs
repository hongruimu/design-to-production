import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { createLegacyEvidenceCandidateFromFiles } from './packages/delivery-runner/src/experiment-evidence-candidate-files.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const candidates = [
  {
    experimentId: 'experiment-01-cruip-simple-light',
    files: {
      requirementId: 'REQ-EXP01-CRUIP',
      inventoryPath: 'examples/experiment-01-cruip-simple-light/evidence/accepted/artifact-inventory.json',
      sourceMetadataPath: 'examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/metadata.json',
      deliveryReportPath: 'examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json',
      environmentReportPath: 'examples/experiment-01-cruip-simple-light/artifacts/environment-report.json',
      verificationReportPath: 'examples/experiment-01-cruip-simple-light/artifacts/verification-report.json',
      evaluationPath: 'examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json',
      generatedSourceRoot: 'examples/experiment-01-cruip-simple-light/generated/cruip-simple-light',
    },
  },
  {
    experimentId: 'experiment-02-generalization-challenge',
    files: {
      requirementId: 'REQ-EXP02-GENERALIZATION',
      inventoryPath: 'examples/experiment-02-generalization-challenge/evidence/accepted/artifact-inventory.json',
      sourceMetadataPath: 'examples/experiment-02-generalization-challenge/artifacts/experiment-02-generalization-challenge/source/metadata.json',
      deliveryReportPath: 'examples/experiment-02-generalization-challenge/artifacts/delivery-report.json',
      environmentReportPath: 'examples/experiment-02-generalization-challenge/artifacts/environment-report.json',
      verificationReportPath: 'examples/experiment-02-generalization-challenge/artifacts/verification-report.json',
      responsiveReportPath: 'examples/experiment-02-generalization-challenge/artifacts/responsive/report.json',
      evaluationPath: 'examples/experiment-02-generalization-challenge/artifacts/generalization/evaluation.json',
      generatedSourceRoot: 'examples/experiment-02-generalization-challenge/generated/app',
    },
  },
];
const results = [];

for (const candidateConfig of candidates) {
  const candidate = await createLegacyEvidenceCandidateFromFiles({
    workspaceRoot: repoRoot,
    files: candidateConfig.files,
  });
  const outputRoot = path.join(
    repoRoot,
    'examples',
    candidateConfig.experimentId,
    'evidence',
    'candidates',
    'migration-v1'
  );

  await mkdir(outputRoot, { recursive: true });
  await writeJson(path.join(outputRoot, 'run-manifest.json'), candidate.runManifest);
  await writeJson(path.join(outputRoot, 'baseline-manifest.json'), candidate.baselineManifest);
  await writeJson(path.join(outputRoot, 'migration-report.json'), candidate.migrationReport);

  results.push({
    experimentId: candidateConfig.experimentId,
    runId: candidate.runManifest.runId,
    portableArchiveReady: candidate.migrationReport.portableArchiveReady,
    unresolved: candidate.migrationReport.unresolved,
    outputRoot: path.relative(repoRoot, outputRoot).split(path.sep).join('/'),
  });
}

console.log(JSON.stringify({
  schemaVersion: 'delivery-runner.experiment-evidence-migration-run.v1',
  status: 'candidates-written',
  results,
}, null, 2));

async function writeJson(filePath, value) {
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}
