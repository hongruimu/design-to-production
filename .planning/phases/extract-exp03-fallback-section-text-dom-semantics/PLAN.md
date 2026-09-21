---
phase: extract-exp03-fallback-section-text-dom-semantics
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/extract-exp03-fallback-section-text-dom-semantics
handoff: .planning/phases/extract-exp03-fallback-section-text-dom-semantics/OPEN_SPEC_HANDOFF.md
risk_class: medium
review_status: ready
work_mode: implementation-iteration
depends_on:
  - archive/2026-09-15-select-next-semantic-generation-slice-after-exp03-classification
files_modified:
  - packages/design-understanding/src/**
  - packages/design-understanding/test/**
  - examples/experiment-03-synkra/artifacts/design-ir/**
  - .planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md
  - .planning/phases/extract-exp03-fallback-section-text-dom-semantics/VERIFICATION.md
  - .planning/phases/extract-exp03-fallback-section-text-dom-semantics/SUMMARY.md
autonomous: true
requirements:
  - figma-to-design-ir-generation-quality
  - semantic-code-generation-acceptance
user_setup: []
estimate:
  tokens: 60000
  raw_tokens: 60000
  tasks: 4
  confidence: medium
must_haves:
  truths:
    - OpenSpec owns durable requirements and acceptance facts; this GSD plan owns execution steps and evidence only.
    - Work mode is implementation-iteration; promotion-readiness, baseline-sync, and discovery-probe are excluded.
    - Business-code writes stay under packages/design-understanding/** and should use focused modules instead of broad index.ts growth.
    - packages/project-generator/**, generated app code, accepted baselines, provider artifacts, screenshots, and visual thresholds are protected.
    - The implementation extracts only source-backed text hierarchy and action/button-like semantics from fallback-backed Experiment 03 sections.
    - Unsupported or ambiguous fallback sections remain degraded or unclassified and must not be counted as semantic coverage.
    - Visual Diff Hard Gate is not applicable unless generated output is refreshed or any visual/mismatch claim is made.
  artifacts:
    - packages/design-understanding/src/fallback-section-text-dom-semantics.ts
    - packages/design-understanding/test/fallback-section-text-dom-semantics.test.ts
    - examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
    - .planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md
    - .planning/phases/extract-exp03-fallback-section-text-dom-semantics/VERIFICATION.md
    - .planning/phases/extract-exp03-fallback-section-text-dom-semantics/SUMMARY.md
  key_links:
    - Archived selection evidence selected this source-understanding slice after semantic classification.
    - npm run workflow:experiment-03:consume-source refreshes Design IR/source-consumption evidence without generating pages.
    - Baseline metrics to compare are section semantic coverage 7/110, text DOM readiness 0/14, component recognition 7/49, and fallback reliance 103/110.
---

<objective>
Implement a bounded source-understanding seam for Experiment 03 fallback-backed sections so the Design IR/source-consumption evidence can expose source-backed text hierarchy and action/button-like semantic facts before any downstream generator rendering work.

Purpose: convert eligible fallback-backed sections from visual-only degraded evidence into source-backed semantic facts while preserving degraded/unclassified records for unsupported sections.
Output: focused design-understanding module(s), targeted tests, refreshed Experiment 03 source-consumption evidence, semantic metric movement report, protected-scope verification, and phase summary artifacts.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/extract-exp03-fallback-section-text-dom-semantics/CONTEXT.md
@.planning/phases/extract-exp03-fallback-section-text-dom-semantics/OPEN_SPEC_HANDOFF.md
@openspec/changes/extract-exp03-fallback-section-text-dom-semantics/proposal.md
@openspec/changes/extract-exp03-fallback-section-text-dom-semantics/design.md
@openspec/changes/extract-exp03-fallback-section-text-dom-semantics/tasks.md
@openspec/changes/extract-exp03-fallback-section-text-dom-semantics/specs/figma-to-design-ir-generation-quality/spec.md
@.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md
@.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
@.planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md
@docs/architecture/design-understanding.md
@docs/architecture/design-ir.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
</context>

<notes>
This PLAN.md is generated inline because the active handoff already contains the OpenSpec-to-GSD bridge, and the current Advance workflow requires a ready GSD plan before execution. It does not redefine OpenSpec facts.
</notes>

## OpenSpec Coverage

- Goals: extract source-backed text hierarchy and button/action semantics from eligible fallback-backed Experiment 03 sections; report movement against the archived semantic baseline.
- Non-Goals: no `packages/project-generator/**`, generated page output, generated app hand edits, accepted baselines, provider artifact mutation, screenshots, visual threshold changes, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement claims.
- Success Criteria: focused `packages/design-understanding/**` implementation and tests pass; `npm run workflow:experiment-03:consume-source` refreshes source-consumption evidence; `TEXT_DOM_SEMANTIC_EXTRACTION.md` records movement versus 7/110, 0/14, 7/49, and 103/110; protected-scope and drift checks pass.
- Guardrails: source text/action facts require source node provenance, confidence, ambiguity/unclassified handling, and must not count visual-region raster fallback imagery as semantic DOM readiness.
- Boundary: implementation writes are limited to `packages/design-understanding/**`; evidence writes are limited to Design IR/source-consumption artifacts and this phase directory.

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why this mode: the phase implements a bounded source-understanding capability selected by an archived semantic-slice decision.
- Why other modes are excluded: `promotion-readiness` would only evaluate archived evidence; `baseline-sync` would mutate accepted baselines; `discovery-probe` would run isolated candidate probes. None match this implementation task.
- Allowed actions: read archived evidence, add focused design-understanding extraction modules/tests, refresh Experiment 03 source-consumption evidence, record semantic metric movement and verification.
- Forbidden actions: edit `packages/project-generator/**`, generate pages, alter generated app source, fetch or mutate provider source artifacts, update accepted baselines/screenshots/source, change thresholds, or claim stable mismatch reduction/promotion/baseline replacement/final acceptance/global generator improvement.
- Output-affecting status: no generated output is intended to change in this phase.
- Visual Diff Hard Gate: not applicable for source-consumption-only evidence; immediately becomes required if generated output is refreshed or any visual/mismatch claim is attempted.
- Stop/split conditions: insufficient source node evidence, need to change generator behavior, need to regenerate pages, broad component/layout inference, provider refresh/token requirement, or semantic facts that cannot be proven without visual-only inference.

## Execution Plan

### Step 1 — Characterize Current Semantic Gap

- Read archived slice-selection evidence and semantic classification evidence.
- Inspect Experiment 03 Design IR/source-consumption artifacts for fallback-backed sections with visible source text/action descendants.
- Record baseline metrics: section semantic coverage `7/110`, text DOM readiness `0/14`, component recognition `7/49`, fallback reliance `103/110`.
- Identify which sections can be upgraded with source-backed facts and which must remain degraded or `unclassified`.

### Step 2 — Select Focused Extraction Seam

- Inspect existing `packages/design-understanding/src/**` semantic and fallback modules.
- Choose the smallest focused module for fallback-section text/action semantic extraction.
- Preserve existing callers by keeping new facts optional and backwards-compatible.
- Reject downstream rendering, asset-first extraction, broad layout/component recognition, visual-only polishing, fallback promotion, and baseline updates.

### Step 3 — Contract Text/Action Semantic Facts

- Define source-backed text hierarchy facts with source node id, text content, role/hierarchy hint, provenance, confidence, ambiguity, and `unclassified` records.
- Define action/button-like facts with label, source node id, role/kind, provenance, confidence, and ambiguity.
- Define evidence fields for semantic coverage movement, fallback preservation, and unsupported-region reasons.
- Ensure unsupported fallback regions cannot count toward text DOM readiness, component recognition, or section semantic coverage.

### Step 4 — Compile Design-Understanding Implementation

- Add focused module(s) under `packages/design-understanding/src/**`; keep `index.ts` wiring minimal.
- Add targeted tests for text hierarchy extraction, button/action extraction, unsupported fallback preservation, and metric movement classification.
- Run targeted design-understanding tests and fix only scoped failures.
- Refresh Experiment 03 source-consumption evidence with `npm run workflow:experiment-03:consume-source`.

### Step 5 — Prove And Handoff

- Write `TEXT_DOM_SEMANTIC_EXTRACTION.md` with baseline, observed movement, supported sections, unsupported/unclassified sections, artifact paths, allowed claims, and forbidden claims.
- Write `VERIFICATION.md` with commands, results, protected-scope check, Visual Diff Hard Gate non-applicability reason, and blockers if any.
- Write `SUMMARY.md` with implementation summary, evidence, next safe action, and forbidden claims.
- Update OpenSpec tasks only after matching evidence exists.
- Run OpenSpec validation/status, Agent Fabric doctor/generate checks, `git diff --check`, and protected-scope checks.
- Run handoff complete check/write only when evidence supports all required claims; otherwise stop at the next safe blocker.

## Visual Diff Hard Gate

- Required: no, unless generated output is refreshed or a visual/mismatch claim is made.
- Reason: the intended change affects Design IR/source-consumption semantics only, not generated page rendering.
- Required if triggered: generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result.
- Unit tests, OpenSpec validation, Agent Fabric doctor, and source-consumption reports cannot replace this gate if it becomes triggered.

## Protected Scope Check

- Must stay clean: `packages/project-generator/**`, generated app files, accepted baselines/screenshots/source, provider artifacts, and visual thresholds.
- Allowed business-code scope: `packages/design-understanding/**` only.
- Evidence scope: `examples/experiment-03-synkra/artifacts/design-ir/**` and `.planning/phases/extract-exp03-fallback-section-text-dom-semantics/**`.

## Allowed Claims

- Bounded Experiment 03 fallback-backed section text/action semantic extraction was implemented under `packages/design-understanding/**`.
- Refreshed Design IR/source-consumption evidence records source-backed semantic metric movement or fail-closed insufficient evidence.
- Visual Diff Hard Gate is not applicable only if generated output is not refreshed and no visual/mismatch claim is made.

## Forbidden Claims

- Stable mismatch reduction.
- Generator promotion.
- Accepted baseline replacement.
- Final broad Experiment 03 acceptance.
- Global project-generator improvement.
- Generated-output improvement.

## Review Notes

- The expected value is enabling later semantic code-generation slices, not making Experiment 03 visually better in this phase.
- If the implementation cannot prove source-backed text/action facts from existing artifacts, the correct outcome is classified insufficient evidence or a split, not visual fallback promotion.
