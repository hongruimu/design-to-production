# Figma To Design IR Generation Quality

Requirement ID: `REQ-FIGMA-IR-GENERATION-QUALITY`

Proposed OpenSpec change id: `improve-figma-to-design-ir-generation`

Readiness: requirements-ready; promote to an OpenSpec change before implementation. Do not write business code from this requirement directly.

## Goal

Improve the design-to-production loop from a workflow that can measure visual mismatch into a workflow that can generate a materially closer website from real Figma design structure.

The current `automate-figma-source-baseline` workflow proves that source artifacts, generated projects, screenshots, visual diffs, deploy dry-runs, and delivery reports can be produced by one executable path. The next gap is generation quality: the generated page is still a simplified placeholder-style page, while the Figma baseline is a full multi-section landing page.

## Problem Statement

A recent Experiment 01 workflow run produced a valid build, browser screenshot, visual diff, and delivery report, but the visual result was blocked for review:

- Visual diff status: `needs-review`.
- Mismatch ratio: about `0.456`.
- Threshold: `0.01`.
- Generated screenshot: `examples/experiment-01-cruip-simple-light/artifacts/screenshots/home-workflow.png`.
- Diff output: `examples/experiment-01-cruip-simple-light/artifacts/diff/home-workflow.png`.
- Delivery report: `examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json`.

This mismatch is not caused by pixel comparison sensitivity. It is caused by content and structure mismatch:

1. The generated page contains one simplified hero section with a heading, paragraph, placeholder image, and button.
2. The Figma baseline contains a full landing page with navigation, hero, avatars, terminal card, integration graphic, dark feature section, testimonial, CTA, footer, typography, icons, gradients, shadows, and multiple visual assets.
3. The current Design IR contains only a small amount of semantic content and does not represent the full Figma page structure.
4. The workflow currently uses `manual-fallback` source evidence when Figma API credentials are unavailable, and the fallback node-tree artifact is too small to support rich design understanding.
5. The generator still emits `/placeholder.svg`, causing a broken image request and confirming that source assets are not mapped into the generated project.

## Desired Outcome

Given a real Figma frame reference and, when available, Figma API credentials, the system should ingest enough Figma structure to produce a multi-section Design IR and generate an asset-backed landing page that is recognizably the same design as the Figma baseline.

The desired first quality milestone is not pixel-perfect output. The milestone is a measurable improvement from the current simplified placeholder page to a structurally aligned generated page.

The target flow is:

1. Fetch or reuse Figma source artifacts.
2. Preserve a traceable Figma node tree and rendered baseline.
3. Derive a multi-section Design IR from the Figma node tree.
4. Preserve text, layout, token, and asset references in Design IR.
5. Generate a Next.js page with matching major sections and copied or referenced visual assets.
6. Build and run the generated page through the existing delivery workflow.
7. Capture a browser screenshot and compare it to the Figma PNG baseline.
8. Record the mismatch ratio, known gaps, and follow-up blockers.

## Scope

### In Scope

- Use Figma API node-tree artifacts as the primary input for generation-quality work when credentials are available.
- Keep manual fallback artifacts supported, but explicitly mark them as lower-confidence evidence.
- Parse Figma node tree data into a richer Design IR for Experiment 01.
- Represent the major Cruip Simple Light sections in Design IR:
  - navigation/header,
  - hero,
  - terminal or product preview card,
  - integration/logo graphic area,
  - dark feature section,
  - testimonial section,
  - CTA panel,
  - footer.
- Preserve key text nodes, button labels, links or link placeholders, colors, typography, spacing, corner radius, effects, and layout hints when they are available from Figma data.
- Preserve asset references for complex visual regions that are not practical to recreate semantically in the first quality pass.
- Generate a maintainable Next.js project from richer Design IR.
- Copy or reference source assets into the generated project so the page no longer depends on `/placeholder.svg`.
- Use asset-backed rendering for complex graphics such as terminal mockups, globe graphics, integration icon networks, avatars, decorative gradients, and logos when semantic reconstruction would be too costly for the first milestone.
- Continue using the existing workflow entrypoint, visual diff, deploy dry-run, and delivery report evidence.
- Record unresolved design-understanding ambiguities instead of silently forcing inaccurate layout assumptions.

