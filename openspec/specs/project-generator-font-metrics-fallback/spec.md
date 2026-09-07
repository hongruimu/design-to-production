# project-generator-font-metrics-fallback Specification

## Purpose
This capability defines how `project-generator` must compile explicit Design IR typography facts into deterministic browser font metrics and fallback behavior while preserving uncertainty, degraded behavior, and visual evidence requirements.

## Requirements

### Requirement: Explicit typography input contract

`project-generator` SHALL compile font metrics and fallback behavior only from explicit Design IR typography facts, including available font family, fallback stack, font weight, font style when present, font size, line height, letter spacing, text alignment, source provenance, confidence, and ambiguity.

#### Scenario: Typography facts are explicit
- **WHEN** Design IR provides typography facts with provenance and confidence
- **THEN** the generator compiles those facts without consulting experiment id, file key, node id, page name, or benchmark identity

#### Scenario: Typography facts are incomplete
- **WHEN** Design IR omits required typography facts or marks them ambiguous
- **THEN** the generator records degraded or unsupported typography behavior instead of silently inventing hidden intent

### Requirement: Deterministic font fallback compilation

`project-generator` SHALL emit deterministic font-family and fallback behavior from the Design IR typography contract, including an explicit fallback stack when the source font may be unavailable in the browser runtime.

#### Scenario: Source font is available or mapped
- **WHEN** the Design IR typography facts identify a supported source font or mapped runtime font
- **THEN** generated output uses the mapped font family and declared fallback stack consistently across regenerated projects

#### Scenario: Source font is unavailable
- **WHEN** the source font is missing, unavailable, or cannot be resolved with sufficient confidence
- **THEN** generated output uses the configured fallback stack and records the degraded typography reason in the generation report

### Requirement: Stable text metric emission

`project-generator` SHALL compile text metric properties, including font size, line height, font weight, and letter spacing, through a dedicated typography seam so browser rendering assumptions remain inspectable and testable.

#### Scenario: Text metric facts are supported
- **WHEN** Design IR includes supported text metric facts
- **THEN** generated output emits stable CSS or framework-equivalent declarations for those metrics through the typography seam

#### Scenario: Text metric facts are ambiguous
- **WHEN** Design IR marks text metric facts as inferred, low confidence, or ambiguous
- **THEN** generated output preserves deterministic fallback behavior and records the ambiguity for verification and mismatch attribution

### Requirement: Typography mismatch attribution

Typography-related visual mismatch SHALL be attributed to problem-space category 7, Typography and text layout, when evidence supports that attribution; otherwise it SHALL remain `unclassified` with supporting evidence and a blocking or non-blocking rationale.

#### Scenario: Evidence supports typography attribution
- **WHEN** browser screenshots, visual diff regions, generated source, or Design IR excerpts show mismatch caused by font metrics or fallback behavior
- **THEN** reports classify the finding as Typography and text layout and identify `Font Metrics and Fallback` as the candidate capability

#### Scenario: Evidence does not support attribution
- **WHEN** the responsible stage or problem-space category cannot be identified from available evidence
- **THEN** the finding remains `unclassified` and does not get forced into the typography capability

### Requirement: Evidence-gated capability promotion

`Font Metrics and Fallback` SHALL NOT be considered handoff complete, ready to archive, promoted from implemented capability to stable generator behavior, or mismatch-improving until verification records browser evidence, visual diff or mismatch output, visual delta against accepted baselines, capability effect assessment, at least one regression case, holdout or cross-experiment rationale, and an architecture drift check.

#### Scenario: Implementation evidence exists but promotion evidence is incomplete
- **WHEN** the generator seam is implemented but regression, holdout, or drift evidence is missing
- **THEN** the change may claim coded seam existence only and must not claim handoff completion, ready-to-archive, capability completion, capability promotion, or visual mismatch reduction

#### Scenario: Promotion evidence is complete
- **WHEN** browser evidence, visual diff or mismatch reports, visual delta, capability effect assessment, regression evidence, holdout rationale, and architecture drift checks are recorded
- **THEN** the capability may be considered for promotion within the bounded evidence scope that was actually verified

#### Scenario: Visual threshold passes without effect proof
- **WHEN** candidate output remains below the configured product mismatch threshold but visual delta is neutral, regressed, or not attributable to the typography capability
- **THEN** the change may claim visual safety for the covered fixture only and must not claim capability-level mismatch improvement or stable promotion

