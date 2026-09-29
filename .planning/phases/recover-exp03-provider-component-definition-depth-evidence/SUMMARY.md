# Summary: recover-exp03-provider-component-definition-depth-evidence

## Completed

- Added `packages/source-adapters/src/figma-provider-depth-evidence.ts` to summarize component-definition and direct-node-depth provider responses.
- Added `packages/design-understanding/src/provider-depth-recovery.ts` to aggregate provider-depth recovery by semantic family.
- Added targeted tests for provider-depth recovery, provider access blockers, missing documents, and family-level recovery coverage.
- Consumed user-run provider probe output and recorded a deterministic provider-depth evidence summary.

## Key Finding

Provider-depth recovery is viable for the probed Experiment 03 nodes: 10/10 component definitions and 10/10 direct section nodes were returned by Figma with source children. The probe recovered 854 descendants and 180 text descendants. This means the earlier shallow/empty evidence was at least partly an artifact selection/depth issue, not proof that the design source is unrecoverable.

## Next Safe Candidate

`integrate-exp03-provider-depth-into-source-consumption` should wire provider-depth fetching or provided provider-depth artifacts into the Experiment 03 source-preparation/source-consumption workflow so Design IR can use recovered depth evidence deterministically before downstream generator work.

## Explicit Non-Claims

This change does not claim visual mismatch improvement, raster fallback reduction, downstream generator readiness, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
