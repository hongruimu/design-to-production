---
phase: run-first-governed-capability-discovery-probe-batch
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/run-first-governed-capability-discovery-probe-batch
handoff: .planning/phases/run-first-governed-capability-discovery-probe-batch/OPEN_SPEC_HANDOFF.md
risk_class: output-affecting discovery probe batch
review_status: reviewed
depends_on: []
files_modified:
  - .planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-plan.md
  - .planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-report.md
  - .planning/phases/run-first-governed-capability-discovery-probe-batch/VERIFICATION.md
  - .planning/phases/run-first-governed-capability-discovery-probe-batch/SUMMARY.md
  - openspec/changes/run-first-governed-capability-discovery-probe-batch/tasks.md
autonomous: true
requirements:
  - first-governed-capability-discovery-probe-batch
  - governed-capability-discovery-probe-workflow
  - generator-capability-selection-post-font-metrics
user_setup: []
must_haves:
  truths:
    - Discovery probes produce candidate-ranking evidence only; they do not implement, promote, stabilize, or baseline-accept generator behavior.
    - Every executed output-affecting probe must include fresh visual diff evidence and generated-source drift classification.
    - Probe artifacts must remain isolated from accepted evidence, accepted screenshots, accepted generated source, baseline manifests, and promoted specs.
    - If a probe cannot be executed with complete visual/source evidence, it must not influence candidate selection.
  artifacts:
    - openspec/changes/run-first-governed-capability-discovery-probe-batch/proposal.md
    - openspec/changes/run-first-governed-capability-discovery-probe-batch/design.md
    - openspec/changes/run-first-governed-capability-discovery-probe-batch/tasks.md
    - openspec/changes/run-first-governed-capability-discovery-probe-batch/specs/first-governed-capability-discovery-probe-batch/spec.md
    - openspec/changes/run-first-governed-capability-discovery-probe-batch/specs/governed-capability-discovery-probe-workflow/spec.md
    - openspec/changes/run-first-governed-capability-discovery-probe-batch/specs/generator-capability-selection-post-font-metrics/spec.md
    - .planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-plan.md
    - .planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-report.md
    - .planning/phases/run-first-governed-capability-discovery-probe-batch/VERIFICATION.md
    - .planning/phases/run-first-governed-capability-discovery-probe-batch/SUMMARY.md
  key_links:
    - .planning/phases/run-first-governed-capability-discovery-probe-batch/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/run-first-governed-capability-discovery-probe-batch/tasks.md.
    - openspec/specs/governed-capability-discovery-probe-workflow/spec.md owns accepted probe workflow rules.
    - docs/architecture/project-generator-system-roadmap.md identifies this as the next OpenSpec candidate.
---

<objective>
Prepare and, where locally feasible, execute the first bounded governed discovery-probe batch for Typography stabilization, Layout Stack, and Responsive Constraints without accepting baselines or promoting generator behavior.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/run-first-governed-capability-discovery-probe-batch/CONTEXT.md
@.planning/phases/run-first-governed-capability-discovery-probe-batch/OPEN_SPEC_HANDOFF.md
@openspec/changes/run-first-governed-capability-discovery-probe-batch/proposal.md
@openspec/changes/run-first-governed-capability-discovery-probe-batch/design.md
@openspec/changes/run-first-governed-capability-discovery-probe-batch/tasks.md
@openspec/changes/run-first-governed-capability-discovery-probe-batch/specs/first-governed-capability-discovery-probe-batch/spec.md
@openspec/changes/run-first-governed-capability-discovery-probe-batch/specs/governed-capability-discovery-probe-workflow/spec.md
@openspec/changes/run-first-governed-capability-discovery-probe-batch/specs/generator-capability-selection-post-font-metrics/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/verification-loop.md
@openspec/specs/governed-capability-discovery-probe-workflow/spec.md
</context>

## OpenSpec Coverage

- Goals: define the first probe batch, execute only probes with complete evidence paths, and produce a candidate-ranking exit decision.
- Boundary: use isolated candidate/probe or phase-scoped artifacts; do not modify accepted evidence, accepted screenshots, accepted generated source, baseline manifests, or promoted specs.
- Non-Goals: no capability promotion, no baseline replacement, no default generator behavior claim, no stable mismatch-improvement claim.
- Success Criteria: each completed probe has visual diff and source diff evidence; incomplete probes are excluded from ranking; final decision is one of `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`.
- Guardrails: missing visual diff evidence, unexpected semantic drift, dependency-unstable drift, or high-impact `unclassified` drift blocks candidate selection until routed.

## Execution Steps

1. Produce `.planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-plan.md` with bounded candidate hypotheses and artifact boundaries.
2. Inspect existing generator/workflow seams to determine whether probes can be executed locally without provider credentials and without writing accepted evidence.
3. If local execution is feasible, run each probe into isolated candidate/probe paths and capture visual diff plus source diff evidence.
4. If a probe requires user-only credentials, missing tooling, or unsafe source changes, record the exact blocker and exclude it from candidate ranking.
5. Produce `.planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-report.md` with per-probe evidence, ranking, rejected alternatives, unresolved drift, allowed claims, forbidden claims, and next safe action.
6. Record `VERIFICATION.md` and `SUMMARY.md`, then mark OpenSpec tasks complete only if evidence supports the claim boundary.

## Visual Diff Hard Gate

- Required: yes
- Reason: this phase is expected to execute output-affecting discovery probes. Any executed probe must provide full visual diff evidence before completion.
- If no output-affecting probe can be executed safely, do not select a candidate; record `more-design-evidence-required` or a blocker and stop before claiming probe completion.

## Verification Commands

- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff ready --target . --change run-first-governed-capability-discovery-probe-batch --phase run-first-governed-capability-discovery-probe-batch --check`
- `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase run-first-governed-capability-discovery-probe-batch`
- Probe execution commands, if feasible, recorded per probe.
- Source diff commands, recorded per probe.
- `openspec validate run-first-governed-capability-discovery-probe-batch --strict`
- `openspec status --change run-first-governed-capability-discovery-probe-batch`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check`
- `git diff --check`
- `git status --short -- packages examples`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change run-first-governed-capability-discovery-probe-batch --phase run-first-governed-capability-discovery-probe-batch --check`

## Completion Criteria

- GSD probe batch plan and report exist.
- Every ranked probe has required visual/source evidence.
- No accepted evidence or promoted baseline files are changed.
- OpenSpec tasks are complete only if probe evidence supports them.
- Handoff completion check passes; otherwise the next safe delivery point is reported as the blocking state rather than `ready-to-archive`.
