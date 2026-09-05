# OpenSpec Handoff

## Source Contract

- Change: openspec/changes/tighten-format-only-drift-classification
- Proposal: openspec/changes/tighten-format-only-drift-classification/proposal.md
- Design: openspec/changes/tighten-format-only-drift-classification/design.md
- Specs: openspec/changes/tighten-format-only-drift-classification/specs/
- Tasks: openspec/changes/tighten-format-only-drift-classification/tasks.md
- GSD phase: .planning/phases/tighten-format-only-drift-classification
- Completion check: agent-fabric handoff complete --target . --change tighten-format-only-drift-classification --phase tighten-format-only-drift-classification --check

## Guardrail Source

- OpenSpec guardrails: openspec/changes/tighten-format-only-drift-classification/tasks.md#change-guardrails
- GSD must execute and verify these guardrails, not redefine them.

## Change Loop Source

- OpenSpec loop source: openspec/changes/tighten-format-only-drift-classification/tasks.md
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
Run `agent-fabric handoff ready --target . --change tighten-format-only-drift-classification --phase tighten-format-only-drift-classification --check` before executing the plan; route back to GSD planning or review if it fails.

## Completion Gate

Run:

```bash
agent-fabric handoff complete --target . --change tighten-format-only-drift-classification --phase tighten-format-only-drift-classification --check
agent-fabric handoff complete --target . --change tighten-format-only-drift-classification --phase tighten-format-only-drift-classification --write
```

## Archive Trigger

- Archive requires explicit user intent such as `归档 tighten-format-only-drift-classification`, `正式归档 tighten-format-only-drift-classification`, or `archive tighten-format-only-drift-classification`.
- `Advance` and `handoff complete` must not automatically archive; after completion they may only report `ready-to-archive` and ask for confirmation.
- After OpenSpec archive completes, run `agent-fabric handoff archive --target . --change tighten-format-only-drift-classification --phase tighten-format-only-drift-classification --archive <archive-path> --write` with the relative archive path to clear the active change and record the archive location.
- OpenSpec archive moves accepted change facts into spec history; GSD phase artifacts remain under `.planning/phases/tighten-format-only-drift-classification` as execution history unless a separate GSD archive policy exists.
