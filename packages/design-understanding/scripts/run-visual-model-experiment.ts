import { createHash, randomUUID as nodeRandomUUID } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  evaluateVisualModelObservation,
  replayVisualModelExperiment,
  serializeVisualModelBenchmarkReport,
  serializeVisualModelObservationV0,
  validateVisualModelObservationV0,
  validateVisualModelRunManifestV0,
  type VisualModelAdapter,
  type VisualModelRunManifestV0,
} from '../src/visual-model-evaluation.ts';
import {
  SelectedVisualModelAdapterError,
  createSelectedVisualModelAdapter,
  selectedVisualModelConfiguration,
  selectedVisualModelResponseNormalizer,
} from '../src/selected-visual-model-adapter.ts';

type JsonRecord = Record<string, unknown>;
type FixtureRole = 'hero' | 'feature';

interface FixtureIndexEntry {
  role: FixtureRole;
  fixtureId: string;
  fixturePath: string;
  fixtureSha256: string;
  evidence: {
    screenshot: { path: string; sha256: string };
  };
  targetRegion: VisualModelRunManifestV0['screenshot']['targetRegion'];
}

interface CliDependencies {
  adapter?: VisualModelAdapter;
  normalizer?: (bytes: Uint8Array) => unknown;
  environment?: Record<string, string | undefined>;
  stdout?: (line: string) => void;
  stderr?: (line: string) => void;
  now?: () => Date;
  randomUUID?: () => string;
}

interface ParsedArguments {
  mode: 'live' | 'replay';
  workspaceRoot: string;
  fixture: FixtureRole;
  manifests: string;
  evidenceOut: string;
  rawOut?: string;
}

class VisualModelCliError extends Error {
  readonly status: string;
  readonly exitCode: number;
  readonly reason: string;

  constructor(
    status: string,
    exitCode = 1,
    reason = status,
  ) {
    super(reason);
    this.name = 'VisualModelCliError';
    this.status = status;
    this.exitCode = exitCode;
    this.reason = reason;
  }
}

export async function runVisualModelCli(
  args: string[],
  dependencies: CliDependencies = {},
): Promise<number> {
  const stdout = dependencies.stdout ?? ((line: string) => console.log(line));
  const stderr = dependencies.stderr ?? ((line: string) => console.error(line));
  try {
    const parsed = parseArguments(args);
    const workspaceRoot = realpathSync(path.resolve(parsed.workspaceRoot));
    validateSelectedConfiguration(workspaceRoot);
    const fixture = readFixture(workspaceRoot, parsed.fixture);
    if (parsed.mode === 'live') {
      const result = await runLive({ parsed, workspaceRoot, fixture, dependencies });
      stdout(JSON.stringify(result));
    } else {
      const result = runReplay({ parsed, workspaceRoot, fixture, dependencies });
      stdout(JSON.stringify(result));
    }
    return 0;
  } catch (error) {
    const safe = toCliError(error);
    stderr(JSON.stringify({ status: safe.status, reason: safe.reason }));
    return safe.exitCode;
  }
}

