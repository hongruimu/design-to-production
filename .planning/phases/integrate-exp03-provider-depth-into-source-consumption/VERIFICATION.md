# Verification: Provider Depth Consumption

## Scope

- Phase: `integrate-exp03-provider-depth-into-source-consumption`
- Work mode: `implementation-iteration`
- Final decision: `go-generator-slice`
- Bounded next candidate: `hero`
- Verification timestamp: `2026-09-30T07:04:05Z`

## Command Evidence

### Targeted Node Tests

```bash
node --test --experimental-strip-types packages/source-adapters/test/figma-provider-depth-evidence.test.ts packages/design-understanding/test/provider-depth-recovery.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts
```

- Status: pass
- Evidence: 11 tests, 11 pass, 0 fail.
- Coverage: source-adapter provider-depth normalization, missing/provider-access blockers, secret-safe commands, design-understanding provider-depth source-consumption metrics, family readiness, and visual-region fallback separation.

### Source Adapters Package Tests

```bash
npm --prefix packages/source-adapters test
```

- Status: pass
- Evidence: 40 tests, 40 pass, 0 fail.

### Design Understanding Package Tests

```bash
npm --prefix packages/design-understanding test
```

- Status: pass
- Evidence: 47 tests, 47 pass, 0 fail.

### Experiment 03 Source-Consumption Refresh

```bash
npm run workflow:experiment-03:consume-source
```

- Status: pass
- Output status: `design-ir-source-consumed`
- Run id: `experiment-03-2026-09-30T07-04-06-653Z`
- Report path: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`
- Note: the existing workflow refreshes deterministic source-consumption evidence; provider-depth consumption was then recorded using the new package-level helpers and the committed archived provider-depth summary.

### OpenSpec Strict Validation

```bash
openspec validate integrate-exp03-provider-depth-into-source-consumption --strict
```

- Status: pass
- Output: `Change 'integrate-exp03-provider-depth-into-source-consumption' is valid`

### Agent Fabric Doctor

```bash
./node_modules/.bin/agent-fabric doctor --target .
```

- Status: pass
- Output: all agent workflow manifests, templates, and OpenSpec local schema checks reported `OK`.

### Agent Fabric Runtime Drift Check

```bash
./node_modules/.bin/agent-fabric generate --target . --runtime all --check
```

- Status: pass
- Output: generated runtime files for Claude, Codex, and Gemini reported `OK`.

### Whitespace/Diff Check

```bash
git diff --check
```

- Status: pass

### Protected Scope Diff Check

```bash
git diff --name-only | rg '^(packages/project-generator/|examples/.*/generated/|examples/.*/artifacts/.*/(screenshots|visual|baseline|accepted)|evidence/accepted|.*threshold)' && exit 1 || exit 0
```

- Status: pass
- Output: no matching protected paths.

## Evidence Artifacts

- `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json` includes `providerDepthConsumption` with the selected decision and before/after metrics.
- `examples/experiment-03-synkra/artifacts/design-ir/provider-depth-consumption-decision.json` records the machine-readable decision outcome.
- `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md` records the human-readable decision outcome.

## Before/After Metrics

| Metric | Before | After |
| --- | ---: | ---: |
| Total sections | 110 | 110 |
| Source-backed sections | 7 | 27 |
| Fallback-backed sections | 103 | 83 |
| Provider-depth-backed sections | 0 | 20 |
| Recovered descendants | 0 | 854 |
| Text descendants | 0 | 180 |
| Text DOM facts | 14 | 194 |
| Component-recognition facts | 28 | 244 |
| Action facts | 14 | 34 |
| Asset classifications | 0 | 4 |
| Provider-blocked findings | 21 | 1 |
| Still-unavailable findings | 54 | 34 |
| Unsupported findings | 0 | 0 |
| Unrecoverable findings | 0 | 0 |
| Unclassified findings | 0 | 0 |

## Family Readiness

| Family | Status | Evidence |
| --- | --- | --- |
| Header | not-covered | Archived provider-depth evidence does not cover Header. |
| Footer | not-covered | Archived provider-depth evidence does not cover Footer. |
| Hero | ready | 3 provider-depth-backed sections, 258 descendants, 61 text descendants, 51 component facts, 3 action facts, 1 asset fact. |
| Feature | ready | 1 provider-depth-backed section, 103 descendants, 32 text descendants, 23 component facts, 1 action fact, 3 asset facts. |
| CTA | ready | 3 provider-depth-backed sections, 102 descendants, 21 text descendants, 16 component facts, 3 action facts. |
| FAQ | ready | 3 provider-depth-backed sections, 153 descendants, 27 text descendants, 36 component facts, 3 action facts. |
| Repeated content | ready | 4 provider-depth-backed sections, 61 descendants, 12 text descendants, 24 component facts, 4 action facts. |
| Other | ready | 6 provider-depth-backed sections, 177 descendants, 27 text descendants, 66 component facts, 6 action facts. |

## Architecture Drift Checks

- `packages/project-generator/**`: unchanged.
- Generated app output under `examples/**/generated/**`: unchanged.
- Screenshots, visual diff reports, accepted baselines, accepted evidence, and visual thresholds: unchanged.
- Raw provider JSON files `/tmp/exp03-component-definitions.json` and `/tmp/exp03-direct-section-depth.json`: not committed.
- Provider secrets: no `FIGMA_ACCESS_TOKEN` value or provider token is stored in code, reports, or evidence.
- Visual-region fallback remains degraded evidence and is explicitly rejected by `summarizeProviderDepthSourceConsumption` when evaluating provider-depth source backing.

## Allowed Claims

- Provider-depth artifacts are consumed by source-adapter and design-understanding evidence helpers.
- The milestone decision is `go-generator-slice` with `hero` as the bounded next candidate.

## Forbidden Claims

- No generated output change is claimed.
- No raster fallback reduction is claimed.
- No visual mismatch improvement is claimed.
- No stable mismatch reduction is claimed.
- No generator promotion is claimed.
- No accepted baseline replacement is claimed.
- No final broad Experiment 03 acceptance is claimed.
- No global generator improvement is claimed.
