# Design: evaluate-visual-model-against-multimodal-contract

## Overview

The change adds a separate experimental path around the existing pure multimodal evaluator. Core semantic contracts remain provider-neutral: an injected adapter performs one selected live provider call, a normalization boundary converts provider output into a versioned `VisualModelObservation`, and a benchmark comparator evaluates that observation against `HumanAuthoredVisualTruth`. Every live result is persisted as immutable, hash-addressed evidence so the same behavior can be replayed deterministically without credentials or network access.

The experiment is deliberately sidecar-only. It does not extend `DesignIrV0`, alter `createDesignIrV0`, replace `StructureDerivedSectionObservation`, or route model output to `project-generator`. Provider-specific request construction and response parsing remain behind one adapter boundary; model identity and transport metadata belong to the run manifest rather than the semantic observation.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: the package has a deterministic human-truth-versus-structure evaluator, hash-locked Hero and Feature fixtures, stable report serialization, and regression evidence proving default Design IR remains unchanged.
- Problem boundary: prove whether one real visual-model configuration can produce contract-valid, traceable observations that add useful evidence on the two governed fixtures.
- Known unknowns or `unclassified` items: concrete provider/model availability, structured-output support, prompt sensitivity, live-call repeatability, latency/cost acceptability, responsive inference, generalization beyond two fixtures, and future Design IR authority rules.

### 2. Select

- Selected smallest safe slice: exactly one provider/model configuration, one versioned prompt contract, the existing Hero positive fixture, the existing Feature negative control, at least one traceable live run per fixture when credentials are available, and deterministic replay of recorded responses.
- Alternatives rejected: immediate Design IR integration lacks effectiveness evidence; a multi-provider bakeoff expands cost and interpretation variables; mock-only evaluation cannot prove real model behavior; generator integration would mix upstream understanding evidence with output-effect claims.
- Selection evidence: the archived evaluation contract already defines truth, dimensions, fixture identity, deterministic comparison, and forbidden claims, so model execution/replay is the next missing evidence layer.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add versioned run-manifest, model-observation, execution-result, recorded-response reference, and benchmark-report contracts; expose adapter-injected live execution and recorded-response replay APIs; define stable serializers for observation and benchmark report content.
- Compatibility and migration expectations: all additions are opt-in exports; existing evaluator types and behavior remain compatible; no migration is required for default Design IR or downstream consumers.
- Unsupported, degraded, or legacy behavior: missing credentials, unavailable structured output, provider errors, invalid response evidence, malformed observations, and fixture drift are explicit non-success states. Replay proves deterministic contract behavior but is not fresh live-provider evidence.

### 4. Compile

- Implementation seam or documentation landing point: add a focused visual-model experiment module beside `multimodal-evaluation.ts`, additive exports from `src/index.ts`, provider-neutral fixtures and recorded-response evidence under package tests, and architecture notes under `docs/architecture/design-understanding.md` with an optional authority-boundary clarification in `docs/architecture/design-ir.md`.
- Fallback or rollback path: callers may omit the experiment entirely; removing the additive exports and experiment module returns behavior to the archived evaluator without Design IR migration. Live execution falls back only to explicitly labeled replay evidence, never to fabricated observations.
- Module boundaries and ownership: the core module owns contracts, validation, normalization, comparison, serialization, and adapter interfaces. One selected provider adapter owns request/response translation but cannot change semantic dimensions. Callers own credential injection and exact screenshot/response artifact resolution. No protected project package is edited.

### 5. Prove

- Verification commands or skipped-check rationale: run focused visual-model experiment tests, the full `packages/design-understanding` test suite, strict OpenSpec validation, type/export compatibility checks, protected-path checks, deterministic replay/hash checks, Agent Fabric doctor, and all-runtime generation drift checks.
- Evidence to capture: selected provider/model and prompt version, credential availability state without secret values, run manifests, screenshot/fixture hashes, raw response hashes, normalized observations, benchmark reports, execution mode, latency, usage/cost metadata when available, commands, timestamps, failure-path results, and allowed/forbidden claims.
- Visual diff hard gate: not-applicable; generated projects, browser rendering, accepted screenshots, mismatch reports, and visual thresholds cannot change in this design.
- Regression, holdout, or hard-guard expectations: Hero and Feature both remain mandatory; the Feature fixture prevents Hero-overclassification; repeated replay must produce identical bytes; default Design IR serialization must remain identical; tests reject provider-coupled semantics and credentials in artifacts.

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: the change gathers upstream model-understanding evidence only.
- Why other modes are excluded: no generator implementation, promotion decision, baseline mutation, or generator discovery probe occurs.
- Mode-specific design constraints: no `packages/project-generator/**`, generated application, accepted baseline, screenshot, mismatch threshold, or generator routing edits.
- Evidence gates this design must satisfy: exact fixture and response identity, model/run provenance, deterministic replay, comparison correctness, failure semantics, compatibility, architecture drift, and bounded claims.
- Claims this design intentionally does not make: generated-output improvement, mismatch reduction, capability promotion, baseline replacement, provider superiority, or production multimodal readiness.
- Stop/split conditions: split if generated output must change, if model evidence is proposed for default Design IR authority, if more than one provider is required, or if another project write scope is needed.

## Issue Analysis Governance

