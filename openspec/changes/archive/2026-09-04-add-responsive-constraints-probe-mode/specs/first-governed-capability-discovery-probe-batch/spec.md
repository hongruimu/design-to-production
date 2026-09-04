# first-governed-capability-discovery-probe-batch Specification

## ADDED Requirements

### Requirement: First probe batch can consume Responsive probe evidence

The system MUST allow the first governed capability discovery probe batch to consume a completed `responsive-constraints-probe` result only as candidate-ranking evidence.

#### Scenario: Responsive probe evidence is complete
- **WHEN** the Responsive probe report contains expected responsive source drift, browser render evidence, target and generated screenshots, visual diff report, threshold, viewport, timestamp, and passing or failing result
- **THEN** the batch may use it to compare Responsive against Typography and Layout or decide that more evidence is required

#### Scenario: Responsive probe evidence is incomplete
- **WHEN** the Responsive probe lacks visual diff evidence, source diff classification, or claim boundaries
- **THEN** the batch cannot select Responsive and must record the blocker

#### Scenario: Responsive probe is overclaimed
- **WHEN** the Responsive probe evidence is used to claim stable mismatch reduction, default generator behavior, baseline replacement, implementation completion, or promotion
- **THEN** the batch rejects the claim and requires a separate implementation or promotion change
