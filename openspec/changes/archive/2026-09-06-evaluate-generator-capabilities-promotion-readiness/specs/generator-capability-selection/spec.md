# generator-capability-selection Delta

## ADDED Requirements

### Requirement: Implemented generator capabilities require promotion-readiness evaluation

The system MUST evaluate implemented-but-not-promoted `project-generator` capabilities with a uniform promotion-readiness rubric before claiming promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.

#### Scenario: Implemented capabilities are evaluated
- **WHEN** a promotion-readiness change evaluates implemented generator capabilities
- **THEN** it evaluates each capability against Implementation, Visual Safety, Delta, Capability Effect, Generated-Source Drift, Baseline Sync, Holdout or Cross-Experiment, and Architecture Drift gates
- **AND** it records the evidence path, result, confidence, missing evidence, and blocking status for each gate

#### Scenario: Visual safety is not enough for promotion
- **WHEN** a capability has passing visual diff evidence but lacks positive delta, capability-effect evidence, holdout evidence, or baseline-sync readiness
- **THEN** the capability MUST NOT be promoted and MUST NOT claim stable mismatch reduction, accepted baseline replacement, or global generator improvement

### Requirement: Promotion-readiness decisions use constrained outcomes

The system MUST assign exactly one primary readiness decision to each evaluated implemented capability.

#### Scenario: A capability is ready for a specific next action
- **WHEN** the readiness matrix has enough evidence to decide the capability state
- **THEN** the decision is one of `promote`, `defer`, `kill`, `needs-holdout`, or `needs-baseline-sync`
- **AND** the decision includes allowed claims, forbidden claims, rationale, and the next safe action

#### Scenario: Multiple blockers apply
- **WHEN** more than one gate blocks promotion readiness
- **THEN** the decision identifies the earliest blocking next action and records the remaining blockers as follow-up constraints rather than treating them as passed

### Requirement: Promotion-readiness evaluation remains planning-only unless separately authorized

The system MUST keep capability promotion-readiness evaluation separate from implementation and baseline mutation.

#### Scenario: Evaluation change is executed
- **WHEN** a promotion-readiness change runs
- **THEN** it may read archived evidence and update planning/spec/architecture/roadmap artifacts
- **AND** it MUST NOT edit `packages/**`, generated output, accepted screenshots, accepted generated source, baseline manifests, or provider source artifacts

#### Scenario: Promotion or baseline replacement is desired
- **WHEN** a readiness decision recommends promotion or baseline synchronization
- **THEN** the system MUST create a separate explicit change for that action instead of performing it inside the readiness evaluation change