async function runLive(input: {
  parsed: ParsedArguments;
  workspaceRoot: string;
  fixture: FixtureIndexEntry;
  dependencies: CliDependencies;
}): Promise<JsonRecord> {
  const { parsed, workspaceRoot, fixture, dependencies } = input;
  if (!parsed.rawOut) throw new VisualModelCliError('invalid-arguments', 2, 'raw-output-required');
  const manifestsPath = resolveOutputPath(workspaceRoot, parsed.manifests);
  const rawPath = resolveOutputPath(workspaceRoot, parsed.rawOut);
  const evidencePath = resolveOutputPath(workspaceRoot, parsed.evidenceOut);
  assertDistinctPaths([manifestsPath, rawPath, evidencePath]);
  preflightLiveOutputs(manifestsPath, evidencePath, rawPath, parsed.fixture);

  const now = dependencies.now ?? (() => new Date());
  const runId = `visual-model-${(dependencies.randomUUID ?? nodeRandomUUID)()}`;
  const responseArtifactPath = normalizeRelativePath(path.relative(workspaceRoot, rawPath));
  const manifest = makeManifest(fixture, parsed.fixture, runId, responseArtifactPath, '0'.repeat(64), 'live');
  const adapter = dependencies.adapter ?? createSelectedVisualModelAdapter({
    repositoryRoot: workspaceRoot,
    environment: dependencies.environment ?? process.env,
  });
  const normalizer = dependencies.normalizer ?? selectedVisualModelResponseNormalizer;
  const startedAt = now().toISOString();

  let adapterResult;
  try {
    adapterResult = await adapter.execute({ manifest });
  } catch (error) {
    throw mapAdapterError(error);
  }
  const completedAt = now().toISOString();
  const responseBytes = new Uint8Array(adapterResult.responseBytes);
  let persistedBytes: Uint8Array;
  try {
    writeFileSync(rawPath, responseBytes, { flag: 'wx' });
    persistedBytes = readFileSync(rawPath);
  } catch {
    throw new VisualModelCliError('persistence-failure');
  }
  const rawPersistedAt = now().toISOString();
  const responseSha256 = sha256(persistedBytes);
  if (responseSha256 !== sha256(responseBytes)) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'persisted-response-hash-mismatch');
  }
  if (adapterResult.responseModelId !== selectedVisualModelConfiguration.responseModelId) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'response-model-identity-mismatch');
  }

  const finalManifest = makeManifest(
    fixture,
    parsed.fixture,
    runId,
    responseArtifactPath,
    responseSha256,
    'live',
  );
  const normalizationStartedAt = now().toISOString();
  let observation;
  try {
    observation = validateVisualModelObservationV0(normalizer(persistedBytes));
  } catch {
    throw new VisualModelCliError('observation-validation-failure', 1, 'malformed-structured-output');
  }
  if (observation.fixtureId !== fixture.fixtureId) {
    throw new VisualModelCliError('observation-validation-failure', 1, 'fixture-identity-mismatch');
  }

  const manifestRecord = {
    fixtureRole: parsed.fixture,
    ...finalManifest,
    promptId: finalManifest.prompt.id,
    promptVersion: finalManifest.prompt.version,
    promptSha256: finalManifest.prompt.sha256,
    liveReplayClaimBoundary: finalManifest.claimBoundary,
    startedAt,
    completedAt,
    rawPersistedAt,
    normalizationStartedAt,
    responseModelId: adapterResult.responseModelId,
    responseSha256,
  };
  appendManifestRecord(manifestsPath, manifestRecord, parsed.fixture);
  appendLiveEvidenceRecord(evidencePath, {
    fixtureRole: parsed.fixture,
    runId,
    fixtureId: fixture.fixtureId,
    executionMode: 'live',
    providerId: selectedVisualModelConfiguration.providerId,
    configuredModelId: selectedVisualModelConfiguration.configuredModelId,
    promptId: selectedVisualModelConfiguration.promptId,
    promptVersion: selectedVisualModelConfiguration.promptVersion,
    promptSha256: selectedVisualModelConfiguration.promptSha256,
    startedAt,
    completedAt,
    rawPersistedAt,
    normalizationStartedAt,
    responseModelId: adapterResult.responseModelId,
    responseSha256,
    responseArtifactPath,
    usage: adapterResult.usage ?? null,
    observation,
  }, parsed.fixture);

  return {
    status: 'success',
    executionMode: 'live',
    fixtureRole: parsed.fixture,
    runId,
    manifestPath: normalizeRelativePath(path.relative(workspaceRoot, manifestsPath)),
    rawResponsePath: responseArtifactPath,
    evidencePath: normalizeRelativePath(path.relative(workspaceRoot, evidencePath)),
    responseSha256,
    responseModelId: adapterResult.responseModelId,
  };
}

