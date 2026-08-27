# Experiment 01 Visual Fidelity Iteration Retrospective

Date: 2026-08-26

Related requirement/change artifacts:

- `docs/experiments/visual-fidelity-loop-methodology.md`
- `docs/requirements/experiment-01-cruip-simple-light.md`
- `docs/requirements/figma-api-source-baseline.md`
- `docs/requirements/figma-to-design-ir-generation-quality.md`
- `docs/requirements/figma-api-section-and-asset-coverage.md`
- `openspec/changes/archive/2026-08-21-automate-figma-source-baseline/`
- `openspec/changes/improve-figma-api-section-and-asset-coverage/`
- `openspec/changes/improve-hero-feature-composite-visual-coverage/`
- `run-experiment-01-workflow.mjs`

## Summary

Experiment 01 has moved from a runnable but low-fidelity generated page to a source-backed, multi-section, visually reviewable delivery workflow.

The most important transition was not a single rendering trick. The project improved once each visual gap was converted into a traceable pipeline capability: Figma source ingest, Design IR coverage, generator output, local environment execution, screenshot capture, visual diff, and delivery report evidence.

Latest recorded real-token workflow evidence:

- Source mode: `figma-api`.
- Sections discovered/classified: `6 / 6`.
- Asset candidates/referenced/exported/failed: `25 / 25 / 14 / 0`.
- Text total/mapped/unmapped: `54 / 29 / 25`.
- Source-backed section node ids: `201:446`, `201:281`, `201:4`, `201:250`, `201:263`, `201:458`.
- Generated sections: `6`.
- Broken asset requests: `0`.
- Visual diff status: `passed`.
- Visual mismatch pixels: `54328`.
- Visual mismatch ratio: `0.00924021008517702`.
- Visual mismatch threshold: `0.01`.
- Visual review gate: `false`.
- Known differences: `[]`.
- Manual follow-ups: `[]`.
- Blockers: `[]`.
- Review status: `readyForReview: true`.

## Metric Timeline

The exact mismatch values below come from the recorded workflow evidence and slice notes. Some intermediate values were measured in reuse-source runs, while acceptance for Figma source behavior still required real-token runs.

| Stage | Source Mode | Approximate / Recorded Mismatch | What Changed | Main Lesson |
| --- | --- | ---: | --- | --- |
| Initial generation-quality baseline | workflow report | `0.456` | Generated output was mostly placeholder-like and structurally unlike the full landing page | Do not optimize pixels before section/content coverage exists |
| Figma API section and asset coverage milestone | `figma-api` | below `0.25` target | Added real source artifacts, recursive section extraction, asset evidence, and placeholder removal | Coverage drives the first large quality jump |
| Composite visual-region baseline for active change | `figma-api` | `0.0130` | Prior slices had 6 sections, provider exports, source-positioned rendering, and visual evidence | Remaining work shifted from structure to localized visual fidelity |
| Text line-break and source-bounds content slice | `figma-api` / reuse-source comparison | `0.01296` baseline reference | Preserved explicit source newlines, single-line labels, and source-local coordinates | Text behavior can move the metric even after major assets are present |
| Text alignment and button box slice | reuse-source | `0.009320658829292188` | Preserved `textAlignHorizontal`, added centered-text compensation, removed fallback padding on source-positioned buttons | Small CSS/layout details become dominant near the threshold |
| Font probe: no explicit local fonts | reuse-source | `0.009320658829292188` | Baseline after alignment slice | Use this as the control for font experiments |
| Font probe: Inter only | reuse-source | `0.012200995999673442` | Loaded only Inter local assets | Matching the family name can still worsen raster diff |
| Font probe: Inter Tight only | reuse-source | `0.00924021008517702` | Loaded only `Inter Tight` 700 | Enable only the measured positive-impact font |
| Font probe: display only | reuse-source | `0.011997918197403869` | Loaded display-family asset variant | Broad font substitution was counterproductive |
| Font probe: Inter Tight + Display | reuse-source | `0.011917469453288703` | Combined two variants | Font interactions need isolated measurement |
| Font probe: all downloaded fonts | reuse-source | `0.011349225787139086` | Loaded all available Inter variants | More source-like assets are not automatically better |
| Latest recorded real-token evidence | `figma-api` | `0.00924021008517702` | Source fonts available, only positive `Inter Tight` 700 enabled | Current workflow passes the `0.01` gate |

Use this table as the primary ROI reference for future work. The largest improvements came from source/IR/generator coverage; the late-stage improvements were smaller and required isolated probes.

### Evidence Freshness Caveat

The latest recorded `0.00924021008517702` mismatch ratio comes from the most recent real-token delivery report available when this retrospective was written. A later source-canvas centering fix regenerated the local generated project and passed build/test checks, but the full real-token workflow had not yet been rerun after that centering fix.

Interpretation:

- Treat `0.00924021008517702` as the latest accepted visual-diff evidence before the final wide-browser centering rerun.
- Treat the source-canvas centering fix as verified by generator tests, regenerated output inspection, and generated app build, but still pending a final full workflow run for refreshed screenshot/diff evidence.
- Do not overwrite the historical metric unless a fresh workflow run updates `examples/experiment-01-cruip-simple-light/artifacts/verification-report.json` and `examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json`.

Final rerun acceptance fields:

