import { access, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { resolveWorkspacePath, type GovernedProbeManifest } from './governed-probe-manifest.ts';
import type { GovernedProbeInterventionResult } from './governed-probe-intervention.ts';

const typographyProbeStart = '/* governed-typography-stabilization-probe:start */';
const typographyProbeEnd = '/* governed-typography-stabilization-probe:end */';
const typographyProbeBlock = `${typographyProbeStart}
html {
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}

body {
  font-synthesis: none;
}
${typographyProbeEnd}`;

export async function applyTypographyStabilizationProbe(input: {
  manifest: GovernedProbeManifest;
  workspaceRoot: string;
}): Promise<GovernedProbeInterventionResult> {
  const generatedProjectRoot = resolveWorkspacePath(input.workspaceRoot, input.manifest.generatedProjectRoot);
  const globalsPath = path.join(generatedProjectRoot, 'app', 'globals.css');

  if (!isInsideOrEqual(generatedProjectRoot, globalsPath)) {
    return blocked(`Typography probe target escaped generated project root: ${globalsPath}`);
  }
  if (!(await exists(globalsPath))) {
    return blocked(`Typography probe target app/globals.css is missing at ${globalsPath}.`);
  }

  const originalCss = await readFile(globalsPath, 'utf8');
  const nextCss = originalCss.includes(typographyProbeStart)
    ? originalCss
    : `${originalCss.trimEnd()}\n\n${typographyProbeBlock}\n`;

  if (nextCss !== originalCss) {
    await writeFile(globalsPath, nextCss, 'utf8');
  }

  return {
    applied: true,
    status: 'applied',
    changedFiles: [globalsPath],
    sourceDiffStatus: 'expected-capability-drift',
    details: [
      'Applied deterministic typography-only CSS stabilization block inside generated project root.',
      `Changed file: ${globalsPath}`,
    ],
    blockers: [],
  };
}

function blocked(message: string): GovernedProbeInterventionResult {
  return {
    applied: false,
    status: 'not-applicable',
    changedFiles: [],
    sourceDiffStatus: 'unclassified',
    details: [message],
    blockers: [message],
  };
}

async function exists(candidatePath: string): Promise<boolean> {
  try {
    await access(candidatePath);
    return true;
  } catch {
    return false;
  }
}

function isInsideOrEqual(root: string, candidatePath: string): boolean {
  const relativePath = path.relative(root, candidatePath);
  return relativePath === '' || (!relativePath.startsWith(`..${path.sep}`) && relativePath !== '..' && !path.isAbsolute(relativePath));
}
