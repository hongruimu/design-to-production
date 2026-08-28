import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import { experimentEvidenceInventoryPolicies } from './packages/delivery-runner/src/experiment-evidence-inventory-config.ts';
import { createExperimentEvidenceInventory } from './packages/delivery-runner/src/experiment-evidence-inventory.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const results = [];

for (const policy of experimentEvidenceInventoryPolicies) {
  const inventory = await createExperimentEvidenceInventory({ workspaceRoot: repoRoot, policy });
  const outputPath = path.join(repoRoot, policy.experimentRoot, 'evidence', 'accepted', 'artifact-inventory.json');

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(inventory, null, 2)}\n`, 'utf8');

  results.push({
    experimentId: policy.experimentId,
    outputPath: path.relative(repoRoot, outputPath).split(path.sep).join('/'),
    summary: inventory.summary,
    unresolvedRules: inventory.unresolvedRules,
  });
}

console.log(JSON.stringify({
  schemaVersion: 'delivery-runner.experiment-artifact-inventory-run.v1',
  status: results.some((result) => result.unresolvedRules.some((rule) => rule.classification === 'required'))
    ? 'blocked'
    : 'ready-for-review',
  results,
}, null, 2));

if (results.some((result) => result.unresolvedRules.some((rule) => rule.classification === 'required'))) {
  process.exitCode = 1;
}
