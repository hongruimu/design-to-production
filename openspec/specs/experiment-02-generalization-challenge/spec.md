# experiment-02-generalization-challenge Specification

## Purpose

Defines the Landwind design-to-production experiment used to test reusable component recognition and desktop/mobile responsive behavior beyond the accepted Experiment 01 baseline.

## Requirements

### Requirement: Experiment 02 source registration
Experiment 02 SHALL use the selected Landwind Figma source and keep its URL, file key, and node id internally consistent before source ingestion runs.

#### Scenario: Register source identity and paths
- **WHEN** Experiment 02 is configured
- **THEN** it records a source id, human-readable source name, Figma URL or file key, target node id, expected viewport, artifact root, generated project root, and acceptance intent.

#### Scenario: Register Landwind challenge identity
- **WHEN** Experiment 02 source metadata is reviewed
- **THEN** it identifies Landwind as the selected component-and-responsive challenge and records component-reuse expectations plus desktop and mobile viewport targets.

#### Scenario: Reject inconsistent Figma references
- **WHEN** the configured Figma URL identifies a different file key or node id than the explicit source fields
- **THEN** preflight blocks execution and reports the inconsistent fields.

#### Scenario: Reject fake source acceptance
- **WHEN** a real Figma source is not available
- **THEN** Experiment 02 may create placeholders or source registration artifacts, but it does not claim final acceptance from manual fallback evidence.

### Requirement: Experiment 02 workflow entrypoint
Experiment 02 SHALL provide a local workflow entrypoint that reuses the existing design-to-production delivery pipeline without modifying Experiment 01 artifacts.

#### Scenario: Run full Experiment 02 pipeline
- **WHEN** the Experiment 02 workflow runs with valid Figma credentials
- **THEN** it produces source artifacts, Design IR, generated project output, environment/build evidence, browser screenshot, visual diff, deploy dry-run manifest, delivery report, and experiment evaluation output.

#### Scenario: Keep Experiment 01 isolated
- **WHEN** Experiment 02 workflow artifacts are written
- **THEN** they are written under Experiment 02 artifact and generated-project roots without overwriting Experiment 01 evidence or generated output.

#### Scenario: Mark fallback evidence as non-acceptance
- **WHEN** Experiment 02 runs without Figma credentials or with fallback artifacts
- **THEN** the resulting evidence clearly records fallback mode and cannot satisfy final source acceptance gates.

#### Scenario: Allow exploratory viewport discovery
- **WHEN** the Landwind source identity is complete and a valid token is available but viewport confirmation remains pending
- **THEN** the workflow may run to capture source evidence while final acceptance remains blocked by the unconfirmed viewport.

### Requirement: Landwind component and responsive challenge
Experiment 02 SHALL evaluate component reuse and responsive behavior without using Landwind's existing implementation as generation input.

#### Scenario: Record reusable component expectations
- **WHEN** the experiment definition is loaded
- **THEN** it identifies expected reusable regions including navigation, feature groups, social proof, pricing, FAQ, CTA, and footer structures.

#### Scenario: Capture desktop and mobile evidence
- **WHEN** the token-backed workflow renders the generated project
- **THEN** it records configured desktop and mobile screenshot paths, viewport dimensions, render status, and horizontal-overflow status in a file-based responsive report.

#### Scenario: Keep reference implementation validation-only
- **WHEN** Landwind's public implementation is available
- **THEN** it may be used for human validation but is not copied, parsed, or supplied as generation input.

### Requirement: Experiment 02 generalization evaluation
Experiment 02 SHALL evaluate generated evidence as a generalization challenge rather than as a guaranteed visual pass.

#### Scenario: Report owner phase and next step
- **WHEN** Experiment 02 evaluation completes
- **THEN** it returns machine-readable owner phase, owner package, decision, evidence paths, mismatch ratio when available, blockers, known differences, and recommended next step.

#### Scenario: Allow useful first-run failure
- **WHEN** Experiment 02 fails a source, structure, asset, layout, text, runtime, or visual gate
- **THEN** the failure is accepted as useful experiment evidence if it is reproducible, traceable, and tied to an owner phase.

#### Scenario: Preserve maintainability guardrails
- **WHEN** Experiment 02 evaluates generated output
- **THEN** it rejects final acceptance when the output relies on a full-page screenshot substitution, hand-edited generated business code, missing asset placeholders, or untraceable source artifacts.

### Requirement: Experiment 01 regression protection
Experiment 02 SHALL not be accepted if the Experiment 01 regression baseline is broken.

#### Scenario: Run Experiment 01 baseline before acceptance
- **WHEN** Experiment 02 pipeline changes are ready for acceptance or archive
- **THEN** `npm run baseline:experiment-01` passes and its result is recorded as verification evidence.

#### Scenario: Block on Experiment 01 regression
- **WHEN** Experiment 01 baseline verification fails after Experiment 02 changes
- **THEN** Experiment 02 acceptance is blocked until the regression is fixed or an explicit Experiment 01 baseline update is approved.

### Requirement: Experiment 02 failure taxonomy seed
Experiment 02 SHALL record evidence-backed failure taxonomy candidates from its actual run results.

#### Scenario: Record observed failure categories
- **WHEN** Experiment 02 produces blockers, known differences, or non-terminal owner phases
- **THEN** the evidence records taxonomy candidates based only on observed artifacts, not broad guesses.

#### Scenario: Avoid premature taxonomy expansion
- **WHEN** a failure category is not observed in Experiment 02 evidence
- **THEN** it is not added to the taxonomy seed as a confirmed category.

### Requirement: Experiment 02 durable accepted evidence
Experiment 02 SHALL preserve the accepted Landwind source and delivery evidence through a durable baseline manifest without changing the accepted quality measurements.

#### Scenario: Materialize accepted Landwind evidence
- **WHEN** Experiment 02 accepted evidence is materialized in a fresh clone
- **THEN** the provider source snapshot, required exported assets, accepted reports, desktop and mobile evidence, and accepted visual artifacts are retrievable and hash-verifiable without a Figma token.

#### Scenario: Preserve accepted Landwind gates
- **WHEN** the Experiment 02 manifest is created from the accepted local evidence
- **THEN** it preserves the recorded `figma-api` source mode, `10 / 10 / 10` section coverage, `114 / 114 / 0` text coverage, `42 / 42 / 42 / 0 / 0` asset coverage, responsive evidence, `0.009114063539587491` mismatch ratio, and `0.01` product acceptance threshold.

### Requirement: Experiment 02 regression baseline
Experiment 02 SHALL expose an offline regression baseline that distinguishes archive integrity from cached-source regeneration and provider refresh.

#### Scenario: Check Experiment 02 archive integrity
- **WHEN** the Experiment 02 baseline command runs in normal check mode
- **THEN** it verifies required artifacts, hashes, source identity, responsive evidence, maintainability gates, and accepted visual parameters without calling Figma.

#### Scenario: Fail combined baseline on Experiment 02 regression
- **WHEN** Experiment 02 archive or regeneration evidence fails an accepted gate
- **THEN** the aggregate baseline command fails even if Experiment 01 remains passing.

#### Scenario: Keep mobile evidence semantics explicit
- **WHEN** the Experiment 02 baseline evaluates the mobile target
- **THEN** it verifies screenshot capture and horizontal-overflow behavior without presenting the mobile target as a pixel-diff visual baseline.
