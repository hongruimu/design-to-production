# Proposal: add-multimodal-design-understanding-evaluation-contract

## Problem

The current `design-understanding` path derives section roles, layout intent, content semantics, and ambiguity primarily from Figma node structure and provider-backed source facts. Experiment 03 showed that deeper source structure can improve semantic coverage, but it also exposed a product-level uncertainty: structure-only understanding may miss visual hierarchy and composition signals that are obvious in the rendered design.

The project does not yet have a model-independent contract or evaluation surface for testing whether screenshot-derived visual evidence improves design understanding. Without that contract, connecting a Vision LLM would bind the architecture to a provider before the expected behavior, evidence format, comparison method, and acceptance criteria are defined.

## Change Classification

- Risk level: medium
- Change type: contract | verification | implementation
- Minimum loop applicability: Characterize the current structure-only Hero interpretation, Select one positive Hero fixture and one Feature negative-control fixture, Contract model-independent multimodal evidence and scoring, Compile an offline sidecar evaluator under `design-understanding`, and Prove that the evaluator distinguishes expected Hero semantics without changing default Design IR or generated output.

## Affected Foundations

- Layered problem space plus `unclassified`: introduces explicit attribution for visual-evidence additions, structure/visual conflicts, unsupported observations, and unresolved multimodal findings instead of treating screenshot evidence as implicit truth.
- Authoritative Design IR contract: preserves current Design IR as authoritative for downstream generation while defining a sidecar candidate contract that may inform a later, separately approved IR integration change.
- Deterministic generator compilation seam: protected; this change does not modify `project-generator`, generated projects, or generator routing.
- Visual evidence and regression acceptance: uses existing target screenshots as design-understanding evaluation inputs, not as proof that generated output improved; browser output and visual-diff acceptance are outside this change.

## Decision Context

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

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: the change is scoped to `packages/design-understanding/**` and offline evidence; it does not modify or evaluate `packages/project-generator/**` behavior.
- Why other modes are excluded: it is not generator implementation, promotion readiness, baseline synchronization, or a generator capability discovery probe.
- Allowed actions: define multimodal observation and evaluation contracts, create human-authored golden fixtures, implement deterministic sidecar comparison and reporting, and add focused tests.
- Forbidden actions: modify default Design IR output, call an online vision provider, modify source acquisition, change generated pages, or update accepted visual baselines.
- Required evidence gates: positive and negative-control fixture provenance, deterministic scoring, structure/visual conflict reporting, focused package tests, and architecture drift confirmation.
- Allowed claims: offline multimodal evaluation readiness and model-independent contract completion.
- Forbidden claims: production multimodal understanding, generated-output improvement, mismatch reduction, capability promotion, accepted baseline replacement, or superiority over Figma official AI.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable
- Stop/split conditions: split into a later provider integration change if online model calls, credentials, prompt contracts, runtime dependencies, or provider-specific response normalization become necessary; split into a later Design IR integration change before candidate observations can affect default downstream generation.

## Goals

- Define model-independent input and output contracts for Hero-oriented multimodal design understanding.
- Represent section role, visual hierarchy, layout direction, text/action roles, primary assets, structure/visual conflicts, confidence, provenance, and ambiguity.
- Establish a human-authored Experiment 03 Hero golden fixture and an Experiment 03 Feature negative-control fixture.
- Compare structure-only interpretation with visual truth through deterministic metrics and a machine-readable sidecar report.
- Preserve current `createDesignIrV0` behavior and all downstream generated output.

## Non-Goals

- Do not integrate OpenAI, Anthropic, Gemini, Figma AI, or any other online visual model.
- Do not modify `packages/source-adapters/**` or add new screenshot acquisition behavior.
- Do not merge multimodal candidate observations into default Design IR.
- Do not implement Hero generation or modify `packages/project-generator/**`.
- Do not claim visual fidelity improvement, mismatch reduction, production readiness, or commercial differentiation.

## Proposed Change

