import { readFile } from 'node:fs/promises';
import process from 'node:process';

import { runLocalDeliveryWorkflow, type LocalDeliveryWorkflowInput } from './index.ts';

const usage = `Usage: npm run workflow -- --config <workflow-config.json>

Runs the local source-to-report delivery workflow from a JSON config.`;

async function main(): Promise<void> {
  const configPath = optionValue('--config');

  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    console.log(usage);
    return;
  }

  if (!configPath) {
    throw new Error('Missing required --config <workflow-config.json> argument.');
  }

  const input = JSON.parse(await readFile(configPath, 'utf8')) as LocalDeliveryWorkflowInput;
  const result = await runLocalDeliveryWorkflow(input);

  console.log(JSON.stringify({
    status: result.status,
    paths: result.paths,
    readyForReview: result.deliveryReport.summary.readyForReview,
    blockers: result.deliveryReport.summary.blockers,
  }, null, 2));

  if (result.status !== 'passed') {
    process.exitCode = 1;
  }
}

function optionValue(name: string): string | null {
  const index = process.argv.indexOf(name);

  if (index === -1) {
    return null;
  }

  return process.argv[index + 1] ?? null;
}

await main();
