import assert from 'node:assert/strict';
import test from 'node:test';

import { evaluateExperimentCandidateGates } from '../src/experiment-candidate-evaluation.ts';
import { evaluateExperimentCandidateUpdateEligibility } from '../src/experiment-candidate-update-eligibility.ts';
import type { ExperimentBaselineManifest, ExperimentRunManifest } from '../src/experiment-evidence-types.ts';

test('rejects generated-source drift for baseline update until baseline sync is current', () => {
  const input = candidateInput('cached-source');
  input.runManifest.artifacts[0].sha256 = 'd'.repeat(64);
  const evaluation = evaluateExperimentCandidateGates(input);

  assert.equal(evaluation.status, 'failed');
  assert.equal(evaluation.failedPhase, 'generated-source');
  assert.equal(evaluateExperimentCandidateUpdateEligibility({ ...input, evaluation }).status, 'ineligible');
  assert.match(
    evaluateExperimentCandidateUpdateEligibility({ ...input, evaluation }).reasons.join('\n'),
    /baseline sync status to be current/i
  );
});

test('allows internally consistent provider source hash drift', () => {
  const input = candidateInput('provider-refresh');
  input.runManifest.source.sourceArtifactHash = 'e'.repeat(64);
  input.deliveryReport.sourceArtifact.sha256 = 'e'.repeat(64);
  input.deliveryReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
  input.verificationReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
  input.evaluationReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
  const evaluation = evaluateExperimentCandidateGates(input);

  assert.equal(evaluation.status, 'failed');
  assert.equal(evaluation.failedPhase, 'source');
  assert.equal(evaluateExperimentCandidateUpdateEligibility({ ...input, evaluation }).status, 'eligible');
});

test('rejects quality failure and cached-source identity drift', async (context) => {
  await context.test('quality failure', () => {
    const input = candidateInput('cached-source');
    input.deliveryReport.visualReview.mismatchRatio = 0.02;
    const evaluation = evaluateExperimentCandidateGates(input);
    const result = evaluateExperimentCandidateUpdateEligibility({ ...input, evaluation });
    assert.equal(result.status, 'ineligible');
    assert.match(result.reasons.join('\n'), /visual/i);
  });

  await context.test('cached source drift', () => {
    const input = candidateInput('cached-source');
    input.runManifest.source.sourceArtifactHash = 'e'.repeat(64);
    input.deliveryReport.sourceArtifact.sha256 = 'e'.repeat(64);
    input.deliveryReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
    input.verificationReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
    input.evaluationReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
    const evaluation = evaluateExperimentCandidateGates(input);
    const result = evaluateExperimentCandidateUpdateEligibility({ ...input, evaluation });
    assert.equal(result.status, 'ineligible');
    assert.match(result.reasons.join('\n'), /cached-source.*source identity/i);
  });

  await context.test('provider report identity drift', () => {
    const input = candidateInput('provider-refresh');
    input.runManifest.source.sourceArtifactHash = 'e'.repeat(64);
    input.deliveryReport.sourceArtifact.sha256 = 'e'.repeat(64);
    input.deliveryReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
    input.verificationReport.evidenceIdentity.sourceArtifactHash = 'f'.repeat(64);
    input.evaluationReport.evidenceIdentity.sourceArtifactHash = 'e'.repeat(64);
    const evaluation = evaluateExperimentCandidateGates(input);
    const result = evaluateExperimentCandidateUpdateEligibility({ ...input, evaluation });
    assert.equal(result.status, 'ineligible');
    assert.match(result.reasons.join('\n'), /verification source artifact hash/i);
  });
});

function candidateInput(mode: 'cached-source' | 'provider-refresh') {
  const source = {
    sourceId: 'source', sourceMode: 'figma-api', sourceArtifactHash: 'a'.repeat(64), baselineHash: 'b'.repeat(64),
  };
  const generated = {
    id: 'generated-source-tree', kind: 'directory' as const, classification: 'regenerable' as const,
    storage: 'regenerable' as const, role: 'generated-source' as const, locator: 'candidate/generated',
    sizeBytes: 10, sha256: 'c'.repeat(64), tree: {
      algorithm: 'sha256-relative-path-file-digest-v1' as const, fileCount: 1, excludedDirectoryNames: ['node_modules'],
    },
  };
  const manifest: ExperimentBaselineManifest = {
    schemaVersion: 'delivery-runner.experiment-baseline.v1', experimentId: 'experiment', requirementId: 'REQ',
    acceptedAt: '2026-08-27T00:00:00.000Z', acceptedRunId: 'accepted-run', source, artifacts: [{ ...generated, locator: 'generated/app' }],
    gates: { visual: { status: 'passed', mismatchRatio: 0.009, maxMismatchRatio: 0.01 }, acceptance: { status: 'ready', finalAcceptance: 'eligible', decision: 'stop-and-archive' } },
    updatePolicy: { requiresExplicitReason: true, preservePreviousManifest: true }, updateHistory: [],
  };
  const runManifest: ExperimentRunManifest = {
    schemaVersion: 'delivery-runner.experiment-run.v1', runId: 'candidate-run', experimentId: 'experiment', requirementId: 'REQ',
    generatedAt: '2026-08-28T00:00:00.000Z', mode, source: { ...source }, artifacts: [generated],
  };
  const evidenceIdentity = { runId: 'candidate-run', ...source };
  return {
    manifest,
    runManifest,
    deliveryReport: {
      evidenceIdentity: { ...evidenceIdentity },
      sourceArtifact: { sourceId: source.sourceId, sourceMode: source.sourceMode, sha256: source.sourceArtifactHash, baselineSha256: source.baselineHash },
      buildEvidence: { status: 'passed' },
      browserEvidence: { status: 'passed', screenshotStatus: 'captured' },
      visualReview: { status: 'passed', mismatchRatio: 0.004, maxMismatchRatio: 0.01 },
    },
    verificationReport: {
      evidenceIdentity: { ...evidenceIdentity },
      checks: { build: { status: 'passed' }, browserRender: { status: 'passed' }, screenshot: { status: 'captured' }, visualDiff: { status: 'passed', mismatchRatio: 0.004 } },
    },
    evaluationReport: {
      evidenceIdentity: { ...evidenceIdentity }, status: 'ready', finalAcceptance: 'eligible', decision: { action: 'stop-and-archive' },
    },
  };
}
