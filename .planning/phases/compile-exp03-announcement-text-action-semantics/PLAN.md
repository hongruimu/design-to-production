---
phase: compile-exp03-announcement-text-action-semantics
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/compile-exp03-announcement-text-action-semantics
handoff: .planning/phases/compile-exp03-announcement-text-action-semantics/OPEN_SPEC_HANDOFF.md
risk_class: high
review_status: ready
work_mode: implementation-iteration
depends_on:
  - archive/2026-09-18-extract-exp03-fallback-section-text-dom-semantics
files_modified:
  - packages/project-generator/src/**
  - packages/project-generator/test/**
  - examples/experiment-03-synkra/generated/app/**
  - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/**
  - .planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md
  - .planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md
  - .planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md
autonomous: true
requirements:
  - project-generator-text-action-semantics
  - semantic-code-generation-acceptance
  - visual-refinement-loop-contract
user_setup: []
estimate:
  tokens: 80000
  raw_tokens: 80000
  tasks: 5
  confidence: medium
must_haves:
  truths:
    - OpenSpec owns durable requirements and acceptance facts; this GSD plan owns execution and evidence only.
    - Work mode is implementation-iteration; promotion-readiness, baseline-sync, and discovery-probe are excluded.
    - Business-code writes stay under packages/project-generator/** and must use focused modules rather than broad index.ts growth.
    - packages/design-understanding/**, provider source artifacts, accepted baselines, accepted screenshots/source, visual thresholds, and hand-edited generated app business code are protected.
    - Output-affecting completion requires Visual Diff Hard Gate evidence, semantic/fallback evidence, generated-source drift classification, and capability-effect assessment.
    - Legacy fallback must remain for unsupported sections and sections outside the first-slice predicate.
    - Promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, and universal semantic generation success are forbidden claims.
  artifacts:
    - packages/project-generator/src/text-action-semantics.ts
    - packages/project-generator/test/text-action-semantics.test.ts
    - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
    - .planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md
    - .planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md
    - .planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md
  key_links:
    - .planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md records source-backed text/action facts and the 7/110, 42/49, 49/49, 103/110 baseline.
    - npm run workflow:experiment-03:generate-visual-evidence is the output-affecting acceptance surface.
    - Visual diff passing is necessary but not sufficient for semantic code-generation claims.
---

<objective>
Implement a narrow project-generator text/action semantic compile seam for Experiment 03 announcement/cookie/banner-like fallback-backed sections, compiling explicit source-backed Design IR facts into real DOM/CSS while preserving legacy fallback for unsupported semantics.

Purpose: start reducing raster-backed semantic weakness through real generated DOM/CSS in one bounded section family without claiming promotion, stable mismatch reduction, baseline replacement, or final Experiment 03 acceptance.
Output: focused project-generator modules/tests, refreshed Experiment 03 generated output and visual evidence, semantic/fallback evidence, generated-source drift classification, protected-scope verification, and phase summary artifacts.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/compile-exp03-announcement-text-action-semantics/CONTEXT.md
@.planning/phases/compile-exp03-announcement-text-action-semantics/OPEN_SPEC_HANDOFF.md
@openspec/changes/compile-exp03-announcement-text-action-semantics/proposal.md
@openspec/changes/compile-exp03-announcement-text-action-semantics/design.md
@openspec/changes/compile-exp03-announcement-text-action-semantics/tasks.md
@openspec/changes/compile-exp03-announcement-text-action-semantics/specs/project-generator-text-action-semantics/spec.md
@.planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/design-ir.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@openspec/specs/semantic-code-generation-acceptance/spec.md
@openspec/specs/visual-refinement-loop-contract/spec.md
</context>

<notes>
This PLAN.md is generated from the OpenSpec handoff and roadmap candidate. It is intentionally narrow and must stop rather than expand into source-understanding, broad Layout Stack, baseline sync, promotion, or visual-threshold work.
</notes>

## OpenSpec Coverage

- Goals: compile selected announcement/cookie/banner-like source-backed text/action facts into real DOM/CSS; preserve legacy fallback; record visual, semantic, raster fallback, and source-drift evidence.
- Non-Goals: no `packages/design-understanding/**`, source-adapter/provider refresh, accepted baseline update, threshold change, generated app hand edit, broad layout compiler rewrite, promotion, stable mismatch-reduction, final broad Experiment 03 acceptance, or global generator-improvement claim.
- Success Criteria: focused project-generator implementation and tests pass; Experiment 03 generated visual evidence passes or blocks as effect-evidence-required; semantic/fallback evidence and generated-source drift classification are recorded; OpenSpec/Fabric/protected-scope checks pass.
- Guardrails: output-affecting work requires Visual Diff Hard Gate; semantic coverage and raster fallback budget cannot be replaced by unit tests or visual pass alone.
- Boundary: business-code writes are limited to `packages/project-generator/**`; evidence writes are phase-scoped and Experiment 03 generated/evidence artifacts produced by workflow commands.

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why this mode: the phase implements bounded output behavior in `project-generator` for the selected text/action semantic capability.
- Why other modes are excluded: promotion-readiness is evaluative only; baseline-sync mutates accepted baselines; discovery-probe ranks candidates. This change must implement the selected seam without promotion or baseline mutation.
- Allowed actions: inspect Design IR and generator code, add focused project-generator modules/tests, run Experiment 03 visual evidence workflow, classify source drift, record semantic/fallback evidence.
- Forbidden actions: edit source-understanding/provider artifacts, update accepted baselines, change thresholds, hand-edit generated app business code, hard-code benchmark identifiers, broaden into layout compiler rewrite, or make forbidden claims.
- Output-affecting status: yes.
- Visual Diff Hard Gate: required before handoff completion and ready-to-archive.
- Stop/split conditions: visual evidence unavailable/failing, generated-source drift unclassified or unrelated, source facts insufficient, implementation requires broad layout/source-understanding changes, provider credentials needed, or threshold/baseline mutation required.

## Execution Plan

### Step 1 — Characterize Current Inputs

- Read the archived text/action extraction evidence and refreshed Experiment 03 page Design IR artifacts.
- Identify concrete announcement/cookie/banner-like sections with `semantic.textHierarchy`, `semantic.actionLabels`, and fallback facts.
- Inspect current project-generator rendering pipeline, fallback paths, report surfaces, and generated source manifest behavior.
- Record the baseline `7/110`, `42/49`, `49/49`, `103/110` and unresolved non-text semantics.

### Step 2 — Select The Narrow Seam

- Define a predicate using only Design IR facts: section kind/role, layout intent, semantic text/action facts, source bounds, provenance, confidence, and ambiguity.
- Select one focused module and minimal wiring path under `packages/project-generator/src/**`.
- Reject broad Layout Stack, source-understanding changes, visual fallback expansion, asset/vector work, page-template inference, baseline update, and promotion decision.

### Step 3 — Contract Output And Evidence

- Define generated DOM/CSS shape for supported text hierarchy and action/button-like facts.
- Define report records for applied, unsupported, degraded fallback, raster fallback retained, semantic DOM coverage, and source-drift classification.
- Preserve legacy fallback for unsupported sections and unresolved non-text semantics.
- Keep public generator entrypoints backwards-compatible.

### Step 4 — Compile Implementation

- Add targeted RED tests before implementation.
- Implement focused project-generator module(s) and minimal adapter wiring.
- Keep generated source deterministic and avoid benchmark-specific keys.
- Run targeted project-generator tests and fix only scoped failures.

### Step 5 — Prove With Output Evidence

- Run Experiment 03 generation/visual evidence workflow.
- Record generated project artifacts, browser render, screenshots, visual diff report, threshold, viewport, command, timestamp, and result.
- Record semantic/fallback movement, generated-source drift classification, and capability-effect assessment.
- Update OpenSpec tasks only after matching evidence exists.
- Run OpenSpec validation/status, Agent Fabric doctor/generate checks, `git diff --check`, and protected-scope checks.
- Run handoff complete check/write only if Visual Diff Hard Gate and semantic/fallback evidence support allowed claims.

## Visual Diff Hard Gate

- Required: yes.
- Reason: this change modifies `packages/project-generator/**` and generated output behavior.
- Required evidence: generated project artifacts, generated source manifest, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, artifact paths, passing result, and blockers if any.
- Unit tests, OpenSpec validation, Agent Fabric doctor, generated-runtime checks, or follow-up notes cannot replace this gate.

## Protected Scope Check

- Must stay clean unless explicitly generated by the workflow: `packages/design-understanding/**`, provider artifacts, accepted baselines/screenshots/source, visual thresholds, and hand-edited generated app business code.
- Allowed business-code scope: `packages/project-generator/**` only.
- Evidence scope: Experiment 03 generated/evidence artifacts produced by workflow commands and `.planning/phases/compile-exp03-announcement-text-action-semantics/**`.

## Allowed Claims

- Bounded `project-generator-text-action-semantics` implementation completed for covered announcement/cookie/banner-like sections, if evidence passes.
- Covered fixtures have visual safety and semantic/fallback evidence recorded.

## Forbidden Claims

- Stable mismatch reduction.
- Generator promotion.
- Accepted baseline replacement.
- Final broad Experiment 03 acceptance.
- Global project-generator improvement.
- Universal semantic generation quality.

## Review Notes

- A passing visual diff still may remain fallback-assisted; the evidence must separate real DOM/CSS text/action output from retained raster fallback.
- If the first compile slice causes visual regressions, stop with classified evidence rather than relaxing thresholds or increasing raster fallback.