function runReplay(input: {
  parsed: ParsedArguments;
  workspaceRoot: string;
  fixture: FixtureIndexEntry;
  dependencies: CliDependencies;
}): JsonRecord {
  const { parsed, workspaceRoot, fixture, dependencies } = input;
  const manifestsPath = resolveInputPath(workspaceRoot, parsed.manifests);
  const evidencePath = resolveOutputPath(workspaceRoot, parsed.evidenceOut);
  const records = readJson(manifestsPath);
  if (!Array.isArray(records)) throw new VisualModelCliError('response-evidence-failure', 1, 'manifest-list-invalid');
  const selected = records.find((entry) => isRecord(entry) && entry.fixtureRole === parsed.fixture);
  if (!isRecord(selected)) throw new VisualModelCliError('response-evidence-failure', 1, 'fixture-manifest-missing');
  const manifest = toCoreManifest({ ...selected, executionMode: 'replay' });
  if (manifest.fixtureId !== fixture.fixtureId) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'fixture-identity-mismatch');
  }
  const rawPath = resolveInputPath(workspaceRoot, manifest.responseArtifact.path);
  const responseBytes = readFileSync(rawPath);
  const observedSha256 = sha256(responseBytes);
  if (observedSha256 !== manifest.responseArtifact.sha256) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'recorded-response-hash-mismatch');
  }
  const normalizer = dependencies.normalizer ?? selectedVisualModelResponseNormalizer;
  const result = replayVisualModelExperiment({ manifest, responseBytes, normalizer });
  if (result.status !== 'success') throw new VisualModelCliError(result.status);
  const truth = readJson(resolveInputPath(workspaceRoot, fixture.fixturePath));
  const report = evaluateVisualModelObservation({
    truth,
    observation: result.observation,
    manifest,
    executionMode: 'replay',
    replayStatus: 'replayed',
  });
  const observationBytes = Buffer.from(serializeVisualModelObservationV0(result.observation));
  const reportBytes = Buffer.from(serializeVisualModelBenchmarkReport(report));
  const output = {
    schemaVersion: 'design-understanding.visual-model-replay-evidence.v0',
    fixtureRole: parsed.fixture,
    executionMode: 'replay',
    providerCallCount: 0,
    networkAccess: 'none',
    providerId: selectedVisualModelConfiguration.providerId,
    configuredModelId: selectedVisualModelConfiguration.configuredModelId,
    promptId: selectedVisualModelConfiguration.promptId,
    promptVersion: selectedVisualModelConfiguration.promptVersion,
    promptSha256: selectedVisualModelConfiguration.promptSha256,
    responseSha256: observedSha256,
    observationSha256: sha256(observationBytes),
    reportSha256: sha256(reportBytes),
    observation: result.observation,
    report,
  };
  writeReplayEvidence(evidencePath, output, parsed.fixture);
  return {
    status: 'success',
    executionMode: 'replay',
    fixtureRole: parsed.fixture,
    evidencePath: normalizeRelativePath(path.relative(workspaceRoot, evidencePath)),
    responseSha256: observedSha256,
    observationSha256: output.observationSha256,
    reportSha256: output.reportSha256,
  };
}

function parseArguments(args: string[]): ParsedArguments {
  const [mode, ...rest] = args;
  if (mode !== 'live' && mode !== 'replay') {
    throw new VisualModelCliError('invalid-arguments', 2, 'mode-must-be-live-or-replay');
  }
  const allowed = new Set(['--workspace-root', '--fixture', '--manifests', '--raw-out', '--evidence-out']);
  const values = new Map<string, string>();
  for (let index = 0; index < rest.length; index += 2) {
    const name = rest[index];
    const value = rest[index + 1];
    if (!allowed.has(name) || value === undefined || value.startsWith('--') || values.has(name)) {
      throw new VisualModelCliError('invalid-arguments', 2, 'unsupported-or-missing-argument');
    }
    values.set(name, value);
  }
  const fixture = values.get('--fixture');
  if (fixture !== 'hero' && fixture !== 'feature') {
    throw new VisualModelCliError('invalid-arguments', 2, 'fixture-must-be-hero-or-feature');
  }
  const workspaceRoot = values.get('--workspace-root');
  const manifests = values.get('--manifests');
  const evidenceOut = values.get('--evidence-out');
  if (!workspaceRoot || !manifests || !evidenceOut) {
    throw new VisualModelCliError('invalid-arguments', 2, 'required-argument-missing');
  }
  const rawOut = values.get('--raw-out');
  if (mode === 'live' && !rawOut) throw new VisualModelCliError('invalid-arguments', 2, 'raw-output-required');
  if (mode === 'replay' && rawOut) throw new VisualModelCliError('invalid-arguments', 2, 'raw-output-not-accepted-in-replay');
  return { mode, workspaceRoot, fixture, manifests, evidenceOut, rawOut };
}

