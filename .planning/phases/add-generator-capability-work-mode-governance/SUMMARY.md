# Summary

## Completed

- Added durable work-mode governance for generator capability work.
- Defined the four default modes: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, and `discovery-probe`.
- Updated workflow policies, phase wrappers, OpenSpec templates, Agent Fabric runtime sources, architecture docs, and generated runtime instructions.
- Preserved the rule that implementation completion, promotion, accepted baseline replacement, and stable mismatch reduction are separate claims.
- Completed verification without changing `packages/**`, generated output, baselines, screenshots, provider artifacts, or experiment evidence.

## Changed Files

- `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`
- `docs/architecture/project-generator.md`
- `docs/architecture/project-generator-system-roadmap.md`
- `docs/architecture/project-generator-capability-system-adversarial-review.md`
- `agent-workflow/policies.json`
- `agent-workflow/agents.json`
- `agent-workflow/phase-wrappers.json`
- `agent-workflow/templates/implementation-log.md`
- `agent-workflow/templates/phase-handoff.md`
- `openspec/changes/_template/proposal.md`
- `openspec/changes/_template/design.md`
- `openspec/changes/_template/tasks.md`
- `openspec/schemas/spec-driven/templates/proposal.md`
- `openspec/schemas/spec-driven/templates/design.md`
- `openspec/schemas/spec-driven/templates/tasks.md`
- `AGENTS.md`
- `GEMINI.md`
- `.claude/agents/project-generator-agent.md`
- `.planning/phases/add-generator-capability-work-mode-governance/PLAN.md`
- `.planning/phases/add-generator-capability-work-mode-governance/VERIFICATION.md`

## Decisions

- Work-mode governance is structural workflow governance, not generator business code.
- Agent Fabric enforcement remains deterministic and structural; it does not judge visual or business correctness.
- Mixed or ambiguous generator capability modes must stop before execution and be split or clarified.
- Visual Diff Hard Gate is not applicable to this change because generated output cannot change.

## Issue Analysis Summary

- Triggered: yes.
- Problems analyzed: repeated prompt caveats, mode ambiguity, evidence transfer across gates, and claim-boundary drift.
- Affected gates: Requirement Initialization, Advance routing, Visual Diff Hard Gate, implementation completion, promotion readiness, baseline sync, and archive readiness.
- Decisions: add mode contract to specs/templates/policies/docs/generated runtime instructions; keep no-package/no-output scope.
- Allowed claims: workflow now requires generator capability work to declare and follow mode-specific gates.
- Forbidden claims: no mismatch improvement, promotion, baseline replacement, global generator improvement, or future-decision correctness claim.

## Follow-Up

- Future generator capability changes should use the `Generator Capability Work Mode` block instead of repeating long caveats in the prompt.
- If future use shows template-only governance is insufficient, add a separate Agent Fabric structural validator for missing or invalid mode fields.
