# Design: add-multimodal-design-understanding-evaluation-contract

## Overview

The change introduces a model-independent evaluation seam inside `design-understanding`. Existing structure-derived semantic evidence is normalized into a comparison observation and evaluated against human-authored visual truth derived from an existing target screenshot. The result is a sidecar report only: it does not mutate `createDesignIrV0`, select generator behavior, or affect generated output.

The first evaluation set contains one Experiment 03 Hero positive fixture and one visually similar Feature negative-control fixture. This is sufficient to define the contract, prevent an always-Hero implementation, and test whether screenshot-derived truth exposes missing or incorrect structure-only facts before any Vision LLM provider is selected.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: `design-understanding` currently derives section semantics from source structure, provider-depth facts, text/action extraction, and fallback evidence. Screenshots are preserved and may be used as degraded visual-region assets, but there is no contract for treating screenshot observations as design-understanding evidence.
- Problem boundary: define and evaluate visual truth for Hero semantics and layout without adding online inference or changing default Design IR.
- Known unknowns or `unclassified` items: future Vision LLM accuracy, provider choice, prompt design, responsive visual inference, and the safe merge policy for production Design IR remain unclassified and deferred.

### 2. Select

- Selected smallest safe slice: provider-neutral truth/observation schemas, deterministic evaluator, Hero positive fixture, Feature negative control, sidecar report, and focused tests under `packages/design-understanding/**`.
- Alternatives rejected: direct Vision LLM integration introduces provider and prompt instability before acceptance is defined; direct Design IR merging risks compatibility and generated-output changes; broad multi-section or cross-experiment evaluation is larger than needed to validate the contract.
- Selection evidence: Experiment 03 already has structure evidence, provider-depth evidence, target screenshots, Hero readiness findings, and Feature sections suitable for a negative control.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add exported TypeScript contracts and a pure evaluation function; add versioned JSON-compatible golden fixtures; define a deterministic sidecar report schema. No CLI is required in the minimum slice.
- Compatibility and migration expectations: all new APIs are additive; `createDesignIrV0` and existing semantic extraction entrypoints retain their signatures and output.
- Unsupported, degraded, or legacy behavior: provider inference, screenshot parsing, responsive visual comparison, and automatic Design IR merging are unsupported. Missing fixture evidence is an explicit error. Ambiguous truth remains machine-readable and unscored or ambiguously scored according to the dimension contract.

### 4. Compile

- Implementation seam or documentation landing point: introduce a focused module such as `src/multimodal-evaluation.ts`, export it through `src/index.ts`, and place fixtures under `test/fixtures/multimodal-design-understanding/`.
- Fallback or rollback path: removing the additive module/export and fixture tests restores prior behavior because no existing execution path depends on the evaluator.
- Module boundaries and ownership: `design-understanding` owns truth/observation normalization and comparison. `source-adapters` remains the owner of captured screenshots and raw source facts but is read-only in this change. `project-generator` remains protected.

The primary contracts are:

```text
StructureDerivedSectionObservation
             +
HumanAuthoredVisualTruth
             |
             v
evaluateMultimodalDesignUnderstanding(...)
             |
             v
MultimodalDesignUnderstandingEvaluationReport
```

The evaluator compares named dimensions rather than relying on a single opaque score. A report contains ordered dimension results and summary counts for:

- `agreement`
- `missing-structure-fact`
- `incorrect-structure-fact`
- `structure-visual-conflict`
- `ambiguous`
- `unsupported`

An optional derived coverage ratio may be reported, but acceptance cannot rely on one aggregate score alone. The negative-control fixture is a hard guard against unconditional Hero classification.

### 5. Prove

- Verification commands or skipped-check rationale: run `npm test --prefix packages/design-understanding`; run focused Node tests for the new evaluator when available; run `openspec validate add-multimodal-design-understanding-evaluation-contract --strict`; run protected-path and generated-output diff guards; run Agent Fabric checks when the CLI is available.
- Evidence to capture: resolved fixture identities, schema validation results, deterministic repeat-run equality, Hero dimension report, Feature negative-control result, unchanged `createDesignIrV0` regression output, and protected-scope diff results.
- Visual diff hard gate: not-applicable; generated page output cannot change. The screenshots are read-only understanding fixtures, not generated browser evidence.
- Regression, holdout, or hard-guard expectations: existing package tests remain green; the Feature negative control rejects always-Hero behavior; fixtures cannot use experiment ids, Figma node ids, or file keys as classification selectors.

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: this is an upstream `design-understanding` evaluation contract with no generator implementation or output effect.
- Why other modes are excluded: no generator capability is implemented, evaluated for promotion, baseline-synchronized, or probed through generated outputs.
- Mode-specific design constraints: preserve `packages/project-generator/**`, generated apps, screenshots, accepted baselines, thresholds, and generator routing.
- Evidence gates this design must satisfy: deterministic fixtures and comparison, negative-control hard guard, unchanged default Design IR, focused tests, and architecture drift review.
- Claims this design intentionally does not make: production multimodal inference, output improvement, mismatch reduction, generator readiness, provider selection, or global superiority.
- Stop/split conditions: split when online provider integration, default Design IR merging, source acquisition changes, or generated-output validation is required.

