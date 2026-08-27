## ADDED Requirements

### Requirement: Experiment 01 regression baseline
Experiment 01 SHALL act as a golden regression benchmark for the accepted token-backed design-to-production pipeline state.

#### Scenario: Accept current token-backed baseline
- **WHEN** Experiment 01 regression baseline verification evaluates the accepted artifact set
- **THEN** it requires Figma API-backed source evidence, complete text coverage, source-backed section and asset coverage, passing runtime checks, passing visual diff, and a terminal daily-runner decision.

#### Scenario: Reject fallback source evidence
- **WHEN** Experiment 01 regression baseline verification evaluates artifacts whose source evidence is manual fallback rather than Figma API-backed
- **THEN** it fails the source completeness gate and does not report visual acceptance.

#### Scenario: Protect accepted text coverage
- **WHEN** Experiment 01 regression baseline verification evaluates the accepted Figma source state
- **THEN** it requires text coverage to remain `54` total, `54` mapped, and `0` unmapped unless an explicit baseline update changes those expectations.

#### Scenario: Protect accepted visual threshold
- **WHEN** Experiment 01 regression baseline verification evaluates visual diff evidence
- **THEN** it requires mismatch ratio to remain at or below `0.01` and reports the current ratio, threshold, screenshot path, baseline path, and diff path on failure.

### Requirement: Experiment 01 baseline artifact policy
Experiment 01 SHALL distinguish accepted regression evidence from local-only or debug artifacts.

#### Scenario: Commit only accepted evidence
- **WHEN** Experiment 01 artifacts are promoted as regression baseline evidence
- **THEN** the promoted artifact set includes internally consistent source metadata, Design IR, generated project output, runtime evidence, screenshot, visual diff, verification report, delivery report, deploy dry-run report, and daily runner evaluation from the same accepted workflow run.

#### Scenario: Reject unsafe evidence
- **WHEN** Experiment 01 regression baseline verification scans accepted evidence paths
- **THEN** it fails if token-like secrets, bearer tokens, API keys, or authorization headers are present in committed evidence.

#### Scenario: Keep fallback runs local
- **WHEN** a no-token or ad-hoc workflow run produces fallback source evidence, debug screenshots, or temporary diff artifacts
- **THEN** those artifacts are treated as local-only evidence unless explicitly promoted through a baseline update workflow.

### Requirement: Experiment 01 baseline update protocol
Experiment 01 SHALL require explicit operator intent before accepted regression baseline expectations are changed.

#### Scenario: Record intentional baseline update
- **WHEN** an operator intentionally updates the Experiment 01 baseline because the Figma source, viewport, visual threshold, generation strategy, or verification algorithm changed
- **THEN** the update records the reason, changed artifacts, old and new mismatch ratio, old and new source or baseline hashes when available, and maintainability impact.

#### Scenario: Prevent silent baseline overwrite
- **WHEN** Experiment 01 regression baseline verification runs in normal check mode
- **THEN** it does not overwrite accepted thresholds, hashes, viewport assumptions, or artifact expectations.

### Requirement: Experiment 02 readiness handoff
Experiment 01 SHALL produce a concise handoff for generalization work after its regression baseline passes.

#### Scenario: Recommend Experiment 02 after passing baseline
- **WHEN** Experiment 01 regression baseline verification passes all gates
- **THEN** the result identifies Experiment 02 with a structurally different design as the recommended next project direction.
