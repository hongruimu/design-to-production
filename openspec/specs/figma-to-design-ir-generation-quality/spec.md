# Spec: Figma To Design IR Generation Quality

## Purpose

Defines the first generation-quality milestone for converting Figma structure into richer Design IR and asset-backed generated pages that materially reduce visual mismatch while preserving maintainable output.

## Requirements

### Requirement: Multi-section Design IR generation
The system SHALL derive a multi-section Design IR from Figma source structure when enough Figma node data is available.

#### Scenario: Derive major landing page sections
- **WHEN** Design IR is generated from an API-backed Experiment 01 Figma node tree containing the Cruip Simple Light page structure
- **THEN** the Design IR includes logical representations for header, hero, product preview, integration graphic area, dark feature section, testimonial, CTA, and footer sections.

#### Scenario: Preserve visible content
- **WHEN** Figma nodes contain visible text, button labels, and footer link labels
- **THEN** the Design IR preserves that content in section-specific nodes instead of replacing it with generic placeholder copy.

#### Scenario: Record incomplete understanding
- **WHEN** a Figma region cannot be confidently mapped to a semantic section, layout intent, or asset reference
- **THEN** the Design IR records an ambiguity or follow-up note for that region instead of silently omitting it.

#### Scenario: Extract internal component semantics for fallback-backed sections
- **WHEN** a fallback-backed Figma section contains source-backed internal children with text, button-like, asset-like, repeated, grouped, or layout-significant structure
- **THEN** Design IR generation MUST extract supported internal component semantic facts including component kind, text role, action role, asset/vector hint, layout intent, provenance, confidence, and ambiguity
- **AND** it MUST attach the facts to the relevant section without requiring downstream generator-specific behavior or experiment-id keying
- **AND** unsupported or ambiguous internal structures MUST remain `unclassified` with source-backed reasons instead of being silently treated as semantic generation success.

#### Scenario: Report semantic coverage movement for internal component extraction
- **WHEN** internal component semantic extraction runs for Experiment 03 fallback-backed sections
- **THEN** source-consumption evidence MUST report movement in component recognition, text/action readiness, section semantic coverage, asset-vs-raster/internal component classification, and remaining `unclassified` findings
- **AND** the evidence MUST NOT claim generated output changes, raster fallback reduction, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

### Requirement: Token and layout candidate preservation
The system SHALL preserve token and layout candidates from Figma source data when they are available for generation.

#### Scenario: Preserve visual token candidates
- **WHEN** Figma nodes expose colors, typography, spacing, corner radii, or effects
- **THEN** Design IR records token candidates or section-level style hints that downstream generation can consume.

#### Scenario: Preserve section layout intent
- **WHEN** Figma nodes expose hierarchy, bounds, and child ordering
- **THEN** Design IR records layout intent such as stack, grid, navigation row, feature grid, CTA panel, or footer columns when those intents can be inferred.

### Requirement: Asset reference preservation
The system SHALL preserve asset references for complex visual regions that are not practical to recreate semantically in the first generation-quality milestone.

#### Scenario: Preserve complex visual assets
- **WHEN** a Figma region represents complex graphics such as terminal mockups, globe or network illustrations, integration icon clusters, avatars, decorative gradients, logos, or icons
- **THEN** Design IR includes an asset reference or exportable source node reference for that region.

#### Scenario: Avoid full-page screenshot substitution
- **WHEN** complex assets are preserved for generation
- **THEN** the generated website does not collapse into a single full-page screenshot used as the complete implementation.

### Requirement: Asset-backed multi-section generation
The system SHALL generate a maintainable multi-section web page from the richer Design IR and SHALL use preserved asset references for complex visual regions.

#### Scenario: Generate matching major sections
- **WHEN** project generation receives a multi-section Design IR for Experiment 01
- **THEN** the generated page includes the same major content sections represented by the Design IR.

#### Scenario: Use source-backed assets
- **WHEN** Design IR includes source asset references for visual regions
- **THEN** project generation copies or references those assets in the generated project and renders them in the appropriate sections.

#### Scenario: Remove broken placeholder asset dependency
- **WHEN** a generated page represents Figma-derived visual content
- **THEN** it does not emit a broken `/placeholder.svg` reference for that content.

### Requirement: Generation quality evidence
The system SHALL use the existing delivery workflow evidence to measure generation-quality improvement without weakening visual review gates.

