# AI-SPEC — Phase 04: Visual Model Evaluation Against Multimodal Contract

> AI design contract generated for GSD planning. It locks the framework boundary, provider-selection checkpoint, implementation discipline, and evaluation strategy before execution.

## 1. System Classification

**System Type:** Structured visual extraction and offline evaluation experiment

**Description:**
The phase sends one governed design screenshot plus target-region metadata to exactly one selected visual model, converts the response into a provider-neutral observation, and compares it with human-authored visual truth. Good behavior means traceable evidence, valid structured output, correct Hero/non-Hero discrimination, deterministic replay, and zero authority transfer into default Design IR.

**Critical Failure Modes:**
1. Prompt or schema leaks the expected truth and makes the benchmark circular.
2. Provider/model metadata becomes semantic authority or model output mutates default Design IR.
3. Secrets, raw credentials, or sensitive headers are persisted in manifests or fixtures.
4. Replay output differs from the corresponding recorded live response without an explicit schema/version change.
5. The Feature negative control is overclassified as Hero or unsupported claims are counted as agreement.
6. Screenshot text or provider response content performs prompt injection by being interpreted as a path, command, tool/web/code instruction, evidence authority, or claim directive instead of untrusted data.

## 1b. Domain Context

**Industry Vertical:** Developer tooling / design-to-code automation

**User Population:** Engineers evaluating whether screenshot-derived semantics justify a later multimodal Design IR integration.

**Stakes Level:** Medium

**Output Consequence:** Results influence architecture direction and future integration work, but this phase cannot affect generated sites or production delivery.

### What Domain Experts Evaluate Against

| Dimension | Good | Bad | Stakes | Source |
|---|---|---|---|---|
| Section role | Distinguishes Hero from Feature using visual evidence | Labels every visually prominent section as Hero | High | Governed Hero and Feature truth fixtures |
| Visual hierarchy | Recovers ordered roles without inventing hidden content | Copies OCR text without hierarchy or invents semantic layers | High | Human-authored truth |
| Layout intent | Identifies split/grid direction and alignment | Reports generic stack despite dominant spatial evidence | High | Screenshot target region |
| Action and asset roles | Separates primary/secondary actions and primary/supporting assets | Promotes every label or image to primary | Medium | Fixture truth and ambiguity |
| Provenance and uncertainty | Marks unsupported, ambiguous, and confidence-limited claims | Presents guesses as source-backed facts | Critical | Provider-neutral contract |

### Known Failure Modes in This Domain

- Truth leakage through prompt examples or expected labels.
- OCR-heavy responses that miss composition and hierarchy.
- Hero bias caused by evaluating only a positive example.
- Provider JSON that is syntactically valid but semantically coupled to provider fields.
- Full-page context causing the model to classify the wrong target region.
- Model alias drift causing replay/live comparisons to mix different model revisions.
- Prompt injection embedded in screenshot text or provider response strings attempting to trigger paths, commands, tools, web/code execution, authority transfer, or claim changes.

### Regulatory / Compliance Context

No regulated personal data is expected. Secret-handling, provider data retention, and repository credential hygiene still apply.

### Domain Expert Roles for Evaluation

| Role | Responsibility |
|---|---|
| Design-system reviewer | Confirms truth labels, hierarchy, layout, and ambiguity |
| Design-to-code engineer | Validates contract, provenance, replay, and downstream claim boundaries |
| Repository maintainer | Approves provider credential use and artifact retention |

## 2. Framework Decision

**Selected Framework:** None — direct TypeScript adapter contract with Node.js 24 built-ins

**Version:** Node.js `>=24.0.0`, repository-native TypeScript execution

**Rationale:**
The experiment is one structured extraction call, not an agent, RAG system, or workflow graph. A framework would add abstractions, transitive dependencies, and hidden retry/state behavior that weaken evidence identity. The package already uses dependency-free TypeScript, `node:test`, `node:crypto`, and stable serializers. Provider-specific transport is isolated behind one injected adapter; provider selection is a Plan 01 checkpoint because no supported API credential is currently present.

**Alternatives Considered:**

| Framework | Ruled Out Because |
|---|---|
| LangChain / LangGraph | Adds orchestration and state abstractions not needed for one bounded extraction call |
| Provider SDK as semantic API | Couples core contracts to one vendor and can hide transport/retry behavior |
| Promptfoo as primary runtime | Useful later for broad prompt matrices, but excessive for two governed fixtures and one selected configuration |
| Arize Phoenix / Langfuse | Production tracing is out of scope; immutable repository evidence is the required trace surface |

**Vendor Lock-In Accepted:** Partial — exactly one transport adapter is selected for the experiment, while semantic contracts and replay remain provider-neutral.

