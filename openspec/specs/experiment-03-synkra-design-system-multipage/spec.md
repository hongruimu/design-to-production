# experiment-03-synkra-design-system-multipage Specification

## Purpose

Defines the source contract, evidence expectations, and claim boundaries for Experiment 03: the Synkra Design System + multi-page generation challenge.

## Requirements

### Requirement: Experiment 03 Synkra source contract uses explicit placeholders until supplied

The system SHALL define Experiment 03 as the Synkra Design System + multi-page challenge and MUST keep missing provider fields as explicit user-provided placeholders until the user supplies them.

#### Scenario: Source fields are placeholders

- **GIVEN** Experiment 03 has been initialized before Synkra provider details are supplied
- **WHEN** the experiment definition is inspected
- **THEN** it MUST identify missing Figma API fileKey, root/source node ids, page frame node ids, page selection confirmation, viewports, and per-page/per-viewport thresholds as `TODO_USER_PROVIDED*`, `candidate-unverified`, or `placeholder-unverified`
- **AND** the workflow MUST NOT pretend those fields are verified
- **AND** any Community URL MUST be treated as source selection metadata, not as sufficient provider API evidence

#### Scenario: Source fields are supplied later

- **GIVEN** the user supplies Synkra Figma details or cached source artifacts
- **WHEN** Experiment 03 source preparation runs
- **THEN** the workflow MUST validate URL/fileKey/nodeId consistency before source artifacts can be accepted
- **AND** token-backed provider commands MUST be provided for the user to run when credentials are required

#### Scenario: Provider source preparation succeeds

- **GIVEN** Experiment 03 has a complete source contract and valid Figma provider credentials
- **WHEN** the provider-refresh workflow runs
- **THEN** it MUST fetch or prepare provider-backed source artifacts for the configured fileKey, selected source node ids, page frames, responsive visual targets, and design-system source frames
- **AND** it MUST write a machine-readable source preparation report with source identity, node names, dimensions, artifact paths, hashes when available, command mode, timestamp, warnings, blockers, allowed claims, and forbidden claims
- **AND** it MUST NOT write accepted baselines, generated project output, or visual-diff acceptance results

#### Scenario: Provider credentials are unavailable

- **GIVEN** Experiment 03 has a complete source contract but provider credentials are unavailable to the agent
- **WHEN** provider-refresh is requested
- **THEN** the workflow MUST fail closed without pretending source artifacts were prepared
- **AND** it MUST provide the exact token-backed command the user can run locally
- **AND** it MUST redact or avoid persisting provider secrets

#### Scenario: Existing source artifacts are reused

- **GIVEN** Experiment 03 source artifacts already exist locally
- **WHEN** the reuse-source workflow runs
- **THEN** it MUST validate the artifacts against the configured fileKey, root node id, selected source node ids, page frame mapping, and required render or metadata files
- **AND** it MUST report missing, mismatched, stale, or unclassified artifacts as blockers instead of silently continuing

### Requirement: Experiment 03 validates Design System and multi-page evidence

Experiment 03 SHALL evaluate Design System and multi-page production generation separately from single-page visual threshold checks.

#### Scenario: Design System evidence is required

- **WHEN** Experiment 03 produces Design IR or generated project output
- **THEN** reports MUST record token, component, typography, asset reuse, layout intent, and unresolved `unclassified` findings
- **AND** missing or ambiguous design-system facts MUST remain visible instead of being silently inferred
- **AND** the experiment definition MUST identify required evidence report locations for tokens, components, page templates, reuse audit, and `unclassified` findings

#### Scenario: Multi-page evidence is required

- **WHEN** Experiment 03 generated output is evaluated
- **THEN** every required route/page MUST have build, browser render, screenshot, and visual comparison evidence or an explicit blocker
- **AND** navigation and shared component consistency MUST be reported separately from per-page visual mismatch
- **AND** visual acceptance MUST be represented as an explicit page × viewport threshold matrix before final acceptance

