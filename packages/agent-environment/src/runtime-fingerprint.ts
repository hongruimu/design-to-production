import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

import type { EnvironmentRuntimeFingerprint } from './types.ts';

const execFileAsync = promisify(execFile);
const lockfileNames = ['npm-shrinkwrap.json', 'package-lock.json'];

interface PlaywrightPackageJson {
  version?: string;
}

interface PlaywrightBrowsersJson {
  browsers?: Array<{
    name?: string;
    revision?: string;
    browserVersion?: string;
  }>;
}

export interface CollectRuntimeFingerprintInput {
  projectPath: string;
  packageManagerVersionProbe?: (projectPath: string) => Promise<string | undefined>;
  browserVersionProbe?: (projectPath: string) => Promise<string | undefined>;
}

export async function collectRuntimeFingerprint(
  input: CollectRuntimeFingerprintInput
): Promise<EnvironmentRuntimeFingerprint> {
  const projectPath = path.resolve(input.projectPath);
  const [npmVersion, playwrightVersion, chromiumVersion, chromium, lockfileSha256, projectManifestSha256] = await Promise.all([
    probeOptional(() => (input.packageManagerVersionProbe ?? probeNpmVersion)(projectPath)),
    probePlaywrightVersion(projectPath),
    probeOptional(() => (input.browserVersionProbe ?? probeChromiumVersion)(projectPath)),
    probeChromiumMetadata(projectPath),
    hashFirstAvailable(projectPath, lockfileNames),
    hashOptionalFile(path.join(projectPath, 'package.json')),
  ]);
  const fingerprint: EnvironmentRuntimeFingerprint = {
    nodeVersion: process.version,
  };

  assignIfAvailable(fingerprint, 'npmVersion', npmVersion);
  assignIfAvailable(fingerprint, 'playwrightVersion', playwrightVersion);
  assignIfAvailable(fingerprint, 'chromiumVersion', chromiumVersion);
  assignIfAvailable(fingerprint, 'chromiumRevision', chromium?.revision);
  assignIfAvailable(fingerprint, 'lockfileSha256', lockfileSha256);
  assignIfAvailable(fingerprint, 'projectManifestSha256', projectManifestSha256);

  return fingerprint;
}

async function probeNpmVersion(projectPath: string): Promise<string | undefined> {
  const { stdout } = await execFileAsync('npm', ['--version'], {
    cwd: projectPath,
    encoding: 'utf8',
  });
  return normalizeProbeValue(stdout);
}

async function probeChromiumVersion(projectPath: string): Promise<string | undefined> {
  const script = [
    "import { chromium } from 'playwright';",
    'const browser = await chromium.launch({ headless: true });',
    'try { process.stdout.write(browser.version()); } finally { await browser.close(); }',
  ].join('\n');
  const { stdout } = await execFileAsync(process.execPath, ['--input-type=module', '-e', script], {
    cwd: projectPath,
    encoding: 'utf8',
  });
  return normalizeProbeValue(stdout);
}

async function probePlaywrightVersion(projectPath: string): Promise<string | undefined> {
  for (const packageName of ['playwright', 'playwright-core']) {
    const packageJson = await readNearestNodeModuleJson<PlaywrightPackageJson>(
      projectPath,
      packageName,
      'package.json'
    );
    const version = normalizeProbeValue(packageJson?.version);

    if (version) {
      return version;
    }
  }

  return undefined;
}

async function probeChromiumMetadata(
  projectPath: string
): Promise<{ version?: string; revision?: string } | undefined> {
  const browsers = await readNearestNodeModuleJson<PlaywrightBrowsersJson>(
    projectPath,
    'playwright-core',
    'browsers.json'
  );
  const chromium = browsers?.browsers?.find((browser) => browser.name === 'chromium');

  if (!chromium) {
    return undefined;
  }

  const version = normalizeProbeValue(chromium.browserVersion);
  const revision = normalizeProbeValue(chromium.revision);
  return version || revision ? { version, revision } : undefined;
}

async function readNearestNodeModuleJson<T>(
  projectPath: string,
  packageName: string,
  fileName: string
): Promise<T | undefined> {
  return readOptionalJson<T>(path.join(projectPath, 'node_modules', packageName, fileName));
}

async function readOptionalJson<T>(filePath: string): Promise<T | undefined> {
  return probeOptional(async () => JSON.parse(await readFile(filePath, 'utf8')) as T);
}

async function hashFirstAvailable(directory: string, fileNames: string[]): Promise<string | undefined> {
  for (const fileName of fileNames) {
    const hash = await hashOptionalFile(path.join(directory, fileName));
    if (hash) {
      return hash;
    }
  }

  return undefined;
}

async function hashOptionalFile(filePath: string): Promise<string | undefined> {
  return probeOptional(async () => createHash('sha256').update(await readFile(filePath)).digest('hex'));
}

async function probeOptional<T>(probe: () => Promise<T | undefined>): Promise<T | undefined> {
  try {
    return await probe();
  } catch {
    return undefined;
  }
}

function normalizeProbeValue(value: string | undefined): string | undefined {
  const normalized = value?.trim();
  return normalized || undefined;
}

function assignIfAvailable<Key extends keyof EnvironmentRuntimeFingerprint>(
  fingerprint: EnvironmentRuntimeFingerprint,
  key: Key,
  value: EnvironmentRuntimeFingerprint[Key]
): void {
  if (value !== undefined) {
    fingerprint[key] = value;
  }
}
