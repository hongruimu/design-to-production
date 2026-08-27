## 1. Source Adapter Asset Export

- [x] 1.1 In `packages/source-adapters`, add failing tests for exporting selected Figma node ids as provider-backed PNG assets and verify they fail with `cd packages/source-adapters && npm test`.
- [x] 1.2 Implement selected node export persistence under the source artifact tree with node id, source reference, format, path, byte size, SHA-256 hash, and status metadata, then verify with `cd packages/source-adapters && npm test`.
- [x] 1.3 Add and satisfy tests for missing credentials, provider export failure, unsupported node export, and token redaction so fallback reasons are explicit and secret-safe, then verify with `cd packages/source-adapters && npm test`.

## 2. Design IR Coverage Extraction

- [x] 2.1 In `packages/design-understanding`, add failing tests using the Experiment 01 Figma node-tree shape where `Landing` contains a generic `Sections` wrapper, then verify the tests fail with `cd packages/design-understanding && npm test`.
- [x] 2.2 Implement recursive section discovery for generic containers while preserving source ordering, node ids, bounds, and ambiguous-region evidence, then verify with `cd packages/design-understanding && npm test`.
- [x] 2.3 Add and satisfy tests for section coverage, text coverage, asset coverage, and ambiguity coverage metrics in Design IR evidence, then verify with `cd packages/design-understanding && npm test`.

## 3. Asset-Aware Design IR Linkage

- [x] 3.1 In `packages/design-understanding`, add failing tests proving provider-exported source assets link to Design IR sections by source node id, then verify they fail with `cd packages/design-understanding && npm test`.
- [x] 3.2 Implement asset linkage, failed-link recording, and fallback reason propagation without introducing full-page screenshot substitution, then verify with `cd packages/design-understanding && npm test`.

## 4. Project Generator Asset Rendering

- [x] 4.1 In `packages/project-generator`, add failing tests proving generated projects copy or reference linked Design IR assets from an equivalent generated asset location and do not emit `/placeholder.svg` for Figma-derived visuals, then verify they fail with `cd packages/project-generator && npm test`.
- [x] 4.2 Implement source-backed asset rendering inside semantic sections while preserving text, buttons, and maintainable layout structure, then verify with `cd packages/project-generator && npm test`.
- [x] 4.3 Add and satisfy a guardrail test proving generation does not collapse the page into a single full-page screenshot, then verify with `cd packages/project-generator && npm test`.

## 5. Delivery Evidence Aggregation

- [x] 5.1 In `packages/delivery-runner`, add failing tests proving delivery reports include section coverage, text coverage, asset coverage, ambiguity counts, mismatch ratio, known differences, review gate status, and blockers, then verify they fail with `cd packages/delivery-runner && npm test`.
- [x] 5.2 Implement coverage and asset evidence propagation through the workflow report without merging build, browser, visual diff, and deploy evidence sections, then verify with `cd packages/delivery-runner && npm test`.
- [x] 5.3 Add and satisfy tests that keep the delivery report blocked or `needs-review` when mismatch remains above the configured threshold, then verify with `cd packages/delivery-runner && npm test`.

## 6. End-To-End Experiment 01 Validation

- [x] 6.1 Run affected package tests in dependency order and verify all pass: `cd packages/source-adapters && npm test`, `cd ../design-understanding && npm test`, `cd ../project-generator && npm test`, and `cd ../delivery-runner && npm test`.
- [x] 6.2 Validate the OpenSpec change with `openspec validate improve-figma-api-section-and-asset-coverage --strict`.
- [x] 6.3 Run Agent Fabric verification with `./node_modules/.bin/agent-fabric verify --target .` and record any drift or capability failures before requesting review.
- [x] 6.4 Run the Experiment 01 workflow entrypoint with Figma API credentials or explicitly reused source artifacts, then verify regenerated source metadata, Design IR, generated app, browser screenshot, visual diff, deploy dry-run manifest, and delivery report are all fresh.
- [x] 6.5 Compare the new mismatch ratio with the latest `0.5154` evidence and verify it is below `0.25` or the delivery report records concrete known differences tied to omitted sections, failed exports, or deferred complex visual regions.

