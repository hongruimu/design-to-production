# Figma API Section And Asset Coverage

Requirement ID: `REQ-FIGMA-API-SECTION-ASSET-COVERAGE`

Proposed OpenSpec change id: `improve-figma-api-section-and-asset-coverage`

Readiness: requirements-ready; promote to an OpenSpec change before implementation. Do not write business code from this requirement directly.

## Goal

Improve Experiment 01 generation quality by increasing real Figma API node-tree coverage and replacing generated placeholder-style visual approximations with provider-exported Figma assets for complex visual regions.

The desired outcome is not pixel-perfect reconstruction. The first target is to reduce the visual mismatch from the current `needs-review` state by ensuring the generated site contains the same major Figma sections, real source-backed visual assets, and enough diagnostics to explain any remaining difference.

## Current Evidence

The latest full workflow run completes the execution chain but fails the visual review gate:

- Build succeeds.
- Browser screenshot capture succeeds.
- Visual diff generation succeeds.
- Delivery report status is `blocked` because visual diff status is `needs-review`.
- Current mismatch ratio is about `0.5154` against a `0.01` visual threshold.
- Current generation-quality evidence reports `sourceMode: "figma-api"`.
- Current Design IR includes only `4` sections from the `1440x4083` Figma page.
- Current generated project includes `11` asset references and `0` broken `/placeholder.svg` references.

The current failure is therefore a generation-quality gap, not a workflow execution failure.

## Problem Statement

The real Figma API node tree has more design information than the generated output currently uses.

Observed source structure shows the root `Landing` frame contains a generic `Sections` container plus distinct `Hero`, `Header`, and `Footer` frames. The generic `Sections` container contains additional logical regions such as numbered section frames and a `Bottom CTA` frame. The current Design IR extraction treats `Sections` as an ambiguous section instead of recursively expanding it into logical landing-page regions.

The generated site also uses locally generated SVG representations for complex visuals instead of actual provider-exported images for the relevant Figma nodes. This keeps the page maintainable and avoids broken placeholders, but it does not visually match the baseline closely enough.

## Desired Outcome

When a valid Figma API source is available, the system should:

1. Preserve enough source structure to identify nested logical sections inside generic containers.
2. Derive a richer Design IR with section coverage aligned to the Figma landing page.
3. Export complex Figma visual regions as real image assets rather than approximating them with generated local SVGs.
4. Generate a maintainable Next.js page using semantic HTML for text/layout and source-backed assets for complex visuals.
5. Produce a delivery report that explains section coverage, asset coverage, ambiguity, and remaining visual mismatch.

## Scope

### In Scope

- Recursively inspect Figma API node trees instead of only classifying direct root children.
- Expand generic containers such as `Sections`, numbered frames, layout wrappers, and unnamed/group frames when their children contain recognizable regions.
- Classify common landing-page regions from names, hierarchy, bounds, text content, and visual role:
  - header/navigation,
  - hero,
  - product or terminal preview,
  - feature section,
  - integration/logo cluster,
  - testimonial or quote area,
  - CTA panel,
  - footer,
  - decorative or ambiguous region.
- Preserve Figma bounds and ordering for each extracted section.
- Preserve text coverage metrics, including total source text nodes, mapped text nodes, and omitted text nodes.
- Preserve asset coverage metrics, including image/vector candidate nodes, exported assets, fallback assets, and failed exports.
- Export selected complex visual nodes through Figma image rendering APIs when credentials are available.
- Store exported assets as traceable artifacts and copy or reference them from the generated project.
- Keep generated pages maintainable; use real assets only for complex visual regions, not as a full-page screenshot replacement.
- Extend workflow evidence to report section coverage, asset coverage, ambiguity count, and visual mismatch status.

### Out Of Scope

- Pixel-perfect reconstruction of every vector layer.
- Automatic visual repair loops.
- Replacing the generated website with a single full-page image.
- Building a Figma plugin, SaaS dashboard, OAuth flow, or hosted design service.
- Optimizing unrelated dependency audit warnings or Next.js workspace-root warnings.

## Functional Requirements

### FR-001: Recursive Section Discovery

Design understanding shall recursively inspect Figma node trees and classify nested logical sections when top-level nodes are generic containers.

### FR-002: Generic Container Expansion

Design understanding shall expand generic containers such as `Sections`, numeric frames, groups, and layout wrappers when their children contain recognizable landing-page regions.

### FR-003: Section Coverage Evidence

Design IR or delivery reports shall record section coverage evidence, including source candidate count, classified section count, ambiguous section count, and omitted region count.

### FR-004: Text Coverage Evidence

Design IR or delivery reports shall record text coverage evidence, including total source text nodes, mapped text nodes, and unmapped text nodes.

### FR-005: Figma Asset Export Candidates

