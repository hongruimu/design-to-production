# Proposal: evaluate-visual-model-against-multimodal-contract

## Problem

The project can deterministically compare structure-only understanding with human-authored visual truth, but it has no evidence that a real visual model can produce useful observations under that contract. Without a controlled model run, the project cannot distinguish a promising multimodal route from provider-specific prompt behavior, unsupported guesses, or results that add no value beyond structure-derived facts.

## Change Classification

- Risk level: medium
- Change type: mixed implementation and verification
- Minimum loop applicability: Characterize the selected Hero and Feature evidence plus provider prerequisites; Select one explicit provider/model configuration for the experiment; Contract a provider-neutral model-observation envelope and benchmark report; Compile an opt-in runner and deterministic replay path; Prove behavior with schema tests, recorded-response replay, bounded live-run evidence when credentials are available, and regression checks that default Design IR and generated output remain unchanged.

## Affected Foundations

- Layered problem space plus `unclassified`: adds visual-model observations as a separate evidence category while keeping unsupported dimensions, prompt sensitivity, responsive inference, and provider/model generalization explicit as `unclassified`.
- Authoritative Design IR contract: unchanged; model observations and benchmark reports remain sidecar evidence and cannot mutate `DesignIrV0` or `createDesignIrV0` output.
- Deterministic generator compilation seam: unchanged; no generator routing or generated source consumes this experiment.
- Visual evidence and regression acceptance: uses the existing hash-locked Hero positive and Feature negative-control evidence; it does not claim generated-page visual improvement or satisfy a generator Visual Diff Hard Gate.

## Decision Context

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

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: the change is limited to `design-understanding` model-evaluation evidence and cannot affect generator output.
- Why other modes are excluded: it neither implements generator behavior, evaluates generator promotion, mutates accepted baselines, nor runs a generator capability discovery probe.
- Allowed actions: add provider-neutral model-observation contracts, an opt-in experimental runner seam, deterministic recorded-response replay, benchmark reports, tests, and design-understanding documentation.
- Forbidden actions: modify `packages/project-generator/**`, generated applications, accepted visual baselines, default Design IR, or downstream generator routing.
- Required evidence gates: exact fixture identity, explicit provider/model/run configuration, response provenance, deterministic replay, evaluator comparison, failure-path coverage, package regressions, architecture drift check, and bounded claims.
- Allowed claims: bounded model-evaluation execution and comparison for the covered fixtures.
- Forbidden claims: generator improvement, mismatch reduction, promotion, baseline replacement, broad model superiority, or production readiness.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable
- Stop/split conditions: stop or split if provider credentials are unavailable, the provider cannot return traceable structured observations, fixture identities drift, live responses cannot be persisted for replay, default Design IR would need to change, or implementation requires edits outside the selected `design-understanding` boundary.

## Goals

- Define a provider-neutral visual-model observation envelope that can represent model outputs, provenance, confidence, ambiguities, unsupported dimensions, latency, and usage metadata without making provider fields part of semantic truth.
- Run or replay one explicitly identified visual-model configuration against the existing Hero positive and Feature negative-control fixtures.
- Normalize the model observation into the existing comparison dimensions and evaluate it against `HumanAuthoredVisualTruth` without changing structure-only observations.
- Emit a machine-readable benchmark report covering correctness, missing facts, unsupported claims, ambiguity, repeatability evidence, latency, usage/cost metadata when available, and explicit claim boundaries.
- Preserve deterministic CI through recorded-response replay while treating live provider execution as credential-dependent evidence.

## Non-Goals

- Selecting a permanent production provider or claiming one provider is generally superior.
- Merging model observations into default Design IR or allowing them to override structure-derived evidence.
- Modifying generator behavior, generated HTML/CSS/assets, visual baselines, deployment, or delivery orchestration.
- Building a general agent runtime, prompt-optimization platform, provider marketplace, or multimodel routing system.
- Claiming visual fidelity, mismatch reduction, responsive correctness, or production multimodal readiness.

## Proposed Change

