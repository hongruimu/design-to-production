# Context

## Request

- User goal: Tighten generated-source comparator `format-only-drift` classification so code-like drift fails closed without stronger deterministic equivalence proof.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/tighten-format-only-drift-classification
- Target project: delivery-runner
- Write scope: packages/delivery-runner/**, openspec/changes/tighten-format-only-drift-classification/**, .planning/phases/tighten-format-only-drift-classification/**, .planning/ROADMAP.md, .planning/STATE.md
- Protected scope: packages/project-generator/**, examples/** accepted evidence, generated page output, accepted screenshots, accepted baselines

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: no
- **D-GOV-02:** Source decision change: not-applicable
- **D-GOV-03:** Decision status: not-applicable
- **D-GOV-04:** Candidate capability: not-applicable
- **D-GOV-05:** Problem-space category: not-applicable
- **D-GOV-06:** Open `unclassified` findings: not-applicable
- **D-GOV-07:** Allowed implementation claim: not-applicable
- **D-GOV-08:** Forbidden implementation claim: not-applicable
- **D-GOV-09:** Promotion evidence required: not-applicable

### Proposal Decision Context

- Status: not-applicable.
- Reason: this change does not select, implement, or promote a generator capability; it only tightens delivery-runner comparator evidence classification.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/tighten-format-only-drift-classification
- OpenSpec proposal: openspec/changes/tighten-format-only-drift-classification/proposal.md
- OpenSpec design: openspec/changes/tighten-format-only-drift-classification/design.md
- OpenSpec specs: openspec/changes/tighten-format-only-drift-classification/specs/
- OpenSpec tasks: openspec/changes/tighten-format-only-drift-classification/tasks.md

## Source Artifacts

- Project docs: docs/architecture/delivery-pipeline.md, docs/architecture/project-generator.md, docs/architecture/verification-loop.md
- Agent registry entry: delivery-runner-agent
- Evidence or baseline inputs: prior generated-source comparator tests and archived comparator determinism change

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/tighten-format-only-drift-classification/proposal.md
- OpenSpec design: openspec/changes/tighten-format-only-drift-classification/design.md
- OpenSpec tasks: openspec/changes/tighten-format-only-drift-classification/tasks.md
- Relevant architecture docs: docs/architecture/project-generator-system-roadmap.md, docs/architecture/project-generator-capability-system-adversarial-review.md

</canonical_refs>

## Assumptions

- This is a non-output delivery-runner comparator safety change.
- No provider token is required.
- Visual Diff Hard Gate is not applicable unless implementation unexpectedly changes generated output.

## Constraints

- Do not modify project-generator package files.
- Do not update accepted baselines, screenshots, examples evidence, or generated page output.
- Use TDD for comparator behavior changes.