#### Scenario: Source artifacts are consumed into Design IR evidence

- **GIVEN** Experiment 03 has a passing provider source preparation report
- **WHEN** the Design IR/source-consumption workflow runs
- **THEN** it MUST validate the source preparation report and referenced artifacts before producing Design IR evidence
- **AND** it MUST produce a machine-readable source-consumption report covering all configured routes, page frame mappings, responsive visual targets, design-system source frames, evidence report paths, blockers, and allowed/forbidden claims
- **AND** it MUST write Design System evidence reports for tokens, components, page templates, reuse audit, and `unclassified` findings at the paths declared in `experiment.json`
- **AND** it MUST NOT generate project output, run generated browser visual diff, update accepted baselines, or claim mismatch improvement

#### Scenario: Design IR inference is incomplete

- **GIVEN** Experiment 03 source artifacts do not contain enough evidence for a token, component, page-template, layout, responsive, or semantic inference
- **WHEN** the Design IR/source-consumption workflow records evidence
- **THEN** the missing or ambiguous inference MUST be recorded as an `unclassified` finding with source node provenance, category, reason, suggested owner, and blocking impact
- **AND** the workflow MUST fail closed or report a blocker when required downstream Design IR facts are missing

#### Scenario: Generated multi-page output evidence is produced

- **GIVEN** Experiment 03 source preparation and Design IR source-consumption evidence are valid
- **WHEN** the Experiment 03 multi-page generation workflow runs
- **THEN** it MUST generate a runnable project covering every configured route
- **AND** it MUST record generated project artifacts, generated source manifest, dependency determinism evidence, build result, and route coverage
- **AND** it MUST record Design System and shared component/reuse evidence separately from per-page visual mismatch
- **AND** it MUST classify generated-source drift and unresolved output residuals as expected, blocker, or `unclassified`

#### Scenario: Visual Diff Hard Gate covers every configured target

- **GIVEN** Experiment 03 visual acceptance defines page × viewport targets
- **WHEN** generated output is evaluated
- **THEN** every configured page/viewport target MUST record target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and result
- **AND** skipped, missing, stale, blocked, unavailable, deferred, or above-threshold visual evidence MUST block handoff completion and ready-to-archive
- **AND** OpenSpec validation, Agent Fabric checks, generated-runtime checks, source-consumption evidence, or follow-up notes MUST NOT substitute for visual diff evidence

### Requirement: Experiment 03 prework does not claim generated output quality

Experiment 03 onboarding SHALL separate setup readiness from output quality, baseline acceptance, and generator capability improvement.

#### Scenario: Prework is complete

- **WHEN** Experiment 03 placeholder contracts, workflow plan, and validation gates are initialized
- **THEN** the project MAY claim Experiment 03 prework readiness
- **AND** it MUST NOT claim Synkra source verification, generated page success, low visual mismatch, accepted baseline replacement, stable mismatch reduction, or generator improvement

#### Scenario: Future output is generated

- **WHEN** a future change generates Experiment 03 output
- **THEN** Visual Diff Hard Gate evidence MUST be recorded for every accepted page/viewport
- **AND** generated-source drift, design-system evidence, and multi-page behavior MUST be evaluated before archive or acceptance claims

#### Scenario: Source preparation is complete

- **WHEN** Experiment 03 provider source preparation has valid local artifacts and a passing source preparation report
- **THEN** the project MAY claim Experiment 03 source preparation readiness
- **AND** it MUST NOT claim generated page success, low visual mismatch, accepted baseline replacement, stable mismatch reduction, or generator improvement

#### Scenario: Design IR source consumption is complete

- **WHEN** Experiment 03 Design IR/source-consumption evidence exists and passes its workflow gates
- **THEN** the project MAY claim Experiment 03 Design IR source-consumption readiness
- **AND** it MUST NOT claim generated page success, low visual mismatch, accepted baseline replacement, stable mismatch reduction, or generator improvement

