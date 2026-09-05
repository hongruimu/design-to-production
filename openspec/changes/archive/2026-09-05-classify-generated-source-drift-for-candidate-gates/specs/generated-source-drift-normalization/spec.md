## MODIFIED Requirements

### Requirement: Drift classes are separated by semantic risk

The system MUST classify each generated-source drift item by semantic risk before accepting, normalizing, ignoring, or using it to evaluate a candidate implementation gate.

#### Scenario: Drift is metadata or path only
- **WHEN** a difference affects absolute paths, run IDs, timestamps, source artifact locator fields, or other provenance strings that do not affect rendered output
- **THEN** the drift class is `metadata-path-drift` and may be normalized, ignored, or treated as non-blocking only if the decision records why it cannot affect runtime rendering

#### Scenario: Drift is dependency lock only
- **WHEN** a difference affects lockfile resolution without changing declared runtime dependencies or rendered source semantics
- **THEN** the drift class is `dependency-drift` and requires package, lockfile, and install determinism evidence before acceptance or promotion

#### Scenario: Drift is format only
- **WHEN** a difference affects whitespace, formatting, or file ordering without changing generated runtime semantics
- **THEN** the drift class is `format-only-drift` and may be non-blocking for candidate implementation only when comparator evidence proves no semantic source or runtime behavior changed

#### Scenario: Drift is expected capability output
- **WHEN** a difference is directly caused by the active capability contract and is backed by source evidence plus required visual evidence for output-affecting changes
- **THEN** the drift class is `expected-capability-drift` and may support bounded implementation completion but may be accepted into a baseline only inside an explicit baseline update decision

#### Scenario: Drift is semantic unrelated output
- **WHEN** a difference changes generated HTML, CSS, layout, assets, component order, responsive behavior, typography, or runtime rendering outside the active capability claim
- **THEN** the drift class is `semantic-output-drift` and blocks candidate implementation completion, baseline replacement, promotion, and output capability selection until explained or split

#### Scenario: Drift remains unclassified
- **WHEN** evidence cannot prove the semantic risk class
- **THEN** the drift class remains `unclassified` and blocks candidate implementation completion, baseline replacement, promotion, and output capability selection unless explicitly scoped out with rationale and owner

## ADDED Requirements

### Requirement: Strict baseline replay remains byte-for-byte

The system MUST preserve strict generated-source hash equality for accepted baseline replay, clean-checkout verification, and accepted evidence reproducibility.

#### Scenario: Strict replay hash matches
- **WHEN** a strict baseline replay compares accepted generated-source evidence to a candidate generated-source tree and the tree hash matches
- **THEN** the strict generated-source gate passes

#### Scenario: Strict replay hash differs
- **WHEN** a strict baseline replay compares accepted generated-source evidence to a candidate generated-source tree and the tree hash differs
- **THEN** the strict generated-source gate fails even if drift could be classified as non-blocking for implementation candidates

### Requirement: Candidate implementation gate uses classified drift

The system MUST evaluate generated-source hash mismatch differently for implementation candidates than for strict baseline replay.

#### Scenario: Candidate drift is classified and non-blocking
- **WHEN** an implementation candidate has generated-source hash mismatch and every drift item is classified as `expected-capability-drift`, `metadata-path-drift`, `dependency-drift`, or `format-only-drift`
- **THEN** the candidate implementation gate may pass only if visual, runtime, responsive, maintainability, and issue-analysis gates required for the change also pass

#### Scenario: Candidate drift is blocking
- **WHEN** an implementation candidate has any `semantic-output-drift`, `unclassified`, or missing drift evidence
- **THEN** the candidate implementation gate fails and records the blocking drift item, owner, and next required action

#### Scenario: Visual evidence is missing for output-affecting drift
- **WHEN** an implementation candidate has `expected-capability-drift` affecting generated HTML, CSS, assets, layout, typography, responsive behavior, components, dependencies, or rendering
- **THEN** the candidate implementation gate remains blocked until the Visual Diff Hard Gate records browser render evidence, screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result

### Requirement: Candidate reports separate baseline and implementation statuses

The system MUST report strict baseline comparison status separately from implementation candidate status.

#### Scenario: Baseline hash fails but candidate gate passes
- **WHEN** strict generated-source hash comparison fails, drift is classified as non-blocking, and required implementation evidence passes
- **THEN** reports include `baselineComparisonStatus: failed`, `baselineSyncStatus: deferred`, and `candidateGateStatus: passed` or equivalent fields with allowed and forbidden claims

#### Scenario: Baseline hash fails and candidate gate blocks
- **WHEN** strict generated-source hash comparison fails and drift is blocking or unclassified
- **THEN** reports include `baselineComparisonStatus: failed`, `candidateGateStatus: failed`, blocking drift details, and no implementation completion claim

#### Scenario: Baseline replacement is requested
- **WHEN** a user or workflow attempts accepted baseline replacement
- **THEN** candidate implementation status is insufficient by itself and the system requires a separate baseline-sync or promotion decision with accepted evidence scope, regression or holdout evidence, and explicit claim boundaries

### Requirement: Drift classification records claim boundaries

Every generated-source drift classification decision MUST record allowed claims and forbidden claims.

#### Scenario: Drift supports implementation only
- **WHEN** drift is classified as non-blocking for a candidate implementation
- **THEN** the decision allows implementation evidence claims only within the verified scope and forbids stable mismatch reduction, capability promotion, accepted baseline replacement, and global generator improvement

#### Scenario: Drift supports baseline sync
- **WHEN** a separate baseline-sync decision accepts generated-source drift into accepted evidence
- **THEN** the decision records the exact accepted files, evidence scope, regression or holdout basis, and remaining forbidden claims
