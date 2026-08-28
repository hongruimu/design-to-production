import { lstat, readdir } from 'node:fs/promises';
import path from 'node:path';

import { sha256File } from './experiment-evidence-hashing.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';
import type {
  ExperimentArtifactClassification,
  ExperimentArtifactRole,
  ExperimentArtifactStorage,
} from './experiment-evidence-types.ts';

export const EXPERIMENT_ARTIFACT_INVENTORY_SCHEMA_VERSION =
  'delivery-runner.experiment-artifact-inventory.v1' as const;

const defaultExcludedDirectoryNames = new Set([
  '.cache',
  '.git',
  '.next',
  '.npm',
  '.pnpm-store',
  '.yarn',
  'browser-downloads',
  'browsers',
  'node_modules',
  'temp',
  'tmp',
]);

export interface ExperimentEvidenceInventoryRule {
  source: string;
  match: 'file' | 'prefix';
  classification: ExperimentArtifactClassification;
  storage: ExperimentArtifactStorage;
  acceptedTarget?: string;
  role?: ExperimentArtifactRole;
  reason: string;
}

export interface ExperimentEvidenceInventoryPolicy {
  experimentId: string;
  experimentRoot: string;
  scanRoots: string[];
  rules: ExperimentEvidenceInventoryRule[];
}

export interface ExperimentEvidenceInventoryEntry {
  sourceLocator: string;
  acceptedLocator?: string;
  kind: 'file';
  classification: ExperimentArtifactClassification;
  storage: ExperimentArtifactStorage;
  role?: ExperimentArtifactRole;
  sizeBytes: number;
  sha256?: string;
  reason: string;
}

export interface ExperimentEvidenceExcludedDirectory {
  sourceLocator: string;
  classification: 'local-only';
  reason: string;
}

export interface ExperimentEvidenceUnresolvedRule {
  sourceLocator: string;
  acceptedLocator?: string;
  classification: ExperimentArtifactClassification;
  storage: ExperimentArtifactStorage;
  role?: ExperimentArtifactRole;
  reason: string;
}

export interface ExperimentEvidenceInventorySummaryBucket {
  count: number;
  sizeBytes: number;
}

export interface ExperimentEvidenceInventory {
  schemaVersion: typeof EXPERIMENT_ARTIFACT_INVENTORY_SCHEMA_VERSION;
  experimentId: string;
  experimentRoot: string;
  entries: ExperimentEvidenceInventoryEntry[];
  excludedDirectories: ExperimentEvidenceExcludedDirectory[];
  unresolvedRules: ExperimentEvidenceUnresolvedRule[];
  summary: Record<ExperimentArtifactClassification, ExperimentEvidenceInventorySummaryBucket>;
}

export async function createExperimentEvidenceInventory(input: {
  workspaceRoot: string;
  policy: ExperimentEvidenceInventoryPolicy;
}): Promise<ExperimentEvidenceInventory> {
  validatePolicy(input.policy);

  const experimentRootPath = path.resolve(input.workspaceRoot, input.policy.experimentRoot);
  const entries: ExperimentEvidenceInventoryEntry[] = [];
  const excludedDirectories: ExperimentEvidenceExcludedDirectory[] = [];
  const matchedRuleSources = new Set<string>();

  for (const scanRoot of input.policy.scanRoots) {
    const scanRootPath = path.resolve(experimentRootPath, scanRoot);
    await collectInventoryEntries({
      workspaceRoot: input.workspaceRoot,
      experimentRootPath,
      currentPath: scanRootPath,
      policy: input.policy,
      entries,
      excludedDirectories,
      matchedRuleSources,
    });
  }

  entries.sort((left, right) => left.sourceLocator.localeCompare(right.sourceLocator));
  excludedDirectories.sort((left, right) => left.sourceLocator.localeCompare(right.sourceLocator));
  const unresolvedRules = input.policy.rules
    .filter((rule) => rule.match === 'file' && !matchedRuleSources.has(rule.source))
    .map((rule) => ({
      sourceLocator: normalizeWorkspaceRelativePath(
        input.workspaceRoot,
        path.resolve(experimentRootPath, rule.source)
      ),
      ...(rule.acceptedTarget
        ? {
            acceptedLocator: normalizeWorkspaceRelativePath(
              input.workspaceRoot,
              path.resolve(experimentRootPath, rule.acceptedTarget)
            ),
          }
        : {}),
      classification: rule.classification,
      storage: rule.storage,
      ...(rule.role ? { role: rule.role } : {}),
      reason: rule.reason,
    }));

  return {
    schemaVersion: EXPERIMENT_ARTIFACT_INVENTORY_SCHEMA_VERSION,
    experimentId: input.policy.experimentId,
    experimentRoot: normalizeWorkspaceRelativePath(input.workspaceRoot, experimentRootPath),
    entries,
    excludedDirectories,
    unresolvedRules,
    summary: summarizeEntries(entries),
  };
}

