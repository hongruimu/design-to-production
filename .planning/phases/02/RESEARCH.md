# Phase 02: Multimodal Design Understanding Evaluation Contract - Research

**Researched:** 2026-10-10  
**Domain:** Provider-neutral offline multimodal evaluation contracts for `design-understanding`  
**Confidence:** HIGH — the implementation boundary, current APIs, test framework, and acceptance rules are directly verified from the repository and current command output. [VERIFIED: `.planning/phases/02/CONTEXT.md:11-27`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:51-77`; `packages/design-understanding/src/index.ts:25-71`; `packages/design-understanding/package.json:1-10`; command `npm test --prefix packages/design-understanding`, 2026-10-10]

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-GOV-01:** Applies to generator capability governance: no
- **D-GOV-02:** Source decision change: requirements clarification completed on 2026-10-10 for a model-independent multimodal design-understanding evaluation contract.
- **D-GOV-03:** Decision status: not-applicable
- **D-GOV-04:** Candidate capability: not-applicable; this is an upstream design-understanding contract and evaluation slice.
- **D-GOV-05:** Problem-space category: design understanding / visual hierarchy / semantic section interpretation
- **D-GOV-06:** Open `unclassified` findings: the amount of improvement a future Vision LLM can provide remains unclassified until a provider implementation is evaluated against this contract.
- **D-GOV-07:** Allowed implementation claim: the project has a deterministic offline contract and evaluator for comparing structure-only Hero understanding with human-authored visual truth.
- **D-GOV-08:** Forbidden implementation claim: a Vision LLM is integrated, multimodal inference improves production Design IR, generated output improves, visual mismatch decreases, or the generator is promoted.
- **D-GOV-09:** Promotion evidence required: not-applicable.

[VERIFIED: `.planning/phases/02/CONTEXT.md:35-43`; quoted verbatim]

### the agent's Discretion

No explicit `## the agent's Discretion` section exists in `CONTEXT.md`. Contract-internal naming, module factoring, dimension ordering, and deterministic comparison details remain planner/implementer discretion only where they do not contradict OpenSpec. [VERIFIED: `.planning/phases/02/CONTEXT.md:1-112`]

### Deferred Ideas (OUT OF SCOPE)

No explicit `## Deferred Ideas` section exists in `CONTEXT.md`. OpenSpec explicitly defers online Vision LLM integration, provider selection, prompt design, responsive visual inference, default Design IR merging, generated-output validation, and broad cross-section/cross-experiment evaluation. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:11-27`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:139-151`]

### Phase Boundary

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

[VERIFIED: `.planning/phases/02/CONTEXT.md:11-27`; quoted verbatim]
</user_constraints>

## Summary

