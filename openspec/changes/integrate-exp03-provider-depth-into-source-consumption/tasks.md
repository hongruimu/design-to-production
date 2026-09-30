# Tasks: integrate-exp03-provider-depth-into-source-consumption

## Characterize

- [x] Record the current Experiment 03 semantic/source-depth baseline from archived evidence: section count, source-backed count, fallback-backed count, provider-blocked count, still-unavailable count, text DOM readiness, component recognition, action facts, asset classifications, and `unclassified` count.
- [x] Identify the provider-depth inputs available for this milestone, including the archived summary and any user-supplied token-backed artifacts, without committing large raw provider JSON or secrets.
- [x] Classify the work mode as `implementation-iteration`, and record why promotion-readiness, baseline-sync, and discovery-probe are excluded.

## Select

- [x] Select the smallest provider-depth consumption seam spanning `packages/source-adapters/**` and `packages/design-understanding/**` only.
- [x] Define deterministic provider-depth artifact lookup/provenance rules and explicit missing-artifact blocker states.
- [x] Define the decision output as exactly one of `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.

## Contract

- [x] Update source-adapter contracts so provider-depth component-definition/direct-node evidence can be linked to Experiment 03 source artifacts with provenance and blocker reasons.
- [x] Update Design IR/source-consumption contracts so provider-depth facts can influence source-backed section summaries without treating raster fallback as semantic evidence.
- [x] Define required before/after metrics and family-level readiness fields for Header, Footer, Hero, Feature, CTA, FAQ, repeated content, and other sections.

## Compile

- [x] Implement focused source-adapter support for consuming deterministic provider-depth summaries or user-supplied provider-depth artifacts.
- [x] Implement focused design-understanding support for merging provider-depth facts into source-consumption evidence and preserving unresolved blockers.
- [x] Add or update targeted tests for provider-depth consumption, missing-artifact classification, secret-safe provenance, and no benchmark-specific node-id behavior.

## Prove

- [x] Refresh Experiment 03 source-consumption evidence without generating pages or modifying `packages/project-generator/**`.
- [x] Produce a milestone decision report with before/after metrics and one explicit outcome: `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.
- [x] If token-backed provider artifacts are required, stop with exact user-run commands and classify the state as `provider-data-required` instead of proceeding to generator work.
- [x] Run targeted package tests for modified modules.
- [x] Run `openspec validate integrate-exp03-provider-depth-into-source-consumption --strict`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.

## Architecture Drift Check

- [x] Confirm the change does not edit `packages/project-generator/**`, generated app output, screenshots, accepted baselines, or visual thresholds.
- [x] Confirm visual-region fallback remains degraded evidence and is not counted as source-backed semantic generation.
- [x] Confirm the final claim does not include generated output change, raster fallback reduction, visual mismatch improvement, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` only with the milestone decision and the next real candidate.