#### Scenario: Measure mismatch improvement
- **WHEN** the Experiment 01 workflow runs after generation-quality improvements
- **THEN** the delivery evidence records the generated screenshot, visual diff, mismatch ratio, known differences, and review gate status.

#### Scenario: Materially reduce mismatch
- **WHEN** the generated page includes the major source sections and asset-backed visuals
- **THEN** the mismatch ratio is materially reduced from the observed `0.456` baseline, with a first milestone target below `0.25` unless remaining mismatch is explicitly attributed to deferred complex visual regions.

#### Scenario: Preserve review gate for remaining gaps
- **WHEN** visual comparison still exceeds the configured threshold
- **THEN** the delivery report records a review gate and known differences instead of silently marking the result as pixel-perfect or fully ready.

### Requirement: Recursive Figma section coverage
The system SHALL recursively inspect nested Figma containers to discover logical sections when top-level nodes are generic wrappers.

#### Scenario: Expand generic section container
- **WHEN** Design IR generation receives an API-backed Figma node tree whose root contains a generic container such as `Sections`
- **THEN** it inspects nested children to identify logical landing-page regions instead of treating the wrapper as one ambiguous section.

#### Scenario: Preserve nested ordering and bounds
- **WHEN** nested Figma children are classified as logical sections
- **THEN** the Design IR preserves their source ordering, source node ids, bounds, and section-level traceability.

#### Scenario: Record ambiguous nested regions
- **WHEN** a nested region cannot be confidently classified as a section, content node, or asset node
- **THEN** the Design IR records the ambiguity with source node traceability rather than silently omitting the region.

### Requirement: Generation coverage diagnostics
The system SHALL report section, text, asset, and ambiguity coverage for Figma-derived Design IR.

#### Scenario: Report section coverage
- **WHEN** Design IR is generated from a Figma API node tree
- **THEN** the evidence records discovered section count, classified section count, ambiguous region count, and source-backed section identifiers.

#### Scenario: Report text coverage
- **WHEN** Figma source nodes contain visible text
- **THEN** the evidence records mapped and unmapped text node counts with enough traceability to diagnose omitted text.

#### Scenario: Report asset coverage
- **WHEN** Figma source nodes contain selected or detected complex visual regions
- **THEN** the evidence records exported, linked, failed, and deferred asset counts.

### Requirement: Asset-aware Design IR linkage
The system SHALL link provider-exported Figma assets to Design IR sections without replacing the page with a full-page screenshot.

#### Scenario: Link exported assets by source node
- **WHEN** source artifacts include provider-backed exported node assets
- **THEN** Design IR references those assets from the corresponding section or visual region using source node ids and artifact metadata.

#### Scenario: Record failed asset linkage
- **WHEN** an expected exported asset cannot be linked to a Design IR section or visual region
- **THEN** Design IR records a failed linkage or fallback reason with source node traceability.

#### Scenario: Avoid full-page screenshot implementation
- **WHEN** Design IR contains source-backed assets for complex regions
- **THEN** downstream generation can use those region assets while preserving semantic HTML/CSS for document structure, text, and calls to action.

### Requirement: Section-and-asset quality target
The system SHALL measure whether recursive section extraction and provider-backed assets materially improve Experiment 01 visual quality.

#### Scenario: Compare against latest mismatch evidence
- **WHEN** the Experiment 01 workflow runs after this change
- **THEN** delivery evidence compares the new mismatch ratio against the latest observed `0.5154` mismatch evidence.

#### Scenario: First milestone target
- **WHEN** generated output includes recursive section coverage and provider-backed complex assets
- **THEN** the mismatch ratio is below `0.25` or delivery evidence records concrete known differences tied to omitted sections, failed exports, or deferred visual regions.

### Requirement: Composite visual-region ownership
The system SHALL associate provider-exported composite visual regions with the logical Design IR section that visually owns them, even when the exported Figma node is nested inside a generic visual group or partially overlaps decorative elements.

#### Scenario: Link composite region by section overlap
- **WHEN** a provider-exported Figma node has bounds that substantially overlap a logical hero or feature section
- **THEN** Design IR links that node asset to the owning section with source node traceability and source-relative bounds.

#### Scenario: Prefer the strongest owning section
- **WHEN** a provider-exported Figma node overlaps multiple logical sections or generic containers
- **THEN** Design IR assigns it to the non-generic section with the strongest visual ownership evidence instead of leaving it unlinked.