The phase should add a **sidecar-only, pure, deterministic evaluation seam** under `packages/design-understanding/src/`, then re-export it additively from `src/index.ts`. The evaluator compares a normalized structure-derived section observation against human-authored visual truth and emits an ordered machine-readable report; it must not modify `DesignIrV0`, `createDesignIrV0`, source acquisition, generator routing, or generated output. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:3-7`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:23-33`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:72-86`]

The existing package already contains the required structure-only semantic source shape: `SemanticSectionFacts` carries `sectionRole`, components, text hierarchy, actions, asset classifications, layout intent, provenance, confidence, ambiguities, and unclassified findings. The new observation normalizer should consume that existing contract rather than creating a second semantic inference path. [VERIFIED: `packages/design-understanding/src/semantic-section-classification.ts:83-96`; `packages/design-understanding/src/semantic-section-classification.ts:190-265`]

The minimum implementation should remain zero-dependency and use the package's current ESM TypeScript plus native Node test stack. The current baseline is green at **47/47 tests**, and the package test command completes in well under one second on this machine. [VERIFIED: `packages/design-understanding/package.json:1-10`; command `npm test --prefix packages/design-understanding`, 2026-10-10]

**Primary recommendation:** Implement one focused `multimodal-evaluation` module with explicit runtime validation, domain-specific stable ordering, and no side effects; add two JSON fixtures and one focused test file; preserve `createDesignIrV0` byte/semantic behavior through a dedicated compatibility sentinel. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:51-67`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:60-65`]

## Project Constraints (from AGENTS.md)

- Confirm the `design-understanding` project boundary before implementation and keep changes inside its write scope unless work is explicitly split. [VERIFIED: `AGENTS.md:20-25`; `AGENTS.md:151-175`]
- Treat all other package roots as protected; do not modify `source-adapters`, `project-generator`, `agent-environment`, `verification-loop`, `deployment-adapters`, or `delivery-runner` from this phase. [VERIFIED: `AGENTS.md:151-168`; `docs/architecture/design-understanding.md:23-26`]
- Preserve the Characterize → Select → Contract → Compile → Prove loop; OpenSpec owns durable facts while GSD owns execution and verification evidence. [VERIFIED: `AGENTS.md:40-49`; `.planning/phases/02/OPEN_SPEC_HANDOFF.md:13-22`]
- Apply issue-analysis governance to architecture/evidence-sufficiency findings before changing claims or gates. [VERIFIED: `AGENTS.md:20-29`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:21-27`]
- Generator work mode is `not-applicable`; Visual Diff Hard Gate is `not-applicable` unless the implementation crosses into output-affecting behavior, at which point execution must stop and split. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:13-19`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md:112-117`]
- Record fresh verification evidence before claiming completion. [VERIFIED: `AGENTS.md:20-29`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:70-85`]

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|---|---|---|---|
| Human-authored visual truth contract | Design-understanding library | Test fixtures | `design-understanding` owns inferred semantic/layout evidence; fixture truth is evaluation evidence, not source acquisition or Design IR authority. [VERIFIED: `docs/architecture/design-understanding.md:28-50`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:31-33`] |
| Structure observation normalization | Design-understanding library | Existing semantic classifier | Existing `SemanticSectionFacts` is the authoritative structure-derived semantic source for role, layout, content, provenance, confidence, and ambiguity. [VERIFIED: `packages/design-understanding/src/semantic-section-classification.ts:83-96`; `packages/design-understanding/src/semantic-section-classification.ts:190-265`] |
| Fixture evidence resolution and hashing | Test harness / caller boundary | Node built-ins | Callers supply already-captured evidence; missing or mismatched evidence must fail before scoring, while the evaluator remains pure. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:62-66`] |
| Dimension comparison and report assembly | Design-understanding library | — | OpenSpec assigns deterministic comparison and sidecar reporting to this package. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:34-52`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:72-86`] |
| Production Design IR generation | Existing `createDesignIrV0` path | Downstream generator | This phase must not change its schema, behavior, or inputs. [VERIFIED: `packages/design-understanding/src/index.ts:420-457`; `packages/design-understanding/src/index.ts:534-549`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:83-86`] |
| Generated-output/browser validation | Out of scope | Verification-loop in a future change | Existing screenshots are read-only evaluation inputs; generated-output visual diff is not part of this phase. [VERIFIED: `docs/architecture/design-understanding.md:44-50`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:60-65`] |

## Standard Stack

### Core

| Technology | Version | Purpose | Why Standard Here |
|---|---:|---|---|
| Node.js | Package requires `">=24.0.0"`; available runtime is `v26.8.2` | Execute TypeScript directly with type stripping and native tests | This is the package's existing runtime contract. [VERIFIED: `packages/design-understanding/package.json:8-10`; command `node --version`, 2026-10-10] |
| TypeScript ESM source | Existing package has `"type": "module"` | Define JSON-compatible contracts and pure functions | All current modules use `.ts` ESM imports/exports. [VERIFIED: `packages/design-understanding/package.json:1-7`; `packages/design-understanding/src/index.ts:1-24`] |
| `node:test` + `node:assert/strict` | Node built-in | Focused contract and regression tests | Every current package test uses the native runner and strict assertions. [VERIFIED: `packages/design-understanding/test/design-ir-v0.test.ts:1-6`; `packages/design-understanding/test/semantic-section-classification.test.ts:1-8`] |
| Native JSON | ECMAScript runtime | Fixture parsing and deterministic report serialization checks | The package already reads JSON fixtures with `JSON.parse`; no schema/runtime package is installed. [VERIFIED: `packages/design-understanding/test/design-ir-v0.test.ts:238-245`; `packages/design-understanding/package.json:1-10`] |

### Supporting

| Technology | Purpose | When to Use |
|---|---|---|
| `node:fs/promises` and `node:path` | Test-only fixture/evidence resolution | Resolve workspace-relative paths before calling the pure evaluator. Existing tests already use both. [VERIFIED: `packages/design-understanding/test/design-ir-v0.test.ts:1-4`; `packages/design-understanding/test/design-ir-v0.test.ts:238-245`] |
| `node:crypto` | Test/caller-side SHA-256 computation | Validate optional fixture hashes; never implement custom hashing. [ASSUMED] |
| Existing `SemanticSectionFacts` | Structure-only normalization input | Reuse current role/layout/text/action/asset/provenance/confidence/ambiguity facts. [VERIFIED: `packages/design-understanding/src/semantic-section-classification.ts:83-96`] |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|---|---|---|
| Native runtime validation | Add a schema package such as Zod | A new dependency is unnecessary for the bounded contract and would require a package legitimacy audit; the package currently has no dependencies. Use small explicit validators scoped to these fixtures. [VERIFIED: `packages/design-understanding/package.json:1-10`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:17-27`] |
| Fixed report construction | Generic canonical-JSON library | Extra dependency and generalized behavior are unnecessary if every output field and array order is explicitly controlled. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:40-42`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] |
| Sidecar evaluator | Add fields directly to `DesignIrV0` | Violates the locked compatibility boundary and risks downstream behavior changes. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:139-146`; `packages/design-understanding/src/index.ts:420-449`] |

