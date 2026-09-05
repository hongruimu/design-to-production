# OpenSpec Handoff

## Source Contract

- Change: openspec/changes/implement-responsive-constraints-generator-capability
- Proposal: openspec/changes/implement-responsive-constraints-generator-capability/proposal.md
- Design: openspec/changes/implement-responsive-constraints-generator-capability/design.md
- Specs: openspec/changes/implement-responsive-constraints-generator-capability/specs/
- Tasks: openspec/changes/implement-responsive-constraints-generator-capability/tasks.md
- GSD phase: .planning/phases/implement-responsive-constraints-generator-capability
- Completion check: agent-fabric handoff complete --target . --change implement-responsive-constraints-generator-capability --phase implement-responsive-constraints-generator-capability --check

## Guardrail Source

- OpenSpec guardrails: openspec/changes/implement-responsive-constraints-generator-capability/tasks.md#change-guardrails
- GSD must execute and verify these guardrails, not redefine them.

## Change Loop Source

- OpenSpec loop source: openspec/changes/implement-responsive-constraints-generator-capability/tasks.md
- Required loop sections: Change Guardrails, Characterize, Select, Contract, Implementation, Verification, and Architecture Drift Check.
- GSD must map execution and evidence to the loop source, not redefine it.

## Decision Governance Source

- Decision Context is carried by `CONTEXT.md` `<decisions>` so GSD plan coverage gates can verify decision and capability coverage.
- If this change modifies `packages/project-generator/**` or claims generator capability, visual-fidelity, or mismatch improvement, GSD must read `CONTEXT.md` `<decisions>` before planning implementation work.
- GSD must preserve the recorded decision status: `selected`, `provisional`, `no-selection`, or `not-applicable`.
- GSD must not convert `provisional` implementation success into capability promotion.
- GSD must verify open `unclassified` findings are preserved, explicitly scoped out, or resolved with evidence.
- GSD must not hard-code any prior decision change as a universal prerequisite; concrete decision changes are consumed only when the current change declares them.

## Tool Boundary

- OpenSpec owns durable requirements and acceptance facts.
- GSD owns execution plan, execution state, verification evidence, and summary.
- Agent Fabric owns bridge validation and drift checks.

## Required GSD Action

Generate or update a GSD-native `PLAN.md` from this handoff context.
Do not copy OpenSpec checkbox tasks as GSD requirements.
Do not mark OpenSpec tasks complete before matching evidence exists.
Run `agent-fabric handoff ready --target . --change implement-responsive-constraints-generator-capability --phase implement-responsive-constraints-generator-capability --check` before executing the plan; route back to GSD planning or review if it fails.

## Completion Gate

Run:

```bash
agent-fabric handoff complete --target . --change implement-responsive-constraints-generator-capability --phase implement-responsive-constraints-generator-capability --check
agent-fabric handoff complete --target . --change implement-responsive-constraints-generator-capability --phase implement-responsive-constraints-generator-capability --write
```

## Archive Trigger

- Archive requires explicit user intent such as `归档 implement-responsive-constraints-generator-capability`, `正式归档 implement-responsive-constraints-generator-capability`, or `archive implement-responsive-constraints-generator-capability`.
- `Advance` and `handoff complete` must not automatically archive; after completion they may only report `ready-to-archive` and ask for confirmation.
- After OpenSpec archive completes, run `agent-fabric handoff archive --target . --change implement-responsive-constraints-generator-capability --phase implement-responsive-constraints-generator-capability --archive <archive-path> --write` with the relative archive path to clear the active change and record the archive location.
- OpenSpec archive moves accepted change facts into spec history; GSD phase artifacts remain under `.planning/phases/implement-responsive-constraints-generator-capability` as execution history unless a separate GSD archive policy exists.