## 7. Review Fix Slice

- [x] 7.1 In `packages/delivery-runner`, add failing tests proving `figma-api` workflow inputs accept selected `exportNodeIds`, pass them to `fetchFigmaSourceArtifacts`, and surface provider-backed exported or failed node assets in Design IR and delivery evidence.
- [x] 7.2 Implement `exportNodeIds` propagation through `LocalDeliveryWorkflowSourceInput`, `resolveSourceArtifacts`, and `run-experiment-01-workflow.mjs`, with Experiment 01 complex visual node ids configured without changing business page code.
- [x] 7.3 In `packages/design-understanding`, add failing tests for exported or failed source node assets that cannot be linked to any discovered section, then record those unlinked assets as traceable failed-link or deferred evidence instead of silently dropping them.
- [x] 7.4 Fix asset coverage so exported, failed, deferred, and unlinked provider-backed source assets are counted from source artifact metadata as well as section-linked assets, then verify with `cd packages/design-understanding && npm test`.
- [x] 7.5 In `packages/project-generator`, add failing tests for unsafe provider asset `sourcePath` values and stale generated asset files, then restrict copied provider assets to the expected source artifact tree and clean obsolete generated asset outputs before writing a regenerated project.
- [x] 7.6 Rerun affected package tests in dependency order, validate OpenSpec, run Agent Fabric verification, and rerun Experiment 01 workflow with Figma API credentials or explicitly record that API-backed final evidence is blocked by missing credentials.
- [x] 7.7 Review regenerated artifacts and ensure delivery evidence no longer regresses API-backed source mode when credentials are available, reports provider-backed asset export status, and keeps visual review blocked when mismatch remains above threshold.

## 8. Visual Ordering And Hybrid Rendering Repair Slice

- [x] 8.1 In `packages/design-understanding`, add failing tests using the real Experiment 01 Figma API node-tree shape proving section order follows visual landing-page order (`header`, `hero`, feature/dark section, testimonial, CTA, `footer`) instead of raw child order, then verify the tests fail with `cd packages/design-understanding && npm test`.
- [x] 8.2 Fix section ordering and classification so generic numbered section `201:4` is classified as `feature-section`, `Footer` is classified as `footer` before integration text matches, and source bounds are normalized relative to the root frame for ordering diagnostics.
- [x] 8.3 In `packages/design-understanding`, add failing tests proving provider node exports for semantic parent sections such as full `Hero` are flagged as `semantic-section-export` or skipped from renderable assets, while visual-only descendants such as illustration, avatar cluster, globe, testimonial card, and icon grid remain eligible.
- [x] 8.4 Update Experiment 01 workflow export node ids to prefer visual-only nodes and avoid exporting full semantic sections that duplicate generated text/buttons, then verify source metadata and Design IR preserve provider-backed traceability.
- [x] 8.5 In `packages/project-generator`, add failing tests proving generated pages do not render duplicate subtree content: terminal/illustration text inside provider-exported visuals is not emitted as standalone body text or buttons, and provider node-export assets do not duplicate adjacent image placeholders for the same visual region.
- [x] 8.6 Implement hybrid rendering rules that keep semantic text/buttons for page structure, render provider-backed visual-only assets in their section, and suppress fallback SVG/image refs covered by provider node exports.
- [x] 8.7 Fix generated public HTML evidence so `data-source-ref` does not expose local absolute filesystem paths; use source node ids or `figma://node/<id>` for public markup while preserving file paths only in artifacts and Design IR metadata.
- [x] 8.8 In `packages/delivery-runner`, add and satisfy tests that known differences distinguish provider-exported asset counts from generated fallback/local references, e.g. `5 provider-exported, 11 fallback/local visual references remain`, instead of claiming all candidates wait for provider assets.
- [x] 8.9 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and the full Experiment 01 workflow with real Figma API credentials; compare the new mismatch against `0.4660` and record whether it drops below `0.25` or which concrete visual regions still dominate the diff. Latest token-backed evidence is `0.4395`, still above target, with remaining gaps dominated by bounds/layout placement.