Source ingestion or design understanding shall identify complex visual nodes that should be exported as assets, including terminal mockups, hero illustrations, avatar clusters, logo clusters, decorative vectors, icons, and dense vector compositions.

### FR-006: Provider-Exported Asset Artifacts

When Figma API credentials are available, source ingestion shall export selected asset candidate nodes through Figma image rendering APIs and persist them as traceable artifacts with node id, source ref, output path, size, hash, and export format.

### FR-007: Asset Fallback Evidence

When an asset candidate cannot be exported, the system shall record an explicit fallback reason instead of silently replacing it with a generated placeholder.

### FR-008: Asset-Backed Project Generation

Project generation shall render source-backed exported assets in the appropriate sections and shall not emit `/placeholder.svg` for Figma-derived visual content.

### FR-009: Maintainable Hybrid Rendering

The generated page shall use semantic HTML/CSS for text, buttons, section layout, and document structure while using exported image assets for complex visual regions.

### FR-010: Full-Page Screenshot Guardrail

The generated page shall not use a single full-page Figma screenshot as the complete implementation.

### FR-011: Visual Quality Reporting

The delivery report shall include mismatch ratio, section coverage, text coverage, asset coverage, known differences, review gate status, and explicit blockers.

### FR-012: Improvement Target

The first milestone shall target a mismatch ratio below `0.25`, or shall record explicit known differences explaining why the target was not reached.

## Acceptance Criteria

- AC-001: Given the current Experiment 01 Figma API node tree, Design IR extraction identifies nested logical sections inside the generic `Sections` container instead of leaving it as one ambiguous section.
- AC-002: The generated Design IR contains more than the current `4` sections and includes the major available landing-page regions from the source tree.
- AC-003: Design IR records section coverage evidence, including classified and ambiguous region counts.
- AC-004: Design IR or delivery evidence records text coverage, including mapped and unmapped text node counts.
- AC-005: Source artifacts include exported image assets for selected complex visual nodes when Figma API credentials are available.
- AC-006: Exported asset metadata includes node id, source ref, format, path, byte size, and SHA-256 hash.
- AC-007: The generated Next.js page references exported Figma assets from `public/assets/design-ir/` or an equivalent generated asset location.
- AC-008: The generated page does not use `/placeholder.svg` for Figma-derived visuals.
- AC-009: The generated page does not collapse into a single full-page screenshot.
- AC-010: The workflow still produces source metadata, Design IR, generated app, build evidence, browser screenshot, visual diff, deploy dry-run manifest, and delivery report.
- AC-011: If visual mismatch remains above threshold, the delivery report records known differences and keeps the review gate active.
- AC-012: The first milestone either reduces mismatch below `0.25` or records concrete known differences tied to remaining omitted sections, failed asset exports, or deferred complex visual regions.

## Suggested Implementation Slices

### Slice 1: Coverage Diagnostics

Project boundary: `design-understanding` and `delivery-runner` in separate package-scoped slices.

- Add section, text, asset, and ambiguity coverage metrics.
- Report current coverage for Experiment 01 after each workflow run.
- Keep metrics independent from any single frontend framework.

### Slice 2: Recursive Section Extraction

Project boundary: `design-understanding`.

- Traverse nested Figma containers when root children are generic wrappers.
- Classify nested frames using names, children, text, fills, bounds, and ordering.
- Preserve ambiguous nodes explicitly when they still cannot be classified.

### Slice 3: Figma Node Asset Export

Project boundary: `source-adapters`.

- Add an API-backed asset export path for selected node ids.
- Persist exported assets and metadata under the source artifact tree.
- Preserve manual fallback behavior with explicit lower-confidence evidence.

### Slice 4: Asset-Aware Design IR

Project boundary: `design-understanding`.

- Link exported assets to Design IR sections using node ids and source refs.
- Record failed exports and fallback reasons.
- Avoid full-page screenshot substitution.

### Slice 5: Generator Integration

Project boundary: `project-generator`.

- Copy or reference exported assets in the generated Next.js project.
- Render source-backed assets in their semantic sections.
- Preserve maintainable section structure and text semantics.

### Slice 6: End-To-End Evidence Run

Project boundary: `delivery-runner`.

- Run the existing Experiment 01 workflow entrypoint.
- Verify refreshed artifacts and reports include coverage metrics.
- Compare mismatch ratio against the current `0.5154` evidence and the first milestone target of `<0.25`.

## Open Questions

- Which Figma node kinds should be exported as PNG versus SVG in the first pass?
- Should exported assets be selected by heuristics only, or should Design IR support an override list for known important nodes?
- Should section-level diff metrics be added before further visual optimization, or is page-level mismatch sufficient for this milestone?
- Should workflow runs fail on missing exported assets, or remain blocked with explicit review-gate evidence?
