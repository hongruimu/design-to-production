---
phase: add-issue-analysis-governance-protocol
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/add-issue-analysis-governance-protocol
handoff: .planning/phases/add-issue-analysis-governance-protocol/OPEN_SPEC_HANDOFF.md
risk_class: workflow governance documentation
review_status: reviewed
depends_on: []
files_modified:
  - docs/architecture/agent-workflow-issue-analysis-governance.md
  - agent-workflow/policies.json
  - agent-workflow/agents.json
  - agent-workflow/templates/implementation-log.md
  - agent-workflow/templates/phase-handoff.md
  - .planning/phases/_template/VERIFICATION.md
  - .planning/phases/_template/SUMMARY.md
  - openspec/changes/_template/design.md
  - openspec/changes/_template/tasks.md
  - openspec/schemas/spec-driven/templates/design.md
  - openspec/schemas/spec-driven/templates/tasks.md
autonomous: true
requirements:
  - agent-workflow-issue-analysis-governance
user_setup: []
must_haves:
  truths:
    - This change is workflow governance only and must not modify packages business code.
    - OpenSpec owns durable requirements and acceptance facts.
    - GSD owns execution-time issue records and verification evidence.
    - Agent Fabric may only enforce deterministic structural checks.
  artifacts:
    - openspec/changes/add-issue-analysis-governance-protocol/tasks.md
    - openspec/changes/add-issue-analysis-governance-protocol/specs/agent-workflow-issue-analysis-governance/spec.md
    - .planning/phases/add-issue-analysis-governance-protocol/VERIFICATION.md
    - .planning/phases/add-issue-analysis-governance-protocol/SUMMARY.md
  key_links:
    - .planning/phases/add-issue-analysis-governance-protocol/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/add-issue-analysis-governance-protocol/tasks.md.
    - openspec/changes/add-issue-analysis-governance-protocol/specs/agent-workflow-issue-analysis-governance/spec.md defines the protocol contract.
---

<objective>
Implement a lightweight project-local issue-analysis governance protocol so non-trivial problems are classified, mapped to affected gates, resolved with evidence, and bounded by explicit allowed/forbidden claims.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/add-issue-analysis-governance-protocol/CONTEXT.md
@.planning/phases/add-issue-analysis-governance-protocol/OPEN_SPEC_HANDOFF.md
@openspec/changes/add-issue-analysis-governance-protocol/proposal.md
@openspec/changes/add-issue-analysis-governance-protocol/design.md
@openspec/changes/add-issue-analysis-governance-protocol/tasks.md
@openspec/changes/add-issue-analysis-governance-protocol/specs/agent-workflow-issue-analysis-governance/spec.md
@AGENTS.md
@agent-workflow/policies.json
@agent-workflow/agents.json
@.planning/phases/_template/VERIFICATION.md
@.planning/phases/_template/SUMMARY.md
@openspec/changes/_template/design.md
@openspec/changes/_template/tasks.md
@docs/architecture/project-generator.md
</context>

## OpenSpec Coverage

- Goals: define triggers, multi-label taxonomy, affected-gate mapping, issue-analysis record fields, ownership routing, and lightweight/trivial issue handling.
- Non-Goals: no `packages/**` business code, no full incident-management system, no universal Agent Fabric business-judgment enforcement, no retroactive archived-change rewrite.
- Success Criteria: project-local templates and runtime instructions describe the protocol; OpenSpec/GSD/Fabric ownership remains separated; verification confirms no experiment evidence or generated output changed.
- Guardrails: preserve OpenSpec as durable requirement owner, GSD as execution evidence owner, architecture docs as long-term principle owner, and Agent Fabric as deterministic structural checker only.
- Boundary: root workflow/docs/templates only; no package implementation files.

## Execution Decomposition

- [ ] Characterize current workflow language and identify the governance gap.
- [ ] Add durable issue-analysis protocol documentation.
- [ ] Update workflow policies and templates with trigger, taxonomy, gate mapping, and claim-boundary fields.
- [ ] Regenerate runtime instructions if registry changes.
- [ ] Record verification evidence and mark OpenSpec tasks complete only after checks pass.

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

- [ ] openspec validate add-issue-analysis-governance-protocol --strict
- [ ] node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .
- [ ] node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check
- [ ] git diff --check
- [ ] git status --short confirms no `packages/**`, experiment evidence, accepted baselines, screenshots, or generated page artifacts were modified by this change.

## Success Criteria

- Non-trivial issue-analysis trigger conditions are recorded.
- Multi-label issue taxonomy and affected-gate mapping are recorded.
- Ownership routing is recorded for OpenSpec, GSD, Agent Fabric, and architecture docs.
- Templates provide a stable place to record issue analysis without forcing it on trivial issues.
- Visual Diff Hard Gate remains not-applicable for this governance-only change.
</success_criteria>

<output>
After completion, create `.planning/phases/add-issue-analysis-governance-protocol/VERIFICATION.md` and `.planning/phases/add-issue-analysis-governance-protocol/SUMMARY.md`.
</output>
