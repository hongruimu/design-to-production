# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-typography-stabilization-probe-mode.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-typography-stabilization-probe-mode
- Target project: delivery-runner governed probe tooling
- Write scope: packages/delivery-runner/**, run-governed-probe.mjs if needed, .planning/phases/add-typography-stabilization-probe-mode/**
- Protected scope: packages/project-generator/**, accepted evidence, accepted generated source, baseline manifests, promoted specs

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: not-applicable
- **D-GOV-03:** Decision status: provisional probe-only
- **D-GOV-04:** Candidate capability: Typography Stabilization probe mode
- **D-GOV-05:** Problem-space category: Typography and text layout
- **D-GOV-06:** Open `unclassified` findings: active probe batch has unsupported candidate intervention modes and cannot rank candidates yet
- **D-GOV-07:** Allowed implementation claim: deterministic typography probe mode can produce isolated candidate evidence when visual/source gates pass
- **D-GOV-08:** Forbidden implementation claim: do not claim Typography selected, capability complete, default generator improved, stable mismatch reduction, baseline replacement, or promotion
- **D-GOV-09:** Promotion evidence required: separate implementation/promotion change after candidate ranking

### Proposal Decision Context

- Decision status: not-applicable
- Reason: this follow-up implements a probe-only runner intervention mode to unblock candidate evidence collection, not a promoted generator capability.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-typography-stabilization-probe-mode
- OpenSpec proposal: openspec/changes/add-typography-stabilization-probe-mode/proposal.md
- OpenSpec design: openspec/changes/add-typography-stabilization-probe-mode/design.md
- OpenSpec specs: openspec/changes/add-typography-stabilization-probe-mode/specs/
- OpenSpec tasks: openspec/changes/add-typography-stabilization-probe-mode/tasks.md

## Source Artifacts

- Project docs: docs/architecture/project-generator.md, docs/architecture/project-generator-system-roadmap.md, docs/architecture/project-generator-capability-system-adversarial-review.md
- Agent registry entry: project-generator and delivery-runner boundaries in AGENTS.md
- Evidence or baseline inputs: artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/manifest.json

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-typography-stabilization-probe-mode/proposal.md
- OpenSpec design: openspec/changes/add-typography-stabilization-probe-mode/design.md
- OpenSpec tasks: openspec/changes/add-typography-stabilization-probe-mode/tasks.md
- Relevant architecture docs: docs/architecture/project-generator.md, docs/architecture/project-generator-system-roadmap.md

</canonical_refs>

## Assumptions

- The first intervention will target the existing Typography candidate manifest from `run-first-governed-capability-discovery-probe-batch`.

## Constraints

- Do not edit `packages/project-generator/**` in this change.
- Do not write accepted evidence or promoted specs.
- Treat visual diff evidence as mandatory before any candidate-ranking claim.
