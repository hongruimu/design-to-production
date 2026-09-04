# generator-capability-selection-post-font-metrics Specification

## MODIFIED Requirements

### Requirement: Next capability candidate scoring

The system SHALL score next generator capability candidates before selecting, deferring, or rejecting a follow-up implementation change, and the post-Font Metrics scorecard MUST consume residual mismatch attribution plus generated-source baseline readiness when those blockers are open.

#### Scenario: Candidate pool is scored
- **WHEN** the post-Font Metrics selection decision is made
- **THEN** the scorecard compares at least `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, and Typography stabilization using visual-fidelity impact, recurrence, cross-design relevance, observability/testability, semantic readiness, and migration safety

#### Scenario: Candidate is selected
- **WHEN** one candidate has sufficient evidence, no blocking high-impact `unclassified` findings, and a safe follow-up contract
- **THEN** the decision records the selected candidate, rejected alternatives, required Design IR facts, generator seam expectations, fallback expectations, visual evidence requirements, kill criteria, and forbidden claims

#### Scenario: No candidate is selected
- **WHEN** evidence is insufficient, baseline instability blocks attribution, or high-impact `unclassified` findings could change the ranking
- **THEN** the decision is `no-selection` and records concrete evidence or classification work required before implementation

#### Scenario: Residual readiness is required before selection
- **WHEN** the previous post-Font Metrics decision records high-impact residual `unclassified` findings or deferred generated-source baseline synchronization
- **THEN** the system requires a residual mismatch attribution and baseline-readiness decision before selecting another output-affecting generator capability