### Requirement: Font Metrics baseline-sync is explicit after dependency determinism

`Font Metrics and Fallback` MUST require an explicit baseline-sync decision before accepted generated-source, visual baseline, screenshot, or evidence artifacts are updated after dependency determinism.

#### Scenario: Baseline-sync evidence is complete

- **WHEN** Font Metrics candidate evidence includes deterministic generated dependency declarations, generated-source drift classification, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and protected-scope review
- **THEN** the baseline-sync decision may choose `accept` for an explicit accepted artifact scope
- **AND** the decision records allowed claims and forbidden claims separately from promotion

#### Scenario: Generated-source drift remains blocking

- **WHEN** generated-source drift is semantic, unrelated, unclassified, or lacks deterministic dependency evidence
- **THEN** the baseline-sync decision MUST choose `reject` or `split-investigation`
- **AND** accepted generated-source and visual baseline artifacts MUST NOT be updated by that change

#### Scenario: Baseline-sync is accepted

- **WHEN** the baseline-sync decision accepts a Font Metrics candidate
- **THEN** only the accepted artifacts named in the decision may be updated
- **AND** the change MUST still forbid capability promotion, stable mismatch reduction, and global generator improvement claims

#### Scenario: Baseline-sync requires user-only provider or token access

- **WHEN** provider credentials, token-only commands, or network access are required to refresh source artifacts or reproduce evidence
- **THEN** the change records the exact command for the user to run and blocks baseline-sync completion until the result is inspected

#### Scenario: Produce deterministic Font Metrics-only baseline-sync candidate

- **GIVEN** dependency determinism has been implemented and a prior Font Metrics baseline-sync decision selected `split-investigation`
- **WHEN** a Font Metrics baseline-sync candidate is created for reconsidering accepted baseline updates
- **THEN** the candidate MUST be dependency-deterministic with exact generated dependency declarations
- **AND** the candidate MUST classify generated-source drift as Font Metrics-only, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`
- **AND** the candidate MUST include browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths
- **AND** the candidate MUST NOT update accepted generated-source, visual baseline, screenshot, provider, or evidence artifacts
- **AND** the candidate MUST NOT claim Font Metrics promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement

#### Scenario: Block contaminated baseline-sync candidate

- **GIVEN** a candidate includes Responsive Constraints, Layout Stack, unrelated current-generator semantic output, dependency instability, or high-impact `unclassified` drift
- **WHEN** the candidate is assessed for Font Metrics baseline-sync eligibility
- **THEN** the candidate MUST be marked ineligible for Font Metrics-only baseline-sync
- **AND** the result MUST record `candidate-blocked` or `split-required` with the concrete blocker and next safe action
- **AND** accepted artifacts MUST remain unchanged

### Requirement: Font Metrics-only baseline candidate replay seam

`Font Metrics and Fallback` MUST provide a deterministic candidate-scoped replay seam that can generate Font Metrics-only output with exact generated runtime dependencies without changing default generator behavior.

#### Scenario: Candidate replay is explicitly scoped

- **GIVEN** the default generator includes multiple implemented capabilities
- **WHEN** Font Metrics-only baseline candidate replay is requested through the explicit replay seam
- **THEN** the generated candidate output MUST include Font Metrics and deterministic generated runtime dependency behavior
- **AND** it MUST exclude later generator capability output such as Responsive Constraints or Layout Stack unless explicitly allowed by that replay contract
- **AND** it MUST NOT change default generator output for normal delivery workflows
- **AND** the replay contract MUST NOT depend on experiment names, file keys, node IDs, or fixture-specific selectors

#### Scenario: Candidate replay evidence is complete

- **WHEN** the Font Metrics-only replay seam produces candidate output for baseline-sync reconsideration
- **THEN** the evidence MUST include generated project artifacts, exact dependency declarations, generated-source drift classification, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths
- **AND** generated-source drift MUST be classified as Font Metrics-only, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`
- **AND** accepted generated-source, visual baseline, screenshot, provider, or evidence artifacts MUST NOT be updated by this implementation change
- **AND** the implementation change MUST NOT claim Font Metrics promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement

#### Scenario: Replay seam cannot isolate Font Metrics-only output

