---
phase: define-semantic-code-generation-acceptance-gate
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-inline
source_change: openspec/changes/define-semantic-code-generation-acceptance-gate
handoff: .planning/phases/define-semantic-code-generation-acceptance-gate/OPEN_SPEC_HANDOFF.md
risk_class: contract-verification-workflow
review_status: not-required
depends_on:
  - openspec/changes/archive/2026-09-10-assess-experiment-03-post-pass-fallback-reliance-and-next-capability
autonomous: true
requirements:
  - semantic-code-generation-acceptance
  - visual-refinement-loop-contract
  - generator-capability-selection
user_setup: []
must_haves:
  truths:
    - This phase is non-output-affecting governance and acceptance-contract work.
    - Visual Diff Gate remains necessary but no longer sufficient for semantic code-generation acceptance.
    - Raster fallback is degraded/scaffold/reference evidence and must not count as semantic success.
    - No packages/** business code, generated pages, provider artifacts, accepted baselines, screenshots, diffs, or thresholds are modified.
  artifacts:
    - .planning/phases/define-semantic-code-generation-acceptance-gate/SEMANTIC_CODE_GENERATION_GATE.md
    - .planning/phases/define-semantic-code-generation-acceptance-gate/VERIFICATION.md
    - .planning/phases/define-semantic-code-generation-acceptance-gate/SUMMARY.md
  key_links:
    - .planning/phases/define-semantic-code-generation-acceptance-gate/OPEN_SPEC_HANDOFF.md links this plan to OpenSpec tasks.
    - openspec/changes/define-semantic-code-generation-acceptance-gate/specs/semantic-code-generation-acceptance/spec.md defines the durable gate contract.
---

<objective>
Define and prove the semantic code-generation acceptance gate so future design-to-production changes distinguish visual similarity from real DOM/CSS/component generation and keep raster fallback under an explicit budget.
</objective>

<context>
@.planning/STATE.md
@.planning/ROADMAP.md
@.planning/phases/define-semantic-code-generation-acceptance-gate/CONTEXT.md
@.planning/phases/define-semantic-code-generation-acceptance-gate/OPEN_SPEC_HANDOFF.md
@openspec/changes/define-semantic-code-generation-acceptance-gate/proposal.md
@openspec/changes/define-semantic-code-generation-acceptance-gate/design.md
@openspec/changes/define-semantic-code-generation-acceptance-gate/tasks.md
@openspec/changes/define-semantic-code-generation-acceptance-gate/specs/semantic-code-generation-acceptance/spec.md
@openspec/changes/define-semantic-code-generation-acceptance-gate/specs/visual-refinement-loop-contract/spec.md
@openspec/changes/define-semantic-code-generation-acceptance-gate/specs/generator-capability-selection/spec.md
@.planning/phases/assess-experiment-03-post-pass-fallback-reliance-and-next-capability/POST_PASS_FALLBACK_RELIANCE.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/verification-loop.md
</context>

<notes>
This PLAN.md is generated inline from the Agent Fabric handoff context. It is intentionally conservative: execute documentation/spec/evidence work only and stop before implementation.
</notes>

## OpenSpec Coverage

- Goals: define Semantic Coverage Gate, Raster Fallback Budget, asset-vs-raster distinction, claim boundaries, and future selection rules.
- Non-Goals: no package implementation, generated output, provider refresh, visual threshold change, accepted baseline update, promotion, or stable mismatch-reduction claim.
- Success Criteria: OpenSpec delta specs are complete; architecture docs align; GSD evidence records the gate; verification and protected-scope checks pass.
- Guardrails: Visual Diff Gate remains required for output-affecting work, but cannot replace semantic coverage or fallback-budget evidence.
- Boundary: this plan may update OpenSpec change artifacts, `.planning/**`, and architecture docs; `packages/**` and generated artifacts remain protected.

## Work Mode Declaration

- Mode: `not-applicable`.
- Why this mode: this phase defines acceptance governance, not a specific generator capability lifecycle action.
- Excluded modes: no implementation iteration, no promotion-readiness decision for a concrete capability, no baseline sync, no discovery probe.
- Allowed actions: update architecture docs, GSD evidence, OpenSpec tasks, and roadmap wording.
- Forbidden actions: edit `packages/**`, regenerate output, touch provider artifacts, update accepted baselines, change thresholds, or claim generator improvement.
- Output-affecting status: no.
- Visual Diff Hard Gate: not applicable for this phase; future output-affecting changes still require it.

## Execution Plan

### Step 1 — Characterize Issue

- Record issue analysis for fallback-heavy visual pass as Acceptance Gap, Evidence Gap, Architecture Drift, and Workflow Gap.
- Cite Experiment 03 103/110 fallback sections and 14/14 visual pass.

### Step 2 — Contract Gate Model

- Document the composite gate: Visual Diff Gate + Semantic Coverage Gate + Raster Fallback Budget.
- Define metric fields and claim boundaries.
- Record budget-not-established as non-authorizing for semantic success.

### Step 3 — Align Architecture And Roadmap

- Update `docs/architecture/project-generator.md` with the core acceptance model.
- Update `docs/architecture/project-generator-system-roadmap.md` so the next candidate is governed by semantic coverage and fallback budget.
- Keep Experiment 03 fallback evidence degraded, not semantic acceptance.

### Step 4 — Record GSD Evidence And Complete OpenSpec Tasks

- Write `SEMANTIC_CODE_GENERATION_GATE.md`.
- Mark OpenSpec tasks complete only after matching evidence exists.
- Preserve no-code/no-output boundary.

### Step 5 — Prove And Handoff

- Run OpenSpec validation/status.
- Run Agent Fabric doctor/generate checks.
- Run protected-scope and image-artifact checks.
- Run handoff ready/complete checks and write completion state when gates pass.
