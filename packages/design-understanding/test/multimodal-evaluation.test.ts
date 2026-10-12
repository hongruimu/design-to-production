import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { createDesignIrV0 } from '../src/index.ts';

interface FixtureEvidenceReference {
  path: string;
  sha256: string;
}

interface MultimodalFixture {
  schemaVersion: string;
  fixtureId: string;
  authoringMethod: string;
  evidence: {
    screenshot: FixtureEvidenceReference;
    structure: FixtureEvidenceReference & { sectionId: string };
  };
  truth: {
    schemaVersion: string;
    sectionRole: string;
    visualHierarchy: string[];
    layoutIntent: {
      intent: string;
      direction: string;
      alignment: string;
      comparisonMode: string;
      conflictReason?: string;
    };
    textRoles: string[];
    actionRoles: string[];
    primaryAssetRoles: string[];
    provenance: Record<string, string>;
    confidence: string;
    ambiguities: string[];
    expectedStructureVisualConflicts: string[];
  };
  claimBoundary: {
    authority: string;
    allowed: string[];
    forbidden: string[];
  };
}

interface DesignIrArtifact {
  designIr: {
    sections: Array<{
      id: string;
      layout: { intent: string };
      semantic: unknown;
    }>;
  };
}

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const fixtureDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures/multimodal-design-understanding');

function readJson<T>(filePath: string): T {
  return JSON.parse(readFileSync(filePath, 'utf8')) as T;
}

function resolveEvidencePath(relativePath: string): string {
  assert.equal(path.isAbsolute(relativePath), false, `evidence path must be workspace-relative: ${relativePath}`);
  assert.equal(relativePath.split('/').includes('..'), false, `evidence path must not traverse: ${relativePath}`);
  const resolved = path.resolve(repositoryRoot, relativePath);
  assert.equal(resolved.startsWith(`${repositoryRoot}${path.sep}`), true, `evidence path escaped repository: ${relativePath}`);
  return resolved;
}

function verifyEvidence(reference: FixtureEvidenceReference): void {
  const content = readFileSync(resolveEvidencePath(reference.path));
  assert.equal(createHash('sha256').update(content).digest('hex'), reference.sha256);
}

function assertProviderNeutralTruth(value: unknown, parentKey = 'truth'): void {
  if (Array.isArray(value)) {
    for (const entry of value) assertProviderNeutralTruth(entry, parentKey);
    return;
  }
  if (!value || typeof value !== 'object') return;
  for (const [key, entry] of Object.entries(value)) {
    assert.doesNotMatch(key, /provider|model|prompt|credential|responseId|tokenUsage|fileKey|experimentId/i, `${parentKey}.${key}`);
    assertProviderNeutralTruth(entry, `${parentKey}.${key}`);
  }
}

function validateFixture(fixture: MultimodalFixture): void {
  assert.equal(fixture.schemaVersion, 'design-understanding.multimodal-fixture.v0');
  assert.equal(fixture.authoringMethod, 'human-authored');
  assert.equal(fixture.truth.schemaVersion, 'design-understanding.human-authored-visual-truth.v0');
  assert.equal(fixture.claimBoundary.authority, 'offline-sidecar-evaluation-only');
  verifyEvidence(fixture.evidence.screenshot);
  verifyEvidence(fixture.evidence.structure);
  assertProviderNeutralTruth(fixture.truth);
}

function structureSection(fixture: MultimodalFixture): DesignIrArtifact['designIr']['sections'][number] {
  const artifact = readJson<DesignIrArtifact>(resolveEvidencePath(fixture.evidence.structure.path));
  const section = artifact.designIr.sections.find((candidate) => candidate.id === fixture.evidence.structure.sectionId);
  assert.ok(section, `missing structure section ${fixture.evidence.structure.sectionId}`);
  return section;
}

const heroFixture = readJson<MultimodalFixture>(path.join(fixtureDirectory, 'hero-positive.json'));
const featureFixture = readJson<MultimodalFixture>(path.join(fixtureDirectory, 'feature-negative-control.json'));
validateFixture(heroFixture);
validateFixture(featureFixture);

const {
  evaluateMultimodalDesignUnderstanding,
  normalizeStructureDerivedSectionObservation,
  serializeMultimodalDesignUnderstandingReport,
  validateHumanAuthoredVisualTruth,
  validateResolvedMultimodalFixtureEvidence,
} = await import('../src/multimodal-evaluation.ts');

const stableDimensionOrder = [
  'section-role',
  'visual-hierarchy',
  'layout-intent',
  'text-roles',
  'action-roles',
  'primary-asset',
  'provenance',
  'confidence',
  'ambiguity',
] as const;

