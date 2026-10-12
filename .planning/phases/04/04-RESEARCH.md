# Phase 04: Visual Model Evaluation Against Multimodal Contract — Research

**Researched:** 2026-10-10
**Domain:** Provider-neutral visual-model structured extraction and deterministic evaluation
**Confidence:** HIGH for architecture and repository patterns; MEDIUM for final provider/model until credentials are confirmed

<user_constraints>
## User Constraints

### Locked Decisions
- Evaluate exactly one explicit visual-model configuration on the governed Hero and Feature fixtures.
- Keep all model results sidecar-only; do not change default Design IR or generated output.
- Preserve provider-neutral semantic contracts and explicit live-versus-replay evidence.
- Work within `packages/design-understanding/**`; protected package boundaries remain unchanged.
- Do not create commits unless the user explicitly changes the current instruction.

### Agent Discretion
- Choose the provider/model after credential and structured-output capability confirmation.
- Choose exact module/API names while preserving existing public evaluator behavior.
- Add a provider SDK only if native Node `fetch` cannot meet the evidence contract.

### Deferred Ideas
- Multiple-provider comparison, prompt optimization, responsive inference, production monitoring, default Design IR merge policy, and generator integration.
</user_constraints>

<architectural_responsibility_map>
## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|---|---|---|---|
| Run/observation/report contracts | `design-understanding` core library | — | Owns semantic inference, confidence, provenance, and ambiguity |
| Provider request/response translation | Injected adapter inside selected project boundary | External model API | Provider-specific transport must not leak into semantic contracts |
| Screenshot/response identity | Caller-resolved evidence | `source-adapters` ownership remains unchanged | This phase validates supplied identities but does not fetch source artifacts |
| Replay and benchmark reports | `design-understanding` experiment tooling | GSD phase evidence | Offline comparison is the acceptance surface |
</architectural_responsibility_map>

<research_summary>
## Summary

Current official documentation from OpenAI, Anthropic, and Google confirms that their modern APIs support image input and structured output mechanisms. The project should not bind its semantic schema to any of them. The stable architecture is an injected provider adapter, an immutable run manifest, raw-response hashing, a closed provider-neutral observation validator, and deterministic replay through the same normalization/comparison path.

The current shell has no OpenAI, Anthropic, Google, or Gemini API key. A plan that silently chooses a model would therefore be non-executable. Phase 04 should lead with a provider/model selection checkpoint that records credential ownership, exact model id, prompt version, image-input settings, structured-output capability, data-retention considerations, and a user-only live command when the agent cannot access credentials.

The package already has the correct local patterns: Node 24, no runtime dependencies, native `node:test`, strict validation, SHA-256 evidence, fixed ordering, stable serialization, and additive exports. Reuse those patterns rather than introducing an AI framework or hosted eval platform.

**Primary recommendation:** Build the provider-neutral contracts and deterministic replay around one checkpoint-selected adapter; do not choose a provider until credentials and exact model support are confirmed.
</research_summary>

<standard_stack>
## Standard Stack

### Core
| Library | Version | Purpose | Why Standard Here |
|---|---|---|---|
| Node.js built-ins | >=24 | fetch, crypto, fs, performance | Existing package floor; explicit behavior and no hidden retries |
| TypeScript runtime contracts | repository-native | Closed semantic schemas and validators | Matches existing multimodal evaluator |
| `node:test` + `node:assert/strict` | Node 24 | Contract and regression tests | Existing test infrastructure |

### Supporting
| Library | Version | Purpose | When to Use |
|---|---|---|---|
| Selected provider SDK | execution-selected | Image + structured output transport | Only if native fetch cannot expose required response/usage evidence |
| SHA-256 (`node:crypto`) | built-in | Fixture, prompt, request, response, and report identity | Every persisted evidence boundary |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|---|---|---|
| Native adapter | LangChain/LangGraph | Adds unnecessary orchestration and dependency surface |
| Local code metrics | Hosted eval platform | Better at scale, but premature for two fixtures and no production traffic |
| Exact response replay | Mocked model object | Mocks prove code paths, not real provider output |

**Installation:** No package installation by default.
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### System Architecture Diagram

```text
governed screenshot + target region + manifest
                    |
                    v
        selected injected provider adapter ----> external visual model
                    |                                  |
                    |<--------- raw response ----------|
                    v
        hash + persist raw response evidence
                    |
                    v
     provider-neutral observation validation
                    |
                    v
 human truth -> deterministic benchmark comparator -> sidecar report
                    |
                    +-> replay starts from raw response, no network

default Design IR ------------------------------------ unchanged
project-generator ------------------------------------ unchanged
```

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