Add a `multimodal-design-understanding-evaluation` capability under `design-understanding`. The capability accepts existing structure-only section evidence, an existing screenshot reference, and a human-authored visual truth fixture. It normalizes the expected Hero semantic/layout contract, compares structure-derived observations with visual truth, records agreements, missing visual facts, incorrect structural assumptions, conflicts, confidence, provenance, and ambiguity, and emits a deterministic sidecar evaluation report.

The first fixture set is intentionally narrow: one Experiment 03 Hero positive case and one visually similar Feature negative-control case. The sidecar result cannot alter default Design IR or generator behavior.

## Capabilities

### New Capabilities

- `multimodal-design-understanding-evaluation`: model-independent contracts, golden fixtures, deterministic scoring, and sidecar reporting for comparing structure-only design understanding with screenshot-derived visual truth.

### Modified Capabilities

None.

## Minimum Slice Rationale

- Why this is the smallest safe change: it tests the architectural value of multimodal evidence without introducing provider dependencies, credentials, prompt instability, Design IR compatibility changes, or generated-output risk.
- Why broader work is deferred: online model integration, multi-section generalization, responsive inference, Design IR merging, and generator consumption each require separate contracts and evidence.
- What would make this change stop, split, or be re-scoped: unavailable or non-reproducible screenshot/source fixtures; inability to define a model-independent truth schema; fixture-specific scoring keyed to Experiment 03 identities; or a need to modify source acquisition, default Design IR, or generated output.

## Affected Projects

- Project: `design-understanding`
- Reason: it owns inferred layout, component, responsive, semantic, confidence, provenance, and ambiguity records.
- Boundary impact: implementation writes remain under `packages/design-understanding/**`; existing Experiment 03 artifacts may be read as fixture inputs, while `source-adapters`, `project-generator`, and generated application output remain protected.

## Success Criteria

- A versioned multimodal observation/truth contract represents the selected Hero semantic and layout dimensions without provider-specific fields.
- The Experiment 03 Hero fixture records screenshot and source provenance and produces a complete deterministic evaluation report.
- The Feature negative-control fixture is not classified as Hero and prevents a trivial always-Hero evaluator from passing.
- Reports distinguish agreement, missing structure-derived facts, incorrect structure-derived facts, structure/visual conflicts, and unresolved ambiguity.
- Repeated evaluation of identical inputs produces byte-stable or semantically stable machine-readable results.
- Existing `createDesignIrV0` output and `project-generator` behavior remain unchanged.
- Focused `design-understanding` tests pass and architecture drift checks confirm protected projects and generated outputs are unchanged.

## Issue Analysis Governance

- Required: yes
- Reason: this change responds to a non-trivial architecture and evidence-sufficiency concern: the current structure-first route may not capture visual intent well enough, but no provider-neutral evaluation exists to support replacing or extending it.
- Problem Type: architecture assumption and evidence sufficiency
- Affected Gate: authoritative Design IR contract, design-understanding attribution, and evidence required before selecting a production multimodal route
- Allowed Claims: the current architecture has a bounded way to evaluate multimodal observations against structure-only understanding.
- Forbidden Claims: structure-only understanding has been disproven globally, multimodal production inference is superior, generated output improved, or a provider should be selected.

## Visual Diff Hard Gate

- Required: no
- Reason: the change does not modify `packages/project-generator/**`, generated HTML/CSS/assets, browser rendering, screenshots, accepted baselines, or visual thresholds. Existing screenshots are read-only evaluation inputs.
- Required evidence when `yes`: not-applicable.
- Blocking rule: any later change that lets multimodal results affect generated output must independently satisfy the Visual Diff Hard Gate before output or mismatch claims.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/design-understanding.md` and `docs/architecture/design-ir.md` should describe the sidecar multimodal evidence boundary and deferred IR integration.
- OpenSpec specs expected to change: add `multimodal-design-understanding-evaluation`.
- Agent required reads expected to change: none in this minimum slice unless architecture documentation becomes a new explicit project read requirement.
- Evidence or baseline expected to change: add scoped human-authored golden fixtures and sidecar evaluation reports; no accepted generated-output baseline changes.

## Open Questions

None.
