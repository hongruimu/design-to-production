---
phase: "04"
plan: "03"
status: complete
subsystem: design-understanding
tags: [jdcloud, multimodal, structured-output, live-evidence, deterministic-replay]
requires:
  - phase: "04-01"
    provides: [selected provider and model configuration, governed fixtures, prompt identity]
  - phase: "04-02"
    provides: [provider-neutral contracts, immutable response workflow, replay and benchmark core]
provides:
  - one selected JDCloud OpenAI-compatible provider edge with no fallback or retry
  - provider-compatible wire schema normalized into the unchanged semantic observation contract
  - explicit live and replay CLI with runtime-only credential ownership
  - two immutable fresh-live responses and a canonical live-plus-replay evidence ledger
  - deterministic Hero and Feature replay with benchmark reports and bounded claims
affects: [04-04, visual-model-evaluation, design-understanding]
actuals:
  tasks: 3
  provider_calls: 2
  commits: 0
tech-stack:
  added: []
  patterns: [provider wire schema normalization, immutable raw capture, atomic evidence aggregation, offline deterministic replay]
key-files:
  created:
    - packages/design-understanding/test/fixtures/visual-model-evaluation/selected-run-manifests.json
    - packages/design-understanding/test/fixtures/visual-model-evaluation/recorded-responses/hero.json
    - packages/design-understanding/test/fixtures/visual-model-evaluation/recorded-responses/feature.json
    - packages/design-understanding/test/fixtures/visual-model-evaluation/replay-evidence.json
    - .planning/phases/04/LIVE_REPLAY_EVIDENCE.md
    - .planning/phases/04/04-03-SUMMARY.md
  modified:
    - packages/design-understanding/src/selected-visual-model-adapter.ts
    - packages/design-understanding/scripts/run-visual-model-experiment.ts
    - packages/design-understanding/test/visual-model-evaluation.test.ts
    - .planning/phases/04/ISSUE_ANALYSIS.md
key-decisions:
  - "Keep the semantic observation schema authoritative and place JDCloud structured-output restrictions in a fixed-object wire schema plus strict normalizer."
  - "Finalize fresh live evidence only after both immutable responses have matching credential-free replay observations and reports."
  - "Record benchmark mismatch as evidence rather than repairing model output or weakening the comparator."
---

# Phase 04 Plan 03 Summary

## Outcome

Implemented the single selected JDCloud provider edge and completed the approved fresh-live branch. Hero and Feature each made exactly one provider call, returned `gpt-5.6-sol-2026-07-09`, persisted raw response bytes before normalization, and replayed deterministically without credentials or network access.

Canonical evidence status is `fresh-live-passed`. This status proves execution and replay integrity only; it does not prove model effectiveness.

## Implementation

- Added a provider-compatible fixed-object wire schema that avoids unsupported `oneOf`, `prefixItems`, and non-default temperature settings.
- Added strict closed validation and deterministic conversion from wire dimensions to the unchanged ordered semantic observation array.
- Added `known: false` handling that maps only the semantic value to `"unknown"` while still validating the typed wire placeholder.
- Added atomic live-plus-replay ledger aggregation with duplicate rejection, response-hash binding, provider-call identity checks, and `fresh-live-passed` finalization only after both fixtures replay.
- Added flattened prompt and claim-boundary audit fields to selected run manifests while preserving the provider-neutral core manifest shape.

## Live Evidence

- Hero run: `visual-model-8d5c833a-8f67-43a8-9b35-46707ac06168`
- Hero raw SHA-256: `daa3bbd27d3c65e02586fe74c62cd616bf3cd611bb6a91dd7b07cb6518c93582`
- Feature run: `visual-model-30f3ce67-f501-4401-87a9-3271a013cf10`
- Feature raw SHA-256: `11f1aac7736f96e9c89c951f7292b9970222c248223e7bae21eaaf5206ea8ca3`
- Provider calls: 2 total, one per fixture, no retries or fallback.
- Credential values were not persisted or printed.

## Replay Evidence

- Hero observation SHA-256: `696bdb6ceee64ab2b28f24952fc8579d0ec42952b68a7de215a10f02882fb5da`
- Hero report SHA-256: `cbc0e5bb6d7909c18091f275578e9a195a2407a52593aff92a6443dfd142bf3f`
- Feature observation SHA-256: `3e87cba39e0fc935a4978972137b047ed7d66e5de01af05aa99c23493027a895`
- Feature report SHA-256: `3cdf5dbae4c4164f930e6ee4e2b8e427c8ad3c8016090776988ea8df60b97520`
- Two independent replay outputs per fixture were byte-identical under `cmp` and SHA-256 comparison.
- Replay provider-call count was zero and network access was `none`.

## Benchmark Result

- Hero: 0 agreement, 8 incorrect, 0 missing, 1 ambiguous, 0 unsupported.
- Feature: 0 agreement, 8 incorrect, 1 missing, 0 ambiguous, 0 unsupported.

The model produced coherent visual descriptions, but the exact governed comparator found no dimension-level agreement with the human-authored canonical values. The result supports continued evaluation of schema/value alignment, not production adoption or provider superiority.

## TDD And Verification

- Wire-schema and normalizer regression tests were introduced before the compatibility implementation and initially failed on the missing normalizer.
- Evidence-ledger aggregation tests were introduced before the aggregation implementation and initially failed because live evidence used `records` and replay rejected existing output paths.
- Focused visual-model suite: 21 passed, 0 failed.
- Full `packages/design-understanding` suite: 79 passed, 0 failed.
- Plan 04-03 fresh-live branch verifier: passed.
- Canonical manifest/provider-call/replay identity validation: passed.
- Secret-pattern scan over fixtures and live/replay evidence: passed.
- `git diff --check`: passed.

## Deviations From Plan

- JDCloud rejected the initial semantic tuple/composition schema subset. The approved provider-wire-schema architecture was implemented without weakening or changing the provider-neutral semantic contract.
- The first evidence implementation captured live calls and standalone replay but omitted canonical aggregation. The issue was classified as `Evidence Gap + Implementation Defect`, fixed with an atomic aggregation path, and covered by regression tests before marking evidence passed.

## Allowed Claims

- The exact selected Hero and Feature provider configuration executed successfully once per fixture.
- Raw responses were persisted and hashed before normalization.
- Both immutable responses replay deterministically through the shared contracts and benchmark evaluator.
- The benchmark transparently exposes substantial semantic mismatch.

## Forbidden Claims

- Provider superiority, production multimodal readiness, or benchmark quality sufficiency.
- Default Design IR improvement or visual-model authority over Design IR.
- Generated-output improvement, stable visual mismatch reduction, baseline replacement, or capability promotion.

## Output And Git Boundary

- Generator work mode: `not-applicable`.
- Output-affecting: `no`.
- Visual Diff Hard Gate: `not-applicable` because no generated project output changed.
- No Git commit was created.
- Existing dirty work and archived Phase 02 artifacts were preserved.

## Self-Check: PASSED

- `packages/design-understanding/src/selected-visual-model-adapter.ts` exists.
- `packages/design-understanding/scripts/run-visual-model-experiment.ts` exists.
- Both immutable recorded response files exist and match manifest hashes.
- Canonical evidence is `fresh-live-passed` with two provider calls and two replay records.
- `.planning/phases/04/LIVE_REPLAY_EVIDENCE.md` and this summary exist.
