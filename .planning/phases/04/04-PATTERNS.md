# Phase 04 Pattern Mapping

## Data Flow

`HumanAuthoredVisualTruth` remains the truth source. A new selected adapter returns raw response evidence, which is validated into `VisualModelObservationV0`, compared through the existing fixed dimension vocabulary, and emitted as a separate benchmark report. Default Design IR never enters the write path.

## File Responsibility Map

| Planned File | Role | Closest Existing Analog | Reuse Guidance |
|---|---|---|---|
| `packages/design-understanding/src/visual-model-evaluation.ts` | contracts, validation, runner, replay, comparison, serialization | `packages/design-understanding/src/multimodal-evaluation.ts` | copy closed-schema validation, fixed ordering, claim boundary, stable serialization patterns |
| `packages/design-understanding/src/selected-visual-model-adapter.ts` | one provider transport edge | no direct analog | keep provider fields isolated; return raw bytes + allow-listed metadata |
| `packages/design-understanding/scripts/run-visual-model-experiment.ts` | credential-gated live/replay CLI | package test fixture resolvers | validate paths/hashes before execution; never print secrets |
| `packages/design-understanding/test/visual-model-evaluation.test.ts` | RED/GREEN contract and compatibility suite | `packages/design-understanding/test/multimodal-evaluation.test.ts` | use `node:test`, `assert/strict`, workspace-relative path guards, hash checks |
| `packages/design-understanding/test/fixtures/visual-model-evaluation/**` | manifests, recorded responses, observations, expected reports | existing multimodal fixtures | version every artifact and keep provider metadata outside semantic fields |
| `packages/design-understanding/src/index.ts` | additive exports | existing multimodal export block | add only; preserve current names and types |
| `docs/architecture/design-understanding.md` | experimental adapter/live/replay boundary | current Multimodal Sidecar Evaluation section | extend ownership without changing source/generator boundaries |
| `docs/architecture/design-ir.md` | reaffirm non-authority | current Multimodal Evaluation Compatibility section | no schema additions |

## Existing Patterns To Preserve

### Validation errors

Use a dedicated exported validation error class and fail fast on the first contract violation. Error messages should include field paths but never credential values.

### Fixed order

Reuse `multimodalDimensionOrder`; provider responses cannot introduce or reorder semantic dimensions.

### Evidence identity

Use workspace-relative paths, reject traversal/absolute paths, and compare declared SHA-256 with observed bytes before normalization.

### Stable serialization

Reconstruct known object/array order into schema-v0 output. Do not implement generic canonical JSON.

### Additive exports

Add a grouped export block from `visual-model-evaluation.ts`; do not rename archived Phase 02 exports.

## Interfaces Produced

```ts
export interface VisualModelAdapter {
  readonly providerId: string;
  execute(input: VisualModelAdapterInput): Promise<VisualModelAdapterResponse>;
}

export function validateVisualModelRunManifestV0(value: unknown): VisualModelRunManifestV0;
export function validateVisualModelObservationV0(value: unknown): VisualModelObservationV0;
export async function runVisualModelExperiment(input: RunVisualModelExperimentInput): Promise<VisualModelExperimentResultV0>;
export function replayVisualModelExperiment(input: ReplayVisualModelExperimentInput): VisualModelExperimentResultV0;
export function evaluateVisualModelObservation(input: EvaluateVisualModelObservationInput): VisualModelBenchmarkReportV0;
export function serializeVisualModelBenchmarkReport(report: VisualModelBenchmarkReportV0): string;
```

## Verification Analogues

- Focused: existing direct `node --test --experimental-strip-types` invocation.
- Full: `npm --prefix packages/design-understanding test`.
- Compatibility: call `createDesignIrV0` before and after experiment execution and compare exact output.
- Replay: run twice and compare serialized bytes and SHA-256.
- Protected paths: `git diff --name-only` checked against project write scope and forbidden output paths.

## Risks Mapped To Patterns

| Risk | Existing/Selected Pattern |
|---|---|
| Truth leakage | separate truth and provider request processes; prompt hash review |
| Secret leakage | env-only injection + allow-listed manifest serializer + secret scan |
| Provider coupling | adapter boundary + provider-neutral observation validator |
| Hidden retry | one adapter call per run id; explicit result states |
| Replay drift | raw response hash + shared normalization path + stable serializer |
| Design IR drift | additive exports and byte-identity regression |

## Planner Constraints

- Plan 01 must finish with a selected provider/model/prompt record or an explicit blocked checkpoint; later provider-specific tasks cannot run before it.
- Plan 02 can implement provider-neutral contracts and replay without credentials.
- Plan 03 owns the selected provider adapter and fresh live evidence; it is non-autonomous when credentials are user-held.
- Plan 04 owns docs, full verification, claim boundaries, and handoff evidence.