**Installation:** No package installation is required or recommended. [VERIFIED: `packages/design-understanding/package.json:1-10`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:62-64`]

## Package Legitimacy Audit

Not applicable: the recommended implementation installs no external packages. [VERIFIED: `packages/design-understanding/package.json:1-10`; Standard Stack recommendation above]

## Architecture Patterns

### System Architecture Diagram

```text
Human-authored JSON truth fixture ──┐
                                    ├─> test/caller evidence resolver
Structure-derived SemanticSectionFacts ─┘       │
                                                 ├─ validate identity/path/hash metadata
                                                 └─ fail before scoring if invalid
                                                              │
                                                              v
                                      normalizeStructureDerivedSectionObservation(...)
                                                              │
                                                              v
                                      evaluateMultimodalDesignUnderstanding(...)
                                                              │
                         fixed dimension order + deterministic comparison rules
                                                              │
                                                              v
                         MultimodalDesignUnderstandingEvaluationReport
                         (sidecar JSON-compatible evidence only)

createDesignIrV0(...) ─────────────────────────────────────────────> unchanged DesignIrV0
```

The separation between the evaluator and `createDesignIrV0` is mandatory, not optional. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:35-47`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:72-86`]

### Recommended Project Structure

The following paths are the resolved Phase 02 implementation layout. OpenSpec fixes the module/test/fixture directories; this planning revision resolves the exact fixture filenames for deterministic traceability.

```text
packages/design-understanding/
├── src/
│   ├── index.ts                                  # additive re-export only
│   └── multimodal-evaluation.ts                  # contracts, validators, normalizer, evaluator
└── test/
    ├── multimodal-evaluation.test.ts             # focused phase acceptance suite
    └── fixtures/
        └── multimodal-design-understanding/
            ├── hero-positive.json
            └── feature-negative-control.json

docs/architecture/
├── design-understanding.md                       # sidecar evidence ownership/boundary
└── design-ir.md                                  # deferred IR integration compatibility rule
```

### Pattern 1: Additive Sidecar Module

**What:** Put all new exported contracts and pure functions in one focused module and add one re-export block to `src/index.ts`. Do not import the new module into the `createDesignIrV0` execution path. [VERIFIED: `packages/design-understanding/src/index.ts:25-71`; `packages/design-understanding/src/index.ts:534-549`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:63-64`]

**Why:** Recent package changes add focused modules and additive barrel exports without altering existing functions. [VERIFIED: `packages/design-understanding/src/index.ts:25-71`; git history commits `372c62b`, `708b4ef`]

### Pattern 2: Normalize Existing Semantic Facts, Do Not Reclassify

**What:** Accept `SemanticSectionFacts` plus fixture identity/evidence metadata and map its existing fields into the comparison observation. Preserve missing values explicitly; never fill them from visual truth. [VERIFIED: `packages/design-understanding/src/semantic-section-classification.ts:83-96`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:24-32`]

**Recommended observation mapping:** [ASSUMED]

| Comparison dimension | Structure source |
|---|---|
| Section role | `semantic.sectionRole` |
| Visual hierarchy | ordered `semantic.textHierarchy` and component facts |
| Layout intent | `semantic.layoutIntent` |
| Text roles | `semantic.textHierarchy` |
| Action roles | `semantic.actionLabels` plus action component kinds |
| Primary assets | `semantic.assetClassifications` |
| Provenance | `semantic.provenance` and fact-level provenance |
| Confidence | `semantic.confidence` and fact-level confidence |
| Ambiguity | `semantic.ambiguities` plus `semantic.unclassified` |

### Pattern 3: Explicit Fact State

**What:** Represent every comparable dimension with an explicit state rather than overloading absence. Recommended states are `supported`, `missing`, `ambiguous`, and `unsupported`; these names are not locked by OpenSpec but directly satisfy the required missing/ambiguous/unsupported behavior. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:30-38`] [ASSUMED]

**Why:** Optional fields alone cannot distinguish “not supplied,” “known missing,” and “unsupported,” which would make deterministic outcome selection fragile. [ASSUMED]

### Pattern 4: Ordered Dimension Table

Use one constant ordered list and one comparison function per dimension. OpenSpec requires stable ordering and the exact outcomes quoted verbatim: `agreement`, `missing-structure-fact`, `incorrect-structure-fact`, `structure-visual-conflict`, `ambiguous`, and `unsupported`. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:34-42`; quoted verbatim]

Recommended fixed dimension order: `section-role`, `visual-hierarchy`, `layout-intent`, `text-roles`, `action-roles`, `primary-asset`, `provenance`, `confidence`, `ambiguity`. These exact keys are not OpenSpec-locked. [ASSUMED]

### Pattern 5: Evidence Resolution Outside the Pure Evaluator

**What:** A test/caller helper reads referenced artifacts and computes optional hashes, then passes a resolved evidence manifest into the evaluator. The evaluator validates that all required evidence entries are resolved, match fixture identity, use portable paths, and carry matching declared hashes before it scores any dimension. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:68-70`]

**Portable path rule:** reject absolute paths and traversal segments; persist workspace-relative POSIX-style paths in fixtures. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] [ASSUMED]

### Pattern 6: Compatibility Sentinel

Capture the output of `createDesignIrV0` for a stable input, run multimodal normalization/evaluation, then call `createDesignIrV0` again and assert strict deep equality plus absence of multimodal fields. The current output is exactly the object fields `schemaVersion`, `sourceArtifact`, `page`, `sections`, `tokens`, and `coverage`; the evaluator must not extend that object. [VERIFIED: `packages/design-understanding/src/index.ts:420-449`; `packages/design-understanding/src/index.ts:534-549`; values quoted verbatim]

### Comparison Rule Matrix

The following rules are recommended where OpenSpec leaves the exact distinction to the contract. [ASSUMED]

