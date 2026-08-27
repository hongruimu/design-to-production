## Purpose

Defines the first generation-quality milestone for converting Figma structure into richer Design IR and asset-backed generated pages that materially reduce visual mismatch while preserving maintainable output.

## ADDED Requirements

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
