## Change Guardrails

- [x] Preserve planning-only scope: no `packages/**`, generated output, accepted baselines, provider artifacts, thresholds, screenshots, or generated app code changes.
- [x] Declare work mode `promotion-readiness` and exclude implementation-iteration, baseline-sync, and discovery-probe.
- [x] Keep selection, implementation, promotion, accepted baseline replacement, stable mismatch reduction, and final acceptance as separate claims.
- [x] Apply issue-analysis governance because this change affects evidence sufficiency, semantic gates, and workflow routing.
- [x] Record Visual Diff Hard Gate as not applicable with full evidence fields.

## Characterize

- [x] Read archived classification evidence and verification artifacts.
- [x] Record baseline metrics: section semantic coverage 7/110, text DOM readiness 0/14, component recognition 7/49, fallback reliance 103/110.
- [x] Identify open `unclassified`/fallback-backed blockers for semantic acceptance.

## Select

- [x] Score upstream semantic extraction, downstream semantic rendering for source-backed sections, asset-vs-raster reduction, and bounded layout/component recognition.
- [x] Select exactly one next slice or return `more-evidence-required`, `unclassified-blocked`, or `split-required`.
- [x] Record rejected alternatives and why visual-only polishing, baseline replacement, promotion, broad rewrite, or fallback promotion are unsafe.

## Contract

- [x] Write `SEMANTIC_SLICE_SELECTION.md` with candidate id, problem-space category, expected metric movement, implementation boundary, verification gates, Visual Diff risk, fallback-budget impact, allowed claims, forbidden claims, and next safe change.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` only after the decision is recorded.
- [x] Run `openspec validate select-next-semantic-generation-slice-after-exp03-classification --strict`.

## Implementation

- [x] Do not implement business code.
- [x] Do not generate pages or visual evidence.
- [x] Do not edit `packages/**`.

## Verification

- [x] Run OpenSpec status/validation.
- [x] Run Agent Fabric doctor and runtime generation check.
- [x] Run protected-scope checks for forbidden paths and generated artifacts.
- [x] Record `VERIFICATION.md` and `SUMMARY.md`.
- [x] Run handoff complete check/write only after evidence exists.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, decision evidence, roadmap next candidate, and GSD summary agree.
- [x] Confirm no agent runtime instruction update is required.
- [x] Confirm skipped Visual Diff Hard Gate is justified by non-output scope.
- [x] Confirm no forbidden claims appear in evidence or summary.