| Truth fact | Structure fact | Outcome | Additional report action |
|---|---|---|---|
| Unsupported | Any | `unsupported` | Preserve reason; do not score as failure. |
| Ambiguous | Any, or any ambiguity affecting dimension | `ambiguous` | Add to `unresolvedAmbiguities`. |
| Supported | Missing | `missing-structure-fact` | Add to `candidateVisualAdditions`. |
| Supported | Same normalized value | `agreement` | No candidate addition. |
| Supported | Different supported value and truth explicitly declares expected conflict | `structure-visual-conflict` | Preserve both provenances and conflict reason. |
| Supported | Different supported value without declared expected conflict | `incorrect-structure-fact` | Preserve expected/observed values and reason. |

### Anti-Patterns to Avoid

- **Fixture-key classifier:** Never branch on experiment id, file key, node id, route, or fixture id to decide `hero`; identity is evidence lookup only. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:29-35`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:153-160`]
- **Truth leakage:** Never copy visual truth into a missing structure observation during normalization. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:24-32`]
- **Opaque total score:** Do not make acceptance depend on one aggregate ratio; preserve every dimension result and hard guard. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:49-58`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:161-162`]
- **Side effects in evaluation:** No network, environment variables, provider SDKs, prompt logic, filesystem writes, or source acquisition. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:62-64`]
- **Default IR extension:** Do not add optional multimodal fields to `DesignIrV0` in this phase; even optional additions blur the sidecar boundary. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:23-27`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:83-86`]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---|---|---|---|
| Vision inference | Provider client, prompt runner, retry logic, credential loading | Human-authored truth fixtures only | Provider integration is explicitly deferred and forbidden in this phase. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:11-27`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:13-19`] |
| Screenshot interpretation | OCR/CV parser or image classifier | Existing screenshot identity plus human-authored truth | The phase evaluates a contract; it does not implement visual inference. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:139-151`] |
| New semantic model | Parallel Hero classifier | Existing `SemanticSectionFacts` normalization | A duplicate inference path would violate ownership and compatibility. [VERIFIED: `docs/architecture/design-understanding.md:28-63`; `packages/design-understanding/src/semantic-section-classification.ts:83-96`] |
| Generic canonical JSON | Recursive arbitrary-object canonicalizer | Explicit report construction, fixed fields, sorted domain arrays, then `JSON.stringify` | The report contract is bounded; controlling domain order is simpler and safer. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:40-42`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] |
| Cryptography | Custom SHA-256 | `node:crypto` in evidence resolver/tests | Hash verification must use a standard implementation. [ASSUMED] |
| Generated-output proof | Browser screenshots or visual diff in this phase | Focused evaluator tests and protected-path checks | Visual Diff Hard Gate is explicitly not applicable while output cannot change. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md:112-117`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:60-65`] |

**Key insight:** The hard problem is not model integration; it is preventing evidence leakage, unstable ordering, and accidental authority transfer from sidecar truth into production Design IR. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md:3-20`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:153-168`]

## Common Pitfalls

### Pitfall 1: “Semantically identical” inputs produce different array order

**What goes wrong:** Report bytes differ because input actions/assets/ambiguities arrive in different order. [ASSUMED]

**How to avoid:** Normalize strings, deduplicate, and sort every semantically unordered collection by explicit stable keys before comparison and report assembly. Preserve order only where order is itself meaningful, such as visual/text hierarchy. [ASSUMED]

**Warning sign:** `assert.deepEqual` passes after sorting in a test but `JSON.stringify(first) !== JSON.stringify(second)` for reordered inputs. [ASSUMED]

### Pitfall 2: Evidence validation occurs after partial scoring

**What goes wrong:** A report is emitted even though screenshot/source identity or hash is unresolved. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:68-70`]

**How to avoid:** Validate the complete evidence manifest first and throw one explicit fixture-evidence error before constructing any dimension result. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] [ASSUMED]

### Pitfall 3: Negative control tests only the fixture label

**What goes wrong:** The test proves the Feature fixture says “not hero” but does not prove the evaluator avoids unconditional Hero behavior. [ASSUMED]

**How to avoid:** Evaluate the actual structure observation and assert the `section-role` dimension does not report Hero agreement; include a mutation test or deliberately wrong always-Hero observation that must fail. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:63-66`] [ASSUMED]

### Pitfall 4: Arbitrary provenance records leak input key order

**What goes wrong:** The evaluator passes through `Record<string, unknown>` objects and loses byte stability. [ASSUMED]

**How to avoid:** Define narrow JSON-compatible provenance interfaces and reconstruct output fields in fixed order; do not spread unvalidated fixture objects into reports. [VERIFIED: `docs/architecture/design-understanding.md:52-63`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] [ASSUMED]

### Pitfall 5: Compatibility test checks types but not runtime shape

**What goes wrong:** `DesignIrV0` compiles while runtime output gains a multimodal property or evaluation mutates shared input arrays. [ASSUMED]

**How to avoid:** Deep-freeze inputs, compare pre/post `createDesignIrV0` outputs, and assert exact top-level keys. [VERIFIED: `packages/design-understanding/src/index.ts:420-449`; `packages/design-understanding/src/index.ts:534-549`] [ASSUMED]

### Pitfall 6: Human truth is treated as unquestionable ground truth

**What goes wrong:** Subjective visual interpretation is converted into hard production authority. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:153-156`]

**How to avoid:** Require confidence, ambiguity, provenance, unsupported states, and explicit expected conflicts; keep all results sidecar-only. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:153-156`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:72-86`]

### Pitfall 7: Absolute fixture paths pass locally and fail elsewhere

**What goes wrong:** Fixtures depend on one checkout location. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`]

