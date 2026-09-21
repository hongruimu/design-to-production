# visual-refinement-loop-contract Specification

## Purpose
Defines the versioned business protocol for running Figma-to-site visual refinement as a phased, evidence-backed loop that can be executed by different runtimes without changing the workflow semantics.

## Requirements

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

### Requirement: Default workflow contract adoption
The system SHALL make visual refinement contract evaluation the default decision artifact for routine Experiment 01 visual refinement work.

#### Scenario: Surface contract evaluation after workflow run
- **WHEN** the Experiment 01 workflow completes a delivery run
- **THEN** the workflow output includes the visual refinement evaluation artifact path and the current gate decision.

#### Scenario: Evaluate existing delivery artifacts without source ingest
- **WHEN** an agent or operator needs to inspect the latest Experiment 01 visual refinement state
- **THEN** the system can evaluate the existing delivery report, verification report, and artifact paths without refetching Figma source data or regenerating the website.

### Requirement: Ledger-backed daily iteration handoff
The system SHALL support writing routine visual refinement iteration history from contract evaluation outputs.

#### Scenario: Record meaningful workflow evaluation
- **WHEN** a visual refinement workflow evaluation is accepted as the state for the next repair slice
- **THEN** the system can write a ledger entry that records phase, owner package, decision, evidence paths, tests run, and mismatch before/after when known.

#### Scenario: Preserve secret-safe handoff
- **WHEN** evaluation or ledger output is written from token-backed artifacts
- **THEN** the output does not include access tokens, authorization headers, or other secret values.

### Requirement: Agent starts from contract decision
Future visual refinement agents SHALL use the contract decision as the starting point for daily repair work.

#### Scenario: Select next owner phase
- **WHEN** `gateEvaluation.ownerPhase` identifies a blocker phase
- **THEN** the next repair slice is scoped to the owner package for that phase instead of defaulting to visual polish.

#### Scenario: Respect terminal and escalation decisions
- **WHEN** `gateEvaluation.decision` is `rollback-change`, `request-human-review`, `open-new-change`, or `stop-and-archive`
- **THEN** the workflow handoff records that decision and does not silently continue same-change implementation.

### Requirement: Semi-automated daily visual refinement runner
The system SHALL provide a local daily runner that turns existing visual refinement artifacts into an actionable handoff without performing autonomous code repair.

#### Scenario: Evaluate latest artifacts without rerunning delivery
- **WHEN** an operator runs the daily visual refinement runner for Experiment 01
- **THEN** the runner evaluates existing delivery artifacts without refetching Figma source data, regenerating the website, building the generated app, capturing a new screenshot, or recomputing visual diff.

#### Scenario: Print next action handoff
- **WHEN** the daily runner completes evaluation
- **THEN** it prints machine-readable output containing the evaluation path, owner phase, owner package, decision, evidence paths, and recommended next step.

#### Scenario: Keep repair manual and scoped
- **WHEN** the daily runner identifies a next action
- **THEN** it does not edit business code, does not dispatch autonomous repair agents, and does not open or archive OpenSpec changes automatically.

### Requirement: Optional daily ledger recording
The system SHALL let routine visual refinement evaluations record durable iteration history only when explicitly requested.

#### Scenario: Write ledger on request
- **WHEN** the daily runner is configured to write a ledger entry
- **THEN** it records the evaluated phase, owner package, decision, evidence paths, tests run, and mismatch before/after when known.

#### Scenario: Avoid noisy ledger by default
- **WHEN** the daily runner is used for inspection only
- **THEN** it does not create a ledger entry unless ledger output was explicitly requested.

### Requirement: Regression baseline evaluator
The visual refinement workflow SHALL provide a local regression baseline evaluator that consumes existing evidence and returns deterministic pass or fail results without performing autonomous code repair.

#### Scenario: Evaluate existing visual refinement evidence
- **WHEN** the regression baseline evaluator runs against a configured experiment baseline
- **THEN** it reads the baseline manifest and existing source, Design IR, generated project, environment, verification, delivery, deploy dry-run, and daily-runner evidence paths without refetching source data by default.

#### Scenario: Fail on first responsible phase
- **WHEN** a regression gate fails
- **THEN** the evaluator reports the responsible visual refinement phase, owner package, reason, and supporting evidence paths.

#### Scenario: Preserve manual repair boundary
- **WHEN** the evaluator detects a regression
- **THEN** it does not edit business code, does not regenerate accepted artifacts unless explicitly requested, and does not open or archive OpenSpec changes automatically.

### Requirement: Baseline manifest
The visual refinement workflow SHALL define a machine-readable baseline manifest for accepted experiment evidence.

#### Scenario: Record accepted gates
- **WHEN** an experiment baseline is created or updated
- **THEN** the manifest records source mode expectations, coverage thresholds, runtime requirements, visual thresholds, viewport assumptions, accepted daily-runner decisions, artifact paths, and update notes.

#### Scenario: Support deterministic check mode
- **WHEN** the evaluator runs in check mode
- **THEN** it treats the manifest as read-only and fails rather than modifying accepted thresholds or artifact expectations.

### Requirement: Artifact safety checks
The visual refinement workflow SHALL verify artifact safety before accepting regression evidence.

#### Scenario: Detect secret-like evidence
- **WHEN** accepted evidence files are scanned
- **THEN** token-like secrets, bearer tokens, API keys, and authorization headers cause the regression baseline evaluator to fail with sanitized diagnostics.