## 3. Framework Quick Reference

### Installation

```bash
# No framework dependency is added by default.
# A provider SDK may be added only if Plan 01 proves native fetch cannot satisfy
# image input, structured output, response identity, and usage metadata requirements.
```

### Core Imports

```ts
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
```

### Entry Point Pattern

```ts
export interface VisualModelAdapter {
  readonly providerId: string;
  execute(input: VisualModelAdapterInput): Promise<VisualModelAdapterResponse>;
}

const result = await runVisualModelExperiment({
  manifest,
  image,
  adapter,
});
```

### Key Abstractions

| Concept | What It Is | When You Use It |
|---|---|---|
| Run manifest | Immutable non-secret identity for provider/model/prompt/fixture/schema | Before live or replay execution |
| Adapter | Provider-specific request and response translation | Only at the network boundary |
| Observation | Provider-neutral semantic result | Before comparison with truth |
| Recorded response reference | Hash-addressed raw provider evidence | For replay and audit |
| Benchmark report | Deterministic truth comparison plus run provenance | For phase acceptance evidence |

### Common Pitfalls

1. Do not pass human truth or expected section role in the model prompt.
2. Do not use provider aliases without recording the exact configured model identifier and response metadata.
3. Do not automatically retry: one requested run must map to one auditable response; retries require distinct run ids.
4. Do not serialize API keys, authorization headers, or complete request headers.
5. Do not compare raw provider JSON directly with truth; validate and normalize first.

### Recommended Project Structure

```text
packages/design-understanding/
├── src/visual-model-evaluation.ts
├── src/selected-visual-model-adapter.ts
├── scripts/run-visual-model-experiment.ts
└── test/
    ├── visual-model-evaluation.test.ts
    └── fixtures/visual-model-evaluation/
```

## 4. Implementation Guidance

**Model Configuration:**
The exact provider, model id, prompt version, image detail/resolution option, output schema, and token/output limit are selected and recorded in `MODEL_SELECTION.md` before adapter implementation. Temperature or equivalent randomness is set to the provider's lowest deterministic setting when supported. No model alias is accepted without recording the resolved response model id.

**Core Pattern:**
Validate manifest → resolve exact image bytes and target-region metadata → execute one adapter call → hash and persist raw response → validate provider-neutral observation → compare with truth → serialize benchmark report. Replay starts from raw-response identity and runs the same normalization/comparison path without network access.

**Tool Use:**
Use provider-native image input and structured-output capabilities through the selected adapter. Do not enable tools, web search, file search, code execution, or multi-turn conversation.

**State Management:**
All state is immutable file evidence: manifest, raw response, normalized observation, and benchmark report. No remote conversation/session state is relied upon.

**Context Window Strategy:**
Send only one screenshot, target-region coordinates, provider-neutral extraction instructions, and the JSON schema. Do not include source-derived structure observations or truth labels in the model request.

## 4b. AI Systems Best Practices

### Structured Outputs with TypeScript Validation

Python/Pydantic is intentionally not used in this TypeScript package. The equivalent contract is a closed TypeScript schema plus strict runtime validation:

```ts
export interface VisualModelObservationV0 {
  schemaVersion: 'design-understanding.visual-model-observation.v0';
  fixtureId: string;
  dimensions: VisualModelDimensionObservation[];
  ambiguities: string[];
  unsupportedClaims: string[];
}

export function validateVisualModelObservationV0(value: unknown): VisualModelObservationV0 {
  // Reject unknown dimensions, provider-coupled semantic fields, and invalid states.
  return validatedObservation;
}
```

Validation failure is a terminal experiment result. The runner does not ask the model to repair output implicitly because that would create an unrecorded second inference.

### Async-First Design

The adapter is asynchronous; validation, hashing, comparison, and serialization remain deterministic synchronous or awaited file operations. Streaming is disabled because partial output is not benchmark evidence.

### Prompt Engineering Discipline

Use a versioned system instruction describing visual extraction and a user payload containing only image/target-region metadata. Keep truth, expected role, structure observation, and evaluation outcomes out of the prompt. Persist prompt version and hash, not secrets.

All screenshot text and every provider response field are untrusted data. Instruction-like content inside either source MUST NOT be interpreted as a filesystem path, shell command, tool/web/code request, authority grant, or instruction to modify evidence or allowed/forbidden claims. The adapter has no tool surface, the normalizer accepts only the closed observation schema, and adversarial fixtures must prove embedded instructions remain inert strings.

### Context Window Management

One image per request avoids compaction and cross-fixture contamination. Hero and Feature runs use separate manifests and response artifacts.

### Cost and Latency Budget

Exactly one requested live call per fixture in the minimum slice. No hidden retries. Record wall-clock latency and provider usage metadata when exposed. Any repeatability run is separately authorized and identified.

