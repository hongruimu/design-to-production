---
phase: attribute-experiment-03-residual-mismatch-after-nested-content
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content
handoff: .planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/OPEN_SPEC_HANDOFF.md
risk_class: planning promotion-readiness non-output-affecting
review_status: reviewed
depends_on:
  - extract-nested-section-content-for-experiment-03
files_modified:
  - .planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/PLAN.md
  - .planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/RESIDUAL_ATTRIBUTION.md
  - .planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/VERIFICATION.md
  - .planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/SUMMARY.md
  - openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/tasks.md
autonomous: true
requirements:
  - experiment-03-synkra-design-system-multipage
user_setup:
  - none
must_haves:
  truths:
    - This phase is promotion-readiness planning only, not implementation-iteration, baseline-sync, or discovery-probe.
    - No packages/** business code or generated output may be changed by this phase.
    - The refreshed Experiment 03 visual evidence remains required input, but this phase does not itself satisfy Visual Diff Hard Gate for any future output-affecting implementation.
    - Attribution or candidate selection cannot be claimed as stable mismatch reduction, promotion, accepted baseline replacement, global generator improvement, or final Experiment 03 acceptance.
  artifacts:
    - openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/tasks.md
    - openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/specs/experiment-03-synkra-design-system-multipage/spec.md
    - .planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md
    - .planning/phases/extract-nested-section-content-for-experiment-03/SUMMARY.md
    - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
  key_links:
    - .planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/tasks.md.
    - .planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md records that nested content recovery improved coverage but did not materially improve visual mismatch.
---

<objective>
Attribute Experiment 03 residual visual mismatch after nested-content recovery and select the next smallest safe project-generator/source-understanding slice, or explicitly decide that more evidence is required, without changing packages, generated output, baselines, promotion status, or accepted evidence.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/CONTEXT.md
@.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/OPEN_SPEC_HANDOFF.md
@.planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md
@.planning/phases/extract-nested-section-content-for-experiment-03/SUMMARY.md
@.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md
@openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/proposal.md
@openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/design.md
@openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/tasks.md
@openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/specs/experiment-03-synkra-design-system-multipage/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/agent-workflow-issue-analysis-governance.md
@AGENTS.md
</context>

## OpenSpec Coverage

- Goals: attribute residual mismatch after nested-content recovery, classify remaining losses, select exactly one next safe outcome, and produce follow-up-ready requirements if selection is justified.
- Non-Goals: no package edits, no generated output edits, no screenshots/baseline edits, no provider refresh, no implementation, no stable mismatch-reduction claim, no promotion, no accepted baseline replacement, no final Experiment 03 acceptance.
- Success Criteria: attribution evidence exists, all 14 visual targets are inventoried, content coverage and artifact paths are cited, candidates are scored, one outcome is selected, rejected alternatives and unclassified findings are recorded, validations pass, and no `packages/**` changes are introduced by this phase.
- Guardrails: work mode is promotion-readiness; output-affecting status is no; consumed visual evidence is mandatory; Visual Diff Hard Gate remains required for later implementation but not satisfiable by this planning decision; preserve allowed/forbidden claims.
- Boundary: OpenSpec/GSD planning artifacts only; protected scope is `packages/**`, generated project output as implementation, accepted evidence, baselines, screenshots, provider artifacts, and probe outputs.

## Execution Plan

### 1. Characterize Refreshed Evidence

- Read current nested-content verification and visual evidence.
- Inventory all 14 targets with page, viewport, mismatch, threshold, status, target screenshot path, generated screenshot path, diff path, and visual report path.
- Inventory content coverage totals and remaining sparse section signals.
- Check artifact freshness enough for decision and classify any stale/missing/mixed evidence.

Expected output: evidence inventory in `RESIDUAL_ATTRIBUTION.md`.

### 2. Classify Residual Buckets

- Compare candidate buckets: remaining text extraction, component recognition/section structure, section classification, asset/vector rendering, layout composition, responsive behavior, source artifact completeness, and `unclassified`.
- Explain overlaps and preserve high-impact uncertainty.
- Explain why nested-content recovery is not sufficient as the next primary optimization lever if evidence supports that conclusion.

Expected output: bucket classification table and issue-analysis section.

### 3. Select Next Outcome

- Score candidates using visual impact, recurrence, observability, Design IR readiness, implementation locality, cross-design relevance, and migration safety.
- Choose exactly one outcome from `select-for-implementation`, `more-evidence-required`, `split-upstream-downstream`, `reject-candidates`, or `kill-candidate`.
- Record selected candidate or no-selection rationale, rejected alternatives, and stop/split conditions.

Expected output: selected outcome and follow-up-ready requirements.

### 4. Record Verification And Tasks

- Write `VERIFICATION.md` and `SUMMARY.md` with commands, evidence, allowed claims, forbidden claims, and no-package-change verification.
- Update OpenSpec tasks only after matching evidence exists.

Expected output: phase artifacts and checked tasks.

### 5. Validate And Complete Handoff If Safe

- Run OpenSpec validation, Agent Fabric checks, and `git diff --check`.
- Verify this phase itself did not introduce new `packages/**` changes.
- If evidence and tasks are complete, run handoff complete check/write and report `ready-to-archive`; otherwise report the blocking safe point.

Expected output: `ready-to-archive` if planning evidence is complete, or an explicit blocker.

## Visual Diff Hard Gate

- Required for this phase: no.
- Reason: this phase is planning-only and does not change generated output.
- Required input evidence: existing Experiment 03 visual evidence from `extract-nested-section-content-for-experiment-03`, including browser render, target screenshots, generated screenshots, visual diff/mismatch reports, threshold, viewport, command, timestamp, and artifact paths for all 14 configured targets.
- Boundary: this decision cannot satisfy the Visual Diff Hard Gate for the later selected implementation.

## Forbidden Claims

- Do not claim stable mismatch reduction.
- Do not claim accepted baseline replacement.
- Do not claim generator promotion.
- Do not claim global generator improvement.
- Do not claim final Experiment 03 acceptance.
- Do not claim implementation completion for a future output-affecting capability.
