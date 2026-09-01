# OpenSpec Handoff

## Guardrail Source

- OpenSpec guardrails: openspec/changes/select-first-generator-capability-slice/tasks.md#change-guardrails
- GSD must execute and verify these guardrails, not redefine them.

## Source Contract

- Change: openspec/changes/select-first-generator-capability-slice
- Proposal: openspec/changes/select-first-generator-capability-slice/proposal.md
- Design: openspec/changes/select-first-generator-capability-slice/design.md
- Specs: openspec/changes/select-first-generator-capability-slice/specs/
- Tasks: openspec/changes/select-first-generator-capability-slice/tasks.md
- GSD phase: .planning/phases/select-first-generator-capability-slice
- Completion check: agent-fabric handoff complete --target . --change select-first-generator-capability-slice --phase select-first-generator-capability-slice --check

## Tool Boundary

- OpenSpec owns durable requirements and acceptance facts.
- GSD owns execution plan, execution state, verification evidence, and summary.
- Agent Fabric owns bridge validation and drift checks.

## Required GSD Action

Generate or update a GSD-native `PLAN.md` from this handoff context.
Do not copy OpenSpec checkbox tasks as GSD requirements.
Do not mark OpenSpec tasks complete before matching evidence exists.

## Completion Gate

Run:

```bash
agent-fabric handoff complete --target . --change select-first-generator-capability-slice --phase select-first-generator-capability-slice --check
```