### Out Of Scope

- Pixel-perfect generation in the first quality pass.
- Fully automatic visual repair.
- Full CSS recreation of every Figma vector, icon, gradient, and decorative effect.
- Replacing the generated website with one full-page screenshot image.
- Building a Figma plugin or custom Figma OAuth app.
- Building a custom hosting platform.
- Solving all local browser runner and dependency-management issues in this requirement; those should be handled by a separate workflow reliability requirement.

## Strategy

### 1. Prefer Real Figma API Structure

Generation quality depends on real source structure. If `FIGMA_ACCESS_TOKEN` is available, the workflow should produce `sourceMode: "figma-api"` evidence and a node-tree artifact that contains enough Figma node data for downstream understanding.

Manual fallback remains useful for offline work, but it should not be treated as equivalent to a complete API-backed node tree.

### 2. Improve Design IR Before Generator Fidelity

The generator cannot reliably produce sections that are absent from Design IR. The first implementation focus should be `design-understanding`: convert Figma structure into a richer intermediate representation before adding large generator features.

### 3. Use Asset-Backed Generation For Complex Regions

Some Figma regions are too visual to reconstruct semantically in the first pass. The generator may use exported SVG or PNG assets for complex decorative or illustration-heavy regions while still generating page structure, text, buttons, and layout as maintainable HTML/CSS.

Allowed asset-backed regions include:

- terminal/product preview mockups,
- globe or network illustrations,
- integration icon clusters,
- avatars,
- decorative gradients and background effects,
- logo marks and icons.

The generator must not use a single full-page screenshot as the website implementation.

### 4. Measure Improvement Incrementally

The first milestone should show substantial mismatch reduction and structural alignment, not immediate pixel-perfect output. Visual diff remains the evidence mechanism, but acceptance should include semantic checks and human-readable artifact inspection.

## Functional Requirements

### FR-001: API-Backed Figma Structure

When Figma credentials are available, source ingestion shall fetch a Figma node tree with sufficient node structure for downstream Design IR generation.

### FR-002: Source Mode Confidence

Design IR and delivery reports shall preserve whether source evidence came from `figma-api` or `manual-fallback` so generated quality can be interpreted correctly.

### FR-003: Multi-Section Design IR

Design understanding shall derive multiple sections for Experiment 01 instead of producing only one hero section.

At minimum, Design IR shall represent header, hero, dark feature section, testimonial, CTA, and footer sections when the Figma source provides those regions.

### FR-004: Text And Button Extraction

Design understanding shall preserve visible text content and button labels from Figma nodes when available, including hero headline, CTA text, section headings, feature labels, testimonial copy, and footer links.

### FR-005: Layout And Token Extraction

Design understanding shall preserve layout intent and token candidates, including colors, typography, spacing, border radius, shadows/effects, and dark/light section boundaries when available.

### FR-006: Asset Reference Preservation

Design IR shall preserve references to source assets or exportable Figma nodes for complex visual regions.

### FR-007: Asset-Backed Project Generation

Project generation shall copy or reference required assets into the generated project and use them in generated components. The generated page shall not rely on `/placeholder.svg` for Figma-derived visuals.

### FR-008: Multi-Section Page Generation

Project generation shall render the major Design IR sections into a maintainable Next.js page with reusable section/component patterns where appropriate.

### FR-009: Visual Evidence Continuity

The existing delivery workflow shall continue to produce browser screenshots, visual diffs, verification reports, deploy dry-run manifests, and delivery reports after generation-quality changes.

### FR-010: Explicit Ambiguity Reporting

When Figma structure cannot be confidently converted into layout or assets, Design IR and delivery reports shall record explicit ambiguity or follow-up notes instead of silently omitting the region.

## Acceptance Criteria

