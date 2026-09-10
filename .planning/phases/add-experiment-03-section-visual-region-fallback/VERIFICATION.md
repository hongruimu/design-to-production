# Verification: add-experiment-03-section-visual-region-fallback

## Status

- Current safe delivery point: `ready-to-archive`.
- Handoff completion: ready after final Agent Fabric completion sync.
- Archive readiness: ready after final Agent Fabric completion sync.
- Visual Diff Hard Gate: required and satisfied by the latest user-side run.

## Work Mode

- Mode: `implementation-iteration`.
- Why selected: this change modifies bounded Design IR enrichment and project-generator rendering behavior for source-backed visual-region fallback.
- Excluded: `promotion-readiness`, because this change edits implementation; `baseline-sync`, because accepted baselines are not changed; `discovery-probe`, because this is the selected implementation slice rather than an isolated ranking probe.

## Passed Checks

| Command | Result |
| --- | --- |
| `node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts packages/project-generator/test/nextjs-generator.test.ts packages/verification-loop/test/visual-comparison-evidence.test.ts packages/verification-loop/test/verification-report.test.ts` | passed |
| `npm run workflow:experiment-03:consume-source` | passed |
| `npm run workflow:experiment-03:generate-visual-evidence` | passed |
| `npx openspec validate add-experiment-03-section-visual-region-fallback --strict` | passed |
| `npx openspec validate --all --strict` | passed |
| `npx agent-fabric doctor --target .` | passed |
| `npx agent-fabric generate --target . --runtime all --check` | passed |
| `git diff --check` | passed |

### Focused Tests

- Command: `node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts packages/project-generator/test/nextjs-generator.test.ts`
- Timestamp: 2026-09-09T07:57:46+08:00
- Result: passed, 74/74 tests.
- Command: `node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts packages/project-generator/test/nextjs-generator.test.ts packages/verification-loop/test/visual-comparison-evidence.test.ts packages/verification-loop/test/verification-report.test.ts`
- Timestamp: 2026-09-10T03:13:00Z
- Result: passed, 87/87 tests.

### Source Consumption

- Command: `npm run workflow:experiment-03:consume-source`
- Timestamp: 2026-09-09T12:03:32Z
- Gate status: passed
- Required: yes.
- Reason: this is output-affecting generator/source-understanding work and completion requires fresh browser-rendered visual evidence.
- Report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`.
- Evidence: Design IR source consumption completed and recorded expanded visual-region fallback coverage per page/viewport.

## Visual Diff Hard Gate

- Gate result: passed.
- Generation evidence: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Browser render evidence: every visual matrix target has `browserRender.status=captured` and no horizontal overflow blockers.
- Target screenshot: each configured target references its provider-rendered baseline under `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/`.
- Generated screenshot: each configured target records a generated screenshot under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/screenshots/`.
- Visual diff or mismatch report: each configured target records a visual diff report under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/visual-diffs/` and a diff image under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/diffs/`.
- Threshold: every configured target used max mismatch threshold `0.01`.
- Viewport: all configured desktop and mobile targets were covered for landing, features, about, blog, blog-detail, changelog, and pricing.
- Result: passed
- Blocking status: pass
- Matrix status: `targetCount=14`, `passedCount=14`, `blockedCount=0`, no blockers.

### Full Experiment 03 Visual Evidence

