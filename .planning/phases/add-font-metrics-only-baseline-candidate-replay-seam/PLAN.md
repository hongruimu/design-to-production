---
phase: add-font-metrics-only-baseline-candidate-replay-seam
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam
handoff: .planning/phases/add-font-metrics-only-baseline-candidate-replay-seam/OPEN_SPEC_HANDOFF.md
risk_class: medium implementation-iteration generator capability governance
review_status: reviewed
autonomous: true
requirements:
  - project-generator-font-metrics-fallback
user_setup: []
files_modified:
  - packages/project-generator/src/generation-profile.ts
  - packages/project-generator/src/index.ts
  - packages/project-generator/test/nextjs-generator.test.ts
  - packages/delivery-runner/src/index.ts
  - run-experiment-01-workflow.mjs
  - run-experiment-02-workflow.mjs
  - .planning/phases/add-font-metrics-only-baseline-candidate-replay-seam/VERIFICATION.md
  - .planning/phases/add-font-metrics-only-baseline-candidate-replay-seam/SUMMARY.md
  - openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/tasks.md
  - .planning/ROADMAP.md
must_haves:
  truths:
    - This is implementation-iteration, not baseline-sync, promotion-readiness, or discovery-probe.
    - Keep default generator behavior unchanged unless an explicit replay/profile mode is passed.
    - Keep TypeScript changes modular and avoid concentrating new logic in packages/project-generator/src/index.ts.
    - Do not update accepted baselines, accepted screenshots, accepted generated source, provider artifacts, or accepted evidence.
    - Completion requires fresh visual/source/dependency evidence for Experiment 01 and Experiment 02 candidate replay output.
    - Do not claim Font Metrics baseline acceptance, promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.
  artifacts:
    - explicit candidate replay seam in project-generator
    - focused tests proving default behavior and replay isolation
    - Experiment 01/02 candidate artifacts and visual/source/dependency evidence
    - VERIFICATION.md and SUMMARY.md with allowed/forbidden claims
---

<objective>
Implement the smallest explicit Font Metrics-only baseline candidate replay seam so Experiment 01/02 can produce dependency-deterministic candidate output without Layout Stack or Responsive Constraints contamination, while preserving default generator behavior.
</objective>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/add-font-metrics-only-baseline-candidate-replay-seam/CONTEXT.md
@.planning/phases/add-font-metrics-only-baseline-candidate-replay-seam/OPEN_SPEC_HANDOFF.md
@openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/proposal.md
@openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/design.md
@openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/tasks.md
@openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/project-generator-font-metrics-fallback/spec.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@.planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/font-metrics-deterministic-baseline-sync-candidate-decision.md
@.planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/VERIFICATION.md
@packages/project-generator/src/index.ts
@packages/project-generator/src/responsive-constraints.ts
@packages/project-generator/src/layout-stack.ts
@packages/project-generator/src/generated-runtime-dependencies.ts
@packages/project-generator/test/nextjs-generator.test.ts
@packages/delivery-runner/src/index.ts
@run-experiment-01-workflow.mjs
@run-experiment-02-workflow.mjs
</context>

## OpenSpec Coverage

- Goals: explicit Font Metrics-only replay seam, default behavior unchanged, fresh candidate evidence for both experiments.
- Non-Goals: no accepted baseline changes, no promotion, no stable mismatch-reduction claim, no broad generator rewrite.
- Success Criteria: replay mode emits exact dependencies and excludes later capability output; visual/source/dependency evidence recorded; validation and drift checks pass.
- Guardrails: Visual Diff Hard Gate is required; source cleanliness cannot replace screenshot/diff evidence.
- Boundary: `packages/project-generator/**` is the primary write scope; `packages/delivery-runner/**` and experiment workflow scripts may receive minimal invocation plumbing only if required; accepted baselines, accepted evidence, provider artifacts, promotion specs, and unrelated generator capability behavior are out of scope.

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why this mode: this change adds bounded generator behavior behind an explicit replay/candidate seam.
- Why other modes are excluded: no baseline writes, no promotion decision, and no exploratory probe ranking.
- Output-affecting status: yes for explicit candidate replay outputs; default output must remain unchanged.
- Visual Diff Hard Gate: required.

## Execution Plan

### Step 1 — Characterize Current Seams

- Read current generator functions and reports.
- Confirm where responsive constraints and layout stack are compiled/rendered.
- Confirm workflow path from experiment scripts to delivery-runner to project-generator.

### Step 2 — Implement Minimal Replay Contract

- Add a focused `generation-profile.ts` module defining default and `font-metrics-baseline-candidate` profile behavior.
- Add optional generation profile input to project-generator stage and generation function.
- Keep `index.ts` changes limited to option plumbing and applying profile booleans.
- Preserve exact generated dependency policy.

### Step 3 — Wire Explicit Candidate Invocation

- Add optional delivery-runner project generation profile input.
- Add environment-based workflow wiring for Experiment 01/02 candidate runs, e.g. `EXPERIMENT_PROJECT_GENERATION_PROFILE=font-metrics-baseline-candidate` or experiment-specific equivalents.
- Ensure default workflows do not pass the profile.

### Step 4 — Test The Seam

- Add focused tests proving default generation still includes eligible Layout Stack output for Experiment 02-like fixtures.
- Add focused tests proving the Font Metrics baseline candidate profile excludes layout stack/responsive output while retaining typography and exact dependencies.

### Step 5 — Produce Evidence

- Run focused test command.
- Run Experiment 01/02 reuse-source workflows with explicit candidate profile and unique run ids.
- Inspect generated package manifests, source diffs/classes/CSS, visual reports, and candidate reports.
- Record evidence in `VERIFICATION.md` and summary.

### Step 6 — Close Handoff

- Mark OpenSpec tasks complete only after evidence exists.
- Run OpenSpec validation, Agent Fabric checks, `git diff --check`, protected-scope checks, and handoff complete check/write.
- Report `ready-to-archive` only after handoff completion passes.
