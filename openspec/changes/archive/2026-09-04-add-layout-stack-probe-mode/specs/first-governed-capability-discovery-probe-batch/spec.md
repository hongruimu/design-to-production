# first-governed-capability-discovery-probe-batch Specification

## ADDED Requirements

### Requirement: First probe batch can consume Layout probe evidence

The system MUST allow the first governed capability discovery probe batch to consume a completed `layout-stack-probe` result only as candidate-ranking evidence.

#### Scenario: Layout probe evidence is complete
- **WHEN** the Layout probe report contains expected layout source drift, browser render evidence, target and generated screenshots, visual diff report, threshold, viewport, timestamp, and passing or failing result
- **THEN** the batch may use it to compare Layout against Typography or decide that more evidence is required

#### Scenario: Layout probe evidence is incomplete
- **WHEN** the Layout probe lacks visual diff evidence, source diff classification, or claim boundaries
- **THEN** the batch cannot select Layout and must record the blocker

#### Scenario: Layout probe is overclaimed
- **WHEN** the Layout probe evidence is used to claim stable mismatch reduction, default generator behavior, baseline replacement, implementation completion, or promotion
- **THEN** the batch rejects the claim and requires a separate implementation or promotion change