- `sourceArtifact.sourceMode` remains `figma-api`.
- `visualReview.status` or `checks.visualDiff.status` is `passed`.
- `visualReview.reviewGate` or `checks.visualDiff.reviewGate` is `false`.
- `summary.readyForReview` is `true`.
- `visualReview.knownDifferences` and `generationQuality.knownDifferences` remain empty or contain accepted documented differences.
- `visualReview.manualFollowUps` remains empty or contains accepted documented follow-ups.
- `summary.blockers`, `generationQuality.blockers`, and visual diff blockers are empty.
- `visualReview.mismatchRatio` remains at or below `0.01` unless the threshold is intentionally changed through a new requirement.

## Validation Matrix

The following matrix records the latest observed verification state at the time this retrospective was updated. It intentionally distinguishes targeted green evidence from the one known full-suite failure.

| Area | Command | Latest Observed Status | Notes |
| --- | --- | --- | --- |
| Workflow syntax | `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs` | Pass | Confirms the project-local entrypoint parses under Node type stripping |
| Project generator | `cd packages/project-generator && npm test` | Pass, `26 / 26` | Includes font asset copying, source coordinate rendering, text line breaks, button sizing, and canvas centering coverage |
| Design understanding | `cd packages/design-understanding && npm test` | Pass, `24 / 24` | Covers section extraction, provider asset ownership, source bounds, typography, backgrounds, and ambiguity recording |
| Delivery runner targeted | `cd packages/delivery-runner && node --test --experimental-strip-types --test-name-pattern "derives generation-quality Design IR" test/*.test.ts` | Pass, `1 / 1` | Confirms captured Figma node-tree artifacts still produce generation-quality Design IR |
| Delivery runner full suite | `cd packages/delivery-runner && npm test` | Fails, `13 / 14` | Known failure: `passes selected Figma API export node ids through workflow and reports provider assets` expects a provider asset in a fixture path that currently renders without it |
| OpenSpec validation | `openspec validate improve-hero-feature-composite-visual-coverage --strict` | Pass | Active change is schema-valid |
| Agent Fabric drift | `./node_modules/.bin/agent-fabric verify --target .` | Pass | Runtime registry/generated agent files are consistent |
| Generated app build | `cd examples/experiment-01-cruip-simple-light/generated/cruip-simple-light && npm run build` | Pass | Next.js build succeeds; warning about multiple lockfiles is known and non-blocking for this experiment |
| Real-token workflow after canvas centering | `FIGMA_ACCESS_TOKEN=<token> node --experimental-strip-types ./run-experiment-01-workflow.mjs` | Pending | Required before archiving if the final screenshot/diff must include the wide-browser centering fix |

Validation rule:

- A slice can be locally acceptable with targeted tests only when the full-suite failure is explicitly listed here.
- Archive readiness requires either a fully green matrix or an explicit accepted disposition for every non-green row.

## Runtime Environment And Warnings

The current workflow is sensitive to local runtime details, especially because it runs TypeScript sources directly and installs generated-project dependencies during the workflow.

Observed environment:

- Node.js: `v24.19.0`.
- npm: `11.17.0`.
- TypeScript execution mode: `node --experimental-strip-types`.
- Generated project dependencies: `next` `^15.0.0`, `react` `^19.0.0`, `react-dom` `^19.0.0`, `@next/font` `^14.2.15`.
- Observed Next.js build version: `15.5.23`.
- Preview server URL: `http://127.0.0.1:3101/`.

Known runtime warnings/noise:

- `next build` warns that multiple lockfiles exist and infers the workspace root from the repo-level `package-lock.json`. This has not blocked the experiment build, but it can affect output tracing assumptions.
- `npm install` previously reported `3 high severity vulnerabilities`. This was dependency audit noise for the generated project workflow, not the cause of visual mismatch.
- npm warned that `sharp@0.34.5` has install scripts not covered by `allowScripts`. This did not block the observed build, but productionizing the workflow should make image/runtime dependency approval explicit.
- Playwright must be available in the generated-project dependency context for screenshot capture. Running browser capture from an arbitrary repo-level eval context previously caused a missing-package failure.
- Port `3101` is hard-coded for the local preview in this experiment. Future workflows should avoid stale-port conflicts or make the port configurable.

Environment lesson:

- Treat runtime warnings as separate from visual mismatch unless they affect build, browser capture, asset loading, or screenshot dimensions.
- Record dependency/runtime warnings in the delivery report or retrospective instead of silently normalizing them away.

## Commit Milestones

These commits are useful anchors when reconstructing how the workflow evolved. They do not replace OpenSpec evidence, but they make archaeology easier.