async function collectInventoryEntries(input: {
  workspaceRoot: string;
  experimentRootPath: string;
  currentPath: string;
  policy: ExperimentEvidenceInventoryPolicy;
  entries: ExperimentEvidenceInventoryEntry[];
  excludedDirectories: ExperimentEvidenceExcludedDirectory[];
  matchedRuleSources: Set<string>;
}): Promise<void> {
  const currentStat = await lstat(input.currentPath);

  if (!currentStat.isDirectory()) {
    throw new Error(`Inventory scan root must be a directory: ${input.currentPath}`);
  }

  const directoryEntries = await readdir(input.currentPath, { withFileTypes: true });

  for (const directoryEntry of directoryEntries) {
    const entryPath = path.join(input.currentPath, directoryEntry.name);

    if (directoryEntry.isDirectory() && defaultExcludedDirectoryNames.has(directoryEntry.name)) {
      input.excludedDirectories.push({
        sourceLocator: normalizeWorkspaceRelativePath(input.workspaceRoot, entryPath),
        classification: 'local-only',
        reason: `Excluded local-only directory: ${directoryEntry.name}.`,
      });
      continue;
    }

    if (directoryEntry.isDirectory()) {
      await collectInventoryEntries({ ...input, currentPath: entryPath });
      continue;
    }

    if (!directoryEntry.isFile()) {
      continue;
    }

    const sourceWithinExperiment = toPortablePath(path.relative(input.experimentRootPath, entryPath));
    const rule = findMatchingRule(input.policy.rules, sourceWithinExperiment);
    if (rule) {
      input.matchedRuleSources.add(rule.source);
    }
    const classification = rule?.classification ?? 'local-only';
    const storage = rule?.storage ?? 'local-only';
    const fileStat = await lstat(entryPath);
    const acceptedLocator = rule?.acceptedTarget
      ? createAcceptedLocator(input.workspaceRoot, input.experimentRootPath, sourceWithinExperiment, rule)
      : undefined;

    input.entries.push({
      sourceLocator: normalizeWorkspaceRelativePath(input.workspaceRoot, entryPath),
      ...(acceptedLocator ? { acceptedLocator } : {}),
      kind: 'file',
      classification,
      storage,
      ...(rule?.role ? { role: rule.role } : {}),
      sizeBytes: fileStat.size,
      ...(classification === 'local-only' ? {} : { sha256: await sha256File(entryPath) }),
      reason: rule?.reason ?? 'Not selected for accepted evidence.',
    });
  }
}

function findMatchingRule(
  rules: ExperimentEvidenceInventoryRule[],
  sourceWithinExperiment: string
): ExperimentEvidenceInventoryRule | undefined {
  return rules
    .filter((rule) => rule.match === 'file'
      ? sourceWithinExperiment === rule.source
      : sourceWithinExperiment === rule.source || sourceWithinExperiment.startsWith(`${rule.source}/`))
    .sort((left, right) => right.source.length - left.source.length)[0];
}

function createAcceptedLocator(
  workspaceRoot: string,
  experimentRootPath: string,
  sourceWithinExperiment: string,
  rule: ExperimentEvidenceInventoryRule
): string {
  const suffix = rule.match === 'prefix'
    ? sourceWithinExperiment.slice(rule.source.length).replace(/^\//, '')
    : '';
  const acceptedPath = path.resolve(experimentRootPath, rule.acceptedTarget!, suffix);

  return normalizeWorkspaceRelativePath(workspaceRoot, acceptedPath);
}

function validatePolicy(policy: ExperimentEvidenceInventoryPolicy): void {
  for (const rule of policy.rules) {
    if (
      (rule.classification === 'required' || rule.classification === 'optional')
      && !rule.acceptedTarget
    ) {
      throw new Error(`${rule.classification} inventory rule ${rule.source} must define an accepted target.`);
    }

    if (rule.acceptedTarget && !isAcceptedTarget(rule.acceptedTarget)) {
      throw new Error(`Inventory rule ${rule.source} must target evidence/accepted.`);
    }
  }
}

function isAcceptedTarget(target: string): boolean {
  const portableTarget = toPortablePath(target);
  return portableTarget === 'evidence/accepted' || portableTarget.startsWith('evidence/accepted/');
}

function summarizeEntries(
  entries: ExperimentEvidenceInventoryEntry[]
): Record<ExperimentArtifactClassification, ExperimentEvidenceInventorySummaryBucket> {
  const summary: Record<ExperimentArtifactClassification, ExperimentEvidenceInventorySummaryBucket> = {
    required: { count: 0, sizeBytes: 0 },
    optional: { count: 0, sizeBytes: 0 },
    regenerable: { count: 0, sizeBytes: 0 },
    'local-only': { count: 0, sizeBytes: 0 },
  };

  for (const entry of entries) {
    summary[entry.classification].count += 1;
    summary[entry.classification].sizeBytes += entry.sizeBytes;
  }

  return summary;
}

function toPortablePath(value: string): string {
  return value.split(path.sep).join('/').replace(/^\.\//, '').replace(/\/$/, '');
}
