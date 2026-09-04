import { access, readFile } from 'node:fs/promises';
import path from 'node:path';

export type GovernedProbeDependencyPreflightStatus = 'passed' | 'dependency-action-required';

export interface GovernedProbeDependencyPreflightResult {
  status: GovernedProbeDependencyPreflightStatus;
  projectRoot: string;
  missingPackages: string[];
  commands: string[];
  issues: string[];
}

const defaultRequiredPackages = ['next', 'react', 'react-dom', 'playwright'];

export async function preflightGovernedProbeDependencies(input: {
  projectRoot: string;
  requiredPackages?: string[];
}): Promise<GovernedProbeDependencyPreflightResult> {
  const projectRoot = path.resolve(input.projectRoot);
  const requiredPackages = input.requiredPackages ?? defaultRequiredPackages;
  const issues: string[] = [];
  const missingPackages: string[] = [];

  const packageJsonPath = path.join(projectRoot, 'package.json');
  const packageJson = await readPackageJson(packageJsonPath, issues);
  if (!packageJson) {
    return actionRequired(projectRoot, requiredPackages, ['Generated project package.json is missing.']);
  }

  const scripts = record(packageJson.scripts);
  if (typeof scripts?.build !== 'string') {
    issues.push('Generated project package.json must include a build script.');
  }
  if (typeof scripts?.dev !== 'string' && typeof scripts?.start !== 'string') {
    issues.push('Generated project package.json must include a dev or start script for browser render.');
  }
  if (!(await hasLockfile(projectRoot))) {
    issues.push('Generated project lockfile is missing; run npm install before claiming deterministic browser evidence.');
  }

  for (const packageName of requiredPackages) {
    if (!(await exists(path.join(projectRoot, 'node_modules', ...packageName.split('/'), 'package.json')))) {
      missingPackages.push(packageName);
    }
  }

  if (issues.length > 0 || missingPackages.length > 0) {
    return actionRequired(projectRoot, missingPackages, issues);
  }

  return {
    status: 'passed',
    projectRoot,
    missingPackages: [],
    commands: [],
    issues: [],
  };
}

function actionRequired(
  projectRoot: string,
  missingPackages: string[],
  issues: string[]
): GovernedProbeDependencyPreflightResult {
  return {
    status: 'dependency-action-required',
    projectRoot,
    missingPackages: [...new Set(missingPackages)].sort(),
    commands: [
      `cd ${projectRoot}`,
      'npm install',
      ...(missingPackages.includes('playwright') ? ['npm install playwright --save-dev'] : []),
    ],
    issues,
  };
}

async function readPackageJson(packageJsonPath: string, issues: string[]): Promise<Record<string, unknown> | null> {
  try {
    return JSON.parse(await readFile(packageJsonPath, 'utf8')) as Record<string, unknown>;
  } catch (error) {
    issues.push(`Unable to read generated project package.json: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}

async function exists(candidatePath: string): Promise<boolean> {
  try {
    await access(candidatePath);
    return true;
  } catch {
    return false;
  }
}

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

async function hasLockfile(projectRoot: string): Promise<boolean> {
  for (const lockfileName of ['package-lock.json', 'npm-shrinkwrap.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lockb']) {
    if (await exists(path.join(projectRoot, lockfileName))) {
      return true;
    }
  }
  return false;
}