#### Scenario: Detect mixed artifact sets
- **WHEN** source metadata, Design IR, verification report, delivery report, or daily-runner evaluation appear to come from inconsistent workflow runs
- **THEN** the evaluator fails with a stale-or-mixed-artifacts reason instead of reporting acceptance.

### Requirement: Explicit baseline update workflow
The visual refinement workflow SHALL separate normal regression checks from intentional baseline updates.

#### Scenario: Update only on explicit request
- **WHEN** an operator runs the normal regression baseline check
- **THEN** accepted baseline expectations are not overwritten.

#### Scenario: Explain accepted baseline changes
- **WHEN** an operator runs an explicit baseline update
- **THEN** the workflow records why the baseline changed, which artifacts changed, old and new visual mismatch values when available, and whether maintainability improved, regressed, or stayed equivalent.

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

### Requirement: Region-level residual attribution evidence is produced from visual artifacts
The visual refinement evidence system SHALL produce deterministic region-level residual attribution from existing visual diff artifacts without modifying generated page output.

#### Scenario: Attribution inputs are recorded
- **WHEN** region-level residual attribution runs
- **THEN** the report records target screenshot path, generated screenshot path, visual diff or mismatch report path, Design IR path, optional section/component bounds source, viewport, render scale, threshold, command, timestamp, and artifact identity

#### Scenario: Residual pixels are mapped to regions
- **WHEN** target and generated screenshots share comparable dimensions or a declared scale transform
- **THEN** residual mismatch is summarized by page section or region with pixel count, region area, mismatch ratio, bounding box, confidence, and evidence paths

#### Scenario: Component-level attribution is attempted safely
- **WHEN** component or source bounds are available from Design IR or generated metadata
- **THEN** residual mismatch may be summarized by component with source id, component role, pixel count, mismatch ratio, confidence, and candidate capability hints

#### Scenario: Missing bounds stay unclassified
- **WHEN** section or component bounds are missing, ambiguous, stale, or cannot be aligned to screenshot coordinates
- **THEN** the report records the finding as `unclassified` with the missing input, confidence impact, and required follow-up instead of forcing a candidate capability

#### Scenario: Candidate hints do not become selections
- **WHEN** attribution output includes candidate capability hints such as Layout Stack, Typography, Asset and Vector Handling, Token and Theme Emission, Responsive Constraints, verification scaling, or source/Design IR gaps
- **THEN** the report labels them as evidence hints only and does not select, implement, promote, or replace baselines for any capability

#### Scenario: Generated output remains unchanged
- **WHEN** region-level attribution evidence is produced
- **THEN** generated project source, generated screenshots, accepted screenshots, accepted baselines, and accepted evidence artifacts are not modified; only derived report artifacts may be written

### Requirement: Visual comparison ignores fully transparent provider baseline pixels

The visual comparison loop SHALL exclude fully transparent provider baseline pixels from mismatch scoring while preserving the existing mismatch threshold for opaque comparable design pixels.

#### Scenario: Transparent provider canvas does not count as visual mismatch

- **GIVEN** a provider-rendered baseline PNG contains fully transparent pixels outside the visible design content
- **AND** the generated browser screenshot contains opaque browser background pixels in the same coordinates
- **WHEN** the visual diff evidence is computed
- **THEN** fully transparent baseline pixels MUST be ignored for mismatch scoring
- **AND** the mismatch ratio MUST be computed against the remaining comparable non-transparent baseline pixels
- **AND** the evidence MUST record the comparable pixel count and ignored transparent baseline pixel count
- **AND** the existing max mismatch threshold MUST still apply to the comparable pixels
- **AND** opaque baseline pixels MUST NOT be masked or ignored by this rule

### Requirement: Visual refinement evidence distinguishes visual pass from semantic code-generation acceptance

The visual refinement workflow SHALL record whether a visual pass is backed by semantic DOM/CSS/component output, raster fallback, or unresolved evidence, and MUST NOT treat visual diff success alone as semantic code-generation acceptance.

#### Scenario: Visual evidence is summarized
- **WHEN** a visual refinement report summarizes generated output quality
- **THEN** it MUST distinguish Visual Diff Gate status from Semantic Coverage Gate status and Raster Fallback Budget status
- **AND** it MUST record whether the output is `semantic-code-accepted`, `visual-pass-semantic-blocked`, `fallback-assisted-visual-pass`, `visual-failed`, or `more-evidence-required`.

#### Scenario: Fallback-heavy visual pass is reported
- **WHEN** visual evidence passes while raster fallback usage is high, unbudgeted, or semantically unresolved
- **THEN** the workflow MUST report the visual pass as degraded or fallback-assisted
- **AND** it MUST preserve forbidden claims for semantic acceptance, promotion, accepted baseline replacement, stable mismatch reduction, and final broad acceptance.

### Requirement: Visual evidence reports include semantic and raster fallback fields when making code-generation claims

The visual refinement workflow SHALL include semantic coverage and raster fallback fields whenever a change claims real code-generation quality, semantic improvement, or generator capability impact.

#### Scenario: Code-generation claim is made
- **WHEN** a change claims semantic code-generation quality or capability effect
- **THEN** the evidence MUST include section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio, fallback budget, and unresolved `unclassified` findings
- **AND** missing fields MUST block semantic code-generation claims even if visual mismatch is under threshold.

#### Scenario: No code-generation claim is made
- **WHEN** a change is explicitly visual-safety-only or workflow-only
- **THEN** semantic/raster fields MAY be marked not-applicable with a reason
- **AND** the allowed claims MUST exclude semantic acceptance and generator promotion.
