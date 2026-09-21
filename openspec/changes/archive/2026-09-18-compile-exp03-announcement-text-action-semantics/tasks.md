## Change Guardrails

- [x] Preserve selected project boundary: `packages/project-generator/**` only for business code.
- [x] Declare work mode `implementation-iteration` and exclude promotion-readiness, baseline-sync, and discovery-probe.
- [x] Preserve legacy fallback for unsupported sections and sections outside the first-slice predicate.
- [x] Do not edit `packages/design-understanding/**`, provider artifacts, accepted baselines, accepted screenshots, accepted generated source, visual thresholds, or generated app business code by hand.
- [x] Do not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or universal semantic generation success.
- [x] Apply issue-analysis governance for any non-trivial blocker affecting Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, source drift, promotion, baseline sync, or evidence sufficiency.

## Generator Capability Work Mode

- [x] Record mode `implementation-iteration`, why this mode applies, and why other modes are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Keep implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction as separate claims.
- [x] Stop and split if the work requires broad layout compiler rewrite, source-understanding changes, provider refresh/token access, baseline replacement, threshold relaxation, screenshot substitution, or experiment-id hardcoding.

## Characterize

- [x] Read `.planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md` and refreshed Experiment 03 Design IR page artifacts.
- [x] Record current baseline: section semantic coverage `7/110`, text DOM readiness `42/49`, component recognition `49/49`, fallback reliance `103/110`.
- [x] Identify candidate announcement/cookie/banner-like sections with source-backed text/action facts.
- [x] Identify existing project-generator fallback path and report surfaces affected by the new seam.
- [x] Record `unclassified` or unsupported semantics that remain outside this slice.

## Select

- [x] Choose the smallest supported first-slice predicate for announcement/cookie/banner-like text/action sections.
- [x] Choose the smallest modular seam under `packages/project-generator/src/**`; do not dump broad logic into `index.ts`.
- [x] Record rejected alternatives: broad Layout Stack rewrite, source-understanding changes, asset/vector work, page-template inference, visual-only fallback polishing, baseline update, or promotion decision.

## Contract

- [x] Define the Text/Action Semantics input predicate from Design IR facts only.
- [x] Define generated DOM/CSS output shape for supported text hierarchy and action/button-like facts.
- [x] Define unsupported/degraded report fields and source-drift classification expectations.
- [x] Preserve backwards compatibility for existing Design IR callers and generator fallback behavior.
- [x] Run `openspec validate compile-exp03-announcement-text-action-semantics --strict`.

## Implementation

- [x] Implement focused `packages/project-generator/**` modules and minimal wiring.
- [x] Add targeted tests for supported text/action compilation, unsupported fallback preservation, no benchmark-specific keying, and generation report evidence.
- [x] Generate Experiment 03 output with existing workflow commands, not hand-edited generated app business code.
- [x] Keep `packages/design-understanding/**`, provider artifacts, accepted baselines, accepted screenshots/source, and thresholds unchanged.

## Verification

- [x] Run targeted project-generator tests.
- [x] Run Experiment 03 generation/visual evidence workflow.
- [x] Record Visual Diff Hard Gate evidence: generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, artifact paths, and result.
- [x] Record Semantic Coverage Gate and Raster Fallback Budget evidence, including text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio, budget status, and unresolved `unclassified` findings.
- [x] Record generated-source drift classification and capability-effect assessment.
- [x] Run OpenSpec status/validation, Agent Fabric doctor/generate checks, `git diff --check`, and protected-scope checks.
- [x] Record `TEXT_ACTION_SEMANTIC_COMPILE.md`, `VERIFICATION.md`, and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, implementation, evidence, and roadmap agree.
- [x] Confirm no agent runtime instruction update is required, or run `agent-fabric generate --target . --runtime all` if required.
- [x] Confirm Semantic Coverage Gate and Raster Fallback Budget are not bypassed by visual diff success.
- [x] Confirm forbidden claims do not appear in evidence or summary.
- [x] Confirm next roadmap candidate is updated only after implementation evidence exists.
