# Planning

This directory stores GSD-style execution state generated or organized by Agent Fabric.

## OpenSpec-to-GSD Handoff

OpenSpec owns durable change contracts: proposal, design, delta specs, and outcome-level tasks. GSD owns execution state: context, execution plan, command evidence, summary, UAT, and handoff notes.

Before implementing a medium or high risk OpenSpec change, create or update a named phase under `.planning/phases/<phase>/` and link it to the OpenSpec change. Use `CONTEXT.md` and its GSD-native `<decisions>` block to carry decision context, and use `OPEN_SPEC_HANDOFF.md` to bind source artifacts and boundaries. Let GSD generate or update `PLAN.md` from that context, then use `VERIFICATION.md` and `SUMMARY.md` as execution evidence. Agent Fabric validates the bridge; it does not translate OpenSpec tasks into GSD plans.

## File Ownership

- `PROJECT.md`: GSD project brief and working context. It summarizes the project for execution, but it is not the architecture source of truth.
- `ROADMAP.md`: GSD phase backlog and execution queue. ROADMAP is not the architecture source of truth; accepted requirements live in OpenSpec and long-term architecture direction lives in `docs/architecture/`.
- `STATE.md`: Agent Fabric bridge state. Update it through `agent-fabric handoff start`, `agent-fabric handoff complete`, and `agent-fabric handoff archive` with `--write`.
- `phases/<phase>/CONTEXT.md`: GSD phase context hydrated from the OpenSpec handoff and user request.
- `phases/<phase>/OPEN_SPEC_HANDOFF.md`: Agent Fabric bridge between one OpenSpec change and one GSD phase.
- `phases/<phase>/PLAN.md`: GSD-owned execution plan created from `CONTEXT.md` and `OPEN_SPEC_HANDOFF.md`.
- `phases/<phase>/VERIFICATION.md`: GSD-owned command evidence and proof records.
- `phases/<phase>/SUMMARY.md`: GSD-owned execution summary and handoff notes.
- `phases/<phase>/UAT.md`: Optional user acceptance notes, required only when the OpenSpec change or GSD plan asks for UAT evidence.

## Advance Workflow Touchpoints

- Before planning or execution, confirm `ROADMAP.md` contains the active phase and that `STATE.md` points at the same OpenSpec change and GSD phase.
- If `ROADMAP.md` is missing the active phase or contradicts `STATE.md`, route to the project-local GSD phase workflow or report ROADMAP drift before execution.
- During execution, update `PLAN.md`, `VERIFICATION.md`, and `SUMMARY.md` through GSD workflows; do not rewrite OpenSpec facts inside GSD files.

## Issue Analysis Touchpoints

- Apply `docs/architecture/agent-workflow-issue-analysis-governance.md` when a non-trivial issue affects claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency.
- Record execution-time issue analysis in `phases/<phase>/VERIFICATION.md` or `phases/<phase>/SUMMARY.md`.
- Route requirement or acceptance changes back to OpenSpec instead of redefining them in GSD files.
- Keep trivial issues lightweight: record `N/A + reason` or handle inline when no gate, claim, architecture, baseline, promotion, routing, or evidence impact exists.

## Archive Workflow Touchpoints

- Before archive, verify `ROADMAP.md`, `STATE.md`, `OPEN_SPEC_HANDOFF.md`, and OpenSpec status agree on the change and phase being archived.
- After archive, record the archived OpenSpec path through `agent-fabric handoff archive --write` and mark the ROADMAP phase completed or archived through the GSD phase workflow.
- Preserve `phases/<phase>/` as execution history unless an explicit GSD archive policy says otherwise.

## Recommended Flow

1. Create or update `.planning/phases/<phase>/` with `agent-fabric handoff start`.
2. Let GSD create or update `PLAN.md` from `CONTEXT.md`, especially `<decisions>`, and `OPEN_SPEC_HANDOFF.md`.
3. Keep `PLAN.md` updated while work is active.
4. Record check output in `VERIFICATION.md` before completion.
5. For output-affecting `packages/project-generator/**` changes, record generated project artifacts, browser render evidence, target and generated screenshots, and a visual diff or mismatch report before completion.
6. Write `SUMMARY.md` after execution completion, then run the completion bridge check.

## Visual Diff Hard Gate

- This gate is required for any change that can affect generated page output or claims generator capability, visual-fidelity, or mismatch improvement.
- Required evidence lives in `phases/<phase>/VERIFICATION.md`: generation output, browser render, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and result.
- Unit tests, OpenSpec validation, Agent Fabric doctor, and generated-runtime drift checks never substitute for visual diff evidence.
- If evidence is skipped, pending, blocked, unavailable, deferred, or left as follow-up, the phase is not complete; report `effect-evidence-required` instead of `handoff completed` or `ready-to-archive`.

## Source Of Truth

- Facts and accepted behavior live in `openspec/`.
- Execution state and verification handoff live in `.planning/`.
- Boundaries and runtime agents live in `agent-workflow/agents.json`.
- Quality gates live in `agent-workflow/policies.json`.