## Issue Analysis Governance

- Trigger conditions: the project identified that its structure-first design-understanding assumption may underrepresent visual intent, affecting architecture direction and evidence sufficiency.
- Problem types: architecture assumption, evaluation gap, evidence-sufficiency gap, and future product-route uncertainty.
- Affected gates: authoritative Design IR contract, stage attribution, and evidence required before choosing a multimodal provider or production merge policy.
- Ownership routing: OpenSpec defines behavior and acceptance; GSD records implementation evidence; architecture docs describe the durable sidecar boundary; Agent Fabric may check structural drift but cannot judge fixture semantics.
- Allowed claims: completion of a bounded offline comparison capability for the covered fixtures.
- Forbidden claims: global failure of structure-only understanding, production readiness of multimodal inference, provider superiority, output improvement, mismatch reduction, promotion, or baseline replacement.

## Contracts

- API or CLI contract: export a pure evaluator accepting JSON-compatible truth and observation objects and returning a JSON-compatible report. No online calls, filesystem writes, environment variables, or provider SDKs are allowed in the evaluation function.
- Data contract: all inputs and outputs include schema versions and fixture/provenance identities. Semantic dimensions use stable enums and ordered arrays. Confidence and ambiguity remain explicit. Fixture references use portable workspace-relative paths and optional hashes rather than absolute paths.
- Runtime instruction contract: callers supply already-captured evidence. Missing, invalid, or mismatched fixture evidence fails before scoring. Repeated execution with identical normalized inputs yields stable results.

Proposed data boundaries:

```text
MultimodalVisualTruth
  schemaVersion
  fixtureId
  sectionRole
  visualHierarchy[]
  layoutIntent
  textRoles[]
  actionRoles[]
  primaryAssets[]
  expectedConflicts[]
  confidence
  ambiguities[]
  provenance

StructureDerivedSectionObservation
  schemaVersion
  fixtureId
  corresponding semantic/layout fields
  confidence
  ambiguities[]
  provenance

MultimodalDesignUnderstandingEvaluationReport
  schemaVersion
  fixtureId
  truthSchemaVersion
  observationSchemaVersion
  dimensionResults[]
  summary
  candidateVisualAdditions[]
  unresolvedAmbiguities[]
  claimBoundary
```

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/design-understanding.md`, `docs/architecture/design-ir.md`, `docs/architecture/source-adapters.md`, and `docs/architecture/project-generator.md`.
- Architecture docs requiring updates: document screenshots as optional sidecar understanding evidence, the human-authored truth/evaluation boundary, and the prohibition on implicit Design IR overrides.
- OpenSpec specs requiring updates: add `multimodal-design-understanding-evaluation`; no existing capability requirement is changed.
- Agent registry or required reads requiring updates: none expected; `design-understanding` already requires the relevant architecture docs.
- Evidence, baseline, or artifact policy requiring updates: add scoped test fixtures and evaluation reports only; accepted generated-output baselines remain unchanged.
- Effect drift status: not-applicable because generated output cannot change.
- Accepted drift, if any, with reason and follow-up: additive Design IR-adjacent terminology is accepted in documentation, but actual default Design IR integration is deferred to a separate change.

## Alternatives Considered

- Option: integrate a Vision LLM immediately.
- Trade-off: produces realistic inference sooner but mixes provider selection, prompt behavior, credentials, runtime reliability, and acceptance design into one high-risk change.

- Option: add multimodal fields directly to Design IR.
- Trade-off: makes downstream consumption possible but creates compatibility and generated-output risk before the evidence is proven.

- Option: evaluate all Experiment 03 section families.
- Trade-off: provides broader evidence but greatly expands annotation and scoring scope before the contract is validated.

- Option: use traditional CV/OCR as the first inference implementation.
- Trade-off: remains deterministic but tests a different capability from the intended visual-prior route and adds implementation complexity without resolving the contract gap.

## Risks

- Risk: human truth encodes subjective interpretation as unquestionable fact.
- Mitigation: require confidence, ambiguity, provenance, and explicit unsupported dimensions; keep the result sidecar-only.

- Risk: fixtures overfit Experiment 03 identities.
- Mitigation: prohibit classification logic keyed to experiment id, file key, node id, route name, or fixture id; use the Feature negative control.

- Risk: an aggregate score hides important semantic failures.
- Mitigation: retain per-dimension outcomes and make hard guards independent of the aggregate summary.

- Risk: fixture paths or artifacts become unavailable.
- Mitigation: use portable paths, optional hashes, explicit evidence validation, and clear fixture-evidence errors.

- Risk: later provider integration treats golden truth as prompt content rather than evaluation evidence.
- Mitigation: keep truth fixtures in test/evaluation boundaries and define provider input/output contracts in a separate change.

## Rollout

- Migration: none; the capability is additive and unused by current production paths.
- Compatibility: existing Design IR, semantic classification, source consumption, and generator interfaces remain unchanged.
- Fallback: omit the evaluator entirely and continue structure-only understanding; unsupported or ambiguous multimodal dimensions do not alter current output.