- AC-001: Given valid Figma API credentials and the Experiment 01 Figma frame, source ingestion produces API-backed metadata with `sourceMode: "figma-api"`.
- AC-002: The Figma node-tree artifact contains enough structural data to identify multiple top-level or logical page sections.
- AC-003: `design-ir.json` for Experiment 01 contains more than one section and includes at least header, hero, dark feature, testimonial, CTA, and footer representation when those regions are available in the source.
- AC-004: Design IR preserves visible text from the Figma baseline, including the hero headline `The website builder you’re looking for` when available from source data.
- AC-005: Design IR includes asset references for complex visual regions that are not semantically reconstructed in the first pass.
- AC-006: The generated Next.js page no longer emits a broken `/placeholder.svg` reference for the main visual asset.
- AC-007: The generated page includes the same major content sections as the Figma baseline, even if some complex visuals are asset-backed.
- AC-008: The generated project still builds successfully with `npm run build`.
- AC-009: The delivery workflow still captures a browser screenshot and writes a visual diff.
- AC-010: The mismatch ratio is materially reduced from the observed `0.456` baseline; the first milestone target is below `0.25` unless implementation evidence shows the remaining mismatch is dominated by intentionally deferred complex visual regions.
- AC-011: The delivery report records remaining known differences and review gates instead of silently declaring pixel-perfect readiness.
- AC-012: The implementation does not replace the entire website with one full-page exported image.

## Suggested Implementation Slices

### Slice 1: Figma Source Completeness

Project boundary: `source-adapters`.

- Confirm API-backed source ingestion fetches node fields needed by Design IR, including children, text nodes, fills, bounding boxes, effects, corner radius, constraints, and image references when available.
- Add tests with representative Figma node-tree fixtures.
- Preserve manual fallback behavior and warnings.

### Slice 2: Multi-Section Design IR

Project boundary: `design-understanding`.

- Add fixtures representing the Cruip Simple Light node hierarchy.
- Implement section extraction for header, hero, feature/dark area, testimonial, CTA, and footer.
- Preserve text, buttons, token candidates, asset references, and ambiguity notes.
- Verify Design IR remains framework-independent.

### Slice 3: Asset-Backed Project Generation

Project boundary: `project-generator`.

- Extend generator input handling for multiple section kinds.
- Generate section components or structured JSX for the major landing page regions.
- Copy or reference source assets into `public/`.
- Remove placeholder-only image behavior for Figma-derived visuals.
- Keep output maintainable and framework-specific code behind generator APIs.

### Slice 4: Workflow Evidence Check

Project boundary: `delivery-runner`, with package-specific sub-slices if needed.

- Run the existing workflow entrypoint against Experiment 01.
- Confirm regenerated source evidence, Design IR, generated app, verification report, deploy dry-run manifest, and delivery report are all refreshed.
- Record mismatch ratio and remaining known differences.

### Separate Follow-Up: Browser Runner Reliability

Project boundary: `agent-environment`, `verification-loop`, and `delivery-runner` in separate package-scoped slices.

- Productize Playwright dependency handling.
- Productize dev server startup and teardown.
- Avoid hard-coded ports or stale port conflicts.
- Ensure screenshot capture uses the generated project dependency context.

This reliability work is important, but it should not block the generation-quality requirement unless the workflow cannot produce screenshots at all.

## Metrics

Track the following before and after implementation:

- Source mode: `figma-api` vs `manual-fallback`.
- Figma node-tree artifact size and section/node coverage.
- Number of Design IR sections.
- Number of visible Figma text nodes preserved in Design IR.
- Number of generated page sections.
- Number of asset references copied or rendered.
- Broken asset requests during browser render.
- Visual mismatch ratio.
- Delivery report readiness and blockers.

## Non-Goals And Guardrails

- Do not loosen visual diff thresholds to hide generation gaps.
- Do not mark delivery ready when major Figma sections are missing.
- Do not silently omit unsupported regions; record ambiguity or follow-up evidence.
- Do not add hand-written one-off page code to make only Experiment 01 pass.
- Do not collapse maintainable generated output into a single full-page image.
- Do not solve production deployment, custom hosting, payment, user accounts, or Figma plugin concerns here.

## Relationship To Existing Requirements

- `REQ-EXP01-CRUIP` defines the baseline local delivery experiment.
- `REQ-FIGMA-API-BASELINE` defines API-backed source artifacts, Figma baseline images, executable workflow, and visual evidence propagation.
- `REQ-FIGMA-IR-GENERATION-QUALITY` builds on those requirements by improving the quality of Design IR and generated output so the existing workflow can produce a closer visual result.