function validateSelectedConfiguration(workspaceRoot: string): void {
  const selectionPath = resolveInputPath(workspaceRoot, '.planning/phases/04/MODEL_SELECTION.md');
  const selection = readFileSync(selectionPath, 'utf8');
  const expected: Record<string, string> = {
    status: 'selected',
    providerId: selectedVisualModelConfiguration.providerId,
    configuredModelId: selectedVisualModelConfiguration.configuredModelId,
    promptId: selectedVisualModelConfiguration.promptId,
    promptVersion: selectedVisualModelConfiguration.promptVersion,
    promptSha256: selectedVisualModelConfiguration.promptSha256,
    credentialEnvVar: selectedVisualModelConfiguration.credentialEnvVar,
    imageInputConfirmed: 'approved',
    structuredOutputConfirmed: 'approved',
    retentionApproval: 'approved',
  };
  for (const [key, value] of Object.entries(expected)) {
    if (selectionValue(selection, key) !== value) {
      throw new VisualModelCliError('selected-configuration-mismatch');
    }
  }
  if (!selectionValue(selection, 'responseModelIdRequirement').includes(selectedVisualModelConfiguration.responseModelId)) {
    throw new VisualModelCliError('selected-configuration-mismatch');
  }
}

function readFixture(workspaceRoot: string, role: FixtureRole): FixtureIndexEntry {
  const index = readJson(resolveInputPath(
    workspaceRoot,
    'packages/design-understanding/test/fixtures/visual-model-evaluation/fixture-index.json',
  ));
  if (!isRecord(index) || !Array.isArray(index.fixtures)) {
    throw new VisualModelCliError('fixture-index-invalid');
  }
  const fixture = index.fixtures.find((entry) => isRecord(entry) && entry.role === role);
  if (!isRecord(fixture)) throw new VisualModelCliError('fixture-missing');
  return fixture as unknown as FixtureIndexEntry;
}

function makeManifest(
  fixture: FixtureIndexEntry,
  fixtureRole: FixtureRole,
  runId: string,
  responseArtifactPath: string,
  responseSha256: string,
  executionMode: 'live' | 'replay',
): VisualModelRunManifestV0 {
  const manifest = {
    schemaVersion: 'design-understanding.visual-model-run-manifest.v0',
    runId,
    fixtureId: fixture.fixtureId,
    fixtureSha256: fixture.fixtureSha256,
    screenshot: {
      path: fixture.evidence.screenshot.path,
      sha256: fixture.evidence.screenshot.sha256,
      targetRegion: fixture.targetRegion,
    },
    providerId: selectedVisualModelConfiguration.providerId,
    adapterId: selectedVisualModelConfiguration.adapterId,
    configuredModelId: selectedVisualModelConfiguration.configuredModelId,
    responseModelIdRequirement: selectedVisualModelConfiguration.responseModelId,
    prompt: {
      id: selectedVisualModelConfiguration.promptId,
      version: selectedVisualModelConfiguration.promptVersion,
      sha256: selectedVisualModelConfiguration.promptSha256,
    },
    observationSchemaVersion: selectedVisualModelConfiguration.observationSchemaVersion,
    executionMode,
    responseArtifact: { path: responseArtifactPath, sha256: responseSha256 },
    claimBoundary: 'fresh-live-and-replay-covered-fixtures-only',
  };
  void fixtureRole;
  return validateVisualModelRunManifestV0(manifest);
}

function toCoreManifest(input: JsonRecord): VisualModelRunManifestV0 {
  return validateVisualModelRunManifestV0({
    schemaVersion: input.schemaVersion,
    runId: input.runId,
    fixtureId: input.fixtureId,
    fixtureSha256: input.fixtureSha256,
    screenshot: input.screenshot,
    providerId: input.providerId,
    adapterId: input.adapterId,
    configuredModelId: input.configuredModelId,
    responseModelIdRequirement: input.responseModelIdRequirement,
    prompt: input.prompt,
    observationSchemaVersion: input.observationSchemaVersion,
    executionMode: input.executionMode,
    responseArtifact: input.responseArtifact,
    claimBoundary: input.claimBoundary,
  });
}

