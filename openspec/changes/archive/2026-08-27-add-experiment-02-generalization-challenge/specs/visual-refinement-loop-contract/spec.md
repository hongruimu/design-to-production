## ADDED Requirements

### Requirement: Lightweight cross-experiment comparison
The visual refinement workflow SHALL provide a lightweight comparison summary across experiments without requiring a dashboard or hosted service.

#### Scenario: Compare Experiment 01 and Experiment 02 status
- **WHEN** Experiment 02 evaluation evidence is available
- **THEN** the comparison summary reports Experiment 01 baseline status and Experiment 02 current status side by side with phase, source mode, coverage counts, visual status, mismatch ratio, owner package, and recommended next step.

#### Scenario: Keep comparison file-based
- **WHEN** the comparison summary is generated
- **THEN** it is emitted as local machine-readable or Markdown evidence and does not require a database, web dashboard, or hosted service.

### Requirement: Generalization failure taxonomy
The visual refinement workflow SHALL support an evidence-backed taxonomy seed for generalization failures.

#### Scenario: Classify observed Experiment 02 failures
- **WHEN** Experiment 02 evaluation identifies blockers or known differences
- **THEN** the taxonomy seed maps them to observed categories such as source completeness, structure coverage, asset coverage, layout geometry, text typography, runtime viewport, visual polish, or maintainability guardrail.

#### Scenario: Preserve evidence links
- **WHEN** a taxonomy candidate is recorded
- **THEN** it includes the experiment id, owner phase, owner package, reason, and supporting artifact paths.

#### Scenario: Avoid speculative categories
- **WHEN** no evidence supports a category
- **THEN** the taxonomy seed does not mark that category as observed.
