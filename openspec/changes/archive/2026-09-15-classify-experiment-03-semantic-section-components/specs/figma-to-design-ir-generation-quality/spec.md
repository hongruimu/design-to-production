## ADDED Requirements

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