| Commit | Message | Capability Milestone |
| --- | --- | --- |
| `1ce74ab` | `feat: init repo` | Repository initialized |
| `71a5835` | `feat: generate req boundary` | Requirement boundary scaffolding introduced |
| `425e44a` | `feat: add artifacts` | Initial experiment artifacts added |
| `104d373` | `chore: add local OpenSpec capabilities` | Local OpenSpec workflow capabilities added |
| `59b3fa1` | `chore: pin local workflow capabilities` | Local workflow capability versions pinned |
| `0922fc3` | `chore: require node 24` | Runtime version expectation established |
| `23f9ede` | `fix: align experiment workflow artifacts` | Experiment artifact paths aligned |
| `7f7918e` | `chore: enable local all-runtime fabric tooling` | Agent Fabric tooling enabled locally |
| `d09e118` | `feat: Complete experiment 01 delivery workflow` | Initial end-to-end delivery workflow completed |
| `6ba1932` | `docs: propose figma source baseline change` | Figma source baseline change proposed |
| `7d18580` | `feat: add figma source evidence contracts` | Figma source evidence contracts added |
| `d5afd72` | `feat: propagate visual verification evidence` | Visual evidence propagated through reports |
| `10175f8` | `feat: include visual evidence in delivery reports` | Delivery reports began carrying visual evidence |
| `b2f6010` | `feat: add executable delivery workflow` | Project-local executable workflow added |
| `43e1df8` | `test: add local delivery workflow artifact` | Local workflow artifact coverage added |
| `93f3aa1` | `test: capture experiment workflow run` | Experiment workflow run evidence captured |
| `f955499` | `docs: archive figma source baseline change` | Baseline Figma source change archived |
| `c1112ad` | `feat: improve figma generation quality workflow` | Generation-quality workflow improved before the current uncommitted visual-fidelity slices |

Commit-mapping lesson:

- Future retrospectives should record the commit hash when each major capability lands, not only the final artifact path.
- When an active change spans many small slices, commit messages should name the pipeline capability, not the visual symptom alone.

## Figma Source Inventory

Current Experiment 01 source material is intentionally explicit so the workflow can be rerun and audited.

### Figma Reference

- Figma URL: `https://www.figma.com/design/Z2fXVaBu6OD7YBXa2LXhPW/Simple-Light--Community-?node-id=201-2&t=m9lY5LzuBTCHF8Q0-1`.
- File key: `Z2fXVaBu6OD7YBXa2LXhPW`.
- Root node id: `201:2`.
- Source id: `cruip-simple-light`.
- Requirement id: `REQ-EXP01-CRUIP`.

### Targeted Figma Export Nodes

The active workflow requests targeted provider exports for complex visual regions and chrome assets:

- Hero/product and decorative regions: `201:282`, `201:305`, `201:306`, `201:310`, `201:311`, `201:8`, `201:61`, `201:71`, `201:256`, `201:295`, `201:316`, `201:329`.
- Footer/logo/social chrome: `201:498`, `201:483`.

These node ids are configuration, not generated business code. They should be changed only when the source design or export strategy changes.

### Source Artifact Paths

- Node tree: `examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json`.
- Source metadata: `examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/metadata.json`.
- Baseline PNG: `examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/figma-frame.png`.
- Exported source assets: `examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/assets/`.
- Generated Design IR: `examples/experiment-01-cruip-simple-light/artifacts/design-ir.json`.
- Generated browser screenshot: `examples/experiment-01-cruip-simple-light/artifacts/screenshots/home-workflow.png`.
- Visual diff: `examples/experiment-01-cruip-simple-light/artifacts/diff/home-workflow.png`.
- Verification report: `examples/experiment-01-cruip-simple-light/artifacts/verification-report.json`.
- Deploy dry-run manifest: `examples/experiment-01-cruip-simple-light/artifacts/deploy-dry-run.json`.
- Delivery report: `examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json`.

Current artifact hashes:

- Node tree SHA-256: `6ee1f068562d3aa80aef29a69dff66bcdd889af4b2b3a7e46e97ec35ac509154`.
- Baseline PNG SHA-256: `4b27f5a43fcd1967a995d90e1279b0ca49a214dc1f6f49107ab61f184a0c971d`.
- Source captured at: `2026-08-26T08:24:31.526Z`.
- Verification report generated at: `2026-08-26T09:21:45.855Z`.

Hash lesson:

- A mismatch metric is meaningful only with its source artifact hashes. If Figma source artifacts are refreshed, compare against the new hashes before comparing mismatch ratios.

### Coverage Caveat

The current Design IR text coverage intentionally does not mean every Figma text node is semantically rendered.

- Total source text nodes: `54`.
- Mapped semantic text nodes: `29`.
- Unmapped text nodes: `25`.
- Source-backed section node ids: `201:446`, `201:281`, `201:4`, `201:250`, `201:263`, `201:458`.
- Unmapped text node ids: `201:10`, `201:11`, `201:17`, `201:18`, `201:30`, `201:31`, `201:33`, `201:34`, `201:40`, `201:41`, `201:51`, `201:52`, `201:66`, `201:67`, `201:227`, `201:228`, `201:236`, `201:237`, `201:245`, `201:246`, `201:261`, `201:262`, `201:318`, `201:319`, `201:320`.
- Current ambiguity count: `0`.

Interpretation:

- Some unmapped text nodes are covered by provider-backed visual-region exports or are decorative/detail text that should not be duplicated semantically.
- If future work changes covered-content suppression, compare both `mapped` and `unmapped` counts and inspect whether duplicated text reappears in generated output.
- Text coverage should be interpreted alongside asset coverage, not as an isolated completeness percentage.

### Source Font Assets

