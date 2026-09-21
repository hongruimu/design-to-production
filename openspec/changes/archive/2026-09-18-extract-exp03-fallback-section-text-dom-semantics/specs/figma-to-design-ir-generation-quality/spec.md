## ADDED Requirements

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
