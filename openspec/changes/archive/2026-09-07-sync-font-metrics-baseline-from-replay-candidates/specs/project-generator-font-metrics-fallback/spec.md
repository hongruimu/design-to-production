# project-generator-font-metrics-fallback Delta

## ADDED Requirements

### Requirement: Font Metrics baseline-sync uses deterministic replay candidates

`Font Metrics and Fallback` MUST evaluate deterministic `font-metrics-baseline-candidate` replay outputs before replacing accepted Font Metrics generated-source, visual baseline, screenshot, manifest, or evidence artifacts.

#### Scenario: Replay candidates satisfy baseline-sync gates

- **GIVEN** Experiment 01 and Experiment 02 replay candidates were generated through the explicit `font-metrics-baseline-candidate` profile
- **AND** the candidates include provenance, exact generated dependency manifests, generated-source drift classification, browser render evidence, target screenshots, generated screenshots, visual diff or mismatch reports, thresholds, viewports, commands, timestamps, and pass results
- **WHEN** the baseline-sync decision classifies drift as Font Metrics expected drift or non-blocking metadata/path/dependency-deterministic drift
- **THEN** the decision MAY choose `accept` for an explicit accepted artifact scope
- **AND** every accepted write MUST map one candidate source path to one accepted target path before mutation
- **AND** the change MUST still forbid promotion, stable mismatch reduction, holdout readiness, and global generator improvement claims

#### Scenario: Replay candidates contain blocking drift

- **GIVEN** the replay candidates include semantic unrelated drift, dependency nondeterminism, missing visual evidence, provider-refresh dependency, or high-impact `unclassified` drift
- **WHEN** the baseline-sync decision is evaluated
- **THEN** the decision MUST choose `reject` or `split-investigation`
- **AND** accepted generated-source, visual baseline, screenshot, manifest, and evidence artifacts MUST NOT be updated by that change

#### Scenario: Accepted artifact scope is incomplete

- **GIVEN** a replay candidate appears visually safe
- **WHEN** the exact accepted artifact source-to-target manifest is missing or incomplete
- **THEN** accepted artifact replacement MUST remain blocked
- **AND** the change MUST record the missing scope as a blocker instead of relying on implicit file copies

#### Scenario: Baseline-sync requires fresh user-only evidence

- **GIVEN** existing replay artifacts are insufficient or stale
- **WHEN** provider credentials, local token access, or user-only workflow commands are required to reproduce evidence
- **THEN** the change MUST record the exact command for the user to run
- **AND** baseline-sync completion MUST remain blocked until the result is inspected
