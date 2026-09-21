# semantic-code-generation-acceptance Specification

## Purpose
Defines the project-wide acceptance gate for real design-to-production code generation, separating visual similarity from semantic DOM/CSS/component generation and bounding raster fallback usage.

## Requirements

### Requirement: Semantic code generation acceptance combines visual similarity, semantic coverage, and raster fallback budget

The system SHALL treat true code-generation acceptance as a composite gate that includes Visual Diff Gate, Semantic Coverage Gate, and Raster Fallback Budget instead of visual mismatch alone.

#### Scenario: Visual pass is necessary but insufficient
- **WHEN** generated output passes the configured visual diff threshold
- **THEN** the system MUST still evaluate semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster distinction, and visual-region fallback budget before claiming semantic code-generation acceptance
- **AND** visual pass alone MUST NOT authorize semantic success, capability promotion, stable mismatch reduction, accepted baseline replacement, or final broad experiment acceptance.

#### Scenario: Semantic gate passes
- **WHEN** semantic code-generation acceptance is evaluated
- **THEN** the evidence MUST record section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster distinction, visual-region fallback ratio, configured fallback budget, and unresolved `unclassified` findings
- **AND** every metric MUST identify numerator, denominator, source artifact path, generated artifact path when available, threshold or budget, command or assessment method, timestamp, result, and allowed/forbidden claims.

#### Scenario: Semantic gate fails closed
- **WHEN** semantic coverage is missing, stale, unmeasured, mostly raster-backed, or dominated by high-impact `unclassified` findings
- **THEN** the system MUST classify the generated output as visual-only, fallback-assisted, degraded, or more-evidence-required rather than semantically accepted
- **AND** downstream promotion or final-acceptance claims MUST remain blocked until semantic evidence is supplied.

### Requirement: Raster fallback is degraded evidence and has a budget

The system SHALL allow raster fallback only as a bounded degraded mechanism, reference scaffold, or visual evidence aid, not as a substitute for generated semantic DOM/CSS/component code.

#### Scenario: Visual-region fallback is used
- **WHEN** a generated page or section uses source-backed visual-region fallback
- **THEN** the evidence MUST record the fallback scope, reason, source artifact, bounds or region identity, fallback ratio contribution, degraded status, and unresolved semantic facts
- **AND** the fallback-backed region MUST NOT count toward section semantic coverage, text DOM coverage, or component recognition coverage unless separately represented as real DOM/CSS/component structure.

#### Scenario: Raster fallback exceeds budget
- **WHEN** visual-region fallback ratio exceeds the configured budget or no budget is configured for the claim being made
- **THEN** semantic code-generation acceptance MUST fail closed
- **AND** the result MAY still claim bounded visual evidence if Visual Diff Gate passed and the allowed claims explicitly state the degraded fallback dependency.

#### Scenario: Fallback budget is calibrated later
- **WHEN** exact numeric budgets are not yet calibrated
- **THEN** the system MUST record `budget-not-established` and forbid semantic acceptance or promotion claims for fallback-heavy output
- **AND** a later requirements change MUST set or justify budgets before such claims can pass automatically.

### Requirement: Asset images are distinguished from rasterized UI regions

The system SHALL distinguish legitimate design assets from rasterized UI sections or page regions.

#### Scenario: Image artifact is classified
- **WHEN** generated output references an image or raster artifact
- **THEN** the evidence MUST classify it as `design-asset`, `icon-or-vector-export`, `content-image`, `visual-region-fallback`, `full-page-raster-fallback`, or `unclassified`
- **AND** only legitimate assets MAY count as normal generated output assets.

#### Scenario: Rasterized UI is detected
- **WHEN** an image artifact represents a section, component, layout group, or full page that should be editable UI code
- **THEN** it MUST count against the raster fallback budget
- **AND** it MUST NOT count as semantic component generation success.

### Requirement: Claim boundaries are explicit for code-generation quality

The system SHALL keep visual safety, semantic code-generation acceptance, stable mismatch reduction, baseline replacement, capability promotion, and final experiment acceptance as separate claims.

#### Scenario: Completion claims are recorded
- **WHEN** a change reports generated output quality
- **THEN** it MUST state which claims are allowed and forbidden across visual safety, semantic coverage, fallback budget, delta, capability effect, promotion, baseline replacement, and final acceptance
- **AND** missing semantic evidence MUST block semantic acceptance even when visual evidence passes.

#### Scenario: Experiment 03 fallback-heavy evidence is referenced
- **WHEN** Experiment 03 post-pass evidence with 103/110 fallback-backed sections is used as context
- **THEN** it MUST be described as degraded visual pass evidence
- **AND** it MUST NOT be described as proof of semantic generation quality, generator promotion, stable mismatch reduction, accepted baseline replacement, global generator improvement, or final broad acceptance.
