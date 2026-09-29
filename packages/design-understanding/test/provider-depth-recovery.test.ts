import assert from 'node:assert/strict';
import test from 'node:test';

import { summarizeProviderDepthRecoveryCoverage } from '../src/provider-depth-recovery.ts';

test('summarizes provider depth recovery by semantic family', () => {
  const coverage = summarizeProviderDepthRecoveryCoverage([
    {
      nodeId: 'hero',
      name: 'Hero Section',
      type: 'FRAME',
      status: 'recovered',
      textDescendantCount: 8,
    },
    {
      nodeId: 'footer',
      name: 'Footer',
      type: 'COMPONENT',
      status: 'provider-response-omitted-children',
      blockerReason: 'Provider returned no children.',
    },
    {
      nodeId: 'cta',
      name: 'CTA Section',
      type: 'FRAME',
      status: 'component-definition-unavailable',
    },
  ]);

  assert.equal(coverage.total, 3);
  assert.equal(coverage.recovered, 1);
  assert.equal(coverage.providerBlocked, 1);
  assert.equal(coverage.stillUnavailable, 1);
  assert.equal(coverage.families.find((family) => family.family === 'hero')?.recovered, 1);
  assert.equal(coverage.families.find((family) => family.family === 'footer')?.providerBlocked, 1);
  assert.equal(coverage.families.find((family) => family.family === 'cta')?.stillUnavailable, 1);
});
