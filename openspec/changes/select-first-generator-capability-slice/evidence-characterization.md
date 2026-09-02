# Evidence Characterization: select-first-generator-capability-slice

## Scope

This change characterizes existing evidence to select the first project-generator capability slice. It is planning-only and does not authorize runtime generator behavior, Design IR schema, visual thresholds, provider credentials, or accepted baseline changes.

## Project Boundary

- Selected boundary: OpenSpec change artifacts and `.planning/phases/select-first-generator-capability-slice/**`.
- Protected boundary: `packages/**` business code remains read-only for this change.
- Runtime generator implementation is deferred to a follow-up implementation change after capability selection.

## Generator Entry Points

- `packages/project-generator/src/index.ts` exposes `generateNextJsProject()` as the main in-memory Next.js generator entrypoint.
- `packages/project-generator/src/index.ts` exposes `writeGeneratedProject()` to materialize generated files and copy source-backed assets/fonts into the output directory.
- `packages/project-generator/src/index.ts` exposes `runProjectGenerationStage()` as the delivery-runner-facing stage entrypoint that reads Design IR, generates a Next.js project, writes it, and returns generated file metadata.
- `packages/project-generator/test/nextjs-generator.test.ts` is the current generator test surface.

## Current Generated Project Shape

- Framework output: `nextjs`.
- Generated files include `package.json`, `next.config.mjs`, `tsconfig.json`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, copied `public/fonts/**`, and copied `public/assets/design-ir/**`.
- The page renderer emits one `<main>` with generated sections and a source-artifact comment.
- The CSS supports a normal flow mode and a page-coordinate mode. Page-coordinate mode is selected when more than one section has source bounds and page height is positive.

## Current Generator Branches

- Page-coordinate section ordering sorts by source `y`, then source `x`, then original source index.
- Section rendering uses section bounds, source visual styles, background layers, semantic text nodes, renderable assets, and buttons.
- Positioned text uses source bounds, typography, color/gradient styles, font smoothing, and an explicit centered-text fallback offset when stable font evidence is missing.
- Responsive behavior currently relies on global CSS media rules under `@media (max-width: 900px)` that convert page-positioned sections and nodes to relative flow, hide decorations, and apply special hero ordering.
- Asset rendering distinguishes source-backed node exports, full-section visual exports, covered fallback assets, and semantic content so accepted pages avoid full-page screenshot substitution.

## Existing Test Coverage

- `packages/project-generator/test/nextjs-generator.test.ts` covers multi-section generation, root-frame screenshot substitution avoidance, source-backed assets, source bounds, typography, font assets, visual styles, background layers, pricing/FAQ decorations, responsive output, and project-writing behavior.
- Tests prove specific generator behavior exists, but they are not yet organized as named generator capabilities with input predicates, fallback/degraded states, or cross-experiment acceptance records.

## Accepted Experiment Evidence Inventory

### Experiment 01: Simple Light

- Accepted evidence root: `examples/experiment-01-cruip-simple-light/evidence/accepted`.
- Accepted visual result: `mismatchRatio = 0.00924021008517702`, `maxMismatchRatio = 0.01`, `mismatchPixels = 54328`.
- Coverage in baseline manifest: 6 discovered sections, 6 classified sections, 0 ambiguous sections.
- Text coverage in comparison report: 54 total text nodes, 54 mapped, 0 unmapped.
- Asset coverage in baseline manifest: 25 asset candidates, 25 referenced, 14 exported, 0 failed.
- Source mode: `figma-api` with source artifact hash recorded in `baseline-manifest.json`.

### Experiment 02: Landwind

- Accepted evidence root: `examples/experiment-02-generalization-challenge/evidence/accepted`.
- Accepted visual result: `mismatchRatio = 0.009114063539587491`, `maxMismatchRatio = 0.01`.
- Coverage in baseline manifest: 10 discovered sections, 10 classified sections, 0 ambiguous sections.
- Text coverage in comparison report: 114 total text nodes, 114 mapped, 0 unmapped.
- Asset coverage in baseline manifest: 42 asset candidates, 42 referenced, 42 exported, 0 failed.
- Responsive evidence: desktop viewport `1440x5344` and mobile viewport `390x844` were captured with `horizontalOverflow = false`.
- Maintainability gates: no full-page screenshot substitution, no hand-edited generated business code, no missing asset placeholders, and source artifacts traceable.
- Source mode: `figma-api` with source artifact hash recorded in `baseline-manifest.json`.

## Evidence Limitations

- Existing accepted evidence proves the workflow can pass two known static landing pages under current thresholds; it does not prove universal design-to-production generalization.
- Existing evidence is mostly artifact-level and visual-summary-level. It does not provide region-level visual mismatch attribution for every candidate capability.
- No token-backed provider refresh was run during this selection execution; accepted cached evidence is treated as sufficient for planning selection, not as fresh provider evidence.
- Current selection cannot prove that responsive intent is semantically correct beyond the recorded desktop/mobile no-overflow evidence.
- Current selection cannot prove that text metrics are browser-identical to Figma because font rasterization and line breaking remain inherently environment-sensitive.

## Unclassified Findings

- `UNC-001`: Region-level visual mismatch ownership is not fully classified because accepted reports expose page-level mismatch but not every region's root cause. Status: non-blocking for selecting a first capability because candidate scoring uses cross-experiment recurrence and explicit confidence limits.
- `UNC-002`: Responsive behavior has accepted no-overflow evidence for Experiment 02, but no generalized breakpoint intent model. Status: non-blocking for this selection because responsive implementation is not selected in this change.
- `UNC-003`: Some accepted visual fidelity may depend on source-backed visual-region assets. Status: non-blocking for selecting a text capability because the selected follow-up must preserve asset fallback behavior and avoid screenshot substitution.

## Preliminary Ownership Attribution

- Source facts, hashes, provider exports, and baseline images are owned by `source-adapters`.
- Layout/component/token inference and ambiguity recording are owned by `design-understanding`.
- Rendering decisions from explicit IR facts, including CSS, asset copying, text layout, and fallback behavior, are owned by `project-generator`.
- Screenshot capture, mismatch ratios, responsive no-overflow checks, and accepted baseline manifests are owned by `verification-loop` and `delivery-runner`.

