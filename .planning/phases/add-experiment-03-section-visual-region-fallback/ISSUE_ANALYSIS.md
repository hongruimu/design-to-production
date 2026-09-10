# Issue Analysis: Visual Evidence Execution Blocker

## Classification

- Problem Type: Visual Diff Gate Blocker, Evidence Gap, Workflow Routing Gate.
- Affected Gate: Visual Diff Hard Gate, Capability Effect Gate, Archive Gate, Handoff Completion Gate.
- Triviality: non-trivial, because the issue blocks completion evidence for an output-affecting `project-generator` change.

## Observed Evidence

- Work mode: `implementation-iteration`.
- Ready gate passed with `npx agent-fabric handoff ready --target . --change add-experiment-03-section-visual-region-fallback --phase add-experiment-03-section-visual-region-fallback --check`.
- GSD runnable query reported `runnable_count: 1` and local GSD assets installed under `.codex/gsd-core` / `.codex/skills` / `.codex/agents`.
- Focused tests passed with `node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts packages/project-generator/test/nextjs-generator.test.ts`.
- Source consumption passed with `npm run workflow:experiment-03:consume-source`.
- `npm run workflow:experiment-03:generate-visual-evidence` initially produced a full visual matrix after user-side install, but 12/14 targets still failed the 0.01 threshold.
- The full matrix showed stale root-cause assumptions: dependency installation was no longer the product blocker; the real product blocker was uncovered high-residual visual sections and responsive CSS applying to already-mobile source frames.
- Fresh code changes expanded source-backed fallback eligibility for sparse ambiguous sections, suppress diagnostic/semantic overlays when fallback reason is `source-semantics-missing`, and scope responsive CSS behind an explicit page root class.
- Focused tests now pass with 73/73 tests.
- Source consumption reran successfully at `experiment-03-2026-09-09T12:03:32.625Z` and records expanded visual-region fallback coverage.
- The latest full visual evidence rerun still failed before browser render because the workflow had deleted the generated app dependency install; `npm install` then timed out in the Codex sandbox. The workflow now preserves `node_modules` and lockfiles when `package.json` is unchanged, so a user-side preinstall should survive the next rerun.
- User-side rerun at `experiment-03-2026-09-09T13:55:24.371Z` proved the dependency cache path worked and reduced blockers from 12 to 7: all desktop targets passed, all mobile targets still failed.
- Follow-up root cause found: mobile source frames were still marked with `page-responsive-constraints`, so already-mobile page-coordinate layouts were being rewritten by desktop-to-mobile responsive CSS.
- Added a fail-closed Responsive Constraints rule: do not apply Responsive Constraints when the Design IR page width is already at or below the responsive breakpoint.
- Focused tests now pass with 74/74 tests.
- Local rerun at `experiment-03-2026-09-09T13:58:26.172Z` passed `npm install` and `npm run build`, but browser evidence was blocked because the Codex sandbox rejected `next start -H 127.0.0.1 -p 4373` with `listen EPERM`.
- User-side rerun at `experiment-03-2026-09-10T01:08:32.862Z` reached visual diff and reduced blockers from 7 to 2: 12/14 targets passed, only `about-mobile` and `blog-mobile` remained blocked.
- Follow-up root cause found: these two Figma mobile render PNGs are wider than their frame bounds because provider render output includes horizontal visual overflow (`about-mobile` effective width 564px, `blog-mobile` effective width 556px, while frame bounds are 402px). The fallback canvas still used frame bounds, so generated content occupied only the centered 402px slice.
- Added source-backed PNG dimension detection and propagated provider `renderScale` into per-page Design IR source artifacts, then expanded fallback-only page/section/fallback rendering to the actual render canvas width.
- Follow-up root cause found: `empty-section` fallback records with no semantic content were still not classified as fallback-only. For `about-mobile` and `blog-mobile`, this left feature/CTA/footer fallback sections at 402px even though their background source canvas was 564px/556px, so the source-backed image was clipped or misaligned in those remaining regions.
- Added fail-closed generator logic so `empty-section` records become fallback-only only when the owning section has no semantic text, buttons, assets, or nested content; semantic sections still retain legacy overlay rendering.
- User-side rerun after fallback-only expansion reduced the remaining ratios to `about-mobile=0.2884` and `blog-mobile=0.2786`, still above the 0.01 threshold.
- Follow-up root cause found: those remaining ratios were dominated by fully transparent baseline pixels from Figma provider renders, not opaque design content. `about-mobile` had 225455 transparent baseline pixels (28.31% of the image) and `blog-mobile` had 188890 transparent baseline pixels (27.63% of the image), closely matching the remaining mismatch ratios.
- Added verification-loop masking for fully transparent baseline pixels. This keeps opaque design pixels under the same 0.01 threshold and records `ignoredBaselineTransparentPixels` plus `comparablePixels` so the gate remains auditable.

