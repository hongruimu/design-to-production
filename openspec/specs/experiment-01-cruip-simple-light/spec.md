# Spec: Experiment 01: Cruip Simple Light Design To Production

## Purpose

Defines the traceable local delivery workflow for turning the Cruip Simple Light design source into a generated, verifiable, deployment-ready website handoff.

## Requirements

### Requirement: Experiment 01: Cruip Simple Light Design To Production

The system SHALL implement `REQ-EXP01-CRUIP` as a traceable delivery workflow across the impacted Agent Fabric project boundaries and SHALL generate a structurally aligned Experiment 01 page when generation-quality source data is available.

#### Scenario: AC-001

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The source artifact is preserved with stable metadata and traceable file paths.

#### Scenario: AC-002

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The Design IR v0 includes page, section, text, image, button, layout, spacing, and token fields.

#### Scenario: AC-003

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** A generated Next.js project can run npm run build successfully.

#### Scenario: AC-004

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** Playwright can render the generated page and capture a screenshot.

#### Scenario: AC-005

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and a preserved Figma rendered baseline artifact
- **WHEN** the delivery workflow verifies the generated page screenshot
- **THEN** The verification report records baseline-backed visual evidence, diff output when comparison runs, known visual differences, manual follow-up items, and explicit blockers or review gates when baseline comparison cannot pass.

#### Scenario: AC-006

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The deploy dry-run manifest records provider, mode, artifact path, build command, expected URL fields, and visual evidence propagated from verification.

#### Scenario: AC-007

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The delivery report links source artifact, Design IR, generated project path, build evidence, browser evidence, baseline-backed visual evidence, and deployment handoff.

#### Scenario: AC-008

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The workflow does not require building a custom hosting platform.

#### Scenario: AC-009

- **GIVEN** an API-backed or otherwise generation-capable Figma source for Cruip Simple Light
- **WHEN** the delivery workflow regenerates Design IR for Experiment 01
- **THEN** the Design IR represents the major landing page regions, including header, hero, dark feature section, testimonial, CTA, and footer when those regions are available from the source.

#### Scenario: AC-010

- **GIVEN** a multi-section Design IR for Experiment 01
- **WHEN** the project generator regenerates the Next.js page
- **THEN** the generated page includes those major sections and does not depend on a broken `/placeholder.svg` for Figma-derived visual content.

#### Scenario: AC-011

- **GIVEN** the generated Experiment 01 page has been rebuilt and captured by browser verification
- **WHEN** the visual comparison is performed against the Figma baseline
- **THEN** the delivery evidence records the mismatch ratio and shows a material reduction from the observed `0.456` baseline, or records explicit known differences explaining why the first quality milestone was not reached.

### Requirement: Text typography coverage accounting
Experiment 01 SHALL account for source-backed Figma text nodes before downstream visual polish continues.

#### Scenario: Account for unmapped text nodes
- **WHEN** Experiment 01 Design IR is generated from current Figma source artifacts
- **THEN** each currently unmapped text node is either mapped to maintainable text/typography intent or explicitly classified as ignored, decorative, duplicated, hidden, or asset-rendered evidence.

#### Scenario: Preserve source-backed typography intent
- **WHEN** a source text node is mapped into Design IR
- **THEN** the relevant text content, node id, typography role, and available font/alignment/spacing intent are preserved as source-backed evidence.

#### Scenario: Avoid silent text drops
- **WHEN** a source text node cannot be mapped to semantic website content
- **THEN** the Design IR coverage evidence records why it was excluded rather than silently reducing mapped coverage.

### Requirement: Text typography gate readiness evidence
Experiment 01 SHALL use refreshed evidence to decide whether the text-typography phase can advance.

#### Scenario: Refresh daily runner decision
- **WHEN** text coverage improvements are implemented and Experiment 01 artifacts are regenerated or re-evaluated
- **THEN** the daily runner output reflects the updated text coverage state and no longer reports the same unexplained unmapped text-node blocker.

#### Scenario: Keep generated output maintainable
- **WHEN** text coverage is improved
- **THEN** generated business page code is not hand-edited to bypass Design IR coverage.

### Requirement: Experiment 01 section and asset coverage evidence
The system SHALL use the Experiment 01 workflow as the end-to-end acceptance surface for recursive Figma section extraction and provider-backed asset coverage.

