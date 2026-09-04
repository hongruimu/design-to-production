# first-governed-capability-discovery-probe-batch Specification

## MODIFIED Requirements

### Requirement: First probe batch can consume Typography probe evidence

The system MUST allow the first governed capability discovery probe batch to consume a completed `typography-stabilization-probe` result only as candidate-ranking evidence.

#### Scenario: Typography probe evidence is complete
- **WHEN** the Typography probe report contains expected typography source drift, browser render evidence, target and generated screenshots, visual diff report, threshold, viewport, timestamp, and passing or failing result
- **THEN** the batch may use it to compare Typography against other candidates or decide that more evidence is required

#### Scenario: Typography probe evidence is incomplete
- **WHEN** the Typography probe lacks visual diff evidence, source diff classification, or claim boundaries
- **THEN** the batch cannot select Typography and must record the blocker

#### Scenario: Typography probe is overclaimed
- **WHEN** the Typography probe evidence is used to claim stable mismatch reduction, default generator behavior, baseline replacement, implementation completion, or promotion
- **THEN** the batch rejects the claim and requires a separate implementation or promotion change
