---
phase: assess-exp03-internal-component-semantics-impact-and-next-slice
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/assess-exp03-internal-component-semantics-impact-and-next-slice
handoff: .planning/phases/assess-exp03-internal-component-semantics-impact-and-next-slice/OPEN_SPEC_HANDOFF.md
risk_class: low
review_status: ready
work_mode: promotion-readiness
depends_on:
  - archive/2026-09-21-extract-exp03-internal-component-semantics-for-fallback-sections
files_modified:
  - .planning/phases/assess-exp03-internal-component-semantics-impact-and-next-slice/INTERNAL_COMPONENT_IMPACT_ASSESSMENT.md
  - .planning/phases/assess-exp03-internal-component-semantics-impact-and-next-slice/VERIFICATION.md
  - .planning/phases/assess-exp03-internal-component-semantics-impact-and-next-slice/SUMMARY.md
  - docs/architecture/project-generator-system-roadmap.md
  - .planning/ROADMAP.md
  - openspec/changes/assess-exp03-internal-component-semantics-impact-and-next-slice/tasks.md
autonomous: true
requirements:
  - generator-capability-selection
---

# PLAN: assess-exp03-internal-component-semantics-impact-and-next-slice

## Objective

Evaluate the archived Experiment 03 internal-component semantic extraction evidence and decide the next smallest safe semantic-generation/project-generator slice without modifying `packages/**`, generated output, provider artifacts, baselines, screenshots, or thresholds.

## OpenSpec Coverage

- Goals: characterize extracted internal-component evidence, score candidate next slices, select or block one next outcome, and update roadmap.
- Non-Goals: no package implementation, no page generation, no provider refresh, no visual evidence regeneration, no accepted baseline mutation, no promotion, no stable mismatch reduction, no final broad Experiment 03 acceptance, and no global generator-improvement claims.
- Success Criteria: GSD assessment artifact records metrics, candidate scoring, decision outcome, rejected alternatives, next candidate, allowed/forbidden claims, and drift evidence; OpenSpec/Fabric checks pass.
- Guardrails: planning-only `promotion-readiness`; do not edit `packages/**`, generated output, provider artifacts, accepted baselines, screenshots/source, visual thresholds, or runtime generator behavior; stop and split if those become necessary.
- Boundary: planning/evidence only.

## Work Mode Declaration

- Mode: `promotion-readiness`.
- Why: this phase evaluates archived evidence and selects the next safe action.
- Excluded modes: `implementation-iteration` because `packages/**` are forbidden; `baseline-sync` because baselines are forbidden; `discovery-probe` because no isolated interventions run.
- Output-affecting: no.
- Visual Diff Hard Gate: not applicable for this phase; required for selected output-affecting follow-up.

## Tasks

### Task 1 — Characterize Evidence

- Read archived internal-component evidence and refreshed source-consumption artifacts.
- Record counts for sections, source-backed/degraded/fallback-backed sections, extracted internal components, text facts, action labels, asset classifications, remaining `unclassified`, semantic coverage, and fallback reliance.

### Task 2 — Candidate Scoring

- Score downstream compile, additional upstream extraction, asset/vector semantics, layout/style semantics, discovery probe, no-selection, and more-evidence-required candidates.
- Apply blockers for high remaining `unclassified`, low fact breadth, missing asset/layout evidence, fallback reliance, visual risk, and owner-stage ambiguity.

### Task 3 — Decision Artifact

- Write `INTERNAL_COMPONENT_IMPACT_ASSESSMENT.md` with one outcome: `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`.
- Record rejected alternatives, allowed claims, forbidden claims, and selected follow-up contract.

### Task 4 — Roadmap And Task Sync

- Update `docs/architecture/project-generator-system-roadmap.md` with the current real next candidate or explicit no-selection state.
- Update `.planning/ROADMAP.md` and OpenSpec task checkboxes.

### Task 5 — Verification And Handoff

- Run OpenSpec validation/status, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check`.
- Write `VERIFICATION.md` and `SUMMARY.md` with non-output Visual Diff Hard Gate fields and protected-scope evidence.

## Completion Criteria

- Assessment evidence exists and is traceable to archived source evidence.
- Exactly one next safe outcome is recorded.
- No `packages/**`, generated output, provider artifacts, accepted baselines, screenshots/source, or thresholds changed.
- Handoff completion passes; archive waits for explicit user request.
