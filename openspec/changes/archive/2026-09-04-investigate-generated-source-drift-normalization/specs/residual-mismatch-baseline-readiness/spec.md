# residual-mismatch-baseline-readiness Specification

## MODIFIED Requirements

### Requirement: Readiness decision controls the next safe action

The system MUST produce a readiness decision that determines whether the next change may select an output-affecting generator capability, and a `split-investigation` result caused by generated-source drift MUST route to generated-source drift normalization before capability selection resumes.

#### Scenario: Ready to select output capability
- **WHEN** residual attribution and baseline readiness are sufficient
- **THEN** the decision is `ready-to-select-output-capability` and records the candidate pool, leading candidate, rejected alternatives, required Design IR facts, generator seam expectations, fallback expectations, visual evidence requirements, and kill criteria for the next requirement

#### Scenario: Not ready to select output capability
- **WHEN** evidence remains insufficient or blockers remain unresolved
- **THEN** the decision is `no-selection` or `split-investigation` and records concrete follow-up evidence or investigation work before another generator capability can be implemented

#### Scenario: Generated-source drift requires normalization
- **WHEN** the readiness decision is `split-investigation` because generated-source drift mixes metadata, dependency, expected capability, semantic, or unclassified changes
- **THEN** the next safe action is a generated-source drift normalization investigation before accepted baselines are replaced or another output-affecting generator capability is selected

#### Scenario: Normalization investigation still finds blockers
- **WHEN** generated-source drift normalization classifies any high-impact drift as dependency-unstable, semantic unrelated, or unclassified
- **THEN** readiness remains `split-investigation` or `no-selection` and records a non-overlapping follow-up before output capability selection can resume
