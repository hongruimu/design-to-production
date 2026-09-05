## Purpose

This capability defines how `project-generator` must compile explicit responsive and container facts from Design IR into deterministic generated web output while preserving ambiguity, degraded behavior, visual evidence requirements, and promotion boundaries.

## ADDED Requirements

### Requirement: Explicit responsive input contract

`project-generator` SHALL compile Responsive Constraints only from explicit or provenance-backed Design IR facts, including viewport or breakpoint intent, container bounds, min and max constraints, wrapping behavior, ordering behavior, visibility behavior, source provenance, confidence, and ambiguity when present.

#### Scenario: Responsive facts are explicit
- **WHEN** Design IR provides responsive or container facts with provenance and confidence
- **THEN** the generator compiles those facts without consulting experiment id, file key, node id, page name, benchmark identity, or probe identity

#### Scenario: Responsive facts are incomplete
- **WHEN** Design IR omits required responsive facts or marks them ambiguous
- **THEN** the generator records degraded, unsupported, or `unclassified` responsive behavior instead of silently inventing hidden responsive intent

### Requirement: Deterministic responsive constraint compilation

`project-generator` SHALL emit deterministic responsive output for supported responsive facts through a dedicated generator seam.

#### Scenario: Supported responsive facts are present
- **WHEN** Design IR includes supported responsive/container facts for a target viewport or breakpoint
- **THEN** generated output emits stable CSS or framework-equivalent declarations for container sizing, wrapping, ordering, and visibility through the Responsive Constraints seam

#### Scenario: Unsupported responsive facts are present
- **WHEN** Design IR includes responsive facts that the current seam cannot compile safely
- **THEN** generated output preserves deterministic fallback behavior and records the unsupported responsive reason in the generation report

### Requirement: Legacy fallback preservation

Responsive Constraints SHALL preserve existing generator behavior when supported responsive facts are absent or insufficient.

#### Scenario: No supported responsive facts exist
- **WHEN** generated output is requested for Design IR that has no supported responsive/container facts
- **THEN** the generator uses the existing fallback path and records that Responsive Constraints did not apply

#### Scenario: Responsive seam applies partially
- **WHEN** only part of the page or component tree has supported responsive facts
- **THEN** the generator applies Responsive Constraints only to supported regions and keeps unsupported regions on deterministic fallback behavior

### Requirement: Responsive mismatch attribution

Responsive-related visual mismatch SHALL be attributed to problem-space category 6, Responsive behavior, when evidence supports that attribution; otherwise it SHALL remain `unclassified` with supporting evidence and a blocking or non-blocking rationale.

#### Scenario: Evidence supports responsive attribution
- **WHEN** browser screenshots, visual diff regions, generated source, or Design IR excerpts show mismatch caused by responsive breakpoint, container, wrapping, ordering, or visibility behavior
- **THEN** reports classify the finding as Responsive behavior and identify `Responsive Constraints` as the candidate capability

#### Scenario: Evidence does not support responsive attribution
- **WHEN** the responsible stage or problem-space category cannot be identified from available evidence
- **THEN** the finding remains `unclassified` and does not get forced into the Responsive Constraints capability

### Requirement: Evidence-gated Responsive Constraints completion

`Responsive Constraints` SHALL NOT be considered handoff complete, ready to archive, capability-complete, promoted from implemented capability to stable generator behavior, baseline-replacing, or mismatch-improving until verification records fresh implementation evidence with browser rendering, target and generated screenshots, visual diff or mismatch output, threshold, viewport, command, timestamp, generated project artifacts, source drift classification, capability effect assessment, and architecture drift check.

#### Scenario: Implementation evidence is incomplete
- **WHEN** the generator seam is implemented but required visual diff, source drift, or capability effect evidence is missing
- **THEN** the change may not claim handoff completion, ready-to-archive, capability completion, promotion, baseline replacement, or visual mismatch reduction

#### Scenario: Implementation evidence is complete but promotion evidence is incomplete
- **WHEN** fresh implementation evidence exists but regression, holdout, or baseline-sync promotion evidence is missing
- **THEN** the change may claim implemented Responsive Constraints only within the verified evidence scope and must not claim stable mismatch reduction, global generator improvement, accepted baseline replacement, or promoted default behavior

#### Scenario: Promotion evidence is complete
- **WHEN** browser evidence, visual diff or mismatch reports, visual delta, capability effect assessment, source drift classification, regression evidence, holdout rationale, baseline-sync decision, and architecture drift checks are recorded
- **THEN** Responsive Constraints may be considered for promotion only within the bounded evidence scope that was actually verified