#### Scenario: Generated output evidence is complete

- **WHEN** Experiment 03 generated multi-page output evidence exists and all Visual Diff Hard Gate checks pass
- **THEN** the project MAY claim bounded Experiment 03 generated-output evidence completion for the covered targets
- **AND** it MUST NOT claim stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance

### Requirement: Post-nested-content residual attribution selects the next safe slice

Experiment 03 SHALL require an explicit residual-attribution decision after nested content extraction/rendering evidence exists and before the next output-affecting project-generator or source-understanding capability implementation is selected.

#### Scenario: Consume refreshed nested-content evidence
- **WHEN** nested content extraction/rendering has produced fresh Experiment 03 visual evidence
- **THEN** the attribution decision records each configured page/viewport target, mismatch ratio, threshold, result, target screenshot path, generated screenshot path, visual diff report path, generated source manifest path, and content coverage summary
- **AND** it records whether recovered nested content materially changed the visual matrix or only improved source/content coverage.

#### Scenario: Classify residual mismatch buckets
- **WHEN** the attribution decision evaluates remaining Experiment 03 mismatch
- **THEN** it classifies evidence into candidate buckets including remaining text extraction, component recognition/section structure, section classification, asset/vector rendering, layout composition, responsive behavior, source artifact completeness, and `unclassified`
- **AND** high-impact `unclassified` findings MUST remain visible instead of being silently assigned to a preferred implementation.

#### Scenario: Select exactly one next outcome
- **WHEN** attribution is complete
- **THEN** the decision produces exactly one outcome from `select-for-implementation`, `more-evidence-required`, `split-upstream-downstream`, `reject-candidates`, or `kill-candidate`
- **AND** if a follow-up slice is selected, it records the first implementation seam, required Design IR facts, generator/source-understanding boundary, expected evidence, rejected alternatives, stop/split conditions, and forbidden claims.

#### Scenario: Preserve claim boundaries
- **WHEN** residual attribution selects or rejects a candidate
- **THEN** the decision MUST NOT claim stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, final Experiment 03 acceptance, or completion of any future output-affecting implementation change.

### Requirement: Experiment 03 section visual-region fallback evidence is bounded and traceable

Experiment 03 SHALL allow section-level visual-region fallback evidence only as a bounded degraded fallback for high-residual empty or sparse sections.

#### Scenario: High-residual empty sections use explicit visual-region fallback evidence

- **GIVEN** Experiment 03 visual evidence identifies high-residual sections whose Design IR semantic content is empty or materially sparse
- **WHEN** an implementation change renders those sections with source-backed visual-region fallback
- **THEN** each fallback region MUST record source page or route, source node id when available, viewport or viewport mapping, bounds, artifact path, artifact hash when available, fallback reason, confidence, and degraded semantic status
- **AND** unresolved internal semantics MUST remain visible as `unclassified` or equivalent unresolved evidence
- **AND** the fallback MUST be scoped to section-level regions rather than full-page screenshot substitution
- **AND** generated output MUST preserve traceability to the fallback evidence
- **AND** accepted baselines, accepted screenshots, accepted generated source, generator promotion, and stable mismatch-reduction claims MUST remain unchanged unless separate gates explicitly authorize them

### Requirement: Nested content extraction delta evidence
The Experiment 03 workflow SHALL record content-coverage and visual-delta evidence when nested section content extraction/rendering changes affect generated output.

#### Scenario: Evaluate nested content extraction delta
- **WHEN** nested section content extraction/rendering is changed for Experiment 03
- **THEN** the workflow records current and previous content coverage counts for every configured page/viewport, including visible text-like candidates, button-like candidates, sections with recovered nested children, and remaining ambiguous or unsupported content
- **AND** the workflow records a visual delta against the current blocked visual evidence from `experiment-03-multipage-generation-visual-evidence`.