### Pattern 1: Closed semantic core, provider-specific edge
The adapter returns raw response bytes plus non-secret metadata. A separate parser/validator constructs the observation. Provider fields never enter the semantic interface.

### Pattern 2: Persist before interpret
Hash and persist the raw response before normalization so every benchmark result can be traced back to immutable provider evidence.

### Pattern 3: One inference equals one run id
Disable implicit retries and streaming. A retry is a new run with a new identity, not hidden transport behavior.

### Anti-Patterns to Avoid
- Passing human truth or structure observations into the prompt.
- Treating JSON-schema compliance as semantic correctness.
- Recording a provider alias without exact response model identity.
- Using replay evidence as proof of a fresh live call.
- Adding visual-model fields to `DesignIrV0` in this phase.
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---|---|---|---|
| Generic agent orchestration | Agent graph/runtime | One adapter call | No tools, memory, or multi-step reasoning required |
| Canonical JSON for arbitrary objects | Universal serializer | Closed schema-v0 serializers | Existing package intentionally scopes canonicalization |
| Image processing pipeline | New crop/render subsystem | Existing screenshot plus target-region metadata | Source capture ownership is outside this package |
| Eval platform | Dashboard/tracing backend | Immutable artifacts + node:test | Minimum dataset is two fixtures |

**Key insight:** The hard part is evidence authority and reproducibility, not calling an API.
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Truth leakage
**What goes wrong:** The prompt contains expected role names or fixture truth and the model merely echoes them.
**How to avoid:** Prompt only for the fixed observation schema; keep truth and structure evidence in the comparator process.
**Warning signs:** Near-perfect output with phrases matching fixture JSON exactly.

### Target-region confusion
**What goes wrong:** The model classifies another page region instead of the governed section.
**How to avoid:** Include exact target-region coordinates and require observation provenance to name the region.
**Warning signs:** Response mentions nav/footer content absent from the target region.

### Model alias drift
**What goes wrong:** The same alias resolves to different revisions across runs.
**How to avoid:** Persist configured id, response model id, timestamp, prompt hash, and raw response hash.
**Warning signs:** Replay stays stable while fresh runs change without code changes.

### Secret leakage
**What goes wrong:** Manifests or logs include API keys or authorization headers.
**How to avoid:** Environment injection only, allow-listed metadata, repository secret scans.
**Warning signs:** Long bearer-like strings or credential field names in evidence JSON.
</common_pitfalls>

<code_examples>
## Code Examples

```ts
export interface VisualModelAdapterResponse {
  responseBytes: Uint8Array;
  responseModelId: string | null;
  usage: { inputTokens?: number; outputTokens?: number } | null;
}
```

```ts
const responseSha256 = createHash('sha256').update(response.responseBytes).digest('hex');
```

```ts
assert.deepEqual(
  serializeVisualModelBenchmarkReport(replayA),
  serializeVisualModelBenchmarkReport(replayB),
);
```
</code_examples>

<sources>
## Sources

### Primary official documentation
- OpenAI API models, image/vision input, and structured outputs: `https://developers.openai.com/api/docs/models`, `https://developers.openai.com/api/docs/guides/images-vision`, `https://developers.openai.com/api/docs/guides/structured-outputs`
- Anthropic vision and structured outputs: `https://platform.claude.com/docs/en/build-with-claude/vision`, `https://platform.claude.com/docs/en/build-with-claude/structured-outputs`
- Google Gemini image understanding and structured output: `https://ai.google.dev/gemini-api/docs/image-understanding`, `https://ai.google.dev/gemini-api/docs/structured-output`
- Repository source: Phase 02 OpenSpec archive, `multimodal-evaluation.ts`, package tests, architecture docs, and fixtures.

### Confidence
- Provider capability category: HIGH from official docs.
- Exact provider/model selection: MEDIUM until credentials and current account availability are confirmed.
- Repository architecture and test patterns: HIGH from current code.
</sources>

<metadata>
## Metadata

**Research scope:** image input, structured output, evidence identity, replay, validation, provider isolation, evaluation, secrets, and compatibility.

**Research date:** 2026-10-10
**Valid until:** 2026-11-09 for provider/model selection; repository patterns remain valid until code changes.

*Ready for planning: yes*
</metadata>