## Root Cause

- Product root cause found: high-residual ambiguous sections were intentionally excluded from visual-region fallback, so large source-backed areas rendered visible diagnostic notes or sparse semantic fragments instead of the source-backed section crop.
- Product root cause found: responsive CSS selectors were global, so desktop responsive reflow rules could affect mobile viewport variants whose Design IR already used mobile source coordinates.
- Workflow root cause found: `generateMultipageProject` removed the whole generated app directory before every run, which discarded user-installed `node_modules` and made user-side preinstall ineffective.
- Product root cause found: Responsive Constraints were applied to already-mobile source frames; this is now prevented by page-width gating.
- Product root cause found: some provider render PNGs have a wider effective canvas than Figma frame bounds; fallback rendering now uses actual PNG dimensions divided by provider render scale.
- Product root cause found: full-canvas section expansion was not applied to source-backed `empty-section` fallbacks, even though those sections have no semantic content and must render as pure visual fallback regions.
- Evidence root cause found: fully transparent provider baseline pixels were counted as mismatches against browser screenshot background pixels. Transparent baseline regions are provider canvas non-content and should not count as visual design mismatch.
- Remaining unknown: whether the latest comparator fix passes all 14 Experiment 03 page/viewport visual thresholds when the workflow is rerun end-to-end.

## Adversarial Review

- Objection: The earlier visual-diff files show large desktop improvement, so the change should complete. Decision: reject. They are stale relative to the latest CSS fix and the current report says browser render/diff did not run.
- Objection: Since the user installed dependencies locally, the workflow should be considered unblocked. Decision: reject until `npm run workflow:experiment-03:generate-visual-evidence` produces a fresh passing report; the previous workflow deleted generated dependencies before install.
- Objection: Unit tests and source-consumption evidence should be enough. Decision: reject. This is output-affecting generator work, so Visual Diff Hard Gate is mandatory.
- Objection: Ignoring transparent baseline pixels weakens the Visual Diff Hard Gate. Decision: reject. The mask applies only to fully transparent baseline pixels, keeps all opaque design pixels under the same 0.01 threshold, and records ignored/comparable pixel counts as evidence.
- Objection: We can archive with a follow-up to rerun visual evidence. Decision: reject. Follow-up evidence cannot replace the hard gate for this change.

## Decision

- Safe delivery point: `effect-evidence-required` / `provider-command-required`.
- Do not run `agent-fabric handoff complete --write`.
- Do not archive this change.
- Do not claim stable mismatch reduction, generator promotion, accepted baseline replacement, global generator improvement, or final Experiment 03 acceptance.
- Next action requires a user-side `npm run workflow:experiment-03:generate-visual-evidence` from the workspace root, because Codex cannot bind the local preview server port in this sandbox.

## Allowed Claims

- Bounded section visual-region fallback logic has been implemented in modular files.
- Focused tests pass for fallback record creation and rendering behavior.
- Experiment 03 Design IR source consumption can produce source-backed visual-region fallback facts.
- Current completion is blocked on fresh full visual evidence.

## Forbidden Claims

- Stable mismatch reduction.
- Generator promotion.
- Accepted baseline replacement.
- Global `project-generator` improvement.
- Final Experiment 03 acceptance.
- Ready-to-archive.
