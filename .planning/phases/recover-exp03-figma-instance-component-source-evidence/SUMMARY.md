# Summary: recover-exp03-figma-instance-component-source-evidence

## Completed

- Added a raw Figma instance/component source evidence analyzer in `packages/source-adapters/src/figma-instance-component-evidence.ts`.
- Added Design IR source evidence recovery summaries in `packages/design-understanding/src/source-evidence-recovery.ts`.
- Preserved `componentId` and per-node `sourceEvidence` on Design IR source-node references.
- Added `coverage.sourceEvidenceRecovery` to Design IR/source-consumption coverage.
- Refreshed Experiment 03 source-consumption evidence using existing provider artifacts.
- Recorded recovery counts and family-level blockers in `SOURCE_EVIDENCE_RECOVERY.md`.
- Updated the roadmap so the next candidate is provider/component-definition depth recovery, not downstream generator implementation.

## Key Finding

The source evidence gap is now classified rather than hidden: repeated content is source-backed, Header is partially recovered, Footer remains provider-blocked as shallow instances, and Hero/Feature/CTA/FAQ remain still-unavailable empty provider-returned containers.

## Next Safe Candidate

`recover-exp03-provider-component-definition-depth-evidence` should determine whether Figma provider component definitions or direct section node refresh can recover deeper source structure before another `project-generator` slice is attempted.

## Explicit Non-Claims

This change does not claim visual mismatch improvement, raster fallback reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