function preflightLiveOutputs(
  manifestsPath: string,
  evidencePath: string,
  rawPath: string,
  fixtureRole: FixtureRole,
): void {
  if (existsSync(rawPath)) throw new VisualModelCliError('persistence-failure', 1, 'raw-response-output-exists');
  if (existsSync(manifestsPath)) {
    const manifests = readJson(manifestsPath);
    if (!Array.isArray(manifests)) throw new VisualModelCliError('response-evidence-failure', 1, 'manifest-list-invalid');
    if (manifests.some((entry) => isRecord(entry) && entry.fixtureRole === fixtureRole)) {
      throw new VisualModelCliError('persistence-failure', 1, 'fixture-manifest-already-exists');
    }
  }
  if (existsSync(evidencePath)) {
    const evidence = readJson(evidencePath);
    if (!isRecord(evidence)) throw new VisualModelCliError('response-evidence-failure', 1, 'live-evidence-invalid');
    const providerCalls = readProviderCalls(evidence);
    if (providerCalls.some((entry) => entry.fixtureRole === fixtureRole)) {
      throw new VisualModelCliError('persistence-failure', 1, 'fixture-evidence-already-exists');
    }
  }
}

function appendManifestRecord(targetPath: string, record: JsonRecord, fixtureRole: FixtureRole): void {
  const records = existsSync(targetPath) ? readJson(targetPath) : [];
  if (!Array.isArray(records)) throw new VisualModelCliError('response-evidence-failure', 1, 'manifest-list-invalid');
  if (records.some((entry) => isRecord(entry) && entry.fixtureRole === fixtureRole)) {
    throw new VisualModelCliError('persistence-failure', 1, 'fixture-manifest-already-exists');
  }
  writeJsonAtomic(targetPath, [...records, record]);
}

function appendLiveEvidenceRecord(targetPath: string, record: JsonRecord, fixtureRole: FixtureRole): void {
  const existing = existsSync(targetPath) ? readJson(targetPath) : null;
  const providerCalls = existing && isRecord(existing)
    ? readProviderCalls(existing)
    : [];
  if (providerCalls.some((entry) => isRecord(entry) && entry.fixtureRole === fixtureRole)) {
    throw new VisualModelCliError('persistence-failure', 1, 'fixture-evidence-already-exists');
  }
  const nextProviderCalls = [...providerCalls, withRawSha256(record)];
  writeJsonAtomic(targetPath, {
    schemaVersion: 'design-understanding.visual-model-live-capture-evidence.v0',
    evidenceStatus: nextProviderCalls.length === 2 ? 'fresh-live-captured' : 'fresh-live-partial',
    providerCallCount: nextProviderCalls.length,
    networkAccess: 'selected-provider-only',
    executionMode: 'live',
    providerId: selectedVisualModelConfiguration.providerId,
    configuredModelId: selectedVisualModelConfiguration.configuredModelId,
    promptId: selectedVisualModelConfiguration.promptId,
    promptVersion: selectedVisualModelConfiguration.promptVersion,
    promptSha256: selectedVisualModelConfiguration.promptSha256,
    liveReplayClaimBoundary: 'fresh-live-and-replay-covered-fixtures-only',
    providerCalls: nextProviderCalls,
  });
}

function writeReplayEvidence(targetPath: string, replay: JsonRecord, fixtureRole: FixtureRole): void {
  if (!existsSync(targetPath)) {
    writeJsonExclusive(targetPath, replay);
    return;
  }

  const existing = requireEvidenceRecord(readJson(targetPath));
  const providerCalls = readProviderCalls(existing).map(withRawSha256);
  validateLiveCaptureLedger(existing, providerCalls);
  const matchingCall = providerCalls.find((entry) => entry.fixtureRole === fixtureRole);
  if (!matchingCall || matchingCall.responseSha256 !== replay.responseSha256) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'live-replay-response-mismatch');
  }

  const replays = readReplayRecords(existing);
  if (replays.some((entry) => entry.fixtureRole === fixtureRole)) {
    throw new VisualModelCliError('persistence-failure', 1, 'fixture-replay-already-exists');
  }
  validateReplayRecord(replay, fixtureRole);
  const nextReplays = [...replays, replay].sort((left, right) => fixtureOrder(left.fixtureRole) - fixtureOrder(right.fixtureRole));

  writeJsonAtomic(targetPath, {
    schemaVersion: 'design-understanding.visual-model-live-replay-evidence.v0',
    evidenceStatus: nextReplays.length === 2 ? 'fresh-live-passed' : 'fresh-live-replay-partial',
    providerCallCount: 2,
    replayProviderCallCount: 0,
    networkAccess: 'selected-provider-only',
    executionMode: 'live-and-replay',
    providerId: selectedVisualModelConfiguration.providerId,
    configuredModelId: selectedVisualModelConfiguration.configuredModelId,
    promptId: selectedVisualModelConfiguration.promptId,
    promptVersion: selectedVisualModelConfiguration.promptVersion,
    promptSha256: selectedVisualModelConfiguration.promptSha256,
    liveReplayClaimBoundary: 'fresh-live-and-replay-covered-fixtures-only',
    providerCalls,
    replays: nextReplays,
  });
}

