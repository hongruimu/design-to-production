## Purpose

Defines the versioned business protocol for running Figma-to-site visual refinement as a phased, evidence-backed loop that can be executed by different runtimes without changing the workflow semantics.

## ADDED Requirements

### Requirement: Versioned visual refinement contract
The system SHALL define a versioned visual refinement loop contract that records the target, current phase, loop state, artifact paths, evidence groups, gate results, and decision outcome.

#### Scenario: Create contract for a visual refinement target
- **WHEN** a visual refinement loop is initialized for a requirement, change, and source id
- **THEN** the contract records those target identifiers, a schema version, the current phase, iteration state, artifact references, evidence, gates, and optional decision.

#### Scenario: Keep contract runtime agnostic
- **WHEN** the contract is consumed by a loop runtime
- **THEN** the contract describes business phases and evidence without naming a specific runtime framework such as LangGraph, Temporal, or a custom agent scheduler.

### Requirement: Phase model and gates
The system SHALL represent visual refinement as ordered phases with explicit gate criteria.

#### Scenario: Represent supported phases
- **WHEN** visual refinement state is recorded
- **THEN** the phase is one of `workflow-readiness`, `source-completeness`, `structure-coverage`, `asset-coverage`, `layout-geometry`, `text-typography`, `runtime-viewport`, or `polish-stop`.

#### Scenario: Evaluate phase gate readiness
- **WHEN** evidence for a phase is evaluated
- **THEN** the system reports whether that phase can advance, must continue, is blocked, requires rollback, requires human review, should open a new change, or can stop and archive.

#### Scenario: Prevent premature phase jumps
- **WHEN** an earlier-phase blocker exists, such as missing source evidence, incomplete section coverage, failed asset exports, broken generated asset requests, failed screenshot capture, or active review gate
- **THEN** the decision identifies the owning phase instead of recommending downstream pixel polish.

### Requirement: Evidence projection from delivery artifacts
The system SHALL project existing delivery and verification artifacts into visual refinement evidence without requiring lower-level packages to know about loop phases.

#### Scenario: Project source and structure evidence
- **WHEN** a delivery report includes source artifact and Design IR coverage fields
- **THEN** the visual refinement evidence records source mode, source artifact hashes, baseline hash, section coverage, source-backed section ids, text coverage, unmapped text ids, asset coverage, and ambiguities.

#### Scenario: Project runtime and visual evidence
- **WHEN** a verification report includes build, browser, screenshot, and visual diff checks
- **THEN** the visual refinement evidence records build status, browser status, screenshot status, baseline path, screenshot path, diff path, mismatch pixels, mismatch ratio, threshold, review gate, known differences, manual follow-ups, and blockers.

#### Scenario: Project handoff evidence
- **WHEN** a delivery report includes deployment handoff information
- **THEN** the visual refinement evidence records deploy dry-run path, provider, mode, artifact path, and expected URL.

### Requirement: Decision model
The system SHALL record loop decisions as explicit, explainable outcomes rather than a single pass/fail boolean.

#### Scenario: Continue or advance phases
- **WHEN** a phase has enough evidence to continue or advance
- **THEN** the decision records `continue-same-phase` or `advance-phase` with a human-readable reason and, when advancing, the next phase.

#### Scenario: Roll back or preserve negative results
- **WHEN** a probe worsens visual mismatch or produces inconclusive evidence
- **THEN** the decision can record `rollback-change` or retain the rejected result as disabled evidence without marking it as active default behavior.

#### Scenario: Request human review
- **WHEN** automated evidence passes but manual review identifies a user-visible issue
- **THEN** the decision can record `request-human-review` with the review question or finding.

#### Scenario: Open a new change or stop
- **WHEN** remaining work changes the product goal or the current loop has met its stop criteria
- **THEN** the decision records `open-new-change` or `stop-and-archive` with the reason.

### Requirement: Iteration ledger
The system SHALL write durable visual refinement iteration records that are safe to inspect and resume.

#### Scenario: Write iteration record
- **WHEN** a visual refinement iteration is evaluated
- **THEN** the ledger record includes phase, iteration number, source mode, source artifact hash, baseline hash, mismatch before and after when available, dominant visual gap, owner package, changed files, tests run, decision, and evidence paths.

#### Scenario: Omit secrets from ledger
- **WHEN** a ledger record is written from a token-backed workflow
- **THEN** it does not include access tokens or other secret values.

#### Scenario: Preserve negative probe evidence
- **WHEN** a probe is rejected because it worsens mismatch or is inconclusive
- **THEN** the ledger can record the hypothesis, result, and decision without enabling the rejected behavior by default.

### Requirement: Experiment 01 contract evaluation
The system SHALL support evaluating the current Experiment 01 delivery artifacts against the visual refinement loop contract.

#### Scenario: Evaluate current accepted evidence
- **WHEN** Experiment 01 has a Figma API-backed delivery report with passing visual diff, no blockers, no broken asset requests, complete section classification, and `readyForReview: true`
- **THEN** contract evaluation can classify the loop as ready for `polish-stop` or `stop-and-archive`, subject to final human review and known test debt disposition.

#### Scenario: Require fresh final evidence after output-affecting fixes
- **WHEN** a source, Design IR, generator, font, viewport, or verification change occurs after the latest recorded delivery report
- **THEN** contract evaluation marks final acceptance evidence stale until the workflow refreshes verification report, delivery report, generated screenshot, and visual diff artifacts.