#### Scenario: Preserve unresolved ownership evidence
- **WHEN** no logical section can be selected with enough confidence for a provider-exported composite node
- **THEN** Design IR records an ambiguity with source node traceability and does not silently omit the exported asset.

### Requirement: Composite visual-region de-duplication
The system SHALL prevent semantic or nested visual content from being rendered twice when a provider-exported composite visual region intentionally covers that content.

#### Scenario: Suppress covered non-critical text and icons
- **WHEN** a visual-region export covers nested decorative icons, labels, or small annotation text that are part of the exported region
- **THEN** generated output avoids rendering duplicate semantic nodes for those covered children while preserving the provider-backed visual evidence.

#### Scenario: Preserve primary semantic content outside composites
- **WHEN** primary headings, body copy, or calls to action are outside the bounds of a composite visual-region export
- **THEN** generated output keeps those elements semantic and source-positioned instead of hiding them behind an unrelated image.

#### Scenario: Avoid whole-page screenshot substitution
- **WHEN** composite visual-region exports are used to improve hero or feature fidelity
- **THEN** the generated website still renders section structure, primary text, and calls to action as maintainable HTML/CSS rather than a single full-page screenshot.

### Requirement: Source text line-break fidelity
The system SHALL preserve explicit provider source text line breaks when rendering semantic generated text.

#### Scenario: Preserve explicit Figma text line breaks
- **WHEN** a mapped Figma text node contains explicit newline characters from the source node tree
- **THEN** generated semantic text renders those breaks as visible line breaks instead of relying on browser whitespace wrapping.

#### Scenario: Preserve single-line source labels
- **WHEN** a generated button label is sourced from a single-line Figma text node
- **THEN** the generated button does not introduce browser text wrapping that is absent from the source.

#### Scenario: Keep source-bounds content coordinates local
- **WHEN** a generated section uses source-bounds positioning for its semantic children
- **THEN** generic header or footer content-width layout rules do not offset those source-relative coordinates.

### Requirement: Source text alignment fidelity
The system SHALL preserve provider text alignment metadata for source-positioned semantic text and avoid fallback CSS that moves text away from source bounds.

#### Scenario: Preserve Figma horizontal text alignment
- **WHEN** a mapped Figma text node includes `textAlignHorizontal`
- **THEN** Design IR records the equivalent CSS text alignment in the text typography metadata.

#### Scenario: Compensate centered text under fallback font rendering
- **WHEN** source-positioned semantic text is center-aligned and rendered with generated CSS
- **THEN** the generated style keeps the source `textAlign` and applies a small deterministic horizontal fallback-font compensation instead of changing Design IR source bounds.

#### Scenario: Keep source-positioned button dimensions exact
- **WHEN** generated buttons include Figma source bounds
- **THEN** fallback button padding is disabled and labels are centered inside the source frame dimensions.

### Requirement: Source font asset fidelity
The system SHALL support explicit source font assets so generated previews can load verified local fonts without hand-editing generated business pages.

#### Scenario: Copy declared font assets into generated projects
- **WHEN** Design IR declares source font assets with local source paths
- **THEN** project generation copies those files to generated `public/fonts` output with source-path safety checks.

#### Scenario: Emit local font-face declarations
- **WHEN** generated CSS references typography families that have declared source font assets
- **THEN** generated CSS emits matching `@font-face` rules before page styles so browser rendering can use the local font files.

#### Scenario: Enable only validated font assets for Experiment 01
- **WHEN** a downloaded font asset worsens Experiment 01 visual diff despite matching a source family name
- **THEN** the workflow leaves that font asset available as source evidence but does not enable it in the default Experiment 01 run.

### Requirement: Source canvas centering fidelity
The system SHALL center source-coordinate generated pages within browser viewports wider than the source design canvas while preserving the original source coordinate system.

#### Scenario: Center source-coordinate previews on wide viewports
- **GIVEN** a generated page uses Figma source section bounds as absolute page coordinates
- **WHEN** the browser viewport is wider than the Figma page canvas width
- **THEN** the generated page shell uses the source page width as its natural canvas width and centers that canvas with automatic horizontal margins.

#### Scenario: Preserve source coordinates after centering
- **WHEN** the source-coordinate page shell is centered in a wide viewport
- **THEN** section, text, button, and asset coordinates remain relative to the source page canvas rather than being recalculated against the browser viewport.

### Requirement: Design IR preserves source-backed degraded visual fallbacks for incomplete semantics

