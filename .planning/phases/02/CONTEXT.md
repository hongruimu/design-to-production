# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-multimodal-design-understanding-evaluation-contract.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-multimodal-design-understanding-evaluation-contract
- Target project: design-understanding
- Write scope:
  - packages/design-understanding/**
  - docs/architecture/design-understanding.md
  - docs/architecture/design-ir.md
  - .planning/phases/02/**
- Protected scope:
  - packages/source-adapters/**
  - packages/project-generator/**
  - packages/agent-environment/**
  - packages/verification-loop/**
  - packages/deployment-adapters/**
  - packages/delivery-runner/**
  - examples/** generated output, screenshots, visual diffs, accepted evidence, baselines, and thresholds remain read-only

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: no
- **D-GOV-02:** Source decision change: requirements clarification completed on 2026-10-10 for a model-independent multimodal design-understanding evaluation contract.
- **D-GOV-03:** Decision status: not-applicable
- **D-GOV-04:** Candidate capability: not-applicable; this is an upstream design-understanding contract and evaluation slice.
- **D-GOV-05:** Problem-space category: design understanding / visual hierarchy / semantic section interpretation
- **D-GOV-06:** Open `unclassified` findings: the amount of improvement a future Vision LLM can provide remains unclassified until a provider implementation is evaluated against this contract.
- **D-GOV-07:** Allowed implementation claim: the project has a deterministic offline contract and evaluator for comparing structure-only Hero understanding with human-authored visual truth.
- **D-GOV-08:** Forbidden implementation claim: a Vision LLM is integrated, multimodal inference improves production Design IR, generated output improves, visual mismatch decreases, or the generator is promoted.
- **D-GOV-09:** Promotion evidence required: not-applicable.

### Proposal Decision Context

- Applies to generator capability governance: no
- Source decision change: requirements clarification completed on 2026-10-10 for a model-independent multimodal design-understanding evaluation contract.
- Decision status: not-applicable
- Candidate capability: not-applicable; this is an upstream design-understanding contract and evaluation slice.
- Problem-space category: design understanding / visual hierarchy / semantic section interpretation
- Open `unclassified` findings: the amount of improvement a future Vision LLM can provide remains unclassified until a provider implementation is evaluated against this contract.
- Evidence consumed: Experiment 03 Hero screenshot and source artifacts, one Experiment 03 Feature negative-control fixture, existing structure-only semantic evidence, and current Design IR ambiguity/provenance rules.
- Allowed implementation claim: the project has a deterministic offline contract and evaluator for comparing structure-only Hero understanding with human-authored visual truth.
- Forbidden implementation claim: a Vision LLM is integrated, multimodal inference improves production Design IR, generated output improves, visual mismatch decreases, or the generator is promoted.
- Promotion evidence required: not-applicable.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-multimodal-design-understanding-evaluation-contract
- OpenSpec proposal: openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md
- OpenSpec design: openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md
- OpenSpec specs: openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/
- OpenSpec tasks: openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md

## Source Artifacts

- Project docs:
  - docs/architecture/source-adapters.md
  - docs/architecture/design-understanding.md
  - docs/architecture/design-ir.md
  - docs/architecture/project-generator.md
- Agent registry entry:
- Evidence or baseline inputs:
  - examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14791-1722.png
  - examples/experiment-03-synkra/artifacts/design-ir/pages/landing-desktop.json
  - examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14913-1566.png
  - examples/experiment-03-synkra/artifacts/design-ir/pages/features-desktop.json

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md
- OpenSpec design: openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md
- OpenSpec tasks: openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md
- Relevant architecture docs:
  - docs/architecture/source-adapters.md
  - docs/architecture/design-understanding.md
  - docs/architecture/design-ir.md
  - docs/architecture/project-generator.md

</canonical_refs>

## Assumptions

- The four evidence artifacts above remain read-only inputs; exact path and hash validation is a blocking execution prerequisite.
- `HumanAuthoredVisualTruth` is the canonical truth contract name for this phase.
- `serializeMultimodalDesignUnderstandingReport` is a public, schema-v0-specific serializer for evaluator reports, not a generic canonical JSON utility.
- `structure-visual-conflict` requires an explicit truth-side expected-conflict declaration; ordinary supported disagreement is `incorrect-structure-fact`.

## Constraints

- Preserve default `DesignIrV0`, `createDesignIrV0`, generated output, screenshots, visual evidence, baselines, and thresholds.
- Do not edit OpenSpec facts from GSD planning or execution artifacts.
- Preserve the external Agent Fabric singular `PLAN.md` blocker; do not add a duplicate bare plan.
