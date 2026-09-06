---
phase: implement-generated-runtime-dependency-determinism-policy
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/implement-generated-runtime-dependency-determinism-policy
handoff: .planning/phases/implement-generated-runtime-dependency-determinism-policy/OPEN_SPEC_HANDOFF.md
risk_class: implementation-iteration generated runtime dependency determinism
review_status: planned
depends_on:
  - openspec/changes/archive/2026-09-06-normalize-font-metrics-generated-runtime-dependencies
  - openspec/changes/archive/2026-09-06-resolve-font-metrics-runtime-dependency-baseline-drift
files_modified:
  - packages/project-generator/src/generated-runtime-dependencies.ts
  - packages/project-generator/src/index.ts
  - packages/project-generator/test/nextjs-generator.test.ts
  - .planning/phases/implement-generated-runtime-dependency-determinism-policy/generated-runtime-dependency-determinism-report.md
  - .planning/phases/implement-generated-runtime-dependency-determinism-policy/VERIFICATION.md
  - .planning/phases/implement-generated-runtime-dependency-determinism-policy/SUMMARY.md
  - .planning/ROADMAP.md
  - docs/architecture/project-generator-system-roadmap.md
  - openspec/changes/implement-generated-runtime-dependency-determinism-policy/tasks.md
autonomous: true
requirements:
  - generated-source-drift-normalization
user_setup: []
must_haves:
  truths:
    - Work mode is implementation-iteration.
    - Prefer a focused project-generator dependency policy seam before broader runner changes.
    - Do not update accepted baselines, accepted screenshots, provider artifacts, or experiment evidence.
    - Do not claim Font Metrics promotion, accepted baseline replacement, stable mismatch reduction, or global generator improvement.
    - If modifying packages/** TypeScript, split focused logic into modules rather than adding broad logic to index.ts.
  artifacts:
    - openspec/changes/implement-generated-runtime-dependency-determinism-policy/tasks.md
    - openspec/changes/implement-generated-runtime-dependency-determinism-policy/specs/generated-source-drift-normalization/spec.md
    - .planning/phases/implement-generated-runtime-dependency-determinism-policy/generated-runtime-dependency-determinism-report.md
    - .planning/phases/implement-generated-runtime-dependency-determinism-policy/VERIFICATION.md
    - .planning/phases/implement-generated-runtime-dependency-determinism-policy/SUMMARY.md
  key_links:
    - .planning/phases/implement-generated-runtime-dependency-determinism-policy/OPEN_SPEC_HANDOFF.md links this phase to the OpenSpec change.
    - docs/architecture/project-generator-system-roadmap.md names generated runtime dependency determinism as the next safe action.
---

<objective>
Implement a minimal generated runtime dependency determinism seam so generated project package manifests use deterministic dependency declarations and stop introducing ambient semver drift before Font Metrics baseline-sync.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/CONTEXT.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/OPEN_SPEC_HANDOFF.md
@openspec/changes/implement-generated-runtime-dependency-determinism-policy/proposal.md
@openspec/changes/implement-generated-runtime-dependency-determinism-policy/design.md
@openspec/changes/implement-generated-runtime-dependency-determinism-policy/tasks.md
@openspec/changes/implement-generated-runtime-dependency-determinism-policy/specs/generated-source-drift-normalization/spec.md
@openspec/specs/generated-source-drift-normalization/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator.md
@.planning/phases/normalize-font-metrics-generated-runtime-dependencies/font-metrics-dependency-normalization-readiness.md
@.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md
</context>

## OpenSpec Coverage

- Goals: deterministic generated dependency declarations, focused dependency policy seam, generated-source drift readiness for future baseline-sync.
- Non-Goals: no accepted baseline mutation, no screenshot/provider evidence mutation, no capability promotion, no stable mismatch-reduction claim, no broad runtime rewrite.
- Success Criteria: failing dependency test added first, focused module implements exact dependency policy, focused tests pass, generated-source and visual evidence recorded or blocked with exact command, handoff gates pass.
- Guardrails: Visual Diff Hard Gate is required if generated project artifacts are produced or changed for Experiment 01/02.
- Boundary: start in `packages/project-generator/**`; split if delivery-runner or agent-environment changes become necessary.

## Execution Steps

1. Add failing `project-generator` test proving generated runtime dependencies are exact and capability dependencies are deterministic.
2. Implement a focused `generated-runtime-dependencies.ts` module and update `index.ts` to use it.
3. Run focused project-generator tests until green.
4. Generate or compare sample output to record dependency policy evidence.
5. Run required OpenSpec, Agent Fabric, diff, and scope checks.
6. If output-affecting generated project workflows can run locally, record Visual Diff Hard Gate evidence; if user-only or network commands are required, stop with exact commands.
7. Record GSD report, verification, summary, and update tasks.

## Visual Diff Hard Gate

- Required: yes for regenerated Experiment 01/02 project artifacts because generated `package.json` is part of generated source and may affect runtime installs.
- Minimum evidence: generated project artifact path, browser render evidence, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and passing result.
- If visual workflow cannot run without user-only credentials or network, do not complete handoff; report `effect-evidence-required` with exact command.

## Verification Commands

- `npx agent-fabric handoff ready --target . --change implement-generated-runtime-dependency-determinism-policy --phase implement-generated-runtime-dependency-determinism-policy --check`
- `npm test --prefix packages/project-generator`
- `npx openspec validate implement-generated-runtime-dependency-determinism-policy --strict`
- `npx openspec validate --all --strict`
- `npx agent-fabric doctor --target .`
- `npx agent-fabric generate --target . --runtime all --check`
- `git diff --check`
- protected-scope check for accepted baselines/screenshots/provider artifacts
- visual workflow commands as required for output-affecting generated project evidence

## Completion Criteria

- Tests and checks pass.
- Visual Diff Hard Gate is satisfied or the phase stops at `effect-evidence-required`.
- OpenSpec tasks are checked only when matching evidence exists.
- Handoff completion passes before reporting `ready-to-archive`.
