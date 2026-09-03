# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/implement-font-metrics-fallback-capability.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/implement-font-metrics-fallback-capability
- Target project: workflow planning
- Write scope: .planning/phases/implement-font-metrics-fallback-capability/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `openspec/changes/archive/2026-09-02-select-first-generator-capability-slice/`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Font Metrics and Fallback
- **D-GOV-05:** Problem-space category: 7. Typography and text layout
- **D-GOV-06:** Open `unclassified` findings: none blocking for initialization; implementation must record any typography mismatch that cannot be attributed to Design IR facts, generator compilation, font availability, browser rendering, or verification setup.
- **D-GOV-07:** Allowed implementation claim: the generator has a deterministic typography capability seam for explicit Design IR font metrics and fallback facts, with evidence for the covered fixtures.
- **D-GOV-08:** Forbidden implementation claim: universal low visual mismatch, full design-system typography inference, or support for font behavior not represented in Design IR.
- **D-GOV-09:** Promotion evidence required: browser screenshot evidence, visual diff or mismatch report, at least one regression case, holdout or cross-experiment rationale, and architecture drift check.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-02-select-first-generator-capability-slice/`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback
- Problem-space category: 7. Typography and text layout
- Open `unclassified` findings: none blocking for initialization; implementation must record any typography mismatch that cannot be attributed to Design IR facts, generator compilation, font availability, browser rendering, or verification setup.
- Evidence consumed: Experiment 01 and Experiment 02 accepted workflow/evidence conclusions, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, and `openspec/specs/generator-capability-selection/spec.md`.
- Allowed implementation claim: the generator has a deterministic typography capability seam for explicit Design IR font metrics and fallback facts, with evidence for the covered fixtures.
- Forbidden implementation claim: universal low visual mismatch, full design-system typography inference, or support for font behavior not represented in Design IR.
- Promotion evidence required: browser screenshot evidence, visual diff or mismatch report, at least one regression case, holdout or cross-experiment rationale, and architecture drift check.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/implement-font-metrics-fallback-capability
- OpenSpec proposal: openspec/changes/implement-font-metrics-fallback-capability/proposal.md
- OpenSpec design: openspec/changes/implement-font-metrics-fallback-capability/design.md
- OpenSpec specs: openspec/changes/implement-font-metrics-fallback-capability/specs/
- OpenSpec tasks: openspec/changes/implement-font-metrics-fallback-capability/tasks.md

## Source Artifacts

- Project docs: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, `docs/architecture/design-ir.md`, `docs/architecture/design-understanding.md`, `docs/architecture/verification-loop.md`
- Agent registry entry: `agent-workflow/agents.json` project `project-generator`
- Evidence or baseline inputs: existing Experiment 01 and Experiment 02 accepted workflow evidence, archived selection decision, and current `packages/project-generator/test/nextjs-generator.test.ts` typography coverage

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/implement-font-metrics-fallback-capability/proposal.md
- OpenSpec design: openspec/changes/implement-font-metrics-fallback-capability/design.md
- OpenSpec tasks: openspec/changes/implement-font-metrics-fallback-capability/tasks.md
- Relevant architecture docs: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, `docs/architecture/design-ir.md`, `docs/architecture/design-understanding.md`, `docs/architecture/verification-loop.md`

</canonical_refs>

## Assumptions

- The first implementation phase should start from current `project-generator` typography behavior and tests rather than redesigning upstream Design IR inference first.
- Missing Design IR facts may cause a split follow-up for `design-understanding` or `design-ir` rather than hidden inference inside `project-generator`.

## Constraints

- Do not edit business code during requirement initialization.
- Future TypeScript changes under `packages/**` must be split into focused modules and must not be concentrated in package `index.ts` files.
- Do not use experiment id, file key, node id, page name, or benchmark identity to determine font behavior.
- Do not claim universal mismatch reduction or capability promotion without the evidence required by the OpenSpec tasks.