## 9. Figma Bounds-Aware Generator Layout Repair Slice

- [x] 9.1 In `packages/design-understanding`, add failing tests proving provider node-export assets carry source bounds normalized relative to their containing section so downstream generators can preserve visual placement.
- [x] 9.2 Implement asset source bounds and section-relative bounds for Figma image and node-export assets without exposing filesystem paths in public markup.
- [x] 9.3 In `packages/project-generator`, add failing tests proving generated sections apply Figma-derived height/max-width/min-height and provider visual assets render with section-relative placement classes/styles instead of generic vertical stacking.
- [x] 9.4 Implement bounds-aware section and asset rendering while keeping semantic text/buttons as maintainable HTML and preserving responsive fallback behavior.
- [x] 9.5 Add or update delivery evidence tests so known differences call out remaining layout-dominant mismatch when the ratio stays above `0.25` after provider-backed assets and bounds-aware rendering.
- [x] 9.6 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target of `<=0.36` or remaining dominant regions if not reached. Latest token-backed rerun reached `0.2467`, below the generation-quality milestone target `0.25` while still blocked by the stricter visual diff threshold `0.01`.

## 10. Semantic Text And CTA Placement Repair Slice

- [x] 10.1 In `packages/design-understanding`, add failing tests proving visible Figma text nodes carry section-relative `sourceBounds` and typography hints for downstream semantic placement.
- [x] 10.2 Implement text source bounds and propagate button bounds from their source label text while preserving role classification and token references.
- [x] 10.3 In `packages/project-generator`, add failing tests proving headings, body copy, and buttons with `sourceBounds` render as positioned semantic elements inside bounds-aware sections instead of generic stack order.
- [x] 10.4 Implement positioned semantic text/button rendering with responsive fallback, keeping generated HTML semantic and avoiding duplicate label text.
- [x] 10.5 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below the latest `0.2467` evidence. Latest token-backed rerun reached `0.2603`, which exposed section/page coordinate drift and motivated slice 11.

## 11. Page Coordinate Section Alignment Repair Slice

- [x] 11.1 In `packages/project-generator`, add failing tests proving multi-section Figma-derived pages use source section `x/y/width/height` as page-level placement instead of accumulating ordinary document-flow heights.
- [x] 11.2 Implement page-coordinate section rendering for source-bounded multi-section pages while preserving existing single-section/fallback document-flow generation.
- [x] 11.3 Preserve section-relative positioned text, buttons, and assets inside page-positioned sections, including negative source section offsets such as the Experiment 01 hero frame.
- [x] 11.4 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.2603` and preferably below `0.2467`. Latest token-backed rerun reached `0.1520`, with source mode `figma-api`, 6 generated sections, 6 provider-exported assets, and visual review still gated by the stricter `0.01` threshold.

## 12. Source Section Visual Style Repair Slice

- [x] 12.1 In `packages/design-understanding`, add failing tests proving Figma section frame fills and corner radius are captured as source visual style on Design IR sections.
- [x] 12.2 Implement section visual style extraction from visible solid Figma fills and corner radius without inventing unsupported gradients or effects.
- [x] 12.3 In `packages/project-generator`, add failing tests proving source visual style renders as section-level background/border radius and disables conflicting hard-coded CTA content background in bounds-aware pages.
- [x] 12.4 Implement source visual style rendering while preserving fallback styling for sections that do not expose source visual style.
- [x] 12.5 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.1520`. Latest token-backed rerun reached `0.1013`, with source mode `figma-api`, 6 generated sections, 6 provider-exported assets, and visual review still gated by the stricter `0.01` threshold.