The Design IR generation pipeline SHALL preserve explicit degraded visual fallback facts when source semantic extraction is insufficient but source-backed visual evidence exists.

#### Scenario: Section visual-region fallback facts are preserved without semantic promotion

- **GIVEN** a source section has insufficient semantic facts for deterministic component generation
- **AND** source-backed visual-region evidence exists for that section
- **WHEN** Design IR evidence is generated or enriched
- **THEN** the section MAY include an explicit visual-region fallback record with provenance, bounds, artifact reference, confidence, fallback reason, degraded semantic status, and unresolved `unclassified` findings
- **AND** the fallback record MUST NOT be emitted as a recognized semantic component unless a later component-recognition capability proves that contract
- **AND** downstream generators MUST be able to ignore the fallback record and preserve legacy behavior
- **AND** any generator that renders the fallback MUST do so deterministically from the recorded facts and artifact references

### Requirement: Nested visible section content preservation
The system SHALL preserve visible text-like and button-like descendants from Figma section, component, and instance subtrees as section-local Design IR content candidates when those descendants are source-backed and visible.

#### Scenario: Preserve nested visible section content
- **WHEN** Design IR is generated from an API-backed Figma node tree containing section, component, or instance descendants with visible text-like or button-like nodes
- **THEN** the Design IR preserves those descendants as section-local generated content candidates with source node id, text value, source bounds, relative bounds when available, role hint, typography/style hints when available, extraction strategy, and confidence
- **AND** the Design IR does not silently drop those descendants merely because the parent section has a coarse semantic kind.

#### Scenario: Deduplicate recovered nested content
- **WHEN** a visible descendant is already represented by an existing section text or button field
- **THEN** nested-content extraction deduplicates it deterministically instead of rendering duplicate visible copy.

#### Scenario: Preserve unresolved nested content as classified evidence
- **WHEN** nested descendants cannot be safely represented as text-like or button-like content
- **THEN** the Design IR records the unresolved case as classified or `unclassified` evidence instead of pretending the content was generated.

### Requirement: Nested content fallback generation
The system SHALL render supported section-local nested content candidates through a deterministic generator fallback when no richer typed renderer exists for the section.

#### Scenario: Render recovered nested section content through fallback
- **WHEN** project generation receives section-local nested content candidates and no richer typed renderer exists for that section
- **THEN** the generated page renders the recovered nested content deterministically within the section using source-backed text, bounds, and style hints
- **AND** the generated page preserves existing fallback behavior for sections without nested content.

#### Scenario: Keep nested content rendering bounded
- **WHEN** nested content rendering cannot preserve asset, component, or layout semantics without a broad compiler rewrite
- **THEN** the generator renders only supported text-like and button-like content and records unsupported semantics for later attribution.

### Requirement: Fallback-backed Experiment 03 sections expose source-backed text and action semantics

The Design IR generation workflow SHALL extract source-backed text hierarchy and action/button-like semantic facts from selected fallback-backed Experiment 03 sections when the prepared source node tree contains sufficient evidence.

#### Scenario: Extract text hierarchy from fallback-backed sections
- **WHEN** Experiment 03 Design IR is generated from prepared provider source artifacts
- **AND** a fallback-backed section contains visible source text descendants that are not already represented as section text or nested content
- **THEN** the workflow MUST emit source-backed text hierarchy facts with source node ids, text content, role or hierarchy hint, provenance, confidence, and ambiguity records
- **AND** those facts MAY count toward text DOM readiness only when backed by source text evidence rather than visual-region fallback imagery.

#### Scenario: Extract action/button-like facts from fallback-backed sections
- **WHEN** a fallback-backed section contains source-backed button-like or action-like descendants
- **THEN** the workflow MUST emit action/button-like semantic facts with label, source node id, role/kind, provenance, confidence, and unresolved ambiguity records
- **AND** those facts MAY count toward component recognition only when backed by source node evidence.

#### Scenario: Preserve unsupported fallback regions
- **WHEN** a fallback-backed section lacks sufficient source evidence for text or action semantics
- **THEN** the workflow MUST preserve the fallback-backed region as degraded or `unclassified` with a reason
- **AND** it MUST NOT count the region toward text DOM readiness, component recognition, or section semantic coverage.

### Requirement: Fallback-section semantic extraction evidence reports metric movement

The Design IR source-consumption workflow SHALL report the effect of fallback-section text/action semantic extraction against the archived Experiment 03 baseline.

