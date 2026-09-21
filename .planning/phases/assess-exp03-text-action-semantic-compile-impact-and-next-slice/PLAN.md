---
phase: assess-exp03-text-action-semantic-compile-impact-and-next-slice
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/assess-exp03-text-action-semantic-compile-impact-and-next-slice
handoff: .planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/OPEN_SPEC_HANDOFF.md
risk_class: medium
review_status: ready
work_mode: promotion-readiness
depends_on:
  - archive/2026-09-18-compile-exp03-announcement-text-action-semantics
files_modified:
  - docs/architecture/project-generator-system-roadmap.md
  - .planning/ROADMAP.md
  - .planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md
  - .planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/VERIFICATION.md
  - .planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/SUMMARY.md
  - openspec/changes/assess-exp03-text-action-semantic-compile-impact-and-next-slice/tasks.md
autonomous: true
requirements:
  - generator-capability-selection
user_setup: []
estimate:
  tokens: 30000
  raw_tokens: 30000
  tasks: 5
  confidence: high
must_haves:
  truths:
    - OpenSpec owns durable requirements and acceptance facts; this GSD plan owns assessment execution and evidence only.
    - Work mode is promotion-readiness; implementation-iteration, baseline-sync, and discovery-probe are excluded.
    - No packages/**, generated output, provider artifacts, accepted baselines, accepted screenshots/source, or thresholds may be edited.
    - Archived visual evidence may be consumed, but visual pass must not be converted into promotion, stable mismatch reduction, baseline replacement, or final broad Experiment 03 acceptance.
    - The roadmap Next OpenSpec Candidate must be updated away from the already-archived compile slice.
  artifacts:
    - .planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md
    - .planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md
    - .planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md
    - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
    - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json
    - docs/architecture/project-generator-system-roadmap.md
  key_links:
    - Text/Action Semantics emitted 28 section overlays, 28 text facts, and 14 action facts while retaining 103/110 visual-region fallback sections.
    - Semantic Coverage Gate and Raster Fallback Budget remain separate from Visual Diff Hard Gate.
    - Next slice selection must allow no-selection or upstream/probe outcomes if residual ownership is not downstream project-generator.
---

# PLAN: assess-exp03-text-action-semantic-compile-impact-and-next-slice

## Phase Metadata

- OpenSpec change: `assess-exp03-text-action-semantic-compile-impact-and-next-slice`
- Work mode: `promotion-readiness`
- Business-code scope: none; `packages/**` edits are forbidden.
- Output-affecting: no.
- Visual Diff Hard Gate: not required for this phase because no output is regenerated; archived visual evidence must be consumed and cited.
- Plan status: ready for execution.
- Review status: reviewed.

## Goal

Assess the archived Text/Action Semantics compile result, classify remaining Experiment 03 semantic/fallback gaps, and update the project-generator roadmap with the current true next OpenSpec candidate without changing generated output or business code.

## Required Inputs

- `openspec/changes/assess-exp03-text-action-semantic-compile-impact-and-next-slice/proposal.md`
- `openspec/changes/assess-exp03-text-action-semantic-compile-impact-and-next-slice/design.md`
- `openspec/changes/assess-exp03-text-action-semantic-compile-impact-and-next-slice/specs/generator-capability-selection/spec.md`
- `openspec/changes/assess-exp03-text-action-semantic-compile-impact-and-next-slice/tasks.md`
- `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`
- `.planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md`
- `.planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md`
- `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
- `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`
- `docs/architecture/project-generator-system-roadmap.md`

## OpenSpec Coverage

- Goals: assess archived Text/Action Semantics compile impact and select/update the next safe roadmap candidate.
- Non-Goals: no package edits, no generated-output refresh, no baseline/screenshot/threshold changes, no promotion or stable mismatch-reduction claims.
- Success Criteria: assessment evidence exists, residual gaps are classified, next candidate is explicit or no-selection is recorded, roadmap is current, OpenSpec/Fabric checks pass.
- Guardrails: preserve promotion-readiness mode and keep implementation, baseline-sync, and discovery-probe work split.
- Boundary: planning/docs/GSD evidence only.

## Change Guardrails

- Do not edit `packages/**`.
- Do not run Experiment 03 generation workflows.
- Do not update accepted baselines, accepted screenshots, accepted generated source, provider artifacts, or thresholds.
- Do not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation quality.
- If evidence is insufficient to select a safe next slice, record `no-selection` or `more-evidence-required` instead of forcing a candidate.

## Execution Plan

### Step 1 — Characterize Archived Evidence

- Read the archived Text/Action Semantics evidence and Experiment 03 visual report.
- Record implementation status, target count, max mismatch, command/report paths, generated-source drift classification, DOM/CSS emitted facts, and retained raster fallback reliance.
- Identify unsupported and `unclassified` gaps that could change next-slice ranking.

### Step 2 — Select Next Safe Slice

- Evaluate candidate next actions: expand Text/Action Semantics, component-structure compilation, asset/vector handling, layout composition, upstream source-understanding, governed discovery probe, no-selection, or more-evidence-required.
- Classify ownership stage and problem-space category for each plausible candidate.
- Select one next safe OpenSpec candidate, or record why no selection is safe.

### Step 3 — Contract Decision Evidence

- Write `TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md` with metrics, residual attribution, selected/rejected candidates, allowed/forbidden claims, and next action.
- Ensure the evidence fields match the delta spec contract.

### Step 4 — Update Roadmap

- Update `docs/architecture/project-generator-system-roadmap.md` so `Next OpenSpec Candidate` no longer points at the already-archived compile slice.
- Update `.planning/ROADMAP.md` phase line only to reflect completion when verification is done.

### Step 5 — Prove

- Run `openspec validate assess-exp03-text-action-semantic-compile-impact-and-next-slice --strict`.
- Run `openspec status --change assess-exp03-text-action-semantic-compile-impact-and-next-slice`.
- Run `agent-fabric doctor --target .`.
- Run `agent-fabric generate --target . --runtime all --check`.
- Run `git diff --check`.
- Run handoff complete check/write only if all evidence exists and tasks are complete.

## Expected Outputs

- `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md`
- `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/VERIFICATION.md`
- `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/SUMMARY.md`
- Updated `docs/architecture/project-generator-system-roadmap.md`
- Updated `openspec/changes/assess-exp03-text-action-semantic-compile-impact-and-next-slice/tasks.md`

## Completion Criteria

- Assessment records semantic DOM/CSS coverage, visual fallback reliance, Semantic Coverage Gate, Raster Fallback Budget, Visual Diff evidence, and source drift status.
- Residual gaps are classified or marked `unclassified` with blocking/non-blocking rationale.
- Next safe candidate is explicit and roadmap is updated.
- No `packages/**` files are modified by this phase.
- OpenSpec/Fabric/diff checks pass.
- Handoff complete check/write passes.