**How to avoid:** Store only workspace-relative paths and optional hashes; tests resolve from the repository root. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`]

## Code Examples

The names `StructureDerivedSectionObservation`, `evaluateMultimodalDesignUnderstanding`, and `MultimodalDesignUnderstandingEvaluationReport` are directly specified by the design. Phase 02 resolves the diagram/data-boundary naming difference by exporting only `HumanAuthoredVisualTruth`, which makes the truth authority explicit while remaining provider-neutral. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:35-47`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:92-127`; Resolved Questions above]

### Stable Outcome Contract

```typescript
// Source values: OpenSpec deterministic dimension comparison requirement.
export const multimodalDimensionOutcomes = [
  'agreement',
  'missing-structure-fact',
  'incorrect-structure-fact',
  'structure-visual-conflict',
  'ambiguous',
  'unsupported',
] as const;

export type MultimodalDimensionOutcome = typeof multimodalDimensionOutcomes[number];
```

The six literal values above are quoted verbatim from the capability spec. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:34-38`]

### Recommended Pure API Skeleton

The exact field names below are recommended implementation details, not locked OpenSpec values. [ASSUMED]

```typescript
export interface EvaluateMultimodalDesignUnderstandingInput {
  truth: HumanAuthoredVisualTruth;
  observation: StructureDerivedSectionObservation;
  evidence: ResolvedMultimodalFixtureEvidence;
}

export function evaluateMultimodalDesignUnderstanding(
  input: EvaluateMultimodalDesignUnderstandingInput
): MultimodalDesignUnderstandingEvaluationReport {
  validateResolvedFixtureEvidence(input);
  const dimensions = compareDimensionsInStableOrder(input.truth, input.observation);
  return buildEvaluationReport(input, dimensions);
}
```

### Recommended Determinism Test

```typescript
const first = evaluateMultimodalDesignUnderstanding(input);
const second = evaluateMultimodalDesignUnderstanding(reorderedSemanticClone(input));

assert.deepEqual(second, first);
assert.equal(
  serializeMultimodalDesignUnderstandingReport(second),
  serializeMultimodalDesignUnderstandingReport(first),
);
```

The test goal is required; the helper name is discretionary. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:40-42`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:72-74`] [ASSUMED]

### Recommended Additive Export

```typescript
export {
  evaluateMultimodalDesignUnderstanding,
  normalizeStructureDerivedSectionObservation,
  serializeMultimodalDesignUnderstandingReport,
  type HumanAuthoredVisualTruth,
  type StructureDerivedSectionObservation,
  type MultimodalDesignUnderstandingEvaluationReport,
} from './multimodal-evaluation.ts';
```

This follows the existing barrel-export pattern at the top of `src/index.ts`; the exact export list depends on final contract naming. [VERIFIED: `packages/design-understanding/src/index.ts:25-71`] [ASSUMED]

## State of the Art

| Existing Approach | Phase 02 Approach | Impact |
|---|---|---|
| Structure/provider-depth facts feed semantic classification and Design IR. [VERIFIED: `packages/design-understanding/src/index.ts:551-599`; `packages/design-understanding/src/semantic-section-classification.ts:190-265`] | Normalize those facts into a separate comparison observation. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:24-32`] | Reuses current authority without changing production IR. |
| Screenshots currently support degraded `visual-region-fallback` evidence. The exact literals are `"source-backed-page-crop"`, `"empty-section" | "sparse-section" | "source-semantics-missing"`, and `"degraded-visual-fallback"`. [VERIFIED: `packages/design-understanding/src/visual-region-fallback.ts:8-25`; quoted verbatim] | Screenshots become read-only references for human-authored visual truth fixtures. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md:15-20`] | Separates raster fallback from evaluation truth. |
| No model-independent visual comparison report exists. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md:3-7`] | Ordered per-dimension sidecar report with bounded claims. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:72-95`] | Enables later provider evaluation without selecting a provider now. |

