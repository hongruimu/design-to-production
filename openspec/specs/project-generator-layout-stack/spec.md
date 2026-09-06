# project-generator-layout-stack Specification

## Purpose
This capability defines how `project-generator` must compile explicit repeated section and card/grid-like layout facts from Design IR into deterministic generated web output while preserving fallback behavior, ambiguity visibility, visual evidence requirements, and promotion boundaries.

## Requirements

### Requirement: Explicit Layout Stack input contract

`project-generator` SHALL compile Layout Stack / Repeated Section Composition only from explicit or provenance-backed Design IR facts, including section kind, layout intent, source bounds, child bounds, spacing, alignment, repetition signals, confidence, and ambiguity when present.

#### Scenario: Layout facts are explicit
- **WHEN** Design IR provides repeated section or card/grid-like layout facts with source bounds and layout intent
- **THEN** the generator compiles those facts without consulting experiment id, file key, node id, page name, benchmark identity, or probe identity

#### Scenario: Layout facts are incomplete
- **WHEN** Design IR omits required repeated-section facts or marks them ambiguous
- **THEN** the generator records degraded, unsupported, or `unclassified` Layout Stack behavior instead of silently inventing hidden layout intent

### Requirement: Deterministic repeated section compilation

`project-generator` SHALL emit deterministic generated output for supported repeated/card/grid-like sections through a dedicated Layout Stack seam.

#### Scenario: Supported repeated section facts are present
- **WHEN** a section satisfies the Layout Stack predicate for repeated/card/grid-like composition
- **THEN** generated output emits stable structure and CSS or framework-equivalent declarations for stack, grid, spacing, alignment, card sizing, and section composition through the Layout Stack seam

#### Scenario: Unsupported repeated section facts are present
- **WHEN** a section has layout facts that the current seam cannot compile safely
- **THEN** generated output preserves deterministic fallback behavior and records the unsupported Layout Stack reason in the generation report

### Requirement: Legacy fallback preservation

Layout Stack SHALL preserve existing generator behavior when supported repeated section facts are absent, insufficient, ambiguous, or outside the first slice predicate.

#### Scenario: No supported repeated section facts exist
- **WHEN** generated output is requested for Design IR that has no supported repeated section or card/grid-like facts
- **THEN** the generator uses the existing fallback path and records that Layout Stack did not apply

#### Scenario: Layout Stack seam applies partially
- **WHEN** only part of the page has supported repeated section facts
- **THEN** the generator applies Layout Stack only to supported regions and keeps unsupported regions on deterministic fallback behavior

### Requirement: Layout Stack mismatch attribution

Layout-related visual mismatch SHALL be attributed to the appropriate layout problem-space category when evidence supports that attribution; otherwise it SHALL remain `unclassified` with supporting evidence and a blocking or non-blocking rationale.

#### Scenario: Evidence supports Layout Stack attribution
- **WHEN** region attribution, browser screenshots, generated source, or Design IR excerpts show mismatch caused by repeated section structure, card layout, stack/grid spacing, alignment, or sizing behavior
- **THEN** reports classify the finding as Layout Stack / Repeated Section Composition and identify the evidence paths used

#### Scenario: Evidence does not support Layout Stack attribution
- **WHEN** the responsible stage or problem-space category cannot be identified from available evidence
- **THEN** the finding remains `unclassified` and does not get forced into the Layout Stack capability

### Requirement: Evidence-gated Layout Stack completion

`Layout Stack / Repeated Section Composition` SHALL NOT be considered handoff complete, ready to archive, capability-complete, promoted from implemented capability to stable generator behavior, baseline-replacing, or mismatch-improving until verification records fresh implementation evidence with browser rendering, target and generated screenshots, visual diff or mismatch output, threshold, viewport, command, timestamp, generated project artifacts, generated-source drift classification, per-region delta, capability effect assessment, and architecture drift check.

#### Scenario: Implementation evidence is incomplete
- **WHEN** the generator seam is implemented but required visual diff, per-region delta, source drift, or capability effect evidence is missing
- **THEN** the change may not claim handoff completion, ready-to-archive, capability completion, promotion, baseline replacement, or visual mismatch reduction

#### Scenario: Implementation evidence is complete but promotion evidence is incomplete
- **WHEN** fresh implementation evidence exists but regression, holdout, or baseline-sync promotion evidence is missing
- **THEN** the change may claim implemented Layout Stack behavior only within the verified evidence scope and must not claim stable mismatch reduction, accepted baseline replacement, or global generator improvement
