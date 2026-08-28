import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

import type { ExperimentCandidateFile } from './experiment-candidate-artifacts.ts';
import { sha256File } from './experiment-evidence-hashing.ts';
import { normalizeWorkspaceRelativePath } from './experiment-evidence-paths.ts';

interface PortableSourceArtifact {
  locator: string;
  sizeBytes: number;
  sha256: string;
}

export async function collectExperimentProviderSourceCandidateFiles(input: {
  workspaceRoot: string;
  candidateRoot: string;
  metadataPath: string;
}): Promise<ExperimentCandidateFile[]> {
  assertInsideCandidateRoot(input.candidateRoot, input.metadataPath, 'Provider source metadata');
  const metadata = record(JSON.parse(await readFile(input.metadataPath, 'utf8')));

  if (metadata?.sourceMode !== 'figma-api') {
    throw new Error('Provider source metadata must record sourceMode figma-api.');
  }

  const artifacts = requiredRecord(metadata.artifacts, 'Provider source metadata artifacts');
  const nodeTree = requiredArtifact(artifacts.nodeTree, 'node tree');
  const pngBaseline = requiredArtifact(artifacts.pngBaseline, 'png baseline');
  const svg = artifacts.svg === undefined ? undefined : requiredArtifact(artifacts.svg, 'svg baseline');
  const nodeAssets = requiredArray(artifacts.nodeAssets, 'Provider source node assets')
    .filter((asset) => record(asset)?.status === 'exported')
    .map((asset, index) => requiredArtifact(asset, `exported node asset ${index}`));
  const sourceArtifacts = [
    { artifact: nodeTree, role: 'other' as const },
    { artifact: pngBaseline, role: 'baseline-image' as const },
    ...(svg ? [{ artifact: svg, role: 'other' as const }] : []),
    ...nodeAssets.map((artifact) => ({ artifact, role: 'other' as const })),
  ];

  for (const entry of sourceArtifacts) {
    await verifyPortableArtifact(input, entry.artifact);
  }

  return [
    { id: 'source-metadata-json', role: 'source-metadata', path: path.resolve(input.metadataPath) },
    ...sourceArtifacts.map(({ artifact, role }) => ({
      id: artifactId(artifact.locator),
      role,
      path: path.resolve(input.workspaceRoot, artifact.locator),
    })),
  ];
}

async function verifyPortableArtifact(
  input: { workspaceRoot: string; candidateRoot: string },
  artifact: PortableSourceArtifact
): Promise<void> {
  const locator = normalizeWorkspaceRelativePath(input.workspaceRoot, artifact.locator);
  const artifactPath = path.resolve(input.workspaceRoot, locator);
  assertInsideCandidateRoot(input.candidateRoot, artifactPath, `Provider source artifact ${locator}`);

  const measurement = await stat(artifactPath);
  if (!measurement.isFile()) {
    throw new Error(`Provider source artifact ${locator} must be a file.`);
  }
  if (measurement.size !== artifact.sizeBytes) {
    throw new Error(`Provider source artifact ${locator} size does not match metadata.`);
  }
  if (await sha256File(artifactPath) !== artifact.sha256) {
    throw new Error(`Provider source artifact ${locator} hash does not match metadata.`);
  }
}

function requiredArtifact(value: unknown, label: string): PortableSourceArtifact {
  const artifact = requiredRecord(value, `Provider source ${label}`);
  const locator = requiredString(artifact.locator, `Provider source ${label} locator`);
  const sizeBytes = artifact.sizeBytes;
  const sha256 = requiredString(artifact.sha256, `Provider source ${label} sha256`);

  if (!Number.isSafeInteger(sizeBytes) || (sizeBytes as number) < 0) {
    throw new Error(`Provider source ${label} sizeBytes must be a non-negative integer.`);
  }
  if (!/^[a-f0-9]{64}$/i.test(sha256)) {
    throw new Error(`Provider source ${label} sha256 must be valid.`);
  }

  return { locator, sizeBytes: sizeBytes as number, sha256 };
}

function artifactId(locator: string): string {
  const sourceRelative = locator.includes('/source/')
    ? locator.slice(locator.lastIndexOf('/source/') + '/source/'.length)
    : path.posix.basename(locator);
  return `source-${sourceRelative.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

function assertInsideCandidateRoot(candidateRoot: string, candidatePath: string, label: string): void {
  const relativePath = path.relative(path.resolve(candidateRoot), path.resolve(candidatePath));
  if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${path.sep}`)) {
    throw new Error(`${label} must be inside candidate root.`);
  }
}

function requiredRecord(value: unknown, label: string): Record<string, unknown> {
  const result = record(value);
  if (!result) {
    throw new Error(`${label} must be an object.`);
  }
  return result;
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}

function requiredArray(value: unknown, label: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`${label} must be an array.`);
  }
  return value;
}

function requiredString(value: unknown, label: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${label} must be a non-empty string.`);
  }
  return value;
}