test('validates portable provider-neutral Hero and Feature evidence before evaluation', () => {
  assert.equal(heroFixture.truth.sectionRole, 'hero');
  assert.notEqual(featureFixture.truth.sectionRole, 'hero');
  assert.equal(heroFixture.evidence.structure.sectionId, '14829:2998');
  assert.equal(featureFixture.evidence.structure.sectionId, '15256:14478');
});

test('validates provider-neutral truth and resolved fixture evidence', () => {
  const validated = validateHumanAuthoredVisualTruth(heroFixture);
  const resolved = validateResolvedMultimodalFixtureEvidence({
    screenshot: {
      path: heroFixture.evidence.screenshot.path,
      sha256: heroFixture.evidence.screenshot.sha256,
      observedSha256: heroFixture.evidence.screenshot.sha256,
    },
    structure: {
      path: heroFixture.evidence.structure.path,
      sha256: heroFixture.evidence.structure.sha256,
      observedSha256: heroFixture.evidence.structure.sha256,
      sectionId: heroFixture.evidence.structure.sectionId,
    },
  });

  assert.equal(validated.authoringMethod, 'human-authored');
  assert.equal(resolved.structure.sectionId, '14829:2998');
});

test('normalizes structure facts without synthesizing screenshot truth', () => {
  const heroSection = structureSection(heroFixture);
  const observation = normalizeStructureDerivedSectionObservation(heroSection.semantic);

  assert.equal(observation.sectionRole, 'unclassified');
  assert.equal(observation.layoutIntent, 'centered-stack');
  assert.deepEqual(observation.visualHierarchy, []);
  assert.deepEqual(observation.textRoles, []);
  assert.deepEqual(observation.actionRoles, []);
  assert.deepEqual(observation.primaryAssetRoles, []);
  assert.equal(observation.confidence, 'low');
  assert.ok(observation.missingFacts.includes('visual-hierarchy'));
});

test('evaluates the Hero fixture in stable dimension order with explicit outcomes', () => {
  const observation = normalizeStructureDerivedSectionObservation(structureSection(heroFixture).semantic);
  const report = evaluateMultimodalDesignUnderstanding({ truth: heroFixture, observation });

  assert.equal(report.fixtureId, heroFixture.fixtureId);
  assert.deepEqual(report.dimensions.map((dimension: { dimension: string }) => dimension.dimension), stableDimensionOrder);
  assert.deepEqual(
    new Set(report.dimensions.map((dimension: { outcome: string }) => dimension.outcome)),
    new Set(['agreement', 'missing-structure-fact', 'structure-visual-conflict', 'ambiguous']),
  );
  assert.ok(report.candidateVisualAdditions.length > 0);
  assert.deepEqual(report.claimBoundary.allowed, heroFixture.claimBoundary.allowed);
  assert.deepEqual(report.claimBoundary.forbidden, heroFixture.claimBoundary.forbidden);
});

test('keeps the Feature fixture as a negative control for an always-Hero evaluator', () => {
  const observation = normalizeStructureDerivedSectionObservation(structureSection(featureFixture).semantic);
  const report = evaluateMultimodalDesignUnderstanding({ truth: featureFixture, observation });
  const roleDimension = report.dimensions.find((dimension: { dimension: string }) => dimension.dimension === 'section-role');

  assert.equal(report.truthSectionRole, 'feature-section');
  assert.notEqual(report.truthSectionRole, 'hero');
  assert.equal(roleDimension?.expectedValue, 'feature-section');
});

test('distinguishes incorrect structure facts from declared structure-visual conflicts', () => {
  const observation = normalizeStructureDerivedSectionObservation(structureSection(heroFixture).semantic);
  const conflictReport = evaluateMultimodalDesignUnderstanding({ truth: heroFixture, observation });
  const ordinaryDisagreement = structuredClone(heroFixture);
  ordinaryDisagreement.truth.layoutIntent.comparisonMode = 'exact';
  delete ordinaryDisagreement.truth.layoutIntent.conflictReason;
  ordinaryDisagreement.truth.expectedStructureVisualConflicts = [];
  const incorrectReport = evaluateMultimodalDesignUnderstanding({ truth: ordinaryDisagreement, observation });

  assert.equal(
    conflictReport.dimensions.find((dimension: { dimension: string }) => dimension.dimension === 'layout-intent')?.outcome,
    'structure-visual-conflict',
  );
  assert.equal(
    incorrectReport.dimensions.find((dimension: { dimension: string }) => dimension.dimension === 'layout-intent')?.outcome,
    'incorrect-structure-fact',
  );
});