function validateLiveCaptureLedger(existing: JsonRecord, providerCalls: JsonRecord[]): void {
  if (
    existing.providerCallCount !== 2
    || existing.networkAccess !== 'selected-provider-only'
    || existing.providerId !== selectedVisualModelConfiguration.providerId
    || existing.configuredModelId !== selectedVisualModelConfiguration.configuredModelId
    || existing.promptId !== selectedVisualModelConfiguration.promptId
    || existing.promptVersion !== selectedVisualModelConfiguration.promptVersion
    || existing.promptSha256 !== selectedVisualModelConfiguration.promptSha256
    || existing.liveReplayClaimBoundary !== 'fresh-live-and-replay-covered-fixtures-only'
    || providerCalls.length !== 2
    || new Set(providerCalls.map((entry) => entry.fixtureRole)).size !== 2
  ) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'live-capture-ledger-invalid');
  }

  for (const fixtureRole of ['hero', 'feature'] as const) {
    const providerCall = providerCalls.find((entry) => entry.fixtureRole === fixtureRole);
    if (
      !providerCall
      || providerCall.providerId !== selectedVisualModelConfiguration.providerId
      || providerCall.configuredModelId !== selectedVisualModelConfiguration.configuredModelId
      || providerCall.promptId !== selectedVisualModelConfiguration.promptId
      || providerCall.promptVersion !== selectedVisualModelConfiguration.promptVersion
      || providerCall.promptSha256 !== selectedVisualModelConfiguration.promptSha256
      || typeof providerCall.startedAt !== 'string'
      || typeof providerCall.completedAt !== 'string'
      || typeof providerCall.rawPersistedAt !== 'string'
      || typeof providerCall.normalizationStartedAt !== 'string'
      || !isSha256(providerCall.rawSha256)
      || providerCall.rawSha256 !== providerCall.responseSha256
      || Date.parse(providerCall.rawPersistedAt) > Date.parse(providerCall.normalizationStartedAt)
    ) {
      throw new VisualModelCliError('response-evidence-failure', 1, 'provider-call-evidence-invalid');
    }
  }
}

function validateReplayRecord(replay: JsonRecord, fixtureRole: FixtureRole): void {
  if (
    replay.fixtureRole !== fixtureRole
    || replay.executionMode !== 'replay'
    || replay.providerCallCount !== 0
    || replay.networkAccess !== 'none'
    || replay.providerId !== selectedVisualModelConfiguration.providerId
    || replay.configuredModelId !== selectedVisualModelConfiguration.configuredModelId
    || replay.promptId !== selectedVisualModelConfiguration.promptId
    || replay.promptVersion !== selectedVisualModelConfiguration.promptVersion
    || replay.promptSha256 !== selectedVisualModelConfiguration.promptSha256
    || !isSha256(replay.responseSha256)
    || !isSha256(replay.observationSha256)
    || !isSha256(replay.reportSha256)
    || !isRecord(replay.observation)
    || !isRecord(replay.report)
  ) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'replay-evidence-invalid');
  }
}

function readProviderCalls(existing: JsonRecord): JsonRecord[] {
  const candidate = existing.providerCalls ?? existing.records;
  if (candidate === undefined) return [];
  if (!Array.isArray(candidate) || candidate.some((entry) => !isRecord(entry))) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'provider-call-list-invalid');
  }
  return candidate as JsonRecord[];
}

function readReplayRecords(existing: JsonRecord): JsonRecord[] {
  if (existing.replays === undefined) return [];
  if (!Array.isArray(existing.replays) || existing.replays.some((entry) => !isRecord(entry))) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'replay-list-invalid');
  }
  return existing.replays as JsonRecord[];
}