- Font manifest: `examples/experiment-01-cruip-simple-light/source/fonts/manifest.json`.
- License: `examples/experiment-01-cruip-simple-light/source/fonts/OFL-1.1.txt`.
- Available source fonts: `Inter-Regular.woff2`, `Inter-Medium.woff2`, `Inter-Bold.woff2`, `InterTight-Bold.woff2`.
- Enabled by default in Experiment 01: only `InterTight-Bold.woff2`, as `Inter Tight` weight `700`.

### Runtime Commands

- Full real-token delivery: `FIGMA_ACCESS_TOKEN=<token> node --experimental-strip-types ./run-experiment-01-workflow.mjs`.
- Syntax check: `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs`.
- Generated app build: `cd examples/experiment-01-cruip-simple-light/generated/cruip-simple-light && npm run build`.
- Do not print, commit, or persist `FIGMA_ACCESS_TOKEN`.

Fast reuse-source workflow note:

- `packages/delivery-runner` supports `source.mode = 'reuse'` with a `metadataPath`, but `run-experiment-01-workflow.mjs` currently exposes only `figma-api` when `FIGMA_ACCESS_TOKEN` is set and `manual-fallback` otherwise.
- During this iteration, reuse-source runs were performed through small local Node snippets that called `runLocalDeliveryWorkflow` directly with `source: { mode: 'reuse', metadataPath: 'examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/metadata.json' }`.
- There is no stable project-local CLI flag for reuse-source yet. Productize this as a follow-up if fast local iteration should be a first-class workflow.

### Screenshot And Viewport Contract

- Automated screenshot capture uses Chromium through Playwright.
- The screenshot viewport is derived from Design IR page dimensions: `viewport.width = designIr.page.width`, `viewport.height = designIr.page.height`.
- Current page dimensions are `1440 x 4083`.
- Screenshot capture uses `fullPage: false`, so the captured image is the configured viewport, not an arbitrarily scrolling full-page capture.
- The automated diff compares the Figma baseline PNG against `home-workflow.png` at the same dimensions; if dimensions differ, visual comparison blocks instead of producing a misleading ratio.
- Manual Chrome review on a viewport wider than `1440px` is a different validation surface. It exposed the left-aligned fixed-canvas issue even though the automated same-size screenshot diff was already below threshold.

## Iteration Timeline

### 1. Make The Workflow Executable

Early work focused on turning the requirement into an executable local workflow instead of manually inspecting generated files.

Key outcomes:

- Added a project-local workflow entrypoint: `run-experiment-01-workflow.mjs`.
- Connected source ingest, Design IR generation, project generation, build, browser screenshot, visual diff, deploy dry-run, and delivery report.
- Made `delivery-runner` the end-to-end acceptance surface rather than treating reports or generated code as the final result.
- Established that source artifacts should be reproducible from Figma API when `FIGMA_ACCESS_TOKEN` is available, while manual fallback remains explicit fallback evidence.

Observed pattern:

- Before a workflow exists, visual quality debates are subjective.
- After the workflow exists, each improvement can be judged by a comparable mismatch ratio and by concrete artifacts.

Hardening learned from failures:

- The workflow originally depended on ad hoc commands and local assumptions; making `run-experiment-01-workflow.mjs` the single entrypoint removed ambiguity about how to run the full loop.
- A Playwright import failure showed that browser capture must execute in the generated project or declared dependency context, not from an arbitrary repo-level eval context.
- A Figma `fetch failed` run showed that token-backed source ingest needs clear secret-safe errors and that credentials should remain runtime-only.
- After source artifacts were refreshed, the generated site still needed to be regenerated; source ingest without generator rerun is not useful delivery evidence.
- User-visible workflow instructions matter: if the workflow exists, the answer to “how do I see the final effect?” should be one command, not a collection of partial package commands.

### 2. Replace Placeholder Generation With Source-Backed Structure

The first quality bottleneck was structural. The generated page initially behaved like a simplified placeholder page, while the Figma baseline was a complete landing page.

Key outcomes:

- Expanded Figma source ingestion so the workflow could preserve node tree, metadata, baseline image, and exportable assets.
- Added Design IR extraction for major landing-page sections: header, hero, feature areas, CTA, and footer.
- Generated a multi-section Next.js page instead of a single placeholder hero.
- Removed broken placeholder image behavior for Figma-derived visuals.

Observed pattern:

- Large mismatch reductions come first from coverage: section count, text mapping, and asset presence.
- Pixel-level tweaks are premature until the generated page has the same major regions as the design.

### 3. Add Provider Asset Exports For Hard-To-Rebuild Visuals

Some visual regions were too complex to rebuild semantically in early passes: product preview, integration graphics, decorative orbit assets, logos, and social icon clusters.

Key outcomes:

- Added export node IDs to request targeted Figma raster assets.
- Preserved provider export metadata and failure diagnostics.
- Copied exported assets into generated project `public/assets/design-ir/`.
- Kept source-backed visual regions as images while preserving primary text and CTAs as semantic HTML/CSS.

Observed pattern:

- Provider-rendered assets are useful for complex decorative composites.
- They should not become a full-page screenshot shortcut.
- They should be bounded, traceable, and owned by logical Design IR sections.

Probe conclusions:

- Region crop and hide/show probes were useful for locating whether mismatch came from hero chrome, terminal/product preview, footer icons, decorative lines, avatars, or text.
- Those probes should remain decision support, not final evidence, unless their conclusions are summarized in documentation.
- The durable outcome was not any one probe image; it was the generalized rule that complex decorative visual regions can be provider-backed while primary semantic content remains generated HTML/CSS.

