# design-to-production

Agent delivery workspace for turning a design source into generated code, verified runtime output, deployment handoff, and an accessible website.

## Agent Workflow

- Agent Registry: `agent-workflow/agents.json`
- Quality Gates: `agent-workflow/policies.json`
- Planning State: `.planning/`

## Change Governance

This repository shadows OpenSpec's package `spec-driven` schema with the project-local schema in `openspec/schemas/spec-driven/`. New changes should use the default `spec-driven` schema so `openspec instructions` and artifact templates include the five-step minimum loop and architecture drift control by default.

Every OpenSpec change should use the five-step minimum loop unless a step is explicitly marked `N/A` with a reason:

1. **Characterize**: record current behavior, baseline, evidence, and unknowns before changing behavior.
2. **Select**: choose the smallest safe slice and explain why broader alternatives are deferred.
3. **Contract**: define changed APIs, schemas, artifacts, runtime expectations, compatibility, and fallback behavior.
4. **Compile**: implement through the narrowest safe seam or document the exact non-code landing point.
5. **Prove**: run relevant verification or record why a check is skipped.

Every change must also include architecture drift control before completion:

- Confirm relevant architecture docs still match the implementation and contracts.
- Update OpenSpec specs when stable behavior changes.
- Update `agent-workflow/agents.json` and regenerate `AGENTS.md` when required reads change.
- Record evidence or baseline changes when verification, source artifacts, or accepted outputs change.
- Record accepted drift with a follow-up instead of silently allowing docs, specs, code, and evidence to diverge.

Generator capability changes have additional constraints from `docs/architecture/project-generator.md`, `docs/architecture/design-ir.md`, `docs/architecture/design-understanding.md`, `docs/architecture/verification-loop.md`, and `docs/architecture/project-generator-capability-system-adversarial-review.md`.