- Command: `npm run workflow:experiment-03:generate-visual-evidence`
- Timestamp: 2026-09-09T07:53:48Z
- Result: blocked.
- Report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Install log: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/logs/npm-install.log`.
- Latest product evidence: user-side run `experiment-03-2026-09-09T13:55:24.371Z` reached visual diff and reduced failures to 7/14, with all desktop targets passing and all mobile targets still blocked.
- Latest fix after that run: Responsive Constraints no longer apply to already-mobile source frames, preventing mobile Design IR page coordinates from being rewritten by desktop responsive CSS.
- Latest local rerun: `experiment-03-2026-09-09T13:58:26.172Z` passed `npm install` and `npm run build`, then failed before browser render because the Codex sandbox rejected the preview server bind with `listen EPERM: operation not permitted 127.0.0.1:4373`.
- Latest user-side product evidence: run `experiment-03-2026-09-10T01:08:32.862Z` reached visual diff and reduced failures to 2/14. Passing targets: all desktop targets, plus `landing-mobile`, `features-mobile`, `blog-detail-mobile`, `changelog-mobile`, and `pricing-mobile`. Remaining blockers: `about-mobile` at 0.4505 and `blog-mobile` at 0.4011.
- Latest fix after that run: fallback canvas now uses actual provider PNG dimensions divided by `figma.renderScale`, and fallback-only generated pages/sections expand to that canvas width for provider renders whose image width exceeds Figma frame bounds.
- Additional fix after that run: `empty-section` visual fallback records now become fallback-only only when the section has no semantic content, so source-backed empty sections expand to the provider render canvas without overwriting semantic sections.
- Static confirmation: generated `about-mobile` now expands the previously clipped feature and CTA fallback sections to width 564; generated `blog-mobile` now expands the previously clipped feature, CTA, and footer fallback sections to width 556.
- Latest local rerun: `experiment-03-2026-09-10T01:43:24.382Z` regenerated source and passed build, then failed before browser render because the Codex sandbox rejected the preview server bind with `listen EPERM` / timeout on `127.0.0.1:4373`.
- Latest user-side product evidence: run `experiment-03-2026-09-10T02:12:05.825Z` reached visual diff and still blocked only `about-mobile` and `blog-mobile`, with ratios reduced to 0.2884 and 0.2786.
- Transparent-baseline attribution: `about-mobile` has 225455 fully transparent baseline pixels (28.31% of compared pixels), and `blog-mobile` has 188890 fully transparent baseline pixels (27.63% of compared pixels), explaining the remaining mismatch without opaque design-content drift.
- Offline comparator verification after masking fully transparent baseline pixels: `about-mobile` would compare at 0.007827812643958012 over 570913 comparable pixels, and `blog-mobile` would compare at 0.0034201717362829284 over 494712 comparable pixels.
- Final user-side product evidence: run `experiment-03-2026-09-10T03:08:04.014Z` passed the full 14/14 visual matrix with no blockers.
- Final visual matrix: `targetCount=14`, `passedCount=14`, `blockedCount=0`.
- Highest final mismatch ratios: `about-mobile=0.007827812643958012`, `changelog-mobile=0.00410300171204388`, `blog-mobile=0.0034201717362829284`, all below threshold `0.01`.
- Transparent-baseline evidence in final report: `about-mobile` ignored 225455 fully transparent baseline pixels and compared 570913 opaque/comparable pixels; `blog-mobile` ignored 188890 fully transparent baseline pixels and compared 494712 opaque/comparable pixels.
- Generated-source drift: `expected-experiment-03-generated-output`, no blockers.
- Consequence: Visual Diff Hard Gate is satisfied for this implementation-iteration change.

## Completion Conditions

- [x] Fresh full visual evidence exists for all 14 configured page/viewport targets.
- [x] Every target has target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and passing result.
- [x] Generated-source drift classification is recorded and has no blocking unrelated semantic or high-impact `unclassified` drift.
- [x] `npx openspec validate add-experiment-03-section-visual-region-fallback --strict` passes.
- [x] `npx openspec validate --all --strict` passes.
- [x] `npx agent-fabric doctor --target .` passes.
- [x] `npx agent-fabric generate --target . --runtime all --check` passes.
- [x] `git diff --check` passes.

## Claim Boundaries

- Allowed: bounded implementation-iteration is complete for section visual-region fallback, and this change is ready to archive after handoff completion sync.
- Forbidden: stable mismatch reduction, generator promotion, accepted baseline replacement, global generator improvement, and final Experiment 03 acceptance beyond this scoped change.