**Deprecated/outdated for this phase:** Direct provider integration, direct Design IR merging, broad Experiment 03 evaluation, and traditional CV/OCR are explicitly rejected alternatives. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:139-151`]

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|---|---|---|
| A1 | Use one file, `src/multimodal-evaluation.ts`, for contracts, validation, normalization, and comparison in the minimum slice. | Architecture Patterns | Low; it can split later if the module becomes difficult to review. |
| A2 | Use dimension keys `section-role`, `visual-hierarchy`, `layout-intent`, `text-roles`, `action-roles`, `primary-asset`, `provenance`, `confidence`, `ambiguity`. | Pattern 4 | Medium; fixture/report snapshots will lock these names. |
| A3 | Use explicit fact states `supported`, `missing`, `ambiguous`, `unsupported`. | Pattern 3 | Medium; state names become part of the JSON contract. |
| A4 | Use fixture filenames `hero-positive.json` and `feature-negative-control.json` under `test/fixtures/multimodal-design-understanding/`, with stable fixture ids independent from filenames. | Project Structure | Low; paths now match the executable plan and remain portable. |
| A5 | Use `HumanAuthoredVisualTruth` as the canonical exported truth type and include explicit human-authored provenance metadata. | Code Examples | Low after resolution; the name makes authority and origin explicit without naming a model provider. |
| A6 | Export `serializeMultimodalDesignUnderstandingReport` as a narrow schema-v0 report serializer; it guarantees stable bytes only for validated evaluator reports and is not a generic canonical JSON utility. | Determinism | Low after resolution; verification and future sidecar writers share one explicit byte contract. |
| A7 | Use a test/caller-side `node:crypto` SHA-256 resolver and keep filesystem access out of the evaluator. | Standard Stack | Low; aligns with the pure-function boundary. |

## Resolved Questions

1. **Fixture identities — resolved.**
   - Hero positive screenshot: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14791-1722.png`, SHA-256 `27829e4ba85fc7a5d14058a567d8869d8aebe035f9ddc1cca6173bb07dc5c269`.
   - Hero structure artifact: `examples/experiment-03-synkra/artifacts/design-ir/pages/landing-desktop.json`, SHA-256 `0ff5b86e59ee73bb859e140f10f456b71c1de8a0f4806b731eae1273702b3d52`, section `14829:2998`, crop `{x:0,y:148,width:1280,height:674}`, fixture id `experiment-03-landing-desktop-hero`.
   - Feature negative-control screenshot: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14913-1566.png`, SHA-256 `221d6ecb48e1523ba9c57af2704aba2f36bd8c6ff9e6c5c8fc9b1b33d3639e4f`.
   - Feature structure artifact: `examples/experiment-03-synkra/artifacts/design-ir/pages/features-desktop.json`, SHA-256 `96feb1fb8e6bdf200eaaa55c1667c414678528f9edd962bb42ef401c008ca03c`, section `15256:14478`, crop `{x:0,y:1422,width:1280,height:1545}`, fixture id `experiment-03-features-desktop-feature-grid`.
   - Rationale: these existing desktop artifacts have explicit section bounds and current structure-only semantic records. They provide one Hero positive and one visually rich Feature control without creating or mutating source evidence. Availability and hash equality remain blocking before fixture authoring. [VERIFIED: local artifact inspection and SHA-256 commands, 2026-10-10]

2. **Canonical truth type — resolved as `HumanAuthoredVisualTruth`.**
   - Rationale: the phase compares current structure interpretation with deliberately human-authored screenshot truth. Naming the authority source prevents the contract from implying provider/model output while remaining provider-neutral. The JSON contract also records `authoringMethod: "human-authored"`, provenance, confidence, and ambiguity. `MultimodalVisualTruth` is not exported as a second canonical name in this phase. [VERIFIED: OpenSpec design diagram and bounded human-authored fixture scope]

3. **Serializer visibility and contract — resolved as public and narrow.**
   - Export `serializeMultimodalDesignUnderstandingReport(report)` from the package barrel. It accepts only a validated `MultimodalDesignUnderstandingEvaluationReport`, reconstructs or validates schema-v0 field and domain-array order, and returns stable `JSON.stringify` bytes for semantically identical valid reports. It is not a recursive canonicalizer and makes no stability promise for arbitrary JSON or future schema versions. Rationale: deterministic report identity and future sidecar artifact writers must share one package contract rather than test-local serialization logic. [VERIFIED: deterministic report and additive-export requirements]

4. **Conflict semantics — resolved through explicit truth metadata.**
   - `structure-visual-conflict` is emitted only when the human-authored truth dimension explicitly declares `comparisonMode: "conflict-expected"` and a supported structure value is incompatible; both provenances and the declared conflict reason are preserved.
   - `incorrect-structure-fact` is emitted for ordinary supported exact/set disagreement without that declaration.
   - Rationale: explicit truth metadata makes the distinction deterministic, prevents confidence-based guessing, and preserves the OpenSpec requirement that both outcomes remain distinct. [VERIFIED: required outcome literals and delegated contract rules]

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|---|---|---:|---|---|
| Node.js | Package tests and type stripping | ✓ | `v26.8.2` | Package minimum is `>=24.0.0`. [VERIFIED: `packages/design-understanding/package.json:8-10`; command `node --version`, 2026-10-10] |
| npm | Package regression command | ✓ | `11.19.1` | Run Node test command directly. [VERIFIED: command `npm --version`, 2026-10-10] |
| OpenSpec CLI | Strict change validation | ✓ | `1.14.1` | None needed. [VERIFIED: command `openspec --version`, 2026-10-10] |
| Agent Fabric CLI | Doctor/runtime generation verification | ✓ project-local | `node_modules/.bin/agent-fabric` exists; global `agent-fabric` is not on `PATH` | Use `node_modules/.bin/agent-fabric ...` from repository root. [VERIFIED: local executable probe, 2026-10-10; root `package.json:33-35`] |
| Git | Diff/protected-path checks | ✓ | `2.50.1` | — [VERIFIED: command `git --version`, 2026-10-10] |

**Missing dependencies with no fallback:** None. [VERIFIED: environment probes, 2026-10-10]

**Missing dependencies with fallback:** Global `agent-fabric` command is missing, but the project-local executable is present. [VERIFIED: environment probes, 2026-10-10]

## Validation Architecture

`.planning/config.json` is absent, so Nyquist validation is treated as enabled. [VERIFIED: filesystem probe, 2026-10-10; GSD default rule]

### Test Framework

| Property | Value |
|---|---|
| Framework | Node native test runner under Node `v26.8.2` [VERIFIED: `packages/design-understanding/package.json:5-9`; command `node --version`, 2026-10-10] |
| Config file | None; package script is `"test": "node --test --experimental-strip-types test/*.test.ts"`. [VERIFIED: `packages/design-understanding/package.json:5-7`; quoted verbatim] |
| Focused run | `node --test --experimental-strip-types packages/design-understanding/test/multimodal-evaluation.test.ts` [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:70-74`] |
| Full suite | `npm test --prefix packages/design-understanding` [VERIFIED: `packages/design-understanding/README.md:35-39`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:70-74`] |
| Current baseline | 47 tests passing, 0 failing. [VERIFIED: command `npm test --prefix packages/design-understanding`, 2026-10-10] |

### Phase Requirements → Test Map

| Requirement | Behavior | Test Type | Automated Command | File Exists? |
|---|---|---|---|---|
| Provider-neutral JSON contracts | Fixtures parse and runtime validation rejects provider-specific/invalid fields | Unit | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:51-66`] |
| Structure normalization | Existing semantic facts map without truth synthesis; missing facts stay missing | Unit | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:24-32`] |
| Deterministic comparison | Reordered equivalent inputs yield deep-equal and byte-equal reports | Unit | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:34-42`] |
| Hero positive fixture | Report covers role, hierarchy, layout, text/action, primary asset, provenance, confidence, ambiguity | Fixture integration | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:54-61`] |
| Feature negative control | Always-Hero behavior cannot pass | Fixture integration | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:63-66`] |
| Evidence validation | Missing/mismatched path, identity, or hash fails before scoring | Unit/integration | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:68-70`] |
| Conflict reporting | Incorrect facts and declared conflicts remain distinct | Unit | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:49-52`] |
| Sidecar report | Required metadata, counts, additions, ambiguities, and claim boundary are present | Unit | Focused run | ❌ Wave 0 [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:72-81`] |
| `createDesignIrV0` compatibility | Existing output is identical and gains no multimodal override | Regression | Focused run + full suite | Existing baseline exists; new explicit sentinel required. [VERIFIED: `packages/design-understanding/test/design-ir-v0.test.ts:24-102`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:83-86`] |

