# Planning

This directory stores GSD-style execution state generated or organized by Agent Fabric.

## Recommended Flow

1. Copy `.planning/phases/_template/` to a named phase directory.
2. Fill `CONTEXT.md` before implementation.
3. Keep `PLAN.md` updated while work is active.
4. Record check output in `VERIFICATION.md` before completion.
5. Write `SUMMARY.md` and `UAT.md` when handing off or validating behavior.

## Source Of Truth

- Facts and accepted behavior live in `openspec/`.
- Boundaries and runtime agents live in `agent-workflow/agents.json`.
- Quality gates live in `agent-workflow/policies.json`.
