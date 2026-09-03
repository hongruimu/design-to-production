# project-generator-font-metrics-fallback Specification

## Purpose
This capability defines how `project-generator` must compile explicit Design IR typography facts into deterministic browser font metrics and fallback behavior while preserving uncertainty, degraded behavior, and visual evidence requirements.

## Requirements

### Requirement: Explicit typography input contract

`project-generator` SHALL compile font metrics and fallback behavior only from explicit Design IR typography facts, including available font family, fallback stack, font weight, font style when present, font size, line height, letter spacing, text alignment, source provenance, confidence, and ambiguity.

#### Scenario: Typography facts are explicit
- **WHEN** Design IR provides typography facts with provenance and confidence
- **THEN** the generator compiles those facts without consulting experiment id, file key, node id, page name, or benchmark identity

#### Scenario: Typography facts are incomplete
- **WHEN** Design IR omits required typography facts or marks them ambiguous
- **THEN** the generator records degraded or unsupported typography behavior instead of silently inventing hidden intent

### Requirement: Deterministic font fallback compilation

`project-generator` SHALL emit deterministic font-family and fallback behavior from the Design IR typography contract, including an explicit fallback stack when the source font may be unavailable in the browser runtime.

#### Scenario: Source font is available or mapped
- **WHEN** the Design IR typography facts identify a supported source font or mapped runtime font
- **THEN** generated output uses the mapped font family and declared fallback stack consistently across regenerated projects

#### Scenario: Source font is unavailable
- **WHEN** the source font is missing, unavailable, or cannot be resolved with sufficient confidence
- **THEN** generated output uses the configured fallback stack and records the degraded typography reason in the generation report

### Requirement: Stable text metric emission

`project-generator` SHALL compile text metric properties, including font size, line height, font weight, and letter spacing, through a dedicated typography seam so browser rendering assumptions remain inspectable and testable.

#### Scenario: Text metric facts are supported
- **WHEN** Design IR includes supported text metric facts
- **THEN** generated output emits stable CSS or framework-equivalent declarations for those metrics through the typography seam

#### Scenario: Text metric facts are ambiguous
- **WHEN** Design IR marks text metric facts as inferred, low confidence, or ambiguous
- **THEN** generated output preserves deterministic fallback behavior and records the ambiguity for verification and mismatch attribution

### Requirement: Typography mismatch attribution

Typography-related visual mismatch SHALL be attributed to problem-space category 7, Typography and text layout, when evidence supports that attribution; otherwise it SHALL remain `unclassified` with supporting evidence and a blocking or non-blocking rationale.

#### Scenario: Evidence supports typography attribution
- **WHEN** browser screenshots, visual diff regions, generated source, or Design IR excerpts show mismatch caused by font metrics or fallback behavior
- **THEN** reports classify the finding as Typography and text layout and identify `Font Metrics and Fallback` as the candidate capability

#### Scenario: Evidence does not support attribution
- **WHEN** the responsible stage or problem-space category cannot be identified from available evidence
- **THEN** the finding remains `unclassified` and does not get forced into the typography capability

### Requirement: Evidence-gated capability promotion

`Font Metrics and Fallback` SHALL NOT be considered handoff complete, ready to archive, promoted from implemented capability to stable generator behavior, or mismatch-improving until verification records browser evidence, visual diff or mismatch output, visual delta against accepted baselines, capability effect assessment, at least one regression case, holdout or cross-experiment rationale, and an architecture drift check.

#### Scenario: Implementation evidence exists but promotion evidence is incomplete
- **WHEN** the generator seam is implemented but regression, holdout, or drift evidence is missing
- **THEN** the change may claim coded seam existence only and must not claim handoff completion, ready-to-archive, capability completion, capability promotion, or visual mismatch reduction

#### Scenario: Promotion evidence is complete
- **WHEN** browser evidence, visual diff or mismatch reports, visual delta, capability effect assessment, regression evidence, holdout rationale, and architecture drift checks are recorded
- **THEN** the capability may be considered for promotion within the bounded evidence scope that was actually verified

#### Scenario: Visual threshold passes without effect proof
- **WHEN** candidate output remains below the configured product mismatch threshold but visual delta is neutral, regressed, or not attributable to the typography capability
- **THEN** the change may claim visual safety for the covered fixture only and must not claim capability-level mismatch improvement or stable promotion