### Sampling Rate

- **Per task commit:** Run the focused test once it exists; before Wave 0 completion run the nearest existing semantic test: `node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts`. [VERIFIED: command run successfully, 2026-10-10]
- **Per wave merge:** Run `npm test --prefix packages/design-understanding`. [VERIFIED: `packages/design-understanding/package.json:5-7`]
- **Phase gate:** Focused test, full package suite, strict OpenSpec validation, deterministic repeat evidence, `git diff --check`, protected-path guard, project-local Agent Fabric doctor/generation checks, and handoff readiness/completion checks. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:70-85`; `.planning/phases/02/OPEN_SPEC_HANDOFF.md:39-53`]

### Wave 0 Gaps

- [ ] `packages/design-understanding/test/multimodal-evaluation.test.ts` — focused acceptance tests. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:62-66`]
- [ ] `packages/design-understanding/test/fixtures/multimodal-design-understanding/` — Hero positive and Feature negative-control JSON fixtures. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:65-66`]
- [ ] Test-only evidence resolver/hash helper, either local to the test file or a fixture helper under `test/`. [ASSUMED]
- [ ] No framework installation or config file is required. [VERIFIED: `packages/design-understanding/package.json:1-10`]

## Security Domain

Security enforcement defaults to enabled because `.planning/config.json` is absent. [VERIFIED: filesystem probe, 2026-10-10; GSD default rule]

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---|---:|---|
| V2 Authentication | No | No user or service authentication is introduced. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] |
| V3 Session Management | No | No sessions or cookies. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] |
| V4 Access Control | No | No privileged operation or remote resource access. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:86-90`] |
| V5 Input Validation | Yes | Explicit runtime validation of JSON fixture schemas, enums, identity consistency, path portability, optional hashes, and provider-neutral field restrictions. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:51-58`] |
| V6 Cryptography | Limited | If hashes are checked, use standard SHA-256 via `node:crypto`; do not hand-roll cryptography. [ASSUMED] |

### Known Threat Patterns for This Stack

| Pattern | STRIDE | Standard Mitigation |
|---|---|---|
| Workspace path traversal in fixture references | Tampering / Information Disclosure | Reject absolute paths, `..` traversal, and paths outside the workspace root before file resolution. [ASSUMED] |
| Hash/identity mismatch ignored | Tampering | Resolve and validate all evidence before scoring; fail closed with an explicit fixture-evidence error. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:68-70`] |
| Provider-specific payload smuggled into “neutral” fixtures | Spoofing / Tampering | Allow-list contract fields and reject unknown provider/prompt/model/credential fields in focused tests. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:53-63`] |
| Prototype/key-order leakage from arbitrary parsed objects | Tampering / Reliability | Construct narrow typed outputs explicitly; do not spread untrusted fixture objects into reports. [ASSUMED] |
| Accidental environment/network coupling | Information Disclosure / Reliability | No `process.env`, `fetch`, provider SDKs, or network calls in the evaluator; add source-text guards if needed. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:62-64`] |
| Fixture identity used as classifier | Spoofing | Keep identity only in lookup/provenance; prove generic behavior with the Feature negative control. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:29-35`] |

## Plan Recommendations

1. **Characterize and lock evidence first.** Select exact Hero and Feature screenshot/structure references, record workspace-relative paths, IDs, and hashes, and document current structure-only semantic facts before writing fixtures. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:37-42`]
2. **Create Wave 0 tests and fixtures.** Add failing tests for schema validation, positive/negative fixtures, deterministic ordering, missing/mismatched evidence, provider-specific rejection, conflicts, and unchanged `createDesignIrV0`. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:60-66`]
3. **Implement the pure module.** Define contracts, narrow validators, semantic normalizer, fixed dimension table, comparator, summary, candidate additions, unresolved ambiguities, and claim boundary in one focused module. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:51-64`]
4. **Add only a barrel export.** Re-export from `src/index.ts`; do not thread evaluation through `createDesignIrFromFigmaNodeTree` or `createDesignIrV0`. [VERIFIED: `packages/design-understanding/src/index.ts:25-71`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:63-64`]
5. **Update architecture docs after contract shape is proven.** Document screenshots as sidecar evidence, human-authored truth ownership, explicit ambiguity/provenance, and deferred production IR integration. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:129-137`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:67-68`]
6. **Prove bounded claims.** Capture focused/full test output, deterministic report identity, unchanged IR evidence, strict OpenSpec validation, protected-path diff, and local Agent Fabric checks; state Visual Diff Hard Gate `not-applicable`. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:70-85`]