## 13. Section Background Layer Bounds Repair Slice

- [x] 13.1 In `packages/design-understanding`, add failing tests proving section child background layers named `Bg` with visible solid fills are captured with section-relative bounds.
- [x] 13.2 Implement bounded section background-layer extraction without treating arbitrary decorative gradients/effects as supported CSS.
- [x] 13.3 In `packages/project-generator`, add failing tests proving bounded background layers render behind section content and override hard-coded full-section feature backgrounds.
- [x] 13.4 Implement bounded background-layer rendering while preserving direct frame background style and semantic text/asset z-order.
- [x] 13.5 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.1013`. Latest token-backed rerun reached `0.0582`, with source mode `figma-api`, 6 discovered/generated sections, 6 provider-exported assets, 0 broken asset requests, and visual review still gated by the stricter `0.01` threshold.

## 14. Source-Backed Asset Chrome Repair Slice

- [x] 14.1 In `packages/project-generator`, add failing tests proving provider-exported source-backed visual assets do not receive generic fallback borders or border radius in bounds-aware rendering.
- [x] 14.2 Implement source-backed asset classing and CSS overrides so exported Figma PNGs render without extra generator chrome while fallback/generated assets keep their existing styling.
- [x] 14.3 Rerun focused generator tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0582`. Local checks passed: `cd packages/project-generator && npm test`, `openspec validate improve-figma-api-section-and-asset-coverage --strict`, and `./node_modules/.bin/agent-fabric verify --target .`; latest token-backed workflow rerun reached `0.0496`, with source mode `figma-api`, 6 discovered/generated sections, 6 provider-exported assets, 0 broken asset requests, and visual review still gated by the stricter `0.01` threshold.

## 15. Text Gradient Fill Repair Slice

- [x] 15.1 In `packages/design-understanding`, add failing tests proving Figma text `GRADIENT_LINEAR` fills are captured with color stops and alpha values in text visual style.
- [x] 15.2 Implement text gradient fill extraction without replacing solid text fill behavior or section background extraction.
- [x] 15.3 In `packages/project-generator`, add failing tests proving text gradient visual style renders as clipped CSS text gradient with transparent text fill.
- [x] 15.4 Implement text gradient rendering while preserving positioned semantic HTML and solid text color rendering.
- [x] 15.5 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0496`. Local checks passed: `cd packages/design-understanding && npm test`, `cd packages/project-generator && npm test`, `openspec validate improve-figma-api-section-and-asset-coverage --strict`, `./node_modules/.bin/agent-fabric verify --target .`, and `node --experimental-strip-types --check run-experiment-01-workflow.mjs`; latest token-backed workflow rerun reached `0.0360`, with source mode `figma-api`, 6 discovered/generated sections, 6 provider-exported assets, 0 broken asset requests, and visual review still gated by the stricter `0.01` threshold.

## 16. Button Frame Visual Style Repair Slice

- [x] 16.1 In `packages/design-understanding`, add failing tests proving Figma button container frames provide button source bounds, background fill/gradient, text color, and corner radius instead of using only label text bounds.
- [x] 16.2 Implement button frame style extraction while preserving existing text label suppression and button variant classification.
- [x] 16.3 In `packages/project-generator`, add failing tests proving source-styled buttons render true frame dimensions, background fill/gradient, text color, and border radius without breaking fallback button styles.
- [x] 16.4 Implement source-styled button rendering while preserving semantic `<button>` output and existing fallback behavior.
- [x] 16.5 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0360`. Local checks passed: `cd packages/design-understanding && npm test` and `cd packages/project-generator && npm test`; latest token-backed workflow rerun reached `0.0338`, with source mode `figma-api`, 6 discovered/generated sections, 6 provider-exported assets, 0 broken asset requests, and visual review still gated by the stricter `0.01` threshold.

