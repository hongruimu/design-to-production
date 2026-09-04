---
phase: assess-residual-mismatch-baseline-readiness
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/assess-residual-mismatch-baseline-readiness
handoff: .planning/phases/assess-residual-mismatch-baseline-readiness/OPEN_SPEC_HANDOFF.md
risk_class: planning-only evidence assessment
review_status: reviewed
depends_on: []
files_modified:
  - .planning/phases/assess-residual-mismatch-baseline-readiness/residual-readiness-report.md
  - .planning/phases/assess-residual-mismatch-baseline-readiness/VERIFICATION.md
  - .planning/phases/assess-residual-mismatch-baseline-readiness/SUMMARY.md
  - openspec/changes/assess-residual-mismatch-baseline-readiness/tasks.md
  - docs/architecture/project-generator-system-roadmap.md
autonomous: true
requirements:
  - residual-mismatch-baseline-readiness
  - generator-capability-selection-post-font-metrics
user_setup: []
must_haves:
  truths:
    - This phase is an evidence assessment and must not modify packages/** business code or examples/** generated evidence, screenshots, accepted baselines, or artifact outputs.
    - Font Metrics remains implementation-complete-not-promoted unless a later separate change provides promotion evidence.
    - Visual safety, visual delta, capability effect, baseline replacement, readiness, and promotion claims must remain distinct.
    - Layout Stack and every other output-affecting capability remain candidates until residual attribution and baseline readiness support selection.
  artifacts:
    - openspec/changes/assess-residual-mismatch-baseline-readiness/proposal.md
    - openspec/changes/assess-residual-mismatch-baseline-readiness/design.md
    - openspec/changes/assess-residual-mismatch-baseline-readiness/tasks.md
    - openspec/changes/assess-residual-mismatch-baseline-readiness/specs/residual-mismatch-baseline-readiness/spec.md
    - openspec/changes/assess-residual-mismatch-baseline-readiness/specs/generator-capability-selection-post-font-metrics/spec.md
    - .planning/phases/assess-residual-mismatch-baseline-readiness/residual-readiness-report.md
    - .planning/phases/assess-residual-mismatch-baseline-readiness/VERIFICATION.md
    - .planning/phases/assess-residual-mismatch-baseline-readiness/SUMMARY.md
  key_links:
    - .planning/phases/assess-residual-mismatch-baseline-readiness/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/assess-residual-mismatch-baseline-readiness/tasks.md.
    - .planning/phases/select-next-generator-capability-after-font-metrics/selection-report.md is the source blocker this phase resolves.
    - .planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md is the prior visual delta and baseline-sync evidence source.
---

<objective>
Produce a residual mismatch attribution and generated-source baseline-readiness assessment for Experiment 01/02 after Font Metrics, then decide whether the next output-affecting generator capability can be selected.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/assess-residual-mismatch-baseline-readiness/CONTEXT.md
@.planning/phases/assess-residual-mismatch-baseline-readiness/OPEN_SPEC_HANDOFF.md
@openspec/changes/assess-residual-mismatch-baseline-readiness/proposal.md
@openspec/changes/assess-residual-mismatch-baseline-readiness/design.md
@openspec/changes/assess-residual-mismatch-baseline-readiness/tasks.md
@openspec/changes/assess-residual-mismatch-baseline-readiness/specs/residual-mismatch-baseline-readiness/spec.md
@openspec/changes/assess-residual-mismatch-baseline-readiness/specs/generator-capability-selection-post-font-metrics/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
@docs/architecture/verification-loop.md
@.planning/phases/select-next-generator-capability-after-font-metrics/selection-report.md
@.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
</context>

## OpenSpec Coverage

- Goals: inventory Experiment 01/02 residual evidence, attribute residuals, decide baseline-sync readiness, refresh candidate scorecard, and identify the next safe action.
- Non-Goals: no `packages/**` business code, no generated output changes, no accepted baseline or screenshot updates, no provider refresh, no capability implementation or promotion claim.
- Success Criteria: readiness report records evidence inventory, attribution table, baseline readiness, scorecard, final decision, allowed claims, and forbidden claims; validation and drift checks pass.
- Guardrails: preserve thirteen-layer problem-space attribution, `unclassified` visibility, Visual Diff Hard Gate as a future output-implementation requirement, and OpenSpec/GSD/Fabric ownership boundaries.
- Boundary: OpenSpec change artifacts, GSD phase artifacts, and optionally roadmap documentation only.

## Execution Decomposition

- [x] Characterize prior Font Metrics and post-selection blockers, including visual deltas, baseline-sync deferral, and open `unclassified` findings.
- [x] Inventory Experiment 01/02 target screenshots, generated screenshots, visual diff artifacts, verification reports, generated-source comparison status, viewport, threshold, commands, timestamps, and missing-evidence reasons.
- [x] Attribute residual findings to owner stage and thirteen-layer generator categories, or preserve `unclassified` blockers with impact and confidence.
- [x] Decide generated-source baseline readiness as `accept`, `reject`, or `split-investigation`, independent from visual threshold pass/fail.
- [x] Refresh candidate scorecard for Layout Stack, Responsive Constraints, Asset and Vector Handling, Token and Theme Emission, and Typography stabilization.
- [x] Record final readiness decision: `ready-to-select-output-capability`, `no-selection`, or `split-investigation`, including allowed/forbidden claims and next safe action.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` only if the readiness decision changes durable next-step wording.
- [x] Mark OpenSpec tasks complete only after report and verification evidence exist.
- [x] Write GSD `VERIFICATION.md` and `SUMMARY.md` with command evidence and claim boundaries.

## Issue Analysis Guardrail

For non-trivial evidence, baseline, attribution, or selection issues, record:

```text
Problem:
Problem Type:
Affected Gate:
Evidence Observed:
First-Principles Impact:
Root Cause:
Adversarial Objections:
Decision:
Minimal Fix:
Durable Fix:
Verification Evidence:
Allowed Claims:
Forbidden Claims:
```

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase is planning/evidence assessment only and cannot alter generated page output; it does not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.

## Verification

Before declaring this phase complete:

- [x] openspec validate assess-residual-mismatch-baseline-readiness --strict
- [x] node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .
- [x] node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check
- [x] git diff --check
- [x] git status --short -- packages examples confirms no business-code, generated evidence, screenshot, or baseline files changed.
- [x] agent-fabric handoff complete --target . --change assess-residual-mismatch-baseline-readiness --phase assess-residual-mismatch-baseline-readiness --check

## Success Criteria

- Evidence inventory distinguishes available evidence from missing or stale evidence.
- Residual attribution does not force high-impact unknowns into a familiar candidate.
- Baseline readiness is evaluated independently from visual safety.
- Candidate scorecard is evidence-backed and does not default to Layout Stack by queue order.
- Visual Diff Hard Gate is not applicable to this assessment, but remains mandatory for any selected output-affecting follow-up.
</success_criteria>

<output>
After completion, create `.planning/phases/assess-residual-mismatch-baseline-readiness/residual-readiness-report.md`, `.planning/phases/assess-residual-mismatch-baseline-readiness/VERIFICATION.md`, and `.planning/phases/assess-residual-mismatch-baseline-readiness/SUMMARY.md`.
</output>