#### Scenario: Report semantic metric movement
- **WHEN** fallback-section text/action extraction runs for Experiment 03
- **THEN** the evidence MUST compare section semantic coverage, text DOM readiness, component recognition, asset-vs-raster classification, visual-region fallback ratio, and unresolved `unclassified` findings against the 7/110, 0/14, 7/49, and 103/110 baseline
- **AND** it MUST classify movement as improved, neutral, regressed, or insufficient-evidence without claiming stable mismatch reduction, promotion, baseline replacement, or final broad Experiment 03 acceptance.

#### Scenario: Generated output remains unchanged
- **WHEN** the change only refreshes Design IR/source-consumption artifacts
- **THEN** Visual Diff Hard Gate MAY be recorded as not applicable with a reason
- **AND** any later use of the refreshed Design IR to regenerate pages MUST run fresh Visual Diff Hard Gate evidence before output-affecting completion or mismatch claims.

### Requirement: Experiment 03 semantic section and component classification is source-evidence driven

The Design IR generation workflow SHALL classify bounded Experiment 03 section and component-like regions into explicit semantic facts only when source artifacts provide sufficient evidence, and MUST preserve uncertainty as `unclassified` instead of relying on visual-region fallback as semantic proof.

#### Scenario: Classify source-backed semantic regions
- **WHEN** Experiment 03 Design IR is generated from prepared provider source artifacts
- **THEN** the workflow MUST identify selected high-value section/component-like regions and emit semantic facts including section role, component kind, text hierarchy, action/button labels, asset references, repeat/list group relationships, layout group intent, provenance, confidence, and ambiguity records
- **AND** each emitted fact MUST reference the source node, artifact, or extraction evidence used to infer it.

#### Scenario: Preserve unresolved regions
- **WHEN** source evidence is insufficient to classify a section or component-like region
- **THEN** the workflow MUST record the region as `unclassified`, degraded, or unsupported with a reason
- **AND** the region MUST NOT count toward semantic section coverage, text DOM readiness, or component recognition coverage.

#### Scenario: Distinguish assets from rasterized UI fallback
- **WHEN** a source or generated artifact includes an image-like region
- **THEN** the workflow MUST classify it as design asset, icon/vector export, content image, visual-region fallback, full-page raster fallback, or `unclassified`
- **AND** rasterized UI regions MUST count against fallback budget evidence rather than semantic coverage.

### Requirement: Semantic classification evidence reports gate metrics

The Design IR generation workflow SHALL emit phase-scoped semantic gate evidence for Experiment 03 classification changes.

#### Scenario: Report semantic coverage metrics
- **WHEN** Experiment 03 semantic classification completes
- **THEN** the evidence MUST report section semantic coverage, text DOM coverage readiness, component recognition coverage, asset-vs-raster classification counts, visual-region fallback ratio, fallback budget status, and unresolved `unclassified` findings
- **AND** each metric MUST include numerator, denominator, artifact paths, assessment method or command, timestamp, result, allowed claims, and forbidden claims.

#### Scenario: Compare against fallback-heavy baseline
- **WHEN** refreshed Experiment 03 evidence is compared with the archived fallback-heavy pass
- **THEN** the report MUST cite the prior 103/110 fallback-backed section evidence
- **AND** it MUST classify metric movement as improved, neutral, regressed, or insufficient-evidence without claiming stable mismatch reduction or promotion.

#### Scenario: Generated output is affected
- **WHEN** updated Design IR is used to regenerate Experiment 03 output
- **THEN** Visual Diff Hard Gate evidence MUST be recorded for affected page × viewport targets
- **AND** semantic coverage, fallback ratio, and visual mismatch safety MUST be evaluated separately.

### Requirement: Design IR consumes recovered Figma instance component evidence

Design IR generation SHALL consume recovered Figma instance/component evidence for fallback-backed Experiment 03 sections and classify remaining evidence gaps explicitly.

#### Scenario: Recovered component evidence enriches source node summaries
- **WHEN** source artifacts include recovered instance/component child evidence for Header, Footer, Hero, Feature, CTA, FAQ, or repeated content blocks
- **THEN** Design IR source summaries MUST preserve usable child text, action, asset, component, layout-intent, provenance, confidence, and ambiguity facts for downstream semantic extraction
- **AND** it MUST avoid benchmark-specific node-id logic