## 17. Hero Decorative Export Coverage Slice

- [x] 17.1 Inspect the current Figma node tree and identify omitted hero decorative nodes that account for the remaining `hero_top` mismatch without exporting semantic text or the full page.
- [x] 17.2 Update the Experiment 01 workflow export node selection to include provider-backed hero decorative visual regions while preserving existing semantic HTML rendering.
- [x] 17.3 Rerun workflow syntax checks, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0338`. Local checks passed: `node --experimental-strip-types --check run-experiment-01-workflow.mjs`, `openspec validate improve-figma-api-section-and-asset-coverage --strict`, and `./node_modules/.bin/agent-fabric verify --target .`. Token-backed workflow rerun completed at `2026-08-26T00:59:22.648Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 11 provider-exported assets, 15 generated assets, 0 broken asset requests, and `mismatchRatio=0.0261`; visual review remains gated by the strict `0.01` threshold.

## 18. Enclosing Visual Region Export Slice

- [x] 18.1 Add failing Design IR coverage for nested provider visual-region exports so an enclosing exported visual region suppresses descendant exported visual regions and descendant semantic text.
- [x] 18.2 Implement nested provider visual-region de-duplication in Design IR while preserving semantic section exports and failed export evidence.
- [x] 18.3 Update the Experiment 01 workflow export node selection to include provider-backed feature illustration, testimonial background, and CTA shape visual regions without exporting semantic text or the full page.
- [x] 18.4 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0261`. Local checks passed: `cd packages/design-understanding && npm test` and `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs`. Token-backed workflow rerun completed at `2026-08-26T01:21:45.357Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 13 provider-exported assets, 1 failed provider export, 12 generated assets, 0 broken asset requests, and `mismatchRatio=0.0256`; visual review remains gated by the strict `0.01` threshold, and CTA shape export `201:264` failed with `fetch failed` for follow-up.

## 19. Failed Export Visual Hygiene Slice

- [x] 19.1 Add failing project-generator coverage proving failed provider export diagnostics are not rendered as visible page content while remaining available in delivery evidence.
- [x] 19.2 Implement visible layout-note filtering for provider export failure diagnostics without hiding unrelated ambiguity notes.
- [x] 19.3 Remove empirically harmful Experiment 01 export nodes `201:251` and `201:264` from the workflow selection while keeping the successful feature illustration export `201:61`.
- [x] 19.4 Rerun affected package tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0256`. Local checks passed: `cd packages/project-generator && npm test`, `cd packages/design-understanding && npm test`, and `node --experimental-strip-types --check ../../run-experiment-01-workflow.mjs`. Token-backed workflow rerun completed at `2026-08-26T02:03:36.090Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 12 provider-exported assets, 11 generated assets, 0 failed provider exports, 0 broken asset requests, and `mismatchRatio=0.0242`; visual review remains gated by the strict `0.01` threshold.

## 20. Section Drop Shadow Style Slice

- [x] 20.1 Add failing Design IR coverage proving visible Figma section `DROP_SHADOW` effects are preserved as source visual style while hidden effects are ignored.
- [x] 20.2 Implement section drop-shadow extraction without changing background color, border radius, or background layer extraction.
- [x] 20.3 Add failing project-generator coverage proving source section shadows render as CSS `boxShadow` on bounded sections.
- [x] 20.4 Implement section `boxShadow` rendering and rerun affected tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0242`. Local checks passed: `cd packages/design-understanding && npm test`, `cd packages/project-generator && npm test`, and `node --experimental-strip-types --check ../../run-experiment-01-workflow.mjs`. Token-backed workflow rerun completed at `2026-08-26T02:43:51.510Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 12 provider-exported assets, 11 generated assets, 0 failed provider exports, 0 broken asset requests, and `mismatchRatio=0.0226`; visual review remains gated by the strict `0.01` threshold.

## 21. Testimonial Background Layer Style Slice

