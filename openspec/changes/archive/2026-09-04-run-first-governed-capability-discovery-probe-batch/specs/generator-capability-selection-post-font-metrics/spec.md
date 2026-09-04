# generator-capability-selection-post-font-metrics Specification

## MODIFIED Requirements

### Requirement: Next capability candidate scoring

The system SHALL score next generator capability candidates before selecting, deferring, rejecting, or routing to governed discovery probes, and the post-Font Metrics scorecard MUST consume residual mismatch attribution, generated-source baseline readiness, and governed probe-batch evidence when those blockers are open.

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

#### Scenario: Governed probe is selected instead of implementation
- **WHEN** direct capability selection is blocked but a bounded set of hypotheses can safely generate ranking evidence
- **THEN** the decision may route to governed discovery probes and MUST state that probe evidence cannot be used for baseline replacement, promotion, stable implementation claims, or Visual Diff Hard Gate substitution

#### Scenario: Probe result ranks candidates
- **WHEN** governed discovery probes complete with required visual and source evidence
- **THEN** the result may update candidate ranking or select a candidate for a later implementation change, but MUST NOT mark the candidate implemented or promoted

#### Scenario: First probe batch updates candidate ranking
- **WHEN** the first governed discovery-probe batch produces an exit decision
- **THEN** the post-Font Metrics selection state may consume the decision only as candidate-ranking evidence and must preserve implementation, promotion, baseline replacement, and visual-diff hard-gate requirements for any follow-up
