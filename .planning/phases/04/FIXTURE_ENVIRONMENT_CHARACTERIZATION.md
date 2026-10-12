# Phase 04 Fixture And Environment Characterization

Captured at: 2026-10-10T06:33:52.237Z

## Governed Evidence Identities

### Hero Positive

- Role: `hero`.
- Classification: `positive`.
- Fixture path: `packages/design-understanding/test/fixtures/multimodal-design-understanding/hero-positive.json`.
- Fixture id: `experiment-03-landing-desktop-hero`.
- Fixture SHA-256: `5d4a9db55f98b69d92bc985cfb00cecf3cbabc0b1842027243c012b626e568a4`.
- Screenshot path: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14791-1722.png`.
- Screenshot SHA-256: `27829e4ba85fc7a5d14058a567d8869d8aebe035f9ddc1cca6173bb07dc5c269`.
- Structure path: `examples/experiment-03-synkra/artifacts/design-ir/pages/landing-desktop.json`.
- Structure SHA-256: `0ff5b86e59ee73bb859e140f10f456b71c1de8a0f4806b731eae1273702b3d52`.
- Target section id: `14829:2998`.
- Design bounds: `{"x":0,"y":148,"width":1280,"height":674}`.
- Pixel crop: `{"x":0,"y":74,"width":640,"height":337}`.
- Canvas: `{"width":640,"height":2980}`; render scale `0.5`.

### Feature Negative Control

- Role: `feature`.
- Classification: `negative-control`.
- Fixture path: `packages/design-understanding/test/fixtures/multimodal-design-understanding/feature-negative-control.json`.
- Fixture id: `experiment-03-features-desktop-feature-grid`.
- Fixture SHA-256: `dcc704f4b2393ff17c1718a4b83f84567bf4187702dce29da35a4defdc848f64`.
- Screenshot path: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14913-1566.png`.
- Screenshot SHA-256: `221d6ecb48e1523ba9c57af2704aba2f36bd8c6ff9e6c5c8fc9b1b33d3639e4f`.
- Structure path: `examples/experiment-03-synkra/artifacts/design-ir/pages/features-desktop.json`.
- Structure SHA-256: `96feb1fb8e6bdf200eaaa55c1667c414678528f9edd962bb42ef401c008ca03c`.
- Target section id: `15256:14478`.
- Design bounds: `{"x":0,"y":1422,"width":1280,"height":1545}`.
- Pixel crop: `{"x":0,"y":711,"width":640,"height":773}`.
- Canvas: `{"width":640,"height":2187}`; render scale `0.5`.

## Evidence Ownership

| Evidence category | Owner | Authority | Allowed use | Forbidden transfer |
| --- | --- | --- | --- | --- |
| Human truth | `HumanAuthoredVisualTruth` | Human-authored evaluation truth for the covered fixture only | Benchmark comparison | Must not become default Design IR or provider prompt truth leakage |
| Structure evidence | `StructureDerivedSectionObservation` | Source/structure-derived sidecar evidence | Compare structure-only understanding against human truth | Must not be silently promoted to screenshot truth |
| Future model observation | `VisualModelObservation` | Untrusted provider output after closed-schema validation | Sidecar evaluation for one selected configuration | Must not mutate `DesignIrV0`, execute instructions, control claims, or become generator authority |

## Runtime And Test Baseline

- Node: `v26.8.2` (package requirement: `>=24.0.0`).
- npm: `11.19.1`.
- Package command: `npm --prefix packages/design-understanding test`.
- Final accepted baseline run: started and finished at `2026-10-10T06:32:28Z`, exit `0`, 58 passed, 0 failed, 0 skipped.
- Fresh tracer rerun: started and finished at `2026-10-10T06:34:44Z`, exit `0`, 58 passed, 0 failed, 0 skipped.
- Latest full-suite rerun: started at `2026-10-10T06:36:15Z`, finished at `2026-10-10T06:36:16Z`, exit `0`, 58 passed, 0 failed, 0 skipped.
- Most recent full-suite rerun: started at `2026-10-10T06:36:56Z`, finished at `2026-10-10T06:36:57Z`, exit `0`, 58 passed, 0 failed, 0 skipped.
- Final tracer full-suite run: started and finished at `2026-10-10T06:37:33Z`, exit `0`, 58 passed, 0 failed, 0 skipped.
- Stable archived evaluator report SHA-256: `623227b2dc332bdeb06957c8c97bece72e262d670dfb82961257d0f49b308a9f`.
- Handoff command: `./node_modules/.bin/agent-fabric handoff ready --target . --change evaluate-visual-model-against-multimodal-contract --phase 04 --check`.
- Final accepted baseline handoff run: `2026-10-10T06:32:28Z`, exit `0`.
- Fresh tracer handoff rerun: `2026-10-10T06:34:44Z`, exit `0`.
- Latest handoff rerun: started at `2026-10-10T06:36:15Z`, finished at `2026-10-10T06:36:16Z`, exit `0`.
- Most recent handoff rerun: started and finished at `2026-10-10T06:36:57Z`, exit `0`.
- Final tracer handoff run: started and finished at `2026-10-10T06:37:33Z`, exit `0`.
- Hash command: `shasum -a 256` over both fixture JSON files, both screenshots, and both structure files.
- Final accepted hash run: `2026-10-10T06:32:28Z`, exit `0`; all declared identities matched.

## Credential Availability

Only presence booleans were inspected; no values were printed or persisted.

- `OPENAI_API_KEY`: false.
- `ANTHROPIC_API_KEY`: false.
- `GOOGLE_API_KEY`: false.
- `GEMINI_API_KEY`: false.

## Provider Capability Facts Available For Human Selection

- Local Phase 04 research records that OpenAI, Anthropic, and Google modern APIs have image-input and structured-output mechanisms; this is capability context, not a provider recommendation or selection.
- Any selected branch must confirm the exact configured model id, exact response model-id requirement, image input, closed structured output, deterministic setting, retention approval, account restrictions, and evidence mode.
- Native Node `fetch` is preferred; a provider SDK is allowed only if the selected provider cannot expose the required request, response, usage, and identity evidence through native fetch.
- Tools, web search, file search, code execution, multi-turn repair, hidden retries, and truth/structure leakage into the prompt are forbidden.
- Fresh-live requires an explicitly named credential environment variable and approval for external image transmission, retention terms, and call cost.
- Replay-only requires immutable Hero and Feature raw response artifacts and exact declared response SHA-256 values; it cannot support a fresh-live claim.

## Governance And Claim Boundary

- Generator work mode: `not-applicable`.
- Output-affecting: `no`.
- Visual Diff Hard Gate: `not-applicable`.
- Allowed claim after successful later execution: one explicit configuration can be executed or replayed and evaluated on these two covered fixtures through the provider-neutral sidecar contract.
- Forbidden claims: production multimodal readiness, default Design IR improvement, generated-output improvement, mismatch reduction, provider superiority, broad multimodal quality, accepted baseline replacement, or generator promotion.
- Unclassified: provider/model effectiveness, prompt sensitivity, live repeatability, responsive inference, cross-design generalization, cost/latency acceptability, and default Design IR merge policy.

## Current Stop Condition

No provider, model, prompt, evidence mode, retention policy, account restriction, or credential/replay source is selected. Task 3 and every package write remain blocked pending the blocking-human selection checkpoint.
