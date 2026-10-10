# Verification: Provider Depth Consumption

## Scope

- Phase: `integrate-exp03-provider-depth-into-source-consumption`
- Work mode: `implementation-iteration`
- Final decision: `go-generator-slice`
- Bounded next candidate: `hero`
- Verification timestamp: `2026-09-30T07:04:05Z`

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `node --test --experimental-strip-types packages/source-adapters/test/figma-provider-depth-evidence.test.ts packages/design-understanding/test/provider-depth-recovery.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts` | pass | 11 tests passed; covered provider-depth normalization, blockers, secret-safe commands, source-consumption metrics, family readiness, and fallback separation. |
| `npm --prefix packages/source-adapters test` | pass | 40 tests passed. |
| `npm --prefix packages/design-understanding test` | pass | 47 tests passed. |
| `npm run workflow:experiment-03:consume-source` | pass | Output status `design-ir-source-consumed`; run id `experiment-03-2026-09-30T07-04-06-653Z`; report path `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`. |
| `openspec validate integrate-exp03-provider-depth-into-source-consumption --strict` | pass | Change validation passed. |
| `./node_modules/.bin/agent-fabric doctor --target .` | pass | Agent workflow manifests, templates, and local schema checks reported `OK`. |
| `./node_modules/.bin/agent-fabric generate --target . --runtime all --check` | pass | Claude, Codex, and Gemini runtime files reported `OK`. |
| `git diff --check` | pass | No whitespace errors. |
| protected-path diff guard | pass | No matching `packages/project-generator/**`, generated output, screenshot, baseline, visual diff, accepted evidence, or threshold paths changed. |

## Visual Diff Hard Gate

- Required: no
- Reason: non-output-affecting source-adapter/design-understanding evidence milestone; `packages/project-generator/**`, generated app output, screenshots, baselines, visual diff artifacts, accepted evidence, and thresholds are protected.
- Generation evidence: protected-scope check passed; no generated app output changed.
- Browser render evidence: protected-scope check passed; browser rendering not required for this non-output milestone.
- Target screenshot: protected-scope check passed; target screenshots unchanged.
- Generated screenshot: protected-scope check passed; generated screenshots unchanged.
- Visual diff or mismatch report: protected-scope check passed; visual diff reports unchanged.
- Threshold: protected-scope check passed; thresholds unchanged.
- Viewport: protected-scope check passed; no viewport matrix changed.
- Command: `git diff --name-only | rg '^(packages/project-generator/|examples/.*/generated/|examples/.*/artifacts/.*/(screenshots|visual|baseline|accepted)|evidence/accepted|.*threshold)' && exit 1 || exit 0`
- Timestamp: 2026-09-30T07:04:05Z
- Result: pass
- Blocking status: pass

## Evidence Artifacts

- `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json` includes `providerDepthConsumption` with the selected decision and before/after metrics.
- `examples/experiment-03-synkra/artifacts/design-ir/provider-depth-consumption-decision.json` records the machine-readable decision outcome.
- `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md` records the human-readable decision outcome.

## Before/After Metrics

- Total sections: before `110`, after `110`.
- Source-backed sections: before `7`, after `27`.
- Fallback-backed sections: before `103`, after `83`.
- Provider-depth-backed sections: before `0`, after `20`.
- Recovered descendants: before `0`, after `854`.
- Text descendants: before `0`, after `180`.
- Text DOM facts: before `14`, after `194`.
- Component-recognition facts: before `28`, after `244`.
- Action facts: before `14`, after `34`.
- Asset classifications: before `0`, after `4`.
- Provider-blocked findings: before `21`, after `1`.
- Still-unavailable findings: before `54`, after `34`.
- Unsupported findings: before `0`, after `0`.
- Unrecoverable findings: before `0`, after `0`.
- Unclassified findings: before `0`, after `0`.

## Family Readiness

- Header: `not-covered`; archived provider-depth evidence does not cover Header.
- Footer: `not-covered`; archived provider-depth evidence does not cover Footer.
- Hero: `ready`; 3 provider-depth-backed sections, 258 descendants, 61 text descendants, 51 component facts, 3 action facts, and 1 asset fact.
- Feature: `ready`; 1 provider-depth-backed section, 103 descendants, 32 text descendants, 23 component facts, 1 action fact, and 3 asset facts.
- CTA: `ready`; 3 provider-depth-backed sections, 102 descendants, 21 text descendants, 16 component facts, and 3 action facts.
- FAQ: `ready`; 3 provider-depth-backed sections, 153 descendants, 27 text descendants, 36 component facts, and 3 action facts.
- Repeated content: `ready`; 4 provider-depth-backed sections, 61 descendants, 12 text descendants, 24 component facts, and 4 action facts.
- Other: `ready`; 6 provider-depth-backed sections, 177 descendants, 27 text descendants, 66 component facts, and 6 action facts.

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