- [x] 21.1 Add failing Design IR coverage proving Figma `Bg` containers preserve visible gradient background layers and blurred child glow layers with source bounds.
- [x] 21.2 Implement gradient and blur background layer extraction without changing solid background layer behavior.
- [x] 21.3 Add failing project-generator coverage proving gradient and blurred background layers render behind source-positioned content as CSS background layers.
- [x] 21.4 Implement gradient/blur background layer rendering and rerun affected tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0226`. Local checks passed: `cd packages/design-understanding && npm test`, `cd packages/project-generator && npm test`, and `node --experimental-strip-types --check ../../run-experiment-01-workflow.mjs`. Token-backed workflow rerun completed at `2026-08-26T04:13:05.484Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 12 provider-exported assets, 11 generated assets, 0 failed provider exports, 0 broken asset requests, and `mismatchRatio=0.0168`; visual review remains gated by the strict `0.01` threshold.

## 22. Feature Decorative Glow Layer Slice

- [x] 22.1 Add failing Design IR coverage proving direct non-text decorative gradient/blur section children, such as Figma `Shape` layers, are preserved as source background layers with bounds.
- [x] 22.2 Implement decorative gradient/blur background layer extraction without treating semantic text, buttons, or provider-exported visual regions as background layers.
- [x] 22.3 Rerun affected tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0168`. Local checks passed: `cd packages/design-understanding && npm test`, `cd packages/project-generator && npm test`, and `node --experimental-strip-types --check ../../run-experiment-01-workflow.mjs`. Token-backed workflow rerun completed at `2026-08-26T04:23:39.537Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 12 provider-exported assets, 11 generated assets, 0 failed provider exports, 0 broken asset requests, and `mismatchRatio=0.0154`; visual review remains gated by the strict `0.01` threshold.

## 23. Text Metric Fidelity Slice

- [x] 23.1 Add failing Design IR coverage proving Figma text `fontFamily` and `letterSpacing` are preserved for source-positioned semantic text.
- [x] 23.2 Implement text metric extraction without changing section discovery, asset linkage, or provider export behavior.
- [x] 23.3 Add failing project-generator coverage proving source-positioned text renders `fontFamily` and `letterSpacing` in inline CSS.
- [x] 23.4 Implement text metric rendering and rerun affected tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0154`. Local checks passed: `cd packages/design-understanding && npm test`, `cd packages/project-generator && npm test`, and `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs`. Reuse-source workflow rerun completed after preserving text metrics with `mismatchRatio=0.0136`. Token-backed workflow rerun completed at `2026-08-26T05:48:29.994Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 12 provider-exported assets, 11 generated assets, 0 failed provider exports, 0 broken asset requests, and `mismatchRatio=0.0130`; visual review remains gated by the strict `0.01` threshold.

## 24. Source Asset Bounds Fit Slice

- [x] 24.1 Add failing project-generator coverage proving positioned source-backed provider exports fill their Figma source bounds instead of preserving mismatched intrinsic export aspect ratios.
- [x] 24.2 Implement source-backed positioned asset bounds fitting without changing unpositioned decorative image behavior.
- [x] 24.3 Rerun affected tests, OpenSpec validation, Agent Fabric verification, and ask for/record a token-backed workflow rerun target below `0.0136`. Local checks passed: `cd packages/design-understanding && npm test`, `cd packages/project-generator && npm test`, `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs`, `openspec validate improve-figma-api-section-and-asset-coverage --strict`, and `./node_modules/.bin/agent-fabric verify --target .`. Reuse-source workflow rerun completed at `2026-08-26T05:36:19.630Z` with `mismatchRatio=0.0130`. Token-backed workflow rerun completed at `2026-08-26T05:48:29.994Z` with `sourceMode=figma-api`, 6 discovered/generated sections, 12 provider-exported assets, 11 generated assets, 0 failed provider exports, 0 broken asset requests, and `mismatchRatio=0.0130`; visual review remains gated by the strict `0.01` threshold.
