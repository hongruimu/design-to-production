---
phase: add-generator-capability-work-mode-governance
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/add-generator-capability-work-mode-governance
handoff: .planning/phases/add-generator-capability-work-mode-governance/OPEN_SPEC_HANDOFF.md
risk_class: workflow governance documentation
review_status: planned
depends_on:
  - openspec/changes/archive/2026-09-06-evaluate-generator-capabilities-promotion-readiness
files_modified:
  - docs/architecture/project-generator-system-roadmap.md
  - docs/architecture/project-generator.md
  - docs/architecture/project-generator-capability-system-adversarial-review.md
  - docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
  - agent-workflow/policies.json
  - agent-workflow/agents.json
  - agent-workflow/phase-wrappers.json
  - agent-workflow/templates/implementation-log.md
  - agent-workflow/templates/phase-handoff.md
  - openspec/changes/_template/proposal.md
  - openspec/changes/_template/design.md
  - openspec/changes/_template/tasks.md
  - openspec/schemas/spec-driven/templates/proposal.md
  - openspec/schemas/spec-driven/templates/design.md
  - openspec/schemas/spec-driven/templates/tasks.md
autonomous: true
requirements:
  - generator-capability-work-mode-governance
user_setup: []
must_haves:
  truths:
    - This change is workflow governance only and must not modify packages business code.
    - Every future project-generator capability change must declare exactly one governed work mode or explicitly record not-applicable.
    - Implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction remain separate claims.
    - Agent Fabric may enforce deterministic structure and runtime drift only; it must not judge visual or business correctness.
  artifacts:
    - openspec/changes/add-generator-capability-work-mode-governance/tasks.md
    - openspec/changes/add-generator-capability-work-mode-governance/specs/generator-capability-work-mode-governance/spec.md
    - .planning/phases/add-generator-capability-work-mode-governance/VERIFICATION.md
    - .planning/phases/add-generator-capability-work-mode-governance/SUMMARY.md
  key_links:
    - .planning/phases/add-generator-capability-work-mode-governance/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/add-generator-capability-work-mode-governance/tasks.md.
    - openspec/changes/add-generator-capability-work-mode-governance/specs/generator-capability-work-mode-governance/spec.md defines the work-mode governance contract.
---

<objective>
Implement project-local workflow governance so future `project-generator` capability work is classified into one of four modes: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, or `discovery-probe`, each with explicit allowed actions, forbidden claims, evidence gates, and template fields.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/add-generator-capability-work-mode-governance/CONTEXT.md
@.planning/phases/add-generator-capability-work-mode-governance/OPEN_SPEC_HANDOFF.md
@openspec/changes/add-generator-capability-work-mode-governance/proposal.md
@openspec/changes/add-generator-capability-work-mode-governance/design.md
@openspec/changes/add-generator-capability-work-mode-governance/tasks.md
@openspec/changes/add-generator-capability-work-mode-governance/specs/generator-capability-work-mode-governance/spec.md
@AGENTS.md
@agent-workflow/policies.json
@agent-workflow/agents.json
@agent-workflow/phase-wrappers.json
@agent-workflow/templates/implementation-log.md
@agent-workflow/templates/phase-handoff.md
@openspec/changes/_template/proposal.md
@openspec/changes/_template/design.md
@openspec/changes/_template/tasks.md
@openspec/schemas/spec-driven/templates/proposal.md
@openspec/schemas/spec-driven/templates/design.md
@openspec/schemas/spec-driven/templates/tasks.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
</context>

## OpenSpec Coverage

- Goals: define four generator capability work modes, make mode-specific guardrails reusable, and reduce repeated prompt caveats for future generator capability requirements.
- Non-Goals: no `packages/**` business code, no generator output changes, no capability promotion, no accepted baseline replacement, no stable mismatch-reduction claim.
- Success Criteria: specs/templates/policies/docs/runtime instructions carry the mode contract; checks pass; no evidence or baseline artifacts change.
- Guardrails: keep OpenSpec as durable requirement owner, GSD as execution evidence owner, Agent Fabric as deterministic structural checker, and architecture docs as long-term direction owner.
- Boundary: workflow/docs/templates/generated runtime only.

## Execution Decomposition

- [x] Characterize current workflow surfaces that need mode awareness.
- [x] Add durable architecture documentation for generator capability work modes.
- [x] Update Agent Fabric workflow policy/config and templates with work-mode fields and gate mappings.
- [x] Update OpenSpec templates so future generator capability changes declare a mode.
- [x] Regenerate runtime instructions for Codex, Claude, and Gemini.
- [x] Record verification evidence and mark OpenSpec tasks complete only after checks pass.

## Work Mode Guardrail

This phase itself is workflow governance. It is not a generator capability work mode that changes output. Treat Visual Diff Hard Gate as not-applicable only because no generated page output may change.

Future generator capability changes must declare one mode:

```text
mode: implementation-iteration | promotion-readiness | baseline-sync | discovery-probe | not-applicable
why this mode:
allowed actions:
forbidden actions:
required evidence gates:
allowed claims:
forbidden claims:
output-affecting:
stop/split conditions:
```

## Issue Analysis Guardrail

For any non-trivial issue found while executing this phase, record:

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

## Verification

Before declaring this phase complete:

- [x] `npx openspec validate add-generator-capability-work-mode-governance --strict`
- [x] `npx openspec validate --all --strict`
- [x] `npx agent-fabric doctor --target .`
- [x] `npx agent-fabric generate --target . --runtime all --check`
- [x] `git diff --check`
- [x] Verify no `packages/**`, generated output, accepted baseline, screenshot, provider artifact, or experiment evidence changed.

## Architecture Drift Check

- [x] Confirm Requirement Initialization, Advance, Archive, Visual Diff Hard Gate, and Issue Analysis workflows consistently reference work-mode governance where applicable.
- [x] Confirm mode-specific allowed/forbidden claims are not duplicated inconsistently across templates/docs/specs.
- [x] Confirm implementation, promotion, baseline-sync, and discovery-probe claims remain separate.
- [x] Confirm archived changes remain historical records and are not rewritten.

## Stop Conditions

Stop and ask before continuing if:

- Implementing the governance requires editing `packages/**`.
- Any required rule cannot be represented without weakening Visual Diff Hard Gate.
- Agent Fabric enforcement would need to judge visual/business correctness instead of deterministic structure.
- The mode taxonomy needs a fifth default mode beyond the four requested modes.
