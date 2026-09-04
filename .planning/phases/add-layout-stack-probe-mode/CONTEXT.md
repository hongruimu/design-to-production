# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-layout-stack-probe-mode.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-layout-stack-probe-mode
- Target project: delivery-runner governed probe tooling
- Write scope: packages/delivery-runner/**, run-governed-probe.mjs if needed, .planning/phases/add-layout-stack-probe-mode/**
- Protected scope: packages/project-generator/**, accepted evidence, accepted generated source, baseline manifests, promoted specs

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: no default generator source decision changes; this is isolated probe execution only
- **D-GOV-03:** Decision status: provisional
- **D-GOV-04:** Candidate capability: Layout Stack
- **D-GOV-05:** Problem-space category: Layout primitives and component composition
- **D-GOV-06:** Open `unclassified` findings: Layout and Responsive candidates lack visual/source evidence; broad layout drift must remain blocking if not isolated
- **D-GOV-07:** Allowed implementation claim: deterministic `layout-stack-probe` runner mode can produce isolated candidate evidence when gates pass
- **D-GOV-08:** Forbidden implementation claim: do not claim Layout selected, capability complete, default generator improved, stable mismatch reduction, baseline replacement, or promotion
- **D-GOV-09:** Promotion evidence required: separate implementation/promotion change after candidate ranking

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: no default generator source decision changes; this is isolated probe execution only
- Decision status: provisional
- Candidate capability: Layout Stack
- Problem-space category: Layout primitives and component composition
- Open `unclassified` findings: Layout and Responsive candidates lack visual/source evidence; broad layout drift must remain blocking if not isolated
- Evidence consumed: Typography probe evidence and active first probe-batch blocker
- Allowed implementation claim: deterministic `layout-stack-probe` runner mode can produce isolated candidate evidence when gates pass
- Forbidden implementation claim: do not claim Layout selected, capability complete, default generator improved, stable mismatch reduction, baseline replacement, or promotion
- Promotion evidence required: separate implementation/promotion change after candidate ranking

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-layout-stack-probe-mode
- OpenSpec proposal: openspec/changes/add-layout-stack-probe-mode/proposal.md
- OpenSpec design: openspec/changes/add-layout-stack-probe-mode/design.md
- OpenSpec specs: openspec/changes/add-layout-stack-probe-mode/specs/
- OpenSpec tasks: openspec/changes/add-layout-stack-probe-mode/tasks.md

## Source Artifacts

- Project docs: docs/architecture/project-generator.md, docs/architecture/project-generator-system-roadmap.md, docs/architecture/project-generator-capability-system-adversarial-review.md
- Agent registry entry: project-generator and delivery-runner boundaries in AGENTS.md
- Evidence or baseline inputs: artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/manifest.json

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-layout-stack-probe-mode/proposal.md
- OpenSpec design: openspec/changes/add-layout-stack-probe-mode/design.md
- OpenSpec tasks: openspec/changes/add-layout-stack-probe-mode/tasks.md
- Relevant architecture docs: docs/architecture/project-generator.md, docs/architecture/project-generator-system-roadmap.md

</canonical_refs>

## Assumptions

- The first intervention will target the existing Layout candidate manifest from `run-first-governed-capability-discovery-probe-batch`.

## Constraints

- Do not edit `packages/project-generator/**` in this change.
- Do not write accepted evidence or promoted specs.
- Treat visual diff evidence as mandatory before any candidate-ranking claim.
