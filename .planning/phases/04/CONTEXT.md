# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/evaluate-visual-model-against-multimodal-contract.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/evaluate-visual-model-against-multimodal-contract
- Target project: workflow planning
- Write scope: .planning/phases/04/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: no; this change evaluates upstream design-understanding evidence and does not modify or assess `packages/project-generator/**` behavior.
- **D-GOV-02:** Source decision change: none
- **D-GOV-03:** Decision status: not-applicable
- **D-GOV-04:** Candidate capability: not-applicable
- **D-GOV-05:** Problem-space category: upstream multimodal design understanding evidence
- **D-GOV-06:** Open `unclassified` findings: provider/model effectiveness, prompt sensitivity, repeatability across live calls, responsive inference, cost/latency acceptability, and default Design IR merge policy.
- **D-GOV-07:** Allowed implementation claim: one explicitly identified visual-model configuration can be executed or replayed through a provider-neutral observation contract and evaluated on the covered fixtures.
- **D-GOV-08:** Forbidden implementation claim: production multimodal inference, default Design IR improvement, generated-output improvement, stable visual mismatch reduction, provider superiority, broad design understanding, baseline replacement, or generator promotion.
- **D-GOV-09:** Promotion evidence required: separate evidence across additional fixtures, repeatability runs, failure handling, responsive views, cost/latency limits, and an explicit Design IR authority/merge policy.

### Proposal Decision Context

- Applies to generator capability governance: no; this change evaluates upstream design-understanding evidence and does not modify or assess `packages/project-generator/**` behavior.
- Source decision change: none
- Decision status: not-applicable
- Candidate capability: not-applicable
- Problem-space category: upstream multimodal design understanding evidence
- Open `unclassified` findings: provider/model effectiveness, prompt sensitivity, repeatability across live calls, responsive inference, cost/latency acceptability, and default Design IR merge policy.
- Evidence consumed: archived multimodal evaluation contract, Hero positive fixture, Feature negative-control fixture, source/screenshot identities, structure-only observations, and deterministic evaluator reports.
- Allowed implementation claim: one explicitly identified visual-model configuration can be executed or replayed through a provider-neutral observation contract and evaluated on the covered fixtures.
- Forbidden implementation claim: production multimodal inference, default Design IR improvement, generated-output improvement, stable visual mismatch reduction, provider superiority, broad design understanding, baseline replacement, or generator promotion.
- Promotion evidence required: separate evidence across additional fixtures, repeatability runs, failure handling, responsive views, cost/latency limits, and an explicit Design IR authority/merge policy.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/evaluate-visual-model-against-multimodal-contract
- OpenSpec proposal: openspec/changes/evaluate-visual-model-against-multimodal-contract/proposal.md
- OpenSpec design: openspec/changes/evaluate-visual-model-against-multimodal-contract/design.md
- OpenSpec specs: openspec/changes/evaluate-visual-model-against-multimodal-contract/specs/
- OpenSpec tasks: openspec/changes/evaluate-visual-model-against-multimodal-contract/tasks.md

## Source Artifacts

- Project docs: `docs/architecture/design-understanding.md`, `docs/architecture/design-ir.md`, `docs/architecture/source-adapters.md`
- Agent registry entry: `agent-workflow/agents.json` project `design-understanding`
- Evidence or baseline inputs: Phase 02 Hero/Feature fixtures, `packages/design-understanding/src/multimodal-evaluation.ts`, and stable Phase 02 report hash `623227b2dc332bdeb06957c8c97bece72e262d670dfb82961257d0f49b308a9f`

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/evaluate-visual-model-against-multimodal-contract/proposal.md
- OpenSpec design: openspec/changes/evaluate-visual-model-against-multimodal-contract/design.md
- OpenSpec tasks: openspec/changes/evaluate-visual-model-against-multimodal-contract/tasks.md
- Relevant architecture docs:
- Relevant architecture docs: `docs/architecture/design-understanding.md`, `docs/architecture/design-ir.md`, `docs/architecture/source-adapters.md`

</canonical_refs>

## Assumptions

- The current shell exposes no `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY`, or `GEMINI_API_KEY`; fresh live evidence therefore requires a user credential checkpoint.
- Provider/model selection must be recorded before provider-specific implementation; the semantic observation contract remains provider-neutral.
- Native Node.js 24 APIs and the existing `node:test` infrastructure are preferred unless a selected provider demonstrably requires an SDK.

## Constraints

- Planning and implementation remain inside the `design-understanding` project boundary.
- Default Design IR, generated output, accepted baselines, visual thresholds, and generator behavior cannot change.
- No commit is created unless the user explicitly changes the existing no-commit instruction.
