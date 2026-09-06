# OpenSpec Handoff

## Source Contract

- Change: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift
- Proposal: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/proposal.md
- Design: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/design.md
- Specs: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/specs/
- Tasks: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md
- GSD phase: .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift
- Completion check: agent-fabric handoff complete --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --check

## Guardrail Source

- OpenSpec guardrails: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md#change-guardrails
- GSD must execute and verify these guardrails, not redefine them.

## Change Loop Source

- OpenSpec loop source: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md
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
Run `agent-fabric handoff ready --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --check` before executing the plan; route back to GSD planning or review if it fails.

## Completion Gate

Run:

```bash
agent-fabric handoff complete --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --check
agent-fabric handoff complete --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --write
```

## Archive Trigger

- Archive requires explicit user intent such as `归档 resolve-font-metrics-runtime-dependency-baseline-drift`, `正式归档 resolve-font-metrics-runtime-dependency-baseline-drift`, or `archive resolve-font-metrics-runtime-dependency-baseline-drift`.
- `Advance` and `handoff complete` must not automatically archive; after completion they may only report `ready-to-archive` and ask for confirmation.
- After OpenSpec archive completes, run `agent-fabric handoff archive --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --archive <archive-path> --write` with the relative archive path to clear the active change and record the archive location.
- OpenSpec archive moves accepted change facts into spec history; GSD phase artifacts remain under `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift` as execution history unless a separate GSD archive policy exists.