- **GIVEN** the replay seam still emits Responsive Constraints, Layout Stack, unrelated semantic output, dependency instability, or high-impact `unclassified` drift
- **WHEN** the candidate is assessed for Font Metrics-only baseline-sync readiness
- **THEN** the candidate MUST be marked ineligible for baseline-sync
- **AND** the implementation MUST record the blocker and next safe action rather than weakening generated-source or visual evidence gates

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

### Requirement: Font Metrics baseline-sync drift decisions are explicit and scoped

`Font Metrics and Fallback` MUST require an explicit, scoped generated-source drift decision before a deterministic Font Metrics replay candidate can be treated as eligible for accepted baseline replacement.

#### Scenario: Scoped Font Metrics drift decision is valid

- **GIVEN** a Font Metrics replay candidate was generated with `font-metrics-baseline-candidate`
- **AND** the candidate includes exact dependency declarations, visual diff evidence, candidate provenance, and generated-source comparison evidence
- **AND** an explicit drift decision binds to the same experiment id, candidate run id, profile, accepted root, candidate root, changed paths, owners, and evidence references
- **WHEN** every changed path is classified as Font Metrics expected drift, metadata/path drift, dependency-deterministic drift, or proven format-only drift
- **THEN** the candidate MAY be evaluated as non-blocking for Font Metrics baseline-sync eligibility
- **AND** the result still MUST NOT claim accepted baseline replacement until a later baseline-sync change updates the exact accepted artifact manifest

#### Scenario: Drift decision is missing or invalid

- **GIVEN** a replay candidate has generated-source drift
- **WHEN** the explicit Font Metrics drift decision is missing, references the wrong run/profile/root, omits a changed path, omits owner or evidence, or lacks required visual/dependency evidence
- **THEN** the candidate MUST remain blocked for accepted baseline replacement
- **AND** accepted generated-source, visual baseline, screenshot, manifest, and evidence artifacts MUST NOT be updated

#### Scenario: Drift is unrelated to Font Metrics

- **GIVEN** a replay candidate includes unrelated semantic output drift, dependency instability, Responsive Constraints drift, Layout Stack drift, or high-impact `unclassified` drift
- **WHEN** baseline-sync eligibility is evaluated
- **THEN** the candidate MUST remain blocked or split for investigation
- **AND** the implementation MUST NOT reclassify unrelated semantic drift as Font Metrics expected drift

#### Scenario: Decision path is implementation-only

- **WHEN** the Font Metrics drift decision path is implemented
- **THEN** default generator behavior and accepted baselines MUST remain unchanged
- **AND** the change MUST forbid Font Metrics promotion, stable mismatch reduction, holdout readiness, accepted baseline replacement, and global generator improvement claims

### Requirement: Font Metrics baseline-sync consumes explicit drift decisions

`Font Metrics and Fallback` MUST allow accepted baseline replacement only through a baseline-sync change that consumes explicit scoped generated-source drift decisions and passes all official gates.

#### Scenario: Accepted baseline replacement is authorized

- **GIVEN** a deterministic Font Metrics replay candidate was generated with `font-metrics-baseline-candidate`
- **AND** an explicit generated-source drift decision applies to the same experiment id, candidate run id, profile, accepted root, candidate root, changed paths, owners, and evidence references
- **AND** Visual Diff Hard Gate evidence, dependency determinism evidence, and candidate provenance are complete and passing
- **WHEN** the official baseline update path reports the candidate as eligible
- **THEN** the baseline-sync change MAY update only the accepted artifacts named in the explicit accepted scope
- **AND** the change MUST record the accepted artifact manifest diff and update decision evidence

#### Scenario: Baseline-sync gate fails

- **GIVEN** a Font Metrics replay candidate is evaluated for accepted baseline replacement
- **WHEN** the explicit drift decision is missing or invalid, visual evidence is missing or failing, dependency determinism is missing or failing, official update eligibility is ineligible, unrelated semantic drift is present, or high-impact `unclassified` drift remains open
- **THEN** the baseline-sync decision MUST choose `reject` or `split-investigation`
- **AND** accepted generated-source, visual baseline, screenshot, manifest, provider, and evidence artifacts MUST remain unchanged

#### Scenario: Baseline-sync is not promotion

- **WHEN** a Font Metrics baseline-sync change accepts or rejects a replay candidate
- **THEN** the result MUST preserve separate claims for accepted baseline replacement, capability promotion, stable mismatch reduction, holdout readiness, and global generator improvement
- **AND** the change MUST NOT claim Font Metrics promotion, stable mismatch reduction, holdout readiness, or global generator improvement