#### Scenario: Regenerate full evidence chain
- **WHEN** the Experiment 01 workflow runs with Figma API credentials and current source references
- **THEN** it regenerates source metadata, Design IR, generated app, build evidence, browser screenshot, visual diff, deploy dry-run manifest, and delivery report from source-backed artifacts.

#### Scenario: Include coverage metrics in delivery evidence
- **WHEN** the workflow completes Design IR generation and visual verification
- **THEN** the delivery report includes section coverage, text coverage, asset coverage, mismatch ratio, known differences, review gate status, and explicit blockers.

#### Scenario: Preserve maintainable generated structure
- **WHEN** provider-backed assets are rendered in the generated Experiment 01 page
- **THEN** the page keeps semantic sections, visible text, buttons, and layout structure instead of collapsing into a single full-page Figma screenshot.

#### Scenario: Keep review gate active for remaining visual gaps
- **WHEN** visual mismatch remains above the configured threshold after the section and asset coverage improvements
- **THEN** the delivery report remains blocked or needs review and explains the remaining known differences.

### Requirement: Experiment 01 composite visual fidelity evidence
The system SHALL use the Experiment 01 workflow to validate whether hero and feature composite visual-region coverage improves the latest real-token visual baseline.

#### Scenario: Compare against latest composite coverage baseline
- **WHEN** the Experiment 01 workflow runs after composite visual-region coverage improvements
- **THEN** delivery evidence compares the mismatch ratio against the latest real-token `0.0130` baseline.

#### Scenario: Preserve strict visual review gate
- **WHEN** the regenerated page still exceeds the configured `0.01` mismatch threshold
- **THEN** the delivery report remains `needs-review` or blocked and records the remaining known differences.

#### Scenario: Record region-level follow-up evidence
- **WHEN** mismatch remains concentrated in hero, feature, footer, or hero-orbit regions
- **THEN** implementation evidence records the dominant regions and ties follow-up work to concrete source-backed visual gaps.

#### Scenario: Export footer chrome visuals
- **WHEN** footer mismatch is dominated by source-only logo or social icon vectors
- **THEN** the Experiment 01 workflow requests targeted provider exports for those footer chrome nodes instead of relying on hand-authored placeholder icons.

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

#### Scenario: Materialize complete accepted evidence
- **WHEN** Experiment 01 artifacts are promoted as local regression baseline evidence
- **THEN** the promoted artifact set includes internally consistent source metadata, Design IR, generated project output, runtime evidence, screenshot, visual diff, verification report, delivery report, deploy dry-run report, and daily runner evaluation from the same accepted workflow run.

#### Scenario: Reject unsafe evidence
- **WHEN** Experiment 01 regression baseline verification scans accepted evidence paths
- **THEN** it fails if token-like secrets, bearer tokens, API keys, or authorization headers are present in accepted evidence.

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

### Requirement: Experiment 01 local accepted evidence
Experiment 01 SHALL not be treated as a verified local golden baseline unless its required accepted evidence is materialized and hash-verified in the current workspace.

#### Scenario: Verify materialized Experiment 01 accepted evidence
- **WHEN** an operator runs the Experiment 01 baseline with its ignored accepted evidence present
- **THEN** the source snapshot, baseline manifest, required reports, and required visual evidence are verified through their workspace-relative locators without a Figma token.

#### Scenario: Reject incomplete Experiment 01 archive
- **WHEN** any required Experiment 01 artifact is missing or fails its accepted size or hash check
- **THEN** the Experiment 01 baseline fails before reporting golden-baseline acceptance.

### Requirement: Experiment 01 cached-source regeneration
Experiment 01 SHALL support downstream regeneration from its frozen provider-backed source snapshot without modifying accepted artifacts.

#### Scenario: Regenerate Experiment 01 offline
- **WHEN** the Experiment 01 cached-source regeneration command runs
- **THEN** it regenerates Design IR, project source, build evidence, screenshot, visual diff, and evaluation without making a Figma API request.

#### Scenario: Preserve Experiment 01 accepted baseline
- **WHEN** regenerated Experiment 01 evidence differs from the accepted result
- **THEN** the command reports the responsible phase and preserves the accepted manifest and artifacts unchanged.
