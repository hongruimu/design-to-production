## Change Guardrails

- [x] Preserve selected project boundary: `packages/design-understanding/**` only for business code.
- [x] Declare work mode `implementation-iteration` and exclude promotion-readiness, baseline-sync, and discovery-probe.
- [x] Do not modify `packages/project-generator/**`, generated app code, accepted baselines, provider artifacts, screenshots, or visual thresholds.
- [x] Do not generate pages or claim generated-output improvement.
- [x] Preserve stable mismatch reduction, promotion, accepted baseline replacement, and final broad Experiment 03 acceptance as forbidden claims.
- [x] Apply issue-analysis governance for Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate boundary, Promotion Gate, and Baseline Sync Gate.

## Characterize

- [x] Read archived selection evidence, semantic classification evidence, current Experiment 03 Design IR artifacts, and relevant `design-understanding` extraction code.
- [x] Record baseline metrics: section semantic coverage 7/110, text DOM readiness 0/14, component recognition 7/49, fallback reliance 103/110.
- [x] Identify fallback-backed sections with source text/action descendants that can be represented without visual fallback inference.

## Select

- [x] Choose the smallest modular seam under `packages/design-understanding/src/**` for fallback-backed text/action semantic extraction.
- [x] Define unsupported cases that must remain degraded or `unclassified`.
- [x] Record rejected alternatives: downstream rendering, asset-first work, broad layout/component recognition, fallback promotion, visual-only polishing, baseline update.

## Contract

- [x] Define source-backed text hierarchy and action/button-like semantic fact fields with provenance, confidence, ambiguity, and `unclassified` records.
- [x] Define semantic coverage movement evidence fields and artifact paths.
- [x] Preserve backwards compatibility for existing Design IR callers.
- [x] Run `openspec validate extract-exp03-fallback-section-text-dom-semantics --strict`.

## Implementation

- [x] Implement focused `packages/design-understanding/**` modules; do not dump broad logic into `index.ts`.
- [x] Add targeted tests for text hierarchy extraction, action/button-like extraction, unsupported fallback preservation, and metric movement.
- [x] Refresh Experiment 03 source-consumption evidence with existing workflow commands.
- [x] Do not edit `packages/project-generator/**`, generated app files, accepted baselines, provider artifacts, or thresholds.

## Verification

- [x] Run targeted `design-understanding` tests.
- [x] Run `npm run workflow:experiment-03:consume-source`.
- [x] Record semantic metric movement against 7/110, 0/14, 7/49, and 103/110 baseline.
- [x] Record Visual Diff Hard Gate as not applicable unless generated output is refreshed.
- [x] Run OpenSpec status/validation, Agent Fabric doctor/generate checks, and protected-scope checks.
- [x] Record `TEXT_DOM_SEMANTIC_EXTRACTION.md`, `VERIFICATION.md`, and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, implementation, evidence, and roadmap agree.
- [x] Confirm no agent runtime instruction update is required.
- [x] Confirm Semantic Coverage Gate and Raster Fallback Budget are not bypassed.
- [x] Confirm forbidden claims do not appear in evidence or summary.
