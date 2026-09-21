## Change Guardrails

- [x] Declare work mode `implementation-iteration` before execution and exclude promotion-readiness, baseline-sync, and discovery-probe.
- [x] Keep write scope limited to `packages/project-generator/**`, OpenSpec/GSD artifacts, and roadmap evidence updates.
- [x] Preserve legacy `visual-region-fallback` for unsupported, ambiguous, incomplete, visually unsafe, or out-of-scope sections.
- [x] Do not edit `packages/design-understanding/**`, provider artifacts, accepted baselines, accepted screenshots/source, visual thresholds, or generated app business code by hand.
- [x] Do not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or universal semantic generation quality.
- [x] Apply issue-analysis governance before fixing any non-trivial blocker affecting Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, source drift, workflow routing, or evidence sufficiency.

## Generator Capability Work Mode

- [x] Record mode `implementation-iteration`, why this mode applies, and why other modes are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Keep implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction as separate claims.
- [x] Stop and split if the work requires source-understanding changes, provider refresh/token access, broad layout compiler rewrite, baseline replacement, threshold relaxation, screenshot substitution, discovery-probe ranking, or unsupported internal component reconstruction.

## Characterize

- [x] Read `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md`.
- [x] Read `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`, `VERIFICATION.md`, and `SUMMARY.md`.
- [x] Inspect current `packages/project-generator/src/text-action-semantics.ts`, `visual-region-fallback.ts`, and generator wiring.
- [x] Record current baseline: 28 Text/Action applied sections, 28 text facts, 14 action facts, 14/14 visual targets passing, max mismatch `0.007827812643958012`, and fallback reliance `103/110`.
- [x] Identify supported candidate sections and reasons why unsupported sections must retain fallback.
- [x] Record remaining `unclassified` or unsupported semantics that block broad acceptance.

## Select

- [x] Define the smallest fallback-retirement predicate for already-supported announcement/cookie/banner-like Text/Action sections.
- [x] Define safety checks for source-backed facts, source bounds or safe placement metadata, simple visual style, confidence, ambiguity, and unresolved facts.
- [x] Choose a modular implementation seam under `packages/project-generator/src/**`; do not grow broad logic in `index.ts`.
- [x] Record rejected alternatives: broad layout compiler rewrite, source-understanding changes, asset/vector work, internal component reconstruction, baseline update, promotion decision, threshold relaxation, or visual-only fallback polishing.

## Contract

- [x] Define input facts used by fallback retirement and forbid experiment/file/node/page identity keying.
- [x] Define generated DOM/CSS output and omitted fallback behavior for retired supported sections.
- [x] Define preserved fallback behavior for unsupported, ambiguous, incomplete, unsafe, or out-of-scope sections.
- [x] Define report fields for retired/preserved/unsupported/unsafe/unclassified outcomes.
- [x] Define Semantic Coverage Gate and Raster Fallback Budget evidence fields for this slice.
- [x] Run `openspec validate retire-exp03-announcement-cookie-banner-raster-fallback --strict`.

## Implementation

- [x] Implement focused `packages/project-generator/**` modules and minimal wiring for controlled fallback retirement.
- [x] Add targeted tests for successful retirement, fallback preservation, report evidence, no benchmark-specific keying, and source-drift classification surfaces.
- [x] Generate Experiment 03 output through existing workflow commands, not hand-edited generated app business code.
- [x] Keep `packages/design-understanding/**`, provider artifacts, accepted baselines, accepted screenshots/source, and thresholds unchanged.

## Verification

- [x] Run targeted project-generator tests.
- [x] Run Experiment 03 generation/visual evidence workflow.
- [x] Record Visual Diff Hard Gate evidence: generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, artifact paths, and result.
- [x] Record Semantic Coverage Gate and Raster Fallback Budget evidence: retired fallback count, preserved fallback count, fallback ratio movement, text DOM coverage, component recognition coverage, asset-vs-raster classification, budget status, and unresolved `unclassified` findings.
- [x] Record generated-source drift classification and capability-effect assessment.
- [x] Run OpenSpec status/validation, Agent Fabric doctor/generate checks, `git diff --check`, and protected-scope checks.
- [x] Record implementation evidence in `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/VERIFICATION.md` and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, implementation, evidence, and roadmap agree.
- [x] Confirm no agent runtime instruction update is required, or run `agent-fabric generate --target . --runtime all --check` if required.
- [x] Confirm Visual Diff Hard Gate, Semantic Coverage Gate, and Raster Fallback Budget are not bypassed by visual similarity alone.
- [x] Confirm forbidden claims do not appear in evidence or summary.
- [x] Update roadmap next candidate only after implementation evidence exists; otherwise record the blocker and keep follow-up constrained.
