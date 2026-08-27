## ADDED Requirements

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