#### Scenario: Preserve hard gate boundaries after nested content changes
- **WHEN** fresh Experiment 03 visual evidence is generated after nested content extraction/rendering changes
- **THEN** the workflow still requires target screenshots, generated screenshots, visual diff or mismatch reports, thresholds, viewports, commands, timestamps, and results for all 14 configured page/viewport targets
- **AND** the workflow does not treat content-count improvement or partial visual delta as accepted baseline replacement, generator promotion, stable mismatch reduction, global generator improvement, or final Experiment 03 acceptance.

### Requirement: Experiment 03 post-pass fallback reliance is assessed before broader capability claims

After Experiment 03 visual evidence passes, the system SHALL require a bounded post-pass assessment before claiming Experiment 03 final acceptance, semantic generation quality, stable mismatch reduction, generator promotion, accepted baseline replacement, or global generator improvement.

#### Scenario: Consume archived visual pass evidence
- **WHEN** Experiment 03 post-pass assessment runs
- **THEN** it MUST consume archived Experiment 03 evidence paths for source preparation, Design IR source consumption, nested content extraction, residual attribution, visual-region fallback, final generated project evidence, and final visual diff matrix
- **AND** it MUST record the final visual pass status, run id, target count, passed count, threshold basis, and report paths
- **AND** it MUST fail closed if any required archived evidence path is missing, stale, unavailable, or inconsistent with the selected Experiment 03 run.

#### Scenario: Quantify fallback reliance and semantic coverage
- **WHEN** archived Experiment 03 content coverage evidence is evaluated
- **THEN** the assessment MUST record total sections, sections using visual-region fallback, fallback reliance ratio, text nodes, nested content counts, nested text counts, nested button-like counts, and per-page/per-viewport fallback counts
- **AND** it MUST classify the visual pass as fallback-assisted when fallback usage materially contributes to passing visual evidence
- **AND** it MUST NOT treat fallback-assisted visual pass evidence as proof of semantic generation quality.

#### Scenario: Classify residual and dependency on fallback
- **WHEN** the assessment evaluates the gap between visual pass and semantic generation capability
- **THEN** it MUST classify remaining concerns into candidate buckets including visual-region fallback reliance, component recognition, Design System semantics, asset/vector handling, page-template inference, layout composition, source artifact completeness, or `unclassified`
- **AND** high-impact `unclassified` findings MUST remain visible with a follow-up path instead of being silently assigned to a preferred capability.

#### Scenario: Select exactly one next safe outcome
- **WHEN** fallback reliance and semantic coverage have been assessed
- **THEN** the assessment MUST select exactly one outcome from `select-for-implementation`, `promotion-readiness-needed`, `more-evidence-required`, `defer-experiment-03`, `roadmap-close-experiment-03-visual-evidence-only`, or `split-upstream-downstream`
- **AND** if a next capability slice is selected, it MUST record the selected slice, affected problem-space categories, required Design IR facts, package boundary, rejected alternatives, required evidence gates, allowed claims, forbidden claims, and stop/split conditions.

#### Scenario: Reconcile Experiment 03 roadmap status without over-claiming
- **WHEN** the assessment determines that archived Experiment 03 visual evidence satisfies the configured page × viewport matrix
- **THEN** the roadmap MAY mark Experiment 03 visual-evidence scope as complete
- **AND** it MUST preserve explicit boundaries that final broad product acceptance, stable mismatch reduction, accepted baseline replacement, generator promotion, and global generator improvement are not proven by this assessment.

#### Scenario: Preserve non-output-affecting boundary
- **WHEN** the post-pass assessment is implemented
- **THEN** it MUST NOT edit `packages/**`, regenerate pages, fetch provider source, update accepted baselines, change thresholds, or write accepted generated source
- **AND** Visual Diff Hard Gate is not re-run by this change unless a later output-affecting change is created.
