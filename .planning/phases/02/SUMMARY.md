---
phase_id: "02"
change_id: add-multimodal-design-understanding-evaluation-contract
status: ready-to-archive
updated_at: "2026-10-10T04:52:54Z"
---

# Summary: Multimodal Design Understanding Evaluation Contract

## Completed

- Characterized and hash-locked one Experiment 03 Hero positive fixture and one Feature negative-control fixture.
- Added a pure provider-neutral `design-understanding` evaluator with strict runtime validation, structure-only observation normalization, fixed-order dimension comparison, bounded sidecar reports, and schema-v0 stable serialization.
- Added only additive package exports; `DesignIrV0`, `createDesignIrV0`, source acquisition, generator routing, and generated output remain unchanged.
- Documented the human-authored truth boundary, source ownership, explicit conflict semantics, deferred default Design IR integration, and forbidden production/output claims.
- Recorded focused, package regression, deterministic report identity, OpenSpec, compatibility, protected-path, Agent Fabric, and Visual Diff Hard Gate evidence in `VERIFICATION.md`.

## Changed Files

- `packages/design-understanding/src/multimodal-evaluation.ts`
- `packages/design-understanding/src/index.ts`
- `packages/design-understanding/test/multimodal-evaluation.test.ts`
- `packages/design-understanding/test/fixtures/multimodal-design-understanding/hero-positive.json`
- `packages/design-understanding/test/fixtures/multimodal-design-understanding/feature-negative-control.json`
- `docs/architecture/design-understanding.md`
- `docs/architecture/design-ir.md`
- `.planning/phases/02/FIXTURE_CHARACTERIZATION.md`
- `.planning/phases/02/VERIFICATION.md`
- `.planning/phases/02/ISSUE_ANALYSIS.md`
- `.planning/phases/02/02-01-SUMMARY.md`
- `.planning/phases/02/02-02-SUMMARY.md`
- `.planning/phases/02/02-03-SUMMARY.md`
- `.planning/phases/02/SUMMARY.md`

## Decisions

- Use `HumanAuthoredVisualTruth` as the only canonical truth contract name.
- Keep visual truth and evaluation output sidecar-only; no implicit authority transfer to default Design IR.
- Emit `structure-visual-conflict` only for explicit `comparisonMode: "conflict-expected"`; ordinary supported disagreement is `incorrect-structure-fact`.
- Keep future visual-model effectiveness, provider choice, prompt behavior, responsive inference, and default Design IR merge policy `unclassified`.
- Treat generator work modes, promotion, baseline replacement, and Visual Diff Hard Gate as not applicable while output-affecting paths remain unchanged.

## Verification

- Focused tests: 11/11 passed.
- Full package tests: 58/58 passed.
- Stable report identity: `REPORT_SHA256 623227b2dc332bdeb06957c8c97bece72e262d670dfb82961257d0f49b308a9f`.
- Strict OpenSpec, protected-path, compatibility, additive export, Agent Fabric doctor, all-runtime generation, and handoff-ready gates passed.
- Visual Diff Hard Gate: `not-applicable`; no generator, generated application, screenshot, visual-diff, accepted baseline/evidence, or threshold path changed.

## Issue Analysis Summary

- Triggered: yes.
- Problems analyzed: ROADMAP phase identity drift, Agent Fabric multi-plan discovery, GSD state projection drift, exact fixture evidence sufficiency, and missing phase-level completion summary.
- Affected gates: planning readiness, workflow routing, evaluation evidence sufficiency, handoff completion, and archive readiness.
- Decisions: preserve canonical multi-plan execution, use exact hash-locked structure/screenshot evidence, keep default IR unchanged, and provide one aggregate phase summary in addition to plan summaries.
- Allowed claims: deterministic provider-neutral offline evaluation is implemented for the covered Hero and Feature fixtures.
- Forbidden claims: online visual model integration, production Design IR improvement, generated-output improvement, visual mismatch reduction, accepted baseline replacement, or generator promotion.

## Commit Policy

- No commits were created because the user explicitly requested that work remain uncommitted.
- The phase was executed inline rather than through the native commit-mandatory GSD executor.

## Follow-Up

- The next safe action is user-explicit OpenSpec archive; do not archive automatically.
- Preserve both verification filenames until the Agent Fabric/GSD artifact-discovery contract is unified upstream.