test('rejects provider-specific fields and unavailable fixture evidence', () => {
  const providerSpecific = structuredClone(heroFixture) as MultimodalFixture & { truth: MultimodalFixture['truth'] & { modelName?: string } };
  providerSpecific.truth.modelName = 'vision-model';
  assert.throws(
    () => evaluateMultimodalDesignUnderstanding({
      truth: providerSpecific,
      observation: normalizeStructureDerivedSectionObservation(structureSection(heroFixture).semantic),
    }),
    /provider-specific|modelName/,
  );

  const missingEvidence = structuredClone(heroFixture);
  missingEvidence.evidence.screenshot.path = 'examples/experiment-03-synkra/artifacts/missing.png';
  assert.throws(
    () => evaluateMultimodalDesignUnderstanding({
      truth: missingEvidence,
      observation: normalizeStructureDerivedSectionObservation(structureSection(heroFixture).semantic),
    }),
    /fixture-evidence|missing\.png/,
  );
});

test('fails fixture evidence when resolved hashes do not match', () => {
  assert.throws(
    () => validateResolvedMultimodalFixtureEvidence({
      screenshot: {
        path: heroFixture.evidence.screenshot.path,
        sha256: heroFixture.evidence.screenshot.sha256,
        observedSha256: '0'.repeat(64),
      },
      structure: {
        path: heroFixture.evidence.structure.path,
        sha256: heroFixture.evidence.structure.sha256,
        observedSha256: heroFixture.evidence.structure.sha256,
        sectionId: heroFixture.evidence.structure.sectionId,
      },
    }),
    /fixture-evidence SHA-256 mismatch/,
  );
});

test('serializes semantically equivalent reports to byte-identical output', () => {
  const observation = normalizeStructureDerivedSectionObservation(structureSection(heroFixture).semantic);
  const first = evaluateMultimodalDesignUnderstanding({ truth: heroFixture, observation });
  const reorderedTruth = structuredClone(heroFixture);
  reorderedTruth.truth.textRoles.reverse();
  reorderedTruth.truth.actionRoles.reverse();
  reorderedTruth.truth.primaryAssetRoles.reverse();
  const second = evaluateMultimodalDesignUnderstanding({ truth: reorderedTruth, observation });

  assert.equal(
    serializeMultimodalDesignUnderstandingReport(second),
    serializeMultimodalDesignUnderstandingReport(first),
  );
});

test('stable ordered Hero report identity', () => {
  const observation = normalizeStructureDerivedSectionObservation(structureSection(heroFixture).semantic);
  const first = evaluateMultimodalDesignUnderstanding({ truth: heroFixture, observation });
  const second = evaluateMultimodalDesignUnderstanding({ truth: structuredClone(heroFixture), observation: structuredClone(observation) });
  const serialized = serializeMultimodalDesignUnderstandingReport(first);
  const repeated = serializeMultimodalDesignUnderstandingReport(second);
  const reportSha256 = createHash('sha256').update(serialized).digest('hex');

  assert.equal(repeated, serialized);
  assert.deepEqual(first.dimensions.map((dimension: { dimension: string }) => dimension.dimension), stableDimensionOrder);
  assert.throws(
    () => serializeMultimodalDesignUnderstandingReport({ schemaVersion: 'arbitrary-json.v0' }),
    /evaluation report\.schemaVersion|not allowed/,
  );
  console.log(`REPORT_SHA256 ${reportSha256}`);
});

test('keeps createDesignIrV0 byte and runtime shape unchanged when evaluation runs or is omitted', () => {
  const input = {
    sourceArtifact: {
      schemaVersion: 'source-adapters.artifact.v0',
      capturedAt: '2026-10-10T00:00:00.000Z',
      source: { id: 'compatibility-sentinel', kind: 'fixture', originalPath: '/input.json' },
      artifact: { rawPath: '/raw.json', metadataPath: '/metadata.json', sizeBytes: 1, sha256: 'a'.repeat(64) },
    },
    page: { id: 'page', name: 'Compatibility Sentinel', width: 1280, height: 720 },
  } as const;
  const before = createDesignIrV0(input);
  evaluateMultimodalDesignUnderstanding({
    truth: heroFixture,
    observation: normalizeStructureDerivedSectionObservation(structureSection(heroFixture).semantic),
  });
  const after = createDesignIrV0(input);

  assert.deepEqual(after, before);
  assert.deepEqual(Object.keys(after), ['schemaVersion', 'sourceArtifact', 'page', 'sections', 'tokens', 'coverage']);
});
