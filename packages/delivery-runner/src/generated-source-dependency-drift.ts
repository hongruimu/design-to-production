import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type { GeneratedSourceDriftItem } from './generated-source-drift.ts';

export interface ClassifyDependencyDriftInput {
  acceptedRoot: string;
  candidateRoot: string;
  changedPaths: string[];
}

export interface DependencyDriftClassification {
  classification: GeneratedSourceDriftItem['classification'];
  semanticRisk: GeneratedSourceDriftItem['semanticRisk'];
  blocking: boolean;
  evidence: string[];
  owner: string;
  nextAction?: string;
}

const PACKAGE_MANIFEST_PATH = 'package.json';
const LOCKFILE_PATHS = new Set([
  'package-lock.json',
  'npm-shrinkwrap.json',
  'pnpm-lock.yaml',
  'yarn.lock',
]);

const RUNTIME_MANIFEST_FIELDS = [
  'dependencies',
  'devDependencies',
  'optionalDependencies',
  'peerDependencies',
  'overrides',
  'resolutions',
  'packageManager',
  'engines',
  'type',
  'scripts',
] as const;

export async function classifyDependencyDrift(
  input: ClassifyDependencyDriftInput
): Promise<Array<DependencyDriftClassification & { path: string }>> {
  const changedDependencyPaths = input.changedPaths.filter(isDependencyPath);
  if (changedDependencyPaths.length === 0) {
    return [];
  }

  const packageManifestChanged = changedDependencyPaths.includes(PACKAGE_MANIFEST_PATH);
  if (packageManifestChanged) {
    const sameRuntimeFields = await packageManifestRuntimeFieldsAreEqual(
      path.join(input.acceptedRoot, PACKAGE_MANIFEST_PATH),
      path.join(input.candidateRoot, PACKAGE_MANIFEST_PATH)
    );
    if (!sameRuntimeFields) {
      return changedDependencyPaths.map((changedPath) => ({
        path: changedPath,
        classification: 'semantic-output-drift',
        semanticRisk: 'output',
        blocking: true,
        evidence: ['Package manifest runtime fields changed; dependency semantics may affect generated output.'],
        owner: 'agent-environment',
        nextAction: 'split dependency/runtime change or prove runtime equivalence before candidate completion',
      }));
    }
  }

  return changedDependencyPaths.map((changedPath) => ({
    path: changedPath,
    classification: 'dependency-drift',
    semanticRisk: 'low',
    blocking: false,
    evidence: [
      packageManifestChanged
        ? 'Package manifest runtime fields are unchanged; dependency drift is limited to non-runtime manifest fields or lockfile resolution metadata.'
        : 'Package manifest runtime fields are unchanged; lockfile-only dependency drift is tracked as non-blocking evidence.',
    ],
    owner: 'agent-environment',
  }));
}

function isDependencyPath(relativePath: string): boolean {
  return relativePath === PACKAGE_MANIFEST_PATH || LOCKFILE_PATHS.has(relativePath);
}

async function packageManifestRuntimeFieldsAreEqual(
  acceptedPackageJsonPath: string,
  candidatePackageJsonPath: string
): Promise<boolean> {
  const [acceptedPackageJson, candidatePackageJson] = await Promise.all([
    readJsonObject(acceptedPackageJsonPath),
    readJsonObject(candidatePackageJsonPath),
  ]);
  return stableJson(projectRuntimeFields(acceptedPackageJson)) === stableJson(projectRuntimeFields(candidatePackageJson));
}

async function readJsonObject(filePath: string): Promise<Record<string, unknown>> {
  try {
    const parsed = JSON.parse(await readFile(filePath, 'utf8')) as unknown;
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : {};
  } catch {
    return {};
  }
}

function projectRuntimeFields(packageJson: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    RUNTIME_MANIFEST_FIELDS.map((field) => [field, packageJson[field]])
  );
}

function stableJson(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableJson).join(',')}]`;
  }
  if (value && typeof value === 'object') {
    return `{${Object.entries(value as Record<string, unknown>)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, child]) => `${JSON.stringify(key)}:${stableJson(child)}`)
      .join(',')}}`;
  }
  return JSON.stringify(value);
}
