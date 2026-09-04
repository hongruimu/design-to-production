#!/usr/bin/env node

import { runGovernedProbeFromManifestFile } from './packages/delivery-runner/src/governed-probe-runner.ts';

const manifestFlagIndex = process.argv.indexOf('--manifest');
const manifestPath = manifestFlagIndex >= 0 ? process.argv[manifestFlagIndex + 1] : '';

if (!manifestPath) {
  console.error('Usage: node --experimental-strip-types ./run-governed-probe.mjs --manifest <probe-manifest.json>');
  process.exit(2);
}

try {
  const report = await runGovernedProbeFromManifestFile({
    workspaceRoot: process.cwd(),
    manifestPath,
  });
  console.log(JSON.stringify(report, null, 2));
  if (report.status !== 'passed') {
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