### 4. Fix Composite Ownership And Duplicate Rendering

After adding more exports, visual regions could overlap logical sections or duplicate nested text/icons.

Key outcomes:

- Added overlap-aware ownership so composite exports attach to the strongest logical section.
- Added ambiguity handling for low-confidence ownership instead of silently forcing links.
- Suppressed decorative text/icons covered by visual-region exports.
- Preserved primary headings, body copy, and CTAs outside composite export bounds.

Observed pattern:

- Asset export coverage creates a second-order problem: duplicate rendering.
- The fix belongs in Design IR ownership and generator rendering rules, not in generated page edits.
- Every asset needs a render role: semantic, visual-region, fallback, deferred, or non-renderable evidence.

### 5. Improve Text Fidelity

Once layout and assets were close, remaining differences were dominated by text rendering.

Key outcomes:

- Preserved explicit Figma newlines as semantic `<br />` line breaks.
- Prevented button labels from wrapping when the source label was single-line.
- Preserved Figma `textAlignHorizontal` as Design IR typography metadata.
- Applied deterministic centered-text fallback compensation where browser fallback font rendering differed from the source.
- Disabled fallback button padding for source-positioned buttons so Figma frame dimensions controlled the box.

Observed pattern:

- Text fidelity is a chain: source metadata → Design IR typography → generator CSS → browser rendering.
- Fixing only the final CSS hides useful source evidence and makes future sources harder.
- Font metrics, alignment, line breaks, and button box sizing are separate variables and should be probed independently.

Probe conclusions:

- Text offset probes showed that very small x/y shifts can change mismatch after large structural gaps are solved.
- Font-weight probes showed that changing weight globally can improve one region while worsening another.
- Text shadow/stroke opacity probes did not justify broad generated CSS changes without source-backed evidence.
- The accepted fixes were the ones that generalized: preserve explicit newlines, preserve source text alignment, and keep source-positioned button dimensions exact.

### 6. Add Local Font Asset Support Carefully

Font support was not a simple “load all matching fonts” win. Loading all downloaded Inter variants made visual diff worse, while enabling only `Inter Tight` 700 gave a small positive improvement.

Measured font probes:

- No explicit fonts: `0.009320658829292188`.
- Inter only: `0.012200995999673442`.
- Inter Tight only: `0.00924021008517702`.
- Display only: `0.011997918197403869`.
- Inter Tight + Display: `0.011917469453288703`.
- All downloaded fonts: `0.011349225787139086`.

Key outcomes:

- Downloaded OFL-licensed `Inter` and `Inter Tight` `.woff2` source assets into `examples/experiment-01-cruip-simple-light/source/fonts/`.
- Added source font manifest and license evidence.
- Added generator support to copy declared font assets into generated `public/fonts/`.
- Emitted `@font-face` rules from Design IR source artifact declarations.
- Enabled only validated positive-impact `Inter Tight` 700 in the default Experiment 01 workflow.

Observed pattern:

- Font family names from design tools are not sufficient proof that loading a font improves pixel match.
- Font changes must be measured as isolated variants.
- Keep downloaded assets available as source evidence, but enable only variants proven to improve the target workflow.

### 7. Fix Browser Preview Centering

A late manual Chrome review found that the whole page looked left-aligned on a wide monitor.

Root cause:

- Source-coordinate sections used 1440px Figma canvas coordinates.
- The generated outer page shell used `width: 100%`.
- On wide browser viewports, the 1440px coordinate system effectively started at the browser's left edge instead of being centered as a canvas.

Key outcomes:

- Generated source-coordinate pages now emit the Figma page width as the shell's natural width.
- The page shell uses automatic horizontal margins for wide viewports.
- Section, text, button, and asset coordinates remain relative to the original source page canvas.

Observed pattern:

- Screenshot diff at a fixed viewport can pass while manual browser review exposes responsive or wide-screen framing issues.
- Preview ergonomics are part of delivery quality, not only pixel diff quality.

## What Worked

### Metric-Driven Slices

The most effective iteration style was:

1. Run the full or reuse-source workflow.
2. Inspect screenshot and diff artifacts.
3. Pick one dominant mismatch region.
4. Form one hypothesis.
5. Add a targeted failing test at the right package boundary.
6. Implement the smallest source/workflow/generator fix.
7. Re-run package tests and workflow evidence.
8. Record the metric movement.

This kept changes reviewable even when the visual goal was broad.

### Root-Cause Fixes Instead Of Generated Page Edits

The generated app was useful as an inspection artifact, but it was not the right place to hand-edit fixes.

Durable fixes landed in:

- `packages/source-adapters` for source artifact completeness and provider export evidence.
- `packages/design-understanding` for Design IR extraction, ownership, typography, and ambiguity recording.
- `packages/project-generator` for maintainable HTML/CSS output and asset/font copying.
- `packages/delivery-runner` for workflow orchestration and report continuity.
- `run-experiment-01-workflow.mjs` for Experiment 01 configuration and source asset selection.

## Implementation Surface

The current uncommitted visual-fidelity work touched these core implementation surfaces:

