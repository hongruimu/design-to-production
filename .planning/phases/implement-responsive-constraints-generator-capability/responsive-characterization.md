# Responsive Characterization

## Current Generator Path

- `packages/project-generator/src/index.ts` owns the complete Next.js generation flow.
- Page-coordinate mode is inferred by `shouldUsePageCoordinateLayout(designIr)` when multiple sections have `sourceNode.bounds` and page height is positive.
- Responsive behavior currently exists as hard-coded global CSS inside `renderGlobalCss`, especially the `@media (max-width: 900px)` block for `.page-shell-bounds`, `.section-page-positioned`, `.section-content-bounds`, positioned text/buttons, and asset visuals.
- There is no explicit Responsive Constraints report, no dedicated module seam, and no way to tell whether responsive behavior applied, degraded, did not apply, or remained unclassified.

## Explicit Input Facts Available Today

- Page bounds: `designIr.page.width` and `designIr.page.height`.
- Section bounds: `section.sourceNode.bounds`.
- Element bounds: `text.sourceBounds`, `button.sourceBounds`, `asset.sourceBounds`.
- Layout hints: `section.layout.intent`, `section.layout.direction`, `section.layout.alignment`, `section.layout.gap`, and `section.layout.ambiguities`.

## Minimal Seam

- Add `responsive-constraints.ts` to classify responsive applicability from explicit page/section/element facts.
- Add `responsive-css.ts` to render deterministic responsive CSS from the classification.
- Wire `generateNextJsProject` and `runProjectGenerationStage` to expose `responsiveConstraintsReport`.
- Keep `index.ts` as the entrypoint and route CSS generation through the focused module instead of adding more responsive logic inline.

## Fallback And Unclassified Rules

- If page-coordinate layout is not active, Responsive Constraints should report `not-applied` and preserve existing semantic-stack output.
- If page-coordinate layout is active but no bounded sections exist, report `unsupported`.
- If visible layout ambiguities exist in responsive-relevant bounded sections, record `unclassified` findings instead of claiming responsive attribution.
- If bounded sections exist and responsive CSS is emitted, record `applied` findings scoped to explicit source bounds.

## Protected-Scope Risks

- Do not modify `packages/design-understanding/**` for missing upstream facts in this change.
- Do not modify `packages/verification-loop/**` for evidence tooling gaps in this change.
- If normal workflow evidence cannot be produced, stop at `effect-evidence-required` rather than claiming completion.