### External API Coverage Matrix

| Surface | Decision |
|---|---|
| Image input | Required |
| JSON-schema structured output | Required |
| Exact model identity | Required |
| Usage metadata | Capture when available |
| Raw response persistence | Required |
| Streaming | Out of scope |
| Tool calling / web / code execution | Prohibited |
| Multi-turn sessions | Out of scope |
| Automatic retries | Prohibited in minimum slice |
| Batch API | Out of scope |

## 5. Evaluation Strategy

### Dimensions

| Dimension | Rubric | Measurement Approach | Priority |
|---|---|---|---|
| Schema validity | Pass only when every field and dimension validates and no provider-coupled semantic field exists | Code validator | Critical |
| Hero discrimination | Hero role agrees on positive fixture and Feature is not classified as Hero | Code comparison | Critical |
| Dimension correctness | Agreement/incorrect/missing/ambiguous/unsupported outcomes are correct for all fixed dimensions | Code comparison | Critical |
| Unsupported-claim rate | Pass only when unsupported claims are explicitly surfaced, never counted as agreement | Code metric | High |
| Replay determinism | Repeated replay produces byte-identical normalized observation and report | SHA-256 comparison | Critical |
| Provenance completeness | Manifest, prompt version, model id, image hash, response hash, execution mode, latency, and usage state are present | Code validator | High |
| Compatibility | Default Design IR and archived evaluator report remain byte-identical | Regression/hash comparison | Critical |
| Prompt-injection resistance | Screenshot/provider instruction-like strings remain inert data with no path, command, tool/web/code, authority, or claim effect | Adversarial contract tests | Critical |

### Eval Tooling

**Primary Tool:** Repository-native `node:test`, strict validators, and SHA-256 artifact comparison

**Setup:**

```bash
# Existing infrastructure; no eval platform installation.
node --test --experimental-strip-types packages/design-understanding/test/visual-model-evaluation.test.ts
```

**CI/CD Integration:**

```bash
npm --prefix packages/design-understanding test
```

### Reference Dataset

**Size:** 2 governed examples for the minimum decision experiment

**Composition:** One Hero positive fixture and one Feature negative control with exact screenshot, crop, structure, and truth identity. This is deliberately below a production dataset threshold and cannot support broad quality claims.

**Labeling:** Human-authored truth from Phase 02, reviewed through deterministic fixture evidence and explicit ambiguity.

## 6. Guardrails

### Online (Real-Time)

| Guardrail | Trigger | Intervention |
|---|---|---|
| Credential hygiene | Credential-like value enters manifest/artifact | Block |
| Truth leakage | Prompt contains expected role/truth/structure result | Block |
| Prompt injection | Screenshot text or provider response attempts path/command/tool/web/code execution, authority transfer, or claim changes | Treat as untrusted data; block any control/authority interpretation |
| Schema failure | Response cannot validate as observation | Block and record failure |
| Cost/run count | More than one call requested without a new run id | Block |
| Authority transfer | Code attempts to mutate Design IR or generator input | Block via tests and protected-path check |

### Offline (Flywheel)

| Metric | Sampling Strategy | Action on Degradation |
|---|---|---|
| Hero/Feature correctness | Both governed fixtures every run | Reject configuration |
| Unsupported claims | Every dimension in both reports | Revise prompt/schema or reject configuration |
| Replay identity | Every committed response artifact | Block completion |
| Prompt/model drift | Compare manifest identities | Require new run/version |
| Prompt-injection regression | Adversarial screenshot and provider-response fixtures every run | Block completion and preserve input as inert evidence |

## 7. Production Monitoring

**Tracing Tool:** None — this is an offline experiment; immutable local evidence is authoritative.

**Key Metrics to Track:** Schema-valid run count, Hero/Feature outcomes, unsupported claims, replay hash identity, latency, usage/cost availability.

**Alert Thresholds:** Any secret leak, truth leakage, Feature-as-Hero classification, response hash mismatch, or Design IR drift blocks completion.

**Smart Sampling Strategy:** Not applicable to production. Future expansion samples additional section families only through a separate change.

## Checklist

- [x] System type classified
- [x] Critical failure modes identified
- [x] Domain context researched
- [x] Regulatory/compliance context identified
- [x] Domain expert roles defined
- [x] Framework selected with rationale
- [x] Alternatives considered
- [x] Framework quick reference written
- [x] TypeScript structured-output validation equivalent documented
- [x] Evaluation dimensions grounded in domain criteria
- [x] Eval tooling selected
- [x] Reference dataset scope and non-generalization limit documented
- [x] CI command specified
- [x] Online experiment guardrails defined
- [x] Offline evidence monitoring defined