- `packages/source-adapters/src/index.ts`: Figma API source artifact and provider export handling.
- `packages/source-adapters/test/preserve-source-artifact.test.ts`: source adapter regression coverage.
- `packages/design-understanding/src/index.ts`: Design IR extraction, coverage, source bounds, visual ownership, typography, and ambiguity behavior.
- `packages/design-understanding/test/design-ir-v0.test.ts`: Design IR regression coverage for section extraction, exports, text, visual styles, and ambiguity.
- `packages/project-generator/src/index.ts`: generated Next.js output, source-positioned rendering, asset/font copying, local `@font-face`, and source canvas centering.
- `packages/project-generator/test/nextjs-generator.test.ts`: generator regression coverage for assets, text, buttons, backgrounds, fonts, and canvas centering.
- `packages/delivery-runner/src/index.ts`: end-to-end workflow contracts, Design IR creation path, source font propagation, verification/report evidence.
- `packages/delivery-runner/test/delivery-report.test.ts`: workflow/report regression coverage, including the currently known full-suite failure.
- `run-experiment-01-workflow.mjs`: Experiment 01 workflow configuration, selected Figma export node ids, source font asset selection, build/install/browser execution, screenshot capture.
- `openspec/changes/improve-hero-feature-composite-visual-coverage/`: active requirements, design, and task ledger for the visual-fidelity follow-up.

Generated/evidence surfaces changed by reruns:

- `examples/experiment-01-cruip-simple-light/artifacts/` for source artifacts, Design IR, screenshots, diffs, reports, and probe outputs.
- `examples/experiment-01-cruip-simple-light/generated/cruip-simple-light/` for generated app files and generated public assets/fonts.
- `examples/experiment-01-cruip-simple-light/source/fonts/` for source font evidence and licenses.

Implementation-surface lesson:

- If a future slice changes only generated output, it is probably patching the symptom. If it changes source/IR/generator contracts and generated output follows from rerun, it is probably durable.

### OpenSpec As An Iteration Ledger

OpenSpec worked best when each follow-up slice updated the active change with the behavior being locked down.

Useful OpenSpec practice:

- Keep the active change while the work is still improving one coherent capability.
- Add new requirements/scenarios when the intended behavior expands.
- Add tasks for each safe delivery point.
- Archive only when the capability is stable enough that future work should be treated as a new delta.

OpenSpec change-management lessons:

- Do not reopen an archived change just because the same product requirement keeps evolving. Archived changes are historical evidence; follow-up work should usually become a new change that modifies or extends the already-promoted spec.
- Keep using the same active change when the slices are still completing one coherent capability and the review/acceptance surface has not changed.
- Open a new change when the goal changes, the affected capability boundary changes materially, the previous change has been archived, or the new work needs a different acceptance conversation.
- If an active change includes delta specs for multiple requirements, that is acceptable only when the same implementation slice genuinely affects both specs. The risk is duplicated wording or unclear ownership, so each spec delta should state exactly what behavior it owns.
- When old specifications are wrong, amend the main spec through a new change instead of editing archived evidence directly. Keep the archived record immutable unless correcting a purely clerical documentation error.
- Use tasks as a running ledger of safe delivery points. A long-running quality effort can add new task sections as new facts appear, but each section should still end in verifiable evidence.

### Agent Fabric Boundary Management

The visual-fidelity work crossed several project boundaries, but each fix still had a primary owner.

Useful ownership split:

- `source-adapters`: Figma URL parsing, token-backed API fetches, baseline image capture, provider node export artifacts, metadata, hashes, and token redaction.
- `design-understanding`: source-to-Design-IR normalization, recursive section extraction, section ownership, text and button bounds, typography metadata, coverage metrics, and ambiguity reporting.
- `project-generator`: framework-specific Next.js output, source-positioned HTML/CSS, copied asset/font files, page shell behavior, and generated project cleanliness.
- `verification-loop`: browser rendering, screenshots, image diff, thresholds, known differences, and visual blockers.
- `deployment-adapters`: deploy dry-run evidence and handoff metadata.
- `delivery-runner`: orchestration, step artifact preservation, workflow input/output contracts, and final delivery report.

Rule of thumb:

- Diagnose the gap at the artifact boundary where evidence first becomes wrong.
- Patch the package that owns that boundary.
- Only touch multiple packages in one slice when the contract itself must flow across package boundaries, such as source font assets from workflow input to Design IR to generated project files.
- Keep generated app output as evidence and inspection material, not the primary fix location.

### Real-Token Runs As Acceptance Evidence

Reuse-source runs were fast and useful for local iteration, but real-token workflow runs were the acceptance evidence for source-ingest changes.

Useful distinction:

- Use `source.mode = reuse` or existing artifacts for fast generator and verification loops.
- Use `FIGMA_ACCESS_TOKEN=... node --experimental-strip-types ./run-experiment-01-workflow.mjs` before claiming Figma API behavior works.
- Never persist or print the token.

## What Did Not Work Well

### Loading More Fonts Blindly

Loading all available matching fonts worsened the visual diff. Font rendering changed text widths and alignment enough to offset any family-name correctness.

Lesson:

- Treat font selection as an experiment with explicit before/after metrics.
- Prefer narrow enablement over broad matching.

### Relying Only On Pixel Diff

Pixel diff was essential, but it did not catch the wide Chrome left-alignment issue immediately because the automated screenshot used a fixed viewport aligned to the comparison baseline.