- Trigger conditions: model output cannot satisfy the observation contract; live and replay results differ; credentials or provider access block required evidence; model evidence appears useful but conflicts with structure; or the scope pressures default Design IR or generator behavior.
- Problem types: Evidence Gap, Architecture Decision Gap, External Constraint, Implementation Defect, or Workflow Gap as supported by observed evidence.
- Affected gates: model-evaluation evidence sufficiency, future Design IR integration decision, archive readiness, and workflow routing; generator safety/delta/promotion gates remain not-applicable.
- Ownership routing: execution findings and skipped live evidence go to GSD verification; durable behavior changes go to OpenSpec; authority principles go to architecture docs; deterministic structural enforcement may later go to Agent Fabric.
- Allowed claims: one selected configuration is contract-valid and benchmarked for the covered fixtures, with live/replay status stated explicitly.
- Forbidden claims: production integration, broad superiority, default IR improvement, generator effect, mismatch reduction, baseline replacement, or promotion.

## Contracts

- API or CLI contract: an injected `VisualModelAdapter` accepts a validated fixture/run input and returns provider response bytes plus non-secret execution metadata. Public functions validate manifests and observations, execute or replay an experiment, compare observations with truth, and serialize stable report content. Provider selection is explicit in the run manifest and never inferred from environment alone.
- Data contract: `VisualModelRunManifestV0` separates semantic configuration from provider provenance; `VisualModelObservationV0` uses the fixed multimodal dimensions and support states; `RecordedVisualModelResponseReference` carries path/hash identity; `VisualModelExperimentResultV0` represents success and explicit non-success states; `VisualModelBenchmarkReportV0` contains dimension results, unsupported claims, summary, run provenance, execution mode, latency/usage metadata, and claim boundaries.
- Runtime instruction contract: live execution requires a selected adapter and caller-supplied credentials; credentials are never serialized. Each successful live run writes or references immutable raw response evidence before normalization. Replay requires matching response identity and no network. Provider failures and missing credentials remain explicit evidence states.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/design-understanding.md`, `docs/architecture/design-ir.md`, `docs/architecture/source-adapters.md`, and the archived multimodal evaluation change.
- Architecture docs requiring updates: extend `docs/architecture/design-understanding.md` with the experimental model-run/replay boundary; update `docs/architecture/design-ir.md` only to reaffirm that model observations remain non-authoritative sidecar evidence.
- OpenSpec specs requiring updates: add requirements to `multimodal-design-understanding-evaluation` only.
- Agent registry or required reads requiring updates: none expected; the existing `design-understanding` agent required reads cover the affected architecture.
- Evidence, baseline, or artifact policy requiring updates: add experiment-scoped run manifest, recorded-response, normalized-observation, and benchmark-report evidence rules; accepted generator baselines remain untouched.
- Effect drift status: not output-affecting; no generator capability or visual mismatch effect may be claimed.
- Accepted drift, if any, with reason and follow-up: a provider-specific adapter may exist behind the provider-neutral interface for the selected experiment. It is accepted as transport isolation only and must not leak provider fields into semantic contracts; broader provider abstraction is deferred until a second provider or production route is justified.

## Alternatives Considered

- Option: merge model output directly into `DesignIrV0`.
- Trade-off: would create authority, compatibility, fallback, and generator-effect obligations before model usefulness is proven; rejected.
- Option: evaluate multiple providers and prompts immediately.
- Trade-off: improves comparative breadth but multiplies credentials, cost, prompt variables, and evidence volume; deferred until the single-configuration slice is informative.
- Option: use only hand-authored or mocked model observations.
- Trade-off: supports contract tests but cannot answer whether a real model produces useful evidence; retained only for RED tests, not acceptance.
- Option: place provider fetching in `source-adapters`.
- Trade-off: screenshots remain source artifacts, but interpreting them into semantic observations belongs to `design-understanding`; caller-resolved screenshot identity avoids changing source-adapter ownership in this slice.

## Risks

- Risk: provider output appears correct because the prompt encodes expected answers.
- Mitigation: version the prompt, preserve the negative control, record raw response identity, and distinguish observation evidence from truth.
- Risk: recorded replay is mistaken for fresh live evidence.
- Mitigation: make execution mode and live/replay status required report fields and claim-boundary text.
- Risk: secrets leak into manifests or fixtures.
- Mitigation: reject credential-like fields in contracts, inject secrets only at runtime, and add repository scans/fixture assertions.
- Risk: provider-specific response details contaminate semantic types.
- Mitigation: isolate translation in the selected adapter and validate the provider-neutral observation before comparison.
- Risk: one provider/fixture result is overgeneralized.
- Mitigation: scope completion claims to exact provider/model/prompt/fixture identities and preserve all broader questions as `unclassified`.
- Risk: live calls are unavailable in CI.
- Mitigation: require deterministic recorded-response replay for CI and report credential-gated live evidence separately.

## Rollout

- Migration: none; add opt-in APIs and evidence fixtures without changing existing inputs or outputs.
- Compatibility: existing `evaluateMultimodalDesignUnderstanding`, serializers, `DesignIrV0`, and `createDesignIrV0` behavior remain unchanged and are covered by regression tests.
- Fallback: disable live execution and use explicitly labeled replay evidence; if neither valid live nor replay evidence exists, report the experiment as blocked rather than successful.