#### Scenario: Key reusable section coverage is reported
- **WHEN** Experiment 03 source-consumption evidence is refreshed after recovery
- **THEN** the report MUST state, for Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks, whether deeper child evidence is recovered, partially recovered, provider-blocked, unsupported, or still unavailable
- **AND** it MUST include counts for recovered child-bearing sections, shallow instances, empty source nodes, recovered text/action facts, recovered asset/component facts, and remaining `unclassified` findings

#### Scenario: Unresolved evidence gaps remain first-class
- **WHEN** a section still lacks usable source-backed component evidence after recovery
- **THEN** Design IR MUST preserve an explicit `unclassified` or recovery blocker reason instead of treating visual-region fallback as semantic success

#### Scenario: Source evidence recovery does not imply generated output success
- **WHEN** recovered evidence improves source-consumption or Design IR semantics
- **THEN** the system MUST NOT claim generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement

### Requirement: Design IR consumes provider depth recovery evidence

Design IR generation SHALL consume provider-backed component-definition and direct-node-depth evidence for Experiment 03 sections and preserve unresolved provider blockers as first-class source evidence.

#### Scenario: Provider depth evidence enriches source summaries
- **WHEN** source artifacts include component-definition-backed or direct-node-refresh evidence for Header, Footer, Hero, Feature, CTA, FAQ, repeated content, or related blocks
- **THEN** Design IR source summaries MUST preserve usable child, text, action, asset, component, layout-intent, provenance, confidence, and ambiguity facts for downstream semantic extraction
- **AND** it MUST avoid benchmark-specific node-id logic.

#### Scenario: Provider depth coverage is reported by family
- **WHEN** Experiment 03 source-consumption evidence is refreshed after provider depth recovery
- **THEN** the report MUST state, for Header, Footer, Hero, Feature, CTA, FAQ, repeated-content, and other families, whether depth evidence is recovered, partially recovered, provider-blocked, unsupported, unrecoverable, still unavailable, or unclassified
- **AND** it MUST include counts for recovered descendants, component-definition-backed facts, direct-node-refresh facts, component-property facts, recovered asset/component facts, provider-blocked sections, unsupported sections, unrecoverable sections, and remaining `unclassified` findings.

#### Scenario: Provider blockers remain first-class
- **WHEN** a section still lacks usable provider-backed source evidence after depth recovery
- **THEN** Design IR MUST preserve the provider blocker reason instead of treating visual-region fallback, screenshot crops, or generated DOM as semantic source success.

#### Scenario: Provider depth recovery does not imply generated output success
- **WHEN** provider depth evidence improves source-consumption or Design IR evidence
- **THEN** the system MUST NOT claim generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

### Requirement: Design IR consumes integrated provider depth evidence for Experiment 03 decisions

Design IR source-consumption SHALL consume integrated provider-depth source evidence and produce an explicit Experiment 03 decision report before downstream generator work is selected.

#### Scenario: Provider depth facts enrich source-consumption evidence
- **WHEN** source-consumption receives provider-depth-backed component-definition or direct-node evidence
- **THEN** it MUST preserve source-backed child, text, action, component, asset, layout-intent, provenance, confidence, ambiguity, and blocker facts where available
- **AND** it MUST keep those facts distinct from visual-region fallback screenshots and generated output evidence.

#### Scenario: Before and after metrics are reported
- **WHEN** Experiment 03 source-consumption is refreshed after provider-depth integration
- **THEN** the report MUST compare before and after metrics for source-backed sections, fallback-backed sections, provider-depth-backed sections, recovered descendants, text descendants, text DOM readiness, component recognition, action facts, asset classification, provider-blocked findings, still-unavailable findings, unsupported findings, unrecoverable findings, and `unclassified` findings.

#### Scenario: Family readiness is reported
- **WHEN** provider-depth evidence is consumed for Experiment 03
- **THEN** the report MUST state readiness or blockers for Header, Footer, Hero, Feature, CTA, FAQ, repeated content, and other section families
- **AND** it MUST identify which family, if any, is ready for a bounded downstream generator slice.

#### Scenario: Decision outcome is explicit
- **WHEN** the Experiment 03 provider-depth consumption milestone completes
- **THEN** the decision report MUST choose exactly one outcome: `go-generator-slice`, `no-go-current-route`, or `provider-data-required`
- **AND** it MUST record the evidence and rationale supporting that outcome.

#### Scenario: Provider depth consumption does not overclaim generator success
- **WHEN** provider-depth source-consumption evidence improves or fails to improve semantic coverage
- **THEN** the system MUST NOT claim generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