Lesson:

- Add manual or automated wide-viewport preview checks for source-coordinate pages.
- Record whether the generated page is meant to behave as a centered fixed design canvas or a responsive layout.

### Accumulating Probe Artifacts

Probe images and ad-hoc analysis directories were useful during debugging, but they made the working tree noisy.

Lesson:

- Keep temporary probes under a predictable ignored or disposable directory.
- Promote only final evidence artifacts that support the delivery report.
- Clean probe artifacts before commit or archive.

### Current Workspace Hygiene

The current working tree contains a mixture of implementation changes, generated evidence, source evidence, and disposable probes. This is expected during rapid visual iteration, but it is risky before commit/archive.

Observed categories:

- Modified package code and tests: `packages/source-adapters`, `packages/design-understanding`, `packages/project-generator`, and `packages/delivery-runner`.
- Modified workflow entrypoint: `run-experiment-01-workflow.mjs`.
- Modified active OpenSpec change: `openspec/changes/improve-hero-feature-composite-visual-coverage/`.
- Untracked earlier follow-up change evidence: `openspec/changes/improve-figma-api-section-and-asset-coverage/`.
- Untracked requirement and retrospective docs: `docs/requirements/figma-api-section-and-asset-coverage.md`, `docs/experiments/experiment-01-visual-fidelity-iteration-retrospective.md`.
- Untracked source fonts: `examples/experiment-01-cruip-simple-light/source/fonts/`.
- Generated provider assets: `examples/experiment-01-cruip-simple-light/generated/cruip-simple-light/public/assets/design-ir/*-node-export.png`.
- Deleted stale generated fallback SVG assets under `examples/experiment-01-cruip-simple-light/generated/cruip-simple-light/public/assets/design-ir/`.
- Many disposable probe outputs under `examples/experiment-01-cruip-simple-light/artifacts/`, including crop analysis, font probes, text probes, hide/show probes, and restart/weight probes.
- An untracked `docs/experiments/proposal.md` file is present and should be reviewed before any broad `git add`.

Before commit:

- Do not run `git add .` blindly.
- Stage package code/tests, active OpenSpec files, source font evidence, and requirement/retrospective docs intentionally.
- Decide whether final generated experiment artifacts should be committed as golden evidence for this repo. If yes, stage only the latest accepted `design-ir.json`, screenshot, diff, verification report, delivery report, deploy dry-run, generated page/CSS/package files, generated provider assets, and generated font files.
- Default to not staging probe artifacts unless their evidence is summarized in a durable analysis document.
- Either delete, ignore, or intentionally document probe artifacts.
- Decide whether generated experiment output is meant to be committed as golden evidence or kept as local run output.
- Re-run `git status --short` and inspect every untracked file before committing.

### Hidden Test Debt During Green Targeted Runs

Targeted tests were effective for slice velocity, but full-package tests still matter. At the time of this retrospective, `cd packages/delivery-runner && npm test` reports `13 / 14` passing with one known failure: `passes selected Figma API export node ids through workflow and reports provider assets`.

Lesson:

- A targeted pass is enough to move a slice forward only when the failing full-suite test is explicitly known, unrelated, and tracked.
- Before archive, either fix the failing test or document why it is expected to fail and how it will be resolved.
- Do not claim “all tests pass” unless the full command was run and the output confirms it.

### Source Refresh Without Regeneration

Refreshing Figma source artifacts alone did not update the visible website. The generated project had to be regenerated from the refreshed Design IR before browser review was meaningful.

Lesson:

- The acceptance surface is the complete workflow, not any individual stage.
- Any change to source artifacts, Design IR, generator logic, asset selection, or fonts must be followed by generated project refresh before visual review.
- Workflow commands should make this order hard to skip.

## Reusable Rules For Future Visual-Fidelity Work

### Rule 1: Start With Coverage, Then Optimize Pixels

Do not chase pixel-perfect typography or spacing while the generated page is missing sections, assets, or major text.

Recommended order:

1. Source completeness.
2. Section extraction.
3. Asset references and exports.
4. Semantic text and buttons.
5. Layout coordinates.
6. Typography details.
7. Responsive/manual preview behavior.

### Rule 2: Every Visual Gap Needs An Owner

When a mismatch is found, classify it before fixing:

- Source gap: Figma API did not fetch the required data.
- IR gap: source data exists but was not represented in Design IR.
- Generator gap: Design IR exists but generated HTML/CSS lost intent.
- Runtime gap: build/browser/font/environment behavior differs from assumptions.
- Verification gap: screenshot, diff, or report does not measure the right thing.

This prevents fixes from landing in the wrong package.

### Rule 3: Use Provider Exports For Composite Visuals, Not For Whole Pages

Provider exports are appropriate when:

- The region is mostly decorative or hard to reconstruct semantically.
- The export is bounded to a logical visual region.
- Primary text and CTAs remain semantic when practical.
- The export has traceable source refs and file evidence.

Provider exports are inappropriate when:

- They replace the entire page.
- They hide all maintainable content.
- They bypass Design IR instead of enriching it.

### Rule 4: Preserve Source Coordinates Until A Responsive Strategy Exists

For this experiment, source-coordinate rendering is the correct bridge from Figma to browser.

Required behavior:

- Use the Figma page width as the natural canvas width.
- Center the canvas in wider browsers.
- Keep all source-relative section and child coordinates unchanged.
- Avoid recalculating source coordinates against viewport width unless a separate responsive-layout requirement exists.

### Rule 5: Keep The Workflow Re-Runnable

A visual improvement is not complete unless it survives the end-to-end workflow.

Minimum evidence before handoff:

- Package tests for the changed boundary.
- `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs`.
- `openspec validate <change-id> --strict`.
- Agent Fabric verification.
- Full workflow report with fresh screenshot and visual diff when the change affects output.

### Rule 6: Separate Probe Evidence From Delivery Evidence

During visual optimization, probes are necessary but should not become the product state.

Artifact categories:

- Source evidence: Figma node tree, metadata, baseline image, provider-exported assets, source font manifest, and licenses. These are candidates for commit when they are canonical for the experiment.
- Generated evidence: Design IR, generated Next.js output, screenshot, diff, verification report, deploy dry-run, and delivery report. These are candidates for commit when they represent the accepted run.
- Probe evidence: crop directories, one-off screenshots, font-family probes, text-offset probes, hide/show experiments, and local comparison scratch files. These should be ignored, cleaned, or explicitly moved into analysis docs if they support a decision.
- Runtime byproducts: build logs, package install noise, Next.js cache, and temporary browser output. These should not drive product decisions unless referenced by a failure report.

Before committing or archiving:

- Keep canonical source and final delivery artifacts.
- Remove or ignore disposable probes.
- Do not remove evidence that explains a decision unless the decision is copied into a durable document.

### Rule 7: Define Stop Criteria Before The Next Micro-Optimization

Once the mismatch is below the configured threshold, continued optimization should require a reason beyond “the number can still move.”

Continue only when at least one condition is true:

- A user-visible defect remains, such as wide-browser left alignment.
- A high-impact region is still visibly wrong and has a clear owner package.
- The fix generalizes into a reusable pipeline capability.
- The change removes a blocker, broken asset request, source export failure, or review-gate ambiguity.

Stop or open a new change when:

- The remaining diff is dominated by antialiasing, minor font rasterization, or browser rendering differences.
- The next improvement would require hand-editing generated business output.
- The next improvement changes the product goal, for example moving from fixed source-coordinate rendering to responsive layout synthesis.
- The current OpenSpec change is already ready for archive and new work would obscure its acceptance evidence.

## Recommended Slice Template

Use this for future visual quality slices:

```text
Slice: <dominant mismatch or capability>

Hypothesis:
- <One sentence explaining why this mismatch exists.>

Owner package:
- <source-adapters | design-understanding | project-generator | verification-loop | delivery-runner>

Test first:
- <Exact failing test that proves the missing behavior.>

Implementation:
- <Smallest durable source/IR/generator/workflow change.>

Evidence:
- <Package tests>
- <Known full-suite failures, if any>
- <Workflow run mode: reuse-source or figma-api>
- <Mismatch before/after>
- <Artifacts to inspect>

OpenSpec update:
- <Requirement/scenario/task added or checked off.>
```

## Current State

The active quality change has reached a good local delivery point:

- The full Figma API-backed workflow can produce source artifacts, Design IR, generated Next.js output, browser screenshot, visual diff, and delivery report.
- The latest mismatch ratio is below the configured threshold.
- The generated wide-screen preview now centers the source design canvas.
- Remaining gaps are likely smaller typography, antialiasing, or source/export fidelity issues rather than missing end-to-end pipeline capability.
- OpenSpec task state for `improve-hero-feature-composite-visual-coverage` is functionally complete: all task sections are checked off, and the change is in the “ready to archive after review/final evidence” phase.

Evidence layering:

- The latest mismatch/pass status comes from the latest recorded real-token workflow report.
- The wide-screen centering statement comes from a post-report generator fix, regenerated local output, targeted generator tests, and generated app build.
- A final real-token workflow rerun must unify those two evidence layers before archive.

Known caveat:

- The `packages/delivery-runner` full test suite currently has one known failure in `passes selected Figma API export node ids through workflow and reports provider assets`. This should be resolved or explicitly dispositioned before archiving the active change.

## Suggested Next Steps

Before archiving the active change:

1. Clean or intentionally ignore temporary probe artifacts.
2. Run one final real-token workflow after the canvas-centering fix.
3. Confirm the final rerun refreshes `examples/experiment-01-cruip-simple-light/artifacts/verification-report.json`, `examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json`, `examples/experiment-01-cruip-simple-light/artifacts/screenshots/home-workflow.png`, and `examples/experiment-01-cruip-simple-light/artifacts/diff/home-workflow.png`.
4. Confirm final rerun fields: `sourceMode=figma-api`, `visualDiff.status=passed`, `reviewGate=false`, `readyForReview=true`, empty blockers, and mismatch at or below `0.01`.
5. Record the final mismatch ratio in the change notes or delivery report.
6. Review the generated screenshot manually in both the automated viewport and a wider Chrome window.
7. Run `cd packages/delivery-runner && npm test` and resolve or disposition the known provider-asset test failure.
8. Decide which source and generated artifacts are canonical commit evidence, and remove disposable probe artifacts.
9. Archive the OpenSpec change only after the final evidence is accepted.
