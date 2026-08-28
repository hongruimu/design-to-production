## ADDED Requirements

### Requirement: Accepted evidence run identity
The visual refinement workflow SHALL associate accepted and candidate evidence with an execution identity that supports strict cross-artifact consistency checks.

#### Scenario: Record one run identity across reports
- **WHEN** a workflow execution emits source-linked Design IR, environment, verification, delivery, responsive, or evaluation evidence
- **THEN** each report records or resolves to the same run identity.

#### Scenario: Reject mixed run identities
- **WHEN** baseline evaluation observes required evidence from different run identities
- **THEN** it fails at workflow readiness with sanitized mixed-run diagnostics.

### Requirement: Required artifact availability gate
The visual refinement baseline evaluator SHALL distinguish required, optional, and regenerable evidence and SHALL not silently skip required artifacts.

#### Scenario: Fail missing required evidence
- **WHEN** a baseline manifest declares an artifact required and the artifact cannot be materialized or read
- **THEN** the evaluator fails with the first responsible phase, owner package, and portable artifact reference.

#### Scenario: Allow declared optional evidence
- **WHEN** an artifact is absent and the accepted manifest explicitly declares it optional
- **THEN** the evaluator records the absence without treating it as an accepted required artifact or failing an unrelated phase.

### Requirement: Separate baseline operation modes
The visual refinement workflow SHALL distinguish archive check, cached-source regeneration, provider refresh, and baseline update as separate operations.

#### Scenario: Keep archive check read-only
- **WHEN** archive check evaluates accepted evidence
- **THEN** it performs no source fetch, regeneration, or baseline mutation.

#### Scenario: Keep regeneration non-accepting
- **WHEN** cached-source regeneration produces candidate evidence
- **THEN** it evaluates the candidate against accepted gates but does not accept or overwrite the baseline.

#### Scenario: Keep baseline update explicit
- **WHEN** an operator requests baseline update
- **THEN** the workflow requires an update reason and candidate evidence that already passed archive and quality checks.
