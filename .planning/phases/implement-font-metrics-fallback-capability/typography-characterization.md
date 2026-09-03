# Typography Characterization

## Scope

- Change: `openspec/changes/implement-font-metrics-fallback-capability`
- Problem-space category: 7. Typography and text layout
- Primary project boundary: `packages/project-generator/**`
- Current implementation file: `packages/project-generator/src/index.ts`
- Current test file: `packages/project-generator/test/nextjs-generator.test.ts`

## Current Behavior

- `DesignIrSectionLike.text[].typography` currently carries `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, optional `letterSpacing`, and optional `textAlign`.
- `TypographyToken` currently carries `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, optional `letterSpacing`, and optional `textAlign`.
- `sourceArtifact.fontAssets` carries provider-exported font asset references with `family`, `weight`, optional `style`, optional `format`, and `sourcePath`.
- `generateNextJsProject()` currently computes `bundledInterWeights` and a local `FontAvailability` object before rendering `layout.tsx`, `page.tsx`, and `globals.css`.
- `renderFontFaceCss()` currently emits `@font-face` rules from `sourceArtifact.fontAssets`.
- `renderProjectFontFiles()` currently copies source font assets into `public/fonts/`.
- `renderReactStyleObject()` currently emits inline text styles for positioned text, including font family, font size, line height, font weight, letter spacing, text align, and centered-text fallback offset.
- `cssFontStack()` currently appends `Inter`, `system-ui`, and `sans-serif` to the requested font family.
- `shouldApplyCenteredTextFallbackOffset()` currently applies a fixed `translateX(-3px)` when centered text has source bounds and the requested font is unavailable.

## Existing Test Coverage

- `packages/project-generator/test/nextjs-generator.test.ts` checks bundled `@fontsource/inter` imports for Inter weights.
- The same test file checks source-backed font asset copying and emitted `@font-face` rules.
- The same test file checks centered text fallback offset when a requested font is unavailable.
- The same test file checks explicit line-height, letter-spacing, font-weight, and text-align emission in positioned text styles.

## Gaps To Close

- Typography logic is mixed into `index.ts` instead of a focused capability seam.
- There is no explicit report surface for degraded typography behavior.
- There is no focused seam-level contract for supported facts, unavailable font fallback, ambiguous facts, or `unclassified` mismatch attribution.
- Current tests cover some output behavior but not a named `Font Metrics and Fallback` capability contract.

## Regression And Holdout Candidates

- Regression candidate: existing `designIrWithUnavailableCenteredFont` test case, because it exercises unavailable font fallback and centered text offset.
- Regression candidate: existing `designIrWithSourceFontAssets` test case, because it exercises provider-exported font assets and `@font-face` output.
- Holdout or cross-experiment rationale: use both Experiment 01 and Experiment 02 accepted evidence when running full workflow verification; if provider credentials are unavailable, record user-run command requirements and do not claim promotion.

## Unclassified Findings

- No high-impact `unclassified` findings block implementation initialization.
- Future visual mismatch that cannot be attributed to Design IR facts, generator compilation, font availability, browser rendering, or verification setup must remain `unclassified` and must not be forced into Typography and text layout.