Extend the existing multimodal design-understanding evaluation capability with an opt-in experimental model-run path. The path accepts exact fixture evidence and an injected provider adapter, records an immutable run manifest and raw response identity, validates a provider-neutral `VisualModelObservation`, normalizes it into the evaluator dimensions, and emits a benchmark report beside the existing structure-versus-truth report. A recorded-response replay path must reproduce the same normalized observation and comparison result without network access. Live calls remain optional and credential-gated; absence of credentials must produce an explicit skipped/blocked evidence state rather than a fabricated result.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `multimodal-design-understanding-evaluation`: add opt-in visual-model execution/replay, provider-neutral observation validation, benchmark reporting, and bounded live-evidence behavior while preserving the existing sidecar-only and default-IR compatibility rules.

## Minimum Slice Rationale

- Why this is the smallest safe change: it tests the central hypothesis—whether a real visual model adds useful information—on the two already-governed fixtures without changing production authority or downstream output.
- Why broader work is deferred: provider comparison, prompt optimization, additional viewports, default Design IR integration, generator consumption, and production operations require evidence this experiment does not yet provide.
- What would make this change stop, split, or be re-scoped: missing credentials or provider access, unstable fixture identities, inability to persist replayable evidence, provider output that cannot satisfy the observation contract, required cross-project edits, or any need to alter default Design IR or generated output.

## Affected Projects

- Project: `design-understanding`
- Reason: owns visual semantic normalization, comparison contracts, ambiguity, confidence, provenance, and sidecar evaluation reports.
- Boundary impact: implementation writes remain under `packages/design-understanding/**`; screenshot and source artifacts are caller-resolved inputs, and `source-adapters`, `project-generator`, verification, deployment, and delivery packages remain protected and unchanged.

## Success Criteria

- A versioned provider-neutral visual-model observation contract validates supported dimensions and rejects missing identity, provenance, or provider-specific semantic coupling.
- One explicit provider/model run manifest can drive a live credential-gated run or deterministic recorded-response replay for both governed fixtures.
- Hero and Feature results are compared against human-authored truth with dimension-level outcomes, unsupported-claim detection, ambiguity, latency, and usage metadata.
- Replaying an unchanged recorded response produces stable normalized observations and benchmark report bytes.
- Missing credentials, provider failures, malformed responses, fixture drift, and unavailable recorded evidence produce explicit non-success states.
- Existing multimodal evaluator tests and the full `design-understanding` package suite remain passing, and compatibility checks prove default Design IR and downstream generator inputs are unchanged.
- Completion evidence limits claims to the selected model configuration and covered fixtures.

## Issue Analysis Governance

- Required: yes
- Reason: the change addresses an evidence gap that determines whether the multimodal architecture should advance toward production integration.
- Problem Type: Evidence Gap + Architecture Decision Gap
- Affected Gate: design-understanding capability selection, future Design IR integration decision, and evidence sufficiency; generator gates remain not-applicable.
- Allowed Claims: bounded evaluation of one explicit model configuration against the governed fixtures with replayable evidence.
- Forbidden Claims: production integration, default IR improvement, generated-output improvement, provider superiority, broad multimodal quality, mismatch reduction, baseline replacement, or generator promotion.

## Visual Diff Hard Gate

- Required: no
- Reason: the change cannot modify `packages/project-generator/**`, generated application output, accepted screenshots, or visual thresholds; screenshots are evaluation inputs rather than generated-output evidence.
- Required evidence when `yes`: not-applicable
- Blocking rule: if the scope expands to generated output or any visual-fidelity/mismatch-improvement claim, stop and split into a separately governed output-affecting change with fresh browser and visual-diff evidence.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/design-understanding.md`; `docs/architecture/design-ir.md` only if needed to clarify the unchanged authority boundary.
- OpenSpec specs expected to change: delta for `multimodal-design-understanding-evaluation`.
- Agent required reads expected to change: no registry change expected; existing `design-understanding` required reads remain sufficient.
- Evidence or baseline expected to change: new experiment-scoped run manifests, recorded responses, normalized observations, and benchmark reports under test or phase evidence paths; no accepted generator baseline changes.

## Open Questions

- The concrete provider/model and prompt version are selected during planning or execution only after credentials and structured-output support are confirmed; they are recorded in the run manifest and are not hard-coded into the semantic contract.
- Live-call repeat count beyond the minimum single traceable run per fixture remains deferred unless provider access and cost permit bounded repeatability evidence.
