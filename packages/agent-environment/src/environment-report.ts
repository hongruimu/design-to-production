import path from 'node:path';

import type { CreateEnvironmentReportInput, EnvironmentReport } from './types.ts';

export function createEnvironmentReport(input: CreateEnvironmentReportInput): EnvironmentReport {
  const packageManager = input.packageManager ?? 'npm';
  const scripts = input.packageJson.scripts ?? {};
  const buildCommand = scripts.build ? `${packageManager} run build` : null;
  const devCommand = scripts.dev ? `${packageManager} run dev` : null;
  const startCommand = scripts.start ? `${packageManager} run start` : null;
  const issues: string[] = [];

  if (!buildCommand) {
    issues.push('Missing build script; build availability is false.');
  }

  if (!devCommand && !startCommand) {
    issues.push('Missing dev or start script; run availability is false.');
  }

  return {
    schemaVersion: 'agent-environment.report.v0',
    generatedAt: input.generatedAt ?? new Date().toISOString(),
    ...(input.evidenceIdentity ? { evidenceIdentity: { ...input.evidenceIdentity } } : {}),
    project: {
      path: path.resolve(input.projectPath),
      packageName: input.packageJson.name ?? path.basename(path.resolve(input.projectPath)),
    },
    packageManager,
    commands: {
      install: `${packageManager} install`,
      build: buildCommand,
      dev: devCommand,
      start: startCommand,
    },
    runtime: {
      node: {
        minimumVersion: '>=24.0.0',
      },
    },
    runtimeFingerprint: input.runtimeFingerprint ?? {
      nodeVersion: process.version,
    },
    isolation: {
      type: 'docker',
      image: input.dockerImage ?? 'node:24-bookworm',
    },
    browser: {
      available: true,
      engine: input.browserEngine ?? 'chromium',
      headless: input.browserHeadless ?? true,
    },
    availability: {
      install: true,
      build: Boolean(buildCommand),
      run: Boolean(devCommand || startCommand),
      browser: true,
    },
    issues,
  };
}
