import { createHash } from 'node:crypto';
import { lstat, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

import { DEFAULT_EXCLUDED_DIRECTORY_NAMES, DIRECTORY_TREE_HASH_ALGORITHM } from './experiment-evidence-hashing.ts';
import {
  GENERATED_SOURCE_FORBIDDEN_CLAIMS,
  GENERATED_SOURCE_IMPLEMENTATION_ALLOWED_CLAIMS,
  missingGeneratedSourceDriftDecision,
  type GeneratedSourceDriftClassification,
  type GeneratedSourceDriftDecision,
  type GeneratedSourceDriftItem,
} from './generated-source-drift.ts';
import {
  classifyDependencyDrift,
  type DependencyDriftClassification,
} from './generated-source-dependency-drift.ts';
import type { GeneratedSourceBaselineSyncDriftDecisionSummary } from './generated-source-baseline-sync-drift-decision.ts';

export const GENERATED_SOURCE_COMPARATOR_SCHEMA_VERSION =
  'delivery-runner.generated-source-comparator.v1' as const;

export type GeneratedSourceDiffChangeType = 'added' | 'changed' | 'removed';

export interface GeneratedSourceComparatorExpectedCapability {
  label: string;
  paths: string[];
}

export interface CompareGeneratedSourceTreesInput {
  acceptedRoot: string;
  candidateRoot: string;
  generatedAt: string;
  expectedCapability?: GeneratedSourceComparatorExpectedCapability;
  excludedDirectoryNames?: Iterable<string>;
}

export interface GeneratedSourceTreeInventory {
  root: string;
  algorithm: typeof DIRECTORY_TREE_HASH_ALGORITHM;
  fileCount: number;
  sizeBytes: number;
  sha256: string;
  files: GeneratedSourceTreeFile[];
  excludedDirectoryNames: string[];
}

export interface GeneratedSourceTreeFile {
  path: string;
  sha256: string;
  sizeBytes: number;
}

export interface GeneratedSourceDiffItem {
  path: string;
  changeType: GeneratedSourceDiffChangeType;
  acceptedSha256?: string;
  candidateSha256?: string;
  acceptedSizeBytes?: number;
  candidateSizeBytes?: number;
  classification: GeneratedSourceDriftClassification;
  blocking: boolean;
  evidence: string[];
  owner: string;
}

export interface GeneratedSourceComparatorReport {
  schemaVersion: typeof GENERATED_SOURCE_COMPARATOR_SCHEMA_VERSION;
  generatedAt: string;
  comparedRoots: {
    acceptedRoot: string;
    candidateRoot: string;
  };
  inventory: {
    accepted: GeneratedSourceTreeInventory;
    candidate: GeneratedSourceTreeInventory;
  };
  diff: {
    method: 'sha256-relative-path-file-digest-v1';
    items: GeneratedSourceDiffItem[];
  };
  generatedSourceDrift: GeneratedSourceDriftDecision;
  baselineSyncDriftDecision?: GeneratedSourceBaselineSyncDriftDecisionSummary;
}

export interface GeneratedSourceComparatorUnavailableReport {
  schemaVersion: typeof GENERATED_SOURCE_COMPARATOR_SCHEMA_VERSION;
  generatedAt: string;
  status: 'missing-evidence';
  comparedRoots: {
    acceptedRoot?: string;
    candidateRoot?: string;
  };
  diff: {
    method: 'sha256-relative-path-file-digest-v1';
    items: [];
  };
  missingInputs: string[];
  owner: string;
  recoveryCommand: string;
  generatedSourceDrift: GeneratedSourceDriftDecision;
}

export type GeneratedSourceComparatorEvidence =
  | GeneratedSourceComparatorReport
  | GeneratedSourceComparatorUnavailableReport;

interface ClassifiedDrift {
  classification: GeneratedSourceDriftClassification;
  semanticRisk: GeneratedSourceDriftItem['semanticRisk'];
  blocking: boolean;
  evidence: string[];
  owner: string;
  nextAction?: string;
}

interface TreeEntry extends GeneratedSourceTreeFile {
  absolutePath: string;
}

export async function compareGeneratedSourceTrees(
  input: CompareGeneratedSourceTreesInput
): Promise<GeneratedSourceComparatorReport> {
  const excludedDirectoryNames = [
    ...(input.excludedDirectoryNames ?? DEFAULT_EXCLUDED_DIRECTORY_NAMES),
  ].sort((left, right) => left.localeCompare(right));
  const [acceptedEntries, candidateEntries] = await Promise.all([
    collectTreeEntries(input.acceptedRoot, input.acceptedRoot, new Set(excludedDirectoryNames)),
    collectTreeEntries(input.candidateRoot, input.candidateRoot, new Set(excludedDirectoryNames)),
  ]);
  const accepted = createInventory(input.acceptedRoot, acceptedEntries, excludedDirectoryNames);
  const candidate = createInventory(input.candidateRoot, candidateEntries, excludedDirectoryNames);
  const acceptedByPath = new Map(acceptedEntries.map((entry) => [entry.path, entry]));
  const candidateByPath = new Map(candidateEntries.map((entry) => [entry.path, entry]));
  const changedPaths = [...new Set([
    ...acceptedEntries.map((entry) => entry.path),
    ...candidateEntries.map((entry) => entry.path),
  ])].sort((left, right) => left.localeCompare(right));
  const dependencyClassifications = await classifyDependencyDrift({
    acceptedRoot: input.acceptedRoot,
    candidateRoot: input.candidateRoot,
    changedPaths,
  });
  const dependencyByPath = new Map(dependencyClassifications.map((item) => [item.path, item]));
  const diffItems: GeneratedSourceDiffItem[] = [];
  const driftItems: GeneratedSourceDriftItem[] = [];

  for (const relativePath of changedPaths) {
    const acceptedEntry = acceptedByPath.get(relativePath);
    const candidateEntry = candidateByPath.get(relativePath);
    const changeType = readChangeType(acceptedEntry, candidateEntry);
    if (!changeType) {
      continue;
    }

    const classified = await classifyDiffItem({
      relativePath,
      acceptedEntry,
      candidateEntry,
      acceptedRoot: input.acceptedRoot,
      candidateRoot: input.candidateRoot,
      expectedCapability: input.expectedCapability,
      dependencyClassification: dependencyByPath.get(relativePath),
    });
    diffItems.push({
      path: relativePath,
      changeType,
      ...(acceptedEntry ? {
        acceptedSha256: acceptedEntry.sha256,
        acceptedSizeBytes: acceptedEntry.sizeBytes,
      } : {}),
      ...(candidateEntry ? {
        candidateSha256: candidateEntry.sha256,
        candidateSizeBytes: candidateEntry.sizeBytes,
      } : {}),
      classification: classified.classification,
      blocking: classified.blocking,
      evidence: classified.evidence,
      owner: classified.owner,
    });
    driftItems.push({
      path: relativePath,
      classification: classified.classification,
      semanticRisk: classified.semanticRisk,
      blocking: classified.blocking,
      evidence: classified.evidence,
      owner: classified.owner,
      ...(classified.nextAction ? { nextAction: classified.nextAction } : {}),
      allowedClaims: classified.blocking ? [] : [...GENERATED_SOURCE_IMPLEMENTATION_ALLOWED_CLAIMS],
      forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
    });
  }

  return {
    schemaVersion: GENERATED_SOURCE_COMPARATOR_SCHEMA_VERSION,
    generatedAt: input.generatedAt,
    comparedRoots: {
      acceptedRoot: input.acceptedRoot,
      candidateRoot: input.candidateRoot,
    },
    inventory: { accepted, candidate },
    diff: {
      method: DIRECTORY_TREE_HASH_ALGORITHM,
      items: diffItems,
    },
    generatedSourceDrift: createDriftDecision(driftItems),
  };
}

export function createGeneratedSourceComparatorUnavailableReport(input: {
  generatedAt: string;
  acceptedRoot?: string;
  candidateRoot?: string;
  missingInputs: string[];
  recoveryCommand: string;
}): GeneratedSourceComparatorUnavailableReport {
  const reason = `Generated-source comparator cannot compare source trees: ${input.missingInputs.join(', ')}.`;
  return {
    schemaVersion: GENERATED_SOURCE_COMPARATOR_SCHEMA_VERSION,
    generatedAt: input.generatedAt,
    status: 'missing-evidence',
    comparedRoots: {
      ...(input.acceptedRoot ? { acceptedRoot: input.acceptedRoot } : {}),
      ...(input.candidateRoot ? { candidateRoot: input.candidateRoot } : {}),
    },
    diff: {
      method: DIRECTORY_TREE_HASH_ALGORITHM,
      items: [],
    },
    missingInputs: input.missingInputs,
    owner: 'delivery-runner',
    recoveryCommand: input.recoveryCommand,
    generatedSourceDrift: missingGeneratedSourceDriftDecision(
      `${reason} Recovery: ${input.recoveryCommand}`
    ),
  };
}

async function classifyDiffItem(input: {
  relativePath: string;
  acceptedEntry?: TreeEntry;
  candidateEntry?: TreeEntry;
  acceptedRoot: string;
  candidateRoot: string;
  expectedCapability?: GeneratedSourceComparatorExpectedCapability;
  dependencyClassification?: DependencyDriftClassification;
}): Promise<ClassifiedDrift> {
  if (input.expectedCapability && matchesExpectedCapability(input.relativePath, input.expectedCapability.paths)) {
    return {
      classification: 'expected-capability-drift',
      semanticRisk: 'output',
      blocking: false,
      evidence: [
        `Path is in expected capability ${input.expectedCapability.label}: ${input.relativePath}.`,
        'Candidate completion still requires passed visual diff evidence for output-affecting capability drift.',
      ],
      owner: 'project-generator',
    };
  }

  if (input.dependencyClassification) {
    return input.dependencyClassification;
  }

  if (isMetadataPath(input.relativePath)) {
    return {
      classification: 'metadata-path-drift',
      semanticRisk: 'low',
      blocking: false,
      evidence: [`${input.relativePath} is recognized as generated metadata or provenance output.`],
      owner: 'delivery-runner',
    };
  }

  if (input.acceptedEntry && input.candidateEntry) {
    const [acceptedContent, candidateContent] = await Promise.all([
      readFile(path.join(input.acceptedRoot, input.relativePath), 'utf8'),
      readFile(path.join(input.candidateRoot, input.relativePath), 'utf8'),
    ]);
    if (isFormatOnlyDrift(input.relativePath, acceptedContent, candidateContent)) {
      return {
        classification: 'format-only-drift',
        semanticRisk: 'low',
        blocking: false,
        evidence: [`${input.relativePath} differs only after deterministic file-type-specific formatting normalization.`],
        owner: 'delivery-runner',
      };
    }
  }

  return {
    classification: 'semantic-output-drift',
    semanticRisk: 'output',
    blocking: true,
    evidence: [`${input.relativePath} may affect generated runtime or rendered output.`],
    owner: 'project-generator',
    nextAction: 'classify this generated-source drift before candidate completion',
  };
}

function createDriftDecision(items: GeneratedSourceDriftItem[]): GeneratedSourceDriftDecision {
  if (items.length === 0) {
    return {
      status: 'none',
      items: [],
      reasons: [],
      allowedClaims: ['Generated source matches the accepted generated-source baseline.'],
      forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
    };
  }

  const blockingItems = items.filter((item) => item.blocking);
  return {
    status: blockingItems.length > 0 ? 'blocking' : 'non-blocking',
    items,
    reasons: blockingItems.map((item) => (
      `${item.path} is ${item.classification}; ${item.nextAction ?? 'classify or split before candidate completion'}.`
    )),
    allowedClaims: blockingItems.length > 0 ? [] : [...GENERATED_SOURCE_IMPLEMENTATION_ALLOWED_CLAIMS],
    forbiddenClaims: [...GENERATED_SOURCE_FORBIDDEN_CLAIMS],
  };
}

function createInventory(
  root: string,
  entries: TreeEntry[],
  excludedDirectoryNames: string[]
): GeneratedSourceTreeInventory {
  const hash = createHash('sha256');
  const files = entries
    .map(({ path: relativePath, sha256, sizeBytes }) => ({ path: relativePath, sha256, sizeBytes }))
    .sort((left, right) => left.path.localeCompare(right.path));

  for (const file of files) {
    hash.update(file.path);
    hash.update('\0');
    hash.update(file.sha256);
    hash.update('\n');
  }

  return {
    root,
    algorithm: DIRECTORY_TREE_HASH_ALGORITHM,
    fileCount: files.length,
    sizeBytes: files.reduce((total, file) => total + file.sizeBytes, 0),
    sha256: hash.digest('hex'),
    files,
    excludedDirectoryNames,
  };
}

async function collectTreeEntries(
  rootPath: string,
  currentPath: string,
  excludedDirectoryNames: Set<string>
): Promise<TreeEntry[]> {
  const directoryEntries = await readdir(currentPath, { withFileTypes: true });
  const collected: TreeEntry[] = [];

  for (const directoryEntry of directoryEntries) {
    if (directoryEntry.isDirectory() && excludedDirectoryNames.has(directoryEntry.name)) {
      continue;
    }

    const entryPath = path.join(currentPath, directoryEntry.name);
    const entryStat = await lstat(entryPath);

    if (entryStat.isSymbolicLink()) {
      throw new Error(`Cannot compare symbolic link in generated source tree: ${entryPath}`);
    }

    if (entryStat.isDirectory()) {
      collected.push(...await collectTreeEntries(rootPath, entryPath, excludedDirectoryNames));
      continue;
    }

    if (entryStat.isFile()) {
      collected.push({
        path: path.relative(rootPath, entryPath).split(path.sep).join('/'),
        absolutePath: entryPath,
        sha256: createHash('sha256').update(await readFile(entryPath)).digest('hex'),
        sizeBytes: entryStat.size,
      });
    }
  }

  return collected.sort((left, right) => left.path.localeCompare(right.path));
}

function readChangeType(
  acceptedEntry: TreeEntry | undefined,
  candidateEntry: TreeEntry | undefined
): GeneratedSourceDiffChangeType | undefined {
  if (!acceptedEntry && candidateEntry) {
    return 'added';
  }
  if (acceptedEntry && !candidateEntry) {
    return 'removed';
  }
  if (acceptedEntry && candidateEntry && acceptedEntry.sha256 !== candidateEntry.sha256) {
    return 'changed';
  }
  return undefined;
}

function matchesExpectedCapability(relativePath: string, paths: string[]): boolean {
  return paths.some((expectedPath) => {
    const normalized = normalizeRelativePath(expectedPath);
    return relativePath === normalized || relativePath.startsWith(`${normalized}/`);
  });
}

function isMetadataPath(relativePath: string): boolean {
  const basename = path.posix.basename(relativePath).toLowerCase();
  return basename.endsWith('.map')
    || basename === 'run-manifest.json'
    || basename === 'baseline-comparison.json'
    || relativePath.startsWith('reports/')
    || relativePath.startsWith('.next/');
}

function normalizeRelativePath(relativePath: string): string {
  return relativePath.split(path.sep).join('/').replace(/^\.\//, '').replace(/\/$/, '');
}

function isFormatOnlyDrift(
  relativePath: string,
  acceptedContent: string,
  candidateContent: string
): boolean {
  if (isCodeLikeGeneratedSourcePath(relativePath)) {
    return false;
  }

  if (path.posix.extname(relativePath).toLowerCase() === '.json') {
    const acceptedJson = stableJsonParse(acceptedContent);
    const candidateJson = stableJsonParse(candidateContent);
    return acceptedJson !== undefined && acceptedJson === candidateJson;
  }

  return false;
}

function isCodeLikeGeneratedSourcePath(relativePath: string): boolean {
  return new Set([
    '.js',
    '.jsx',
    '.ts',
    '.tsx',
    '.mjs',
    '.cjs',
    '.mts',
    '.cts',
    '.css',
    '.scss',
    '.sass',
    '.less',
    '.html',
    '.htm',
    '.svg',
  ]).has(path.posix.extname(relativePath).toLowerCase());
}

function stableJsonParse(content: string): string | undefined {
  try {
    return stableJson(JSON.parse(content) as unknown);
  } catch {
    return undefined;
  }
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
