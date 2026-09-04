---
phase: create-governed-capability-discovery-probe-workflow
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/create-governed-capability-discovery-probe-workflow
handoff: .planning/phases/create-governed-capability-discovery-probe-workflow/OPEN_SPEC_HANDOFF.md
risk_class: workflow-contract governance
review_status: reviewed
depends_on: []
files_modified:
  - agent-workflow/agents.json
  - agent-workflow/policies.json
  - agent-workflow/phase-wrappers.json
  - docs/architecture/project-generator-system-roadmap.md
  - docs/architecture/project-generator.md
  - openspec/changes/create-governed-capability-discovery-probe-workflow/tasks.md
  - .planning/phases/create-governed-capability-discovery-probe-workflow/VERIFICATION.md
  - .planning/phases/create-governed-capability-discovery-probe-workflow/SUMMARY.md
autonomous: true
requirements:
  - governed-capability-discovery-probe-workflow
  - generator-capability-selection-post-font-metrics
user_setup: []
must_haves:
  truths:
    - This phase creates a governed discovery-probe workflow; it does not run probes, implement generator capabilities, replace baselines, or promote capabilities.
    - Discovery probes may produce candidate ranking evidence only; they cannot satisfy implementation, promotion, baseline replacement, or stable mismatch-improvement claims.
    - Output-affecting probes require visual diff and source diff evidence; skipped, deferred, or unavailable visual evidence blocks probe completion.
    - Accepted evidence, accepted screenshots, generated baselines, and package business code must not change in this phase.
  artifacts:
    - openspec/changes/create-governed-capability-discovery-probe-workflow/proposal.md
    - openspec/changes/create-governed-capability-discovery-probe-workflow/design.md
    - openspec/changes/create-governed-capability-discovery-probe-workflow/tasks.md
    - openspec/changes/create-governed-capability-discovery-probe-workflow/specs/governed-capability-discovery-probe-workflow/spec.md
    - openspec/changes/create-governed-capability-discovery-probe-workflow/specs/generator-capability-selection-post-font-metrics/spec.md
    - .planning/phases/create-governed-capability-discovery-probe-workflow/VERIFICATION.md
    - .planning/phases/create-governed-capability-discovery-probe-workflow/SUMMARY.md
  key_links:
    - .planning/phases/create-governed-capability-discovery-probe-workflow/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/create-governed-capability-discovery-probe-workflow/tasks.md.
    - openspec/changes/archive/2026-09-04-investigate-generated-source-drift-normalization/ is the source blocker this workflow addresses.
    - docs/architecture/project-generator-system-roadmap.md owns the durable generator evolution queue.
---

<objective>
Implement the governed capability discovery-probe workflow contract so future blocked generator capability selection can produce isolated visual/source probe evidence without bypassing strict acceptance gates.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/create-governed-capability-discovery-probe-workflow/CONTEXT.md
@.planning/phases/create-governed-capability-discovery-probe-workflow/OPEN_SPEC_HANDOFF.md
@openspec/changes/create-governed-capability-discovery-probe-workflow/proposal.md
@openspec/changes/create-governed-capability-discovery-probe-workflow/design.md
@openspec/changes/create-governed-capability-discovery-probe-workflow/tasks.md
@openspec/changes/create-governed-capability-discovery-probe-workflow/specs/governed-capability-discovery-probe-workflow/spec.md
@openspec/changes/create-governed-capability-discovery-probe-workflow/specs/generator-capability-selection-post-font-metrics/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/verification-loop.md
@agent-workflow/agents.json
@agent-workflow/policies.json
@agent-workflow/phase-wrappers.json
</context>

## OpenSpec Coverage

- Goals: surface a governed Discovery Probe workflow, preserve anti-bypass rules, and keep probe evidence separate from implementation, promotion, and baseline replacement.
- Boundary: update workflow registry/policies/wrappers, generated runtime instructions, architecture docs, OpenSpec tasks, and GSD phase artifacts only; do not modify `packages/**`, `examples/**`, accepted evidence, screenshots, baselines, or generated experiment outputs.
- Non-Goals: no actual probe execution, no output capability implementation, no accepted baseline mutation, no Font Metrics promotion, no mismatch-improvement claim.
- Success Criteria: runtime instructions include a Discovery Probe trigger; policies require visual/source evidence for probes; architecture docs explain the four-state model; validation and drift checks pass.
- Guardrails: do not turn discovery probes into a loophole around Visual Diff Hard Gate; every output-affecting probe must be blocked without visual diff and source diff evidence.

## Execution Steps

1. Add a `Capability Discovery Probe Workflow Trigger` to `agent-workflow/agents.json` that routes explicit probe requests into OpenSpec/GSD and forbids acceptance or promotion claims.
2. Extend `agent-workflow/policies.json` so output-affecting discovery probes require visual diff evidence and source drift classification.
3. Extend `agent-workflow/phase-wrappers.json` with a discovery-probe wrapper that defines required reads and outputs without replacing OpenSpec/GSD ownership.
4. Update architecture docs with the Investigation → Discovery Probe → Capability Implementation → Promotion/Baseline Replacement model and anti-bypass boundaries.
5. Regenerate runtime instructions with `agent-fabric generate --target . --runtime all` and verify generated files are current.
6. Record `VERIFICATION.md` and `SUMMARY.md`, then mark OpenSpec tasks complete only after evidence and checks pass.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase changes workflow contracts and documentation only; it does not modify generated page output or execute probes.
- Future probe rule: any output-affecting discovery probe must record generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and source diff classification.

## Verification Commands

- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff ready --target . --change create-governed-capability-discovery-probe-workflow --phase create-governed-capability-discovery-probe-workflow --check`
- `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase create-governed-capability-discovery-probe-workflow`
- `openspec validate create-governed-capability-discovery-probe-workflow --strict`
- `openspec status --change create-governed-capability-discovery-probe-workflow`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check`
- `git diff --check`
- `git status --short -- packages examples`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change create-governed-capability-discovery-probe-workflow --phase create-governed-capability-discovery-probe-workflow --check`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change create-governed-capability-discovery-probe-workflow --phase create-governed-capability-discovery-probe-workflow --write`

## Completion Criteria

- OpenSpec tasks are all checked.
- GSD verification and summary artifacts exist.
- Runtime instructions are generated from `agent-workflow/agents.json`, not hand-edited.
- `packages/**` and `examples/**` remain unchanged.
- Handoff completion check and write pass; next safe delivery point is `ready-to-archive`.
