import assert from 'node:assert/strict';
import test from 'node:test';

import { createExperimentBaselineUpdateOperation } from '../src/experiment-baseline-update-operation.ts';

test('creates an explicit credential-free baseline-update operation', () => {
  const operation = createExperimentBaselineUpdateOperation({
    candidateRunId: 'candidate-run-2',
    reason: 'Accept reviewed responsive improvements.',
  });

  assert.deepEqual(operation, {
    mode: 'baseline-update',
    readOnly: false,
    providerAccess: 'disabled',
    regeneration: false,
    acceptedEvidenceWrites: true,
    automaticAcceptance: false,
    candidateRunId: 'candidate-run-2',
    reason: 'Accept reviewed responsive improvements.',
  });
});

test('rejects a baseline update without an explicit reason', () => {
  assert.throws(
    () => createExperimentBaselineUpdateOperation({ candidateRunId: 'candidate-run-2', reason: '   ' }),
    /update reason is required/i
  );
});

test('rejects a baseline update without a candidate run id', () => {
  assert.throws(
    () => createExperimentBaselineUpdateOperation({ candidateRunId: '', reason: 'Reviewed.' }),
    /candidate run id is required/i
  );
});