function requireEvidenceRecord(input: unknown): JsonRecord {
  if (!isRecord(input)) throw new VisualModelCliError('response-evidence-failure', 1, 'evidence-ledger-invalid');
  return input;
}

function withRawSha256(record: JsonRecord): JsonRecord {
  if (!isSha256(record.responseSha256)) {
    throw new VisualModelCliError('response-evidence-failure', 1, 'provider-response-hash-invalid');
  }
  return { ...record, rawSha256: record.responseSha256 };
}

function fixtureOrder(input: unknown): number {
  return input === 'hero' ? 0 : 1;
}

function isSha256(input: unknown): input is string {
  return typeof input === 'string' && /^[a-f0-9]{64}$/.test(input);
}

function resolveInputPath(workspaceRoot: string, relativePath: string): string {
  const resolved = resolveWorkspacePath(workspaceRoot, relativePath);
  const realPath = realpathSync(resolved);
  assertInside(workspaceRoot, realPath);
  return realPath;
}

function resolveOutputPath(workspaceRoot: string, relativePath: string): string {
  const resolved = resolveWorkspacePath(workspaceRoot, relativePath);
  mkdirSync(path.dirname(resolved), { recursive: true });
  const realParent = realpathSync(path.dirname(resolved));
  assertInside(workspaceRoot, realParent);
  return path.join(realParent, path.basename(resolved));
}

function resolveWorkspacePath(workspaceRoot: string, relativePath: string): string {
  if (path.isAbsolute(relativePath) || relativePath.split(/[\\/]/).includes('..')) {
    throw new VisualModelCliError('unsafe-path');
  }
  const resolved = path.resolve(workspaceRoot, relativePath);
  assertInside(workspaceRoot, resolved);
  return resolved;
}

function assertInside(workspaceRoot: string, candidate: string): void {
  if (candidate !== workspaceRoot && !candidate.startsWith(`${workspaceRoot}${path.sep}`)) {
    throw new VisualModelCliError('unsafe-path');
  }
}

function assertDistinctPaths(paths: string[]): void {
  if (new Set(paths).size !== paths.length) throw new VisualModelCliError('unsafe-path', 2, 'artifact-paths-must-be-distinct');
}

function writeJsonExclusive(filePath: string, value: unknown): void {
  try {
    writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, { flag: 'wx' });
  } catch {
    throw new VisualModelCliError('persistence-failure');
  }
}

function writeJsonAtomic(filePath: string, value: unknown): void {
  if (!existsSync(filePath)) {
    writeJsonExclusive(filePath, value);
    return;
  }
  const temporaryPath = `${filePath}.${process.pid}.${nodeRandomUUID()}.tmp`;
  try {
    writeFileSync(temporaryPath, `${JSON.stringify(value, null, 2)}\n`, { flag: 'wx' });
    renameSync(temporaryPath, filePath);
  } catch {
    rmSync(temporaryPath, { force: true });
    throw new VisualModelCliError('persistence-failure');
  }
}

function selectionValue(text: string, key: string): string {
  const match = text.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
  if (!match) throw new VisualModelCliError('selected-configuration-mismatch');
  return match[1].trim();
}

function readJson(filePath: string): unknown {
  try {
    return JSON.parse(readFileSync(filePath, 'utf8'));
  } catch {
    throw new VisualModelCliError('response-evidence-failure', 1, 'json-artifact-invalid');
  }
}

function isRecord(input: unknown): input is JsonRecord {
  return Boolean(input) && typeof input === 'object' && !Array.isArray(input);
}

function sha256(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function normalizeRelativePath(input: string): string {
  return input.split(path.sep).join('/');
}

function mapAdapterError(error: unknown): VisualModelCliError {
  if (error instanceof SelectedVisualModelAdapterError) {
    if (error.code === 'credential-unavailable') return new VisualModelCliError('credential-unavailable');
    return new VisualModelCliError('provider-failure', 1, error.diagnostic ?? error.code);
  }
  return new VisualModelCliError('provider-failure');
}

function toCliError(error: unknown): VisualModelCliError {
  if (error instanceof VisualModelCliError) return error;
  return new VisualModelCliError('internal-failure');
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : '';
if (import.meta.url === invokedPath) {
  process.exitCode = await runVisualModelCli(process.argv.slice(2));
}