Recommended task decomposition is three executable plans/waves: **(1) evidence + failing tests, (2) contract/evaluator + exports, (3) docs + full verification**. This ordering preserves the project's Characterize → Select → Contract → Compile → Prove loop and keeps the riskiest unknown—the actual fixture evidence identity—before public contract lock-in. [VERIFIED: `AGENTS.md:40-49`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:37-85`] [ASSUMED]

## Sources

### Primary (HIGH confidence)

- `.planning/phases/02/CONTEXT.md` — locked project, write/protected scope, decision, and claim boundaries. [VERIFIED: `.planning/phases/02/CONTEXT.md:11-43`]
- `.planning/phases/02/OPEN_SPEC_HANDOFF.md` — planning/verification ownership and handoff gates. [VERIFIED: `.planning/phases/02/OPEN_SPEC_HANDOFF.md:13-53`]
- `.planning/phases/02/ISSUE_ANALYSIS.md` — canonical phase identity and non-blocking roadmap drift. [VERIFIED: `.planning/phases/02/ISSUE_ANALYSIS.md:30-47`]
- `proposal.md`, `design.md`, and `tasks.md` for this OpenSpec change — selected slice, exact implementation tasks, verification requirements, and risks. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/proposal.md:93-124`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:23-90`; `openspec/changes/add-multimodal-design-understanding-evaluation-contract/tasks.md:37-85`]
- `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md` — normative behavior and exact outcome literals. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/specs/multimodal-design-understanding-evaluation/spec.md:1-95`]
- `docs/architecture/design-understanding.md` and `docs/architecture/design-ir.md` — ownership, ambiguity, provenance, compatibility, and protected boundaries. [VERIFIED: `docs/architecture/design-understanding.md:9-63`; `docs/architecture/design-ir.md:80-134`]
- `packages/design-understanding/src/**` — existing APIs, semantic contracts, additive export pattern, and current Design IR behavior. [VERIFIED: `packages/design-understanding/src/index.ts:25-71`; `packages/design-understanding/src/index.ts:420-549`; `packages/design-understanding/src/semantic-section-classification.ts:83-96`]
- `packages/design-understanding/test/**` — native test conventions, fixture style, strict assertions, and existing compatibility coverage. [VERIFIED: `packages/design-understanding/test/design-ir-v0.test.ts:1-24`; `packages/design-understanding/test/semantic-section-classification.test.ts:1-10`]
- Current local commands on 2026-10-10 — environment versions and 47/47 package baseline. [VERIFIED: command `npm test --prefix packages/design-understanding`, 2026-10-10]

### Secondary (MEDIUM confidence)

None; no external documentation was needed for this codebase-constrained phase. [VERIFIED: research plan returned no fetch items, 2026-10-10]

### Tertiary (LOW confidence)

- Assumed public naming, exact dimension keys, fact-state names, fixture filenames, and byte-stability implementation strategy are isolated in the Assumptions Log. [ASSUMED]

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — directly verified from package metadata, imports, and successful commands. [VERIFIED: `packages/design-understanding/package.json:1-10`; command output, 2026-10-10]
- Architecture: HIGH — locked by OpenSpec, architecture docs, and the resolved canonical truth/serializer decisions above. [VERIFIED: OpenSpec design/spec/tasks, architecture docs, and Resolved Questions]
- File boundaries: HIGH — directories, module/test shape, and exact fixture filenames are resolved and synchronized with the executable plans. [VERIFIED: OpenSpec design/tasks and Resolved Questions]
- Comparison rules: HIGH — required outcomes and ordering come from OpenSpec; the conflict/incorrect distinction is resolved through explicit `comparisonMode: "conflict-expected"`. [VERIFIED: OpenSpec spec and Resolved Questions]
- Pitfalls: HIGH where directly captured by OpenSpec risks; MEDIUM for implementation-specific ordering/path validation details. [VERIFIED: `openspec/changes/add-multimodal-design-understanding-evaluation-contract/design.md:153-168`] [ASSUMED]

**Research date:** 2026-10-10  
**Valid until:** 2026-11-09, assuming OpenSpec facts and package APIs do not change. [ASSUMED]
