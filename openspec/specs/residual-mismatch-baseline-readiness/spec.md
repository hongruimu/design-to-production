# residual-mismatch-baseline-readiness Specification

## Purpose
Defines the evidence contract for classifying residual visual mismatch and deciding generated-source baseline readiness before selecting another output-affecting generator capability.

## Requirements

### Requirement: Residual evidence inventory is complete before attribution

The system MUST inventory the evidence used for residual mismatch and baseline-readiness assessment before making a readiness decision.

#### Scenario: Required evidence is available
- **WHEN** residual mismatch assessment starts
- **THEN** the assessment records accepted target screenshots, candidate generated screenshots, visual diff artifacts, verification reports, generated-source comparison output, accepted baselines, candidate artifact roots, viewport, threshold, command, timestamp, and source of each artifact

#### Scenario: Required evidence is missing
- **WHEN** an expected artifact is missing, stale, inaccessible, or produced by a user-only credentialed command
- **THEN** the assessment records the missing item, impact on confidence, exact command or owner needed to recover it, and whether the missing evidence blocks readiness

### Requirement: Residual findings are attributed before capability selection

The system MUST classify residual visual findings by owner stage and generator problem-space category before selecting another output-affecting generator capability.

#### Scenario: Finding is classified
- **WHEN** a residual mismatch region or generated-source drift item has enough evidence for attribution
- **THEN** the finding records owner stage, thirteen-layer problem-space category, candidate capability, confidence, evidence paths, impact, reason, and blocking status

#### Scenario: Finding remains unclassified
- **WHEN** evidence cannot distinguish the responsible stage, problem-space category, or candidate capability
- **THEN** the finding remains `unclassified` and records whether it blocks candidate selection, requires taxonomy extension, belongs outside `project-generator`, or needs a split investigation

### Requirement: Generated-source baseline readiness is decided separately from visual safety

The system MUST decide generated-source baseline readiness independently from visual mismatch threshold pass/fail.

#### Scenario: Baseline sync is accepted
- **WHEN** generated-source drift is explainable, reproducible, compatible with claim boundaries, and not masking visual regression
- **THEN** the readiness decision may be `accept` and records the exact baseline scope that may be updated by a later explicit baseline change

#### Scenario: Baseline sync is rejected
- **WHEN** generated-source drift is unexplained, non-reproducible, incompatible with claim boundaries, or masks possible visual regression
- **THEN** the readiness decision is `reject` and records the blocker plus required remediation before output capability selection

#### Scenario: Baseline sync requires split investigation
- **WHEN** generated-source drift cannot be safely accepted or rejected inside the assessment slice
- **THEN** the readiness decision is `split-investigation` and records the separate investigation scope before any output-affecting generator implementation proceeds

### Requirement: Candidate scorecard is refreshed from residual evidence

The system MUST refresh generator capability candidate scoring using residual attribution evidence rather than queue order or intuition.

#### Scenario: Candidate can be ranked
- **WHEN** residual findings classify enough high-impact mismatch to compare candidates
- **THEN** the scorecard ranks candidate capabilities using visual-fidelity impact, recurrence, cross-design relevance, observability/testability, semantic readiness, and migration safety with evidence references

#### Scenario: Candidate cannot be safely selected
- **WHEN** high-impact `unclassified` findings, baseline ambiguity, or non-generator ownership could change candidate ranking
- **THEN** the decision remains `no-selection` or `split-investigation` and forbids output-affecting implementation claims

### Requirement: Readiness decision controls the next safe action

The system MUST produce a readiness decision that determines whether the next change may select an output-affecting generator capability, and a `split-investigation` result caused by generated-source drift MUST route to generated-source drift normalization before capability selection resumes.

#### Scenario: Ready to select output capability
- **WHEN** residual attribution and baseline readiness are sufficient
- **THEN** the decision is `ready-to-select-output-capability` and records the candidate pool, leading candidate, rejected alternatives, required Design IR facts, generator seam expectations, fallback expectations, visual evidence requirements, and kill criteria for the next requirement

#### Scenario: Not ready to select output capability
- **WHEN** evidence remains insufficient or blockers remain unresolved
- **THEN** the decision is `no-selection` or `split-investigation` and records concrete follow-up evidence or investigation work before another generator capability can be implemented

#### Scenario: Generated-source drift requires normalization
- **WHEN** the readiness decision is `split-investigation` because generated-source drift mixes metadata, dependency, expected capability, semantic, or unclassified changes
- **THEN** the next safe action is a generated-source drift normalization investigation before accepted baselines are replaced or another output-affecting generator capability is selected

#### Scenario: Normalization investigation still finds blockers
- **WHEN** generated-source drift normalization classifies any high-impact drift as dependency-unstable, semantic unrelated, or unclassified
- **THEN** readiness remains `split-investigation` or `no-selection` and records a non-overlapping follow-up before output capability selection can resume

### Requirement: Post-Responsive residual mismatch is attributed before next capability selection

The system SHALL attribute residual mismatch after the Responsive Constraints implementation before selecting Layout Stack or any other next output-affecting `project-generator` capability.

#### Scenario: Post-Responsive evidence is inventoried
- **WHEN** post-Responsive attribution starts
- **THEN** the assessment records the current Responsive Constraints implementation evidence, accepted visual evidence, candidate generated screenshots, visual diff reports, responsive reports, generated-source comparator output, baseline comparison status, viewport, threshold, command, timestamp, and artifact source for every included item

#### Scenario: Region-level residual findings are classified
- **WHEN** a residual visual mismatch region, responsive issue, source drift item, or evidence gap is included
- **THEN** the finding records owner stage, thirteen-layer problem-space category when generator-owned, candidate capability, confidence, evidence path, reason, impact, and blocking status

#### Scenario: Non-generator ownership is preserved
- **WHEN** evidence indicates the earliest responsible stage is source ingest, design-understanding, Design IR, verification-loop, agent-environment, delivery-runner, or generated-source comparison rather than `project-generator`
- **THEN** the finding preserves that owner instead of forcing it into Layout Stack or another generator capability

#### Scenario: High-impact uncertainty remains visible
- **WHEN** evidence cannot distinguish Layout Stack from Responsive Constraints, Typography, Asset and Vector Handling, Token and Theme Emission, source/Design IR gaps, verification scaling, or generated-source drift
- **THEN** the finding remains `unclassified` and records whether it blocks candidate selection, lowers confidence, requires a follow-up probe, or requires an upstream/downstream split

#### Scenario: Next safe action is bounded
- **WHEN** post-Responsive attribution completes
- **THEN** the decision records exactly one next safe action: `ready-to-select-output-capability`, `no-selection`, `split-investigation`, `more-evidence-required`, or `non-generator-follow-up-required`

#### Scenario: Candidate recommendation preserves claim boundaries
- **WHEN** the decision recommends Layout Stack or another candidate for a later implementation change
- **THEN** it records rejected alternatives, required Design IR facts, deterministic generator seam expectations, fallback behavior, visual evidence requirements, generated-source drift expectations, kill criteria, allowed claims, and forbidden claims without implementing or promoting the capability

### Requirement: Font Metrics baseline-sync readiness is evaluated without mutation

The system MUST evaluate `Font Metrics and Fallback` baseline-sync readiness as a non-mutating `promotion-readiness` activity before any accepted generated-source baseline, screenshot, manifest, provider artifact, or experiment evidence is changed.

#### Scenario: Font Metrics readiness is evaluated

- **WHEN** a Font Metrics baseline-sync readiness change runs
- **THEN** it records archived Font Metrics implementation evidence, prior promotion-readiness decision, generated-source comparator evidence, dependency-determinism evidence, existing visual safety or delta evidence, and architecture drift status
- **AND** it records missing evidence with confidence impact and blocking status
- **AND** it does not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence

#### Scenario: Readiness supports a later baseline-sync change

- **WHEN** Font Metrics generated-source drift is explainable, reproducible, compatible with claim boundaries, dependency-stable, and not masking visual regression
- **THEN** the readiness decision MAY be `ready-for-baseline-sync`
- **AND** it records the exact baseline scope that a later explicit `baseline-sync` change may update
- **AND** it does not perform that baseline update inside the readiness change

#### Scenario: Readiness is blocked by drift

- **WHEN** generated-source drift is unexplained, non-reproducible, dependency-unstable, semantic without accepted rationale, incompatible with claim boundaries, or masking possible visual regression
- **THEN** the readiness decision MUST be `blocked-by-drift`
- **AND** it records the blocker, the owner, and the required remediation before baseline-sync can be initialized

#### Scenario: Readiness lacks enough evidence

- **WHEN** required evidence is missing, stale, inaccessible, or insufficient to classify drift safely
- **THEN** the readiness decision MUST be `needs-more-evidence`
- **AND** it records the exact local command, user-owned command, or follow-up change needed to recover the evidence

### Requirement: Font Metrics runtime dependency drift is resolved before baseline sync

The system MUST resolve Font Metrics runtime dependency generated-source drift before any Font Metrics accepted baseline replacement is authorized.

#### Scenario: Dependency drift is evaluated

- **WHEN** Font Metrics baseline-sync readiness is blocked by package manifest or lockfile drift
- **THEN** the follow-up decision records package manifest diff evidence, lockfile drift evidence, owner-stage attribution, runtime risk, and claim boundaries
- **AND** it does not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence

#### Scenario: Dependency migration is authorized

- **WHEN** evidence proves the dependency migration is an intentional Font Metrics prerequisite, reproducible, compatible with existing visual safety evidence, and not masking unrelated runtime drift
- **THEN** the decision MAY be `authorized-dependency-migration`
- **AND** it records the exact dependency scope a later `baseline-sync` change may cite
- **AND** it does not replace accepted baselines inside the authorization change

#### Scenario: Dependency normalization is required

- **WHEN** the dependency drift is caused by install/runtime nondeterminism, lockfile-only instability, package manager behavior, or environment normalization rather than a required Font Metrics semantic change
- **THEN** the decision MUST be `dependency-normalization-required`
- **AND** it records the responsible owner and the normalization evidence required before baseline-sync can proceed

#### Scenario: Authorized migration is mixed with unrelated lockfile drift

- **WHEN** the root package manifest migration is intentional but the lockfile also contains unrelated transitive runtime dependency version changes
- **THEN** the overall decision MUST remain `dependency-normalization-required` until the authorized migration is isolated from, or explicitly reconciled with, the unrelated lockfile drift
- **AND** the decision MAY record the intentional root migration as a bounded sub-decision without authorizing the full generated-source baseline replacement

#### Scenario: Generator implementation adjustment is required

- **WHEN** the dependency drift is avoidable by changing the Font Metrics generator seam or preserving a dependency-free fallback path
- **THEN** the decision MUST be `implementation-adjustment-required`
- **AND** it records that a later `implementation-iteration` change is required before baseline-sync can proceed

#### Scenario: Evidence is insufficient

- **WHEN** available evidence cannot distinguish authorized dependency migration from dependency normalization or implementation adjustment
- **THEN** the decision MUST be `needs-more-evidence`
- **AND** it records the exact missing evidence, local command, user-owned command, or follow-up needed

### Requirement: Font Metrics dependency normalization preflight gates baseline sync

The system MUST run a dependency-normalization preflight before any Font Metrics baseline-sync change may cite the authorized `@fontsource/inter` migration.

#### Scenario: Dependency normalization preflight is evaluated

- **WHEN** Font Metrics baseline-sync remains blocked by unrelated lockfile or runtime dependency drift after the root dependency migration is classified
- **THEN** the preflight records accepted and candidate package manifest dependency maps, lockfile changed package entries, owner-stage attribution, normalization strategy, and claim boundaries
- **AND** it does not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence

#### Scenario: Dependency evidence is ready for baseline-sync preflight

- **WHEN** the authorized `@fontsource/inter` root manifest migration is isolated from unrelated lockfile drift, and all remaining runtime dependency changes are normalized, pinned, regenerated from the intended manifest, or explicitly reconciled
- **THEN** the preflight decision MAY be `ready-for-baseline-sync-preflight`
- **AND** it records the exact dependency scope a later `baseline-sync` change may cite
- **AND** it records rollback references or previous-baseline expectations for that later change

#### Scenario: Dependency normalization remains blocked

- **WHEN** unrelated transitive dependency drift remains unresolved, nondeterministic, owner-ambiguous, or not explicitly reconciled
- **THEN** the preflight decision MUST be `dependency-normalization-blocked`
- **AND** it records the responsible owner, missing normalization evidence, and next safe follow-up

#### Scenario: Implementation adjustment is required before dependency normalization

- **WHEN** deterministic dependency evidence cannot be produced without changing Font Metrics dependency emission, generated package manifests, package manager behavior, or generated runtime setup
- **THEN** the preflight decision MUST be `implementation-adjustment-required`
- **AND** it records the exact implementation boundary and the mode-specific follow-up required before baseline-sync can proceed

#### Scenario: Evidence is insufficient for dependency normalization

- **WHEN** required package manifest, lockfile, comparator, or prior visual-safety context is missing or stale
- **THEN** the preflight decision MUST be `needs-more-evidence`
- **AND** it records the exact local command, user-owned command, or evidence source required to unblock the decision

### Requirement: Font Metrics dependency preflight claims remain bounded

The system MUST keep dependency-normalization preflight claims separate from accepted baseline replacement, capability promotion, generated output changes, and stable mismatch reduction.

#### Scenario: Dependency preflight completes

- **WHEN** a Font Metrics dependency-normalization preflight reaches handoff completion
- **THEN** it MAY claim only that dependency-normalization readiness was evaluated and a next safe action was identified
- **AND** it MUST NOT claim accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, visual improvement, generated output change, or global `project-generator` improvement

#### Scenario: Baseline sync follows dependency preflight

- **WHEN** a later baseline-sync change cites a `ready-for-baseline-sync-preflight` decision
- **THEN** it still MUST satisfy baseline-sync mode requirements, preserve previous-baseline rollback references, and record the exact accepted artifacts being changed
- **AND** it MUST NOT treat dependency preflight readiness as capability promotion or stable mismatch-reduction proof

### Requirement: Font Metrics readiness claims remain bounded

The system MUST keep Font Metrics baseline-sync readiness claims separate from implementation completion, accepted baseline replacement, promotion, and stable mismatch reduction.

#### Scenario: Readiness evaluation completes

- **WHEN** the readiness change reaches handoff completion
- **THEN** it MAY claim only that Font Metrics baseline-sync readiness was evaluated and a next safe action was identified
- **AND** it MUST NOT claim accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, output behavior change, holdout success, or global `project-generator` improvement

#### Scenario: Baseline sync is desired after readiness

- **WHEN** the readiness decision is `ready-for-baseline-sync`
- **THEN** the system MUST create a separate `baseline-sync` change before mutating accepted baseline artifacts
- **AND** that later change MUST cite the readiness decision and preserve rollback or previous-baseline references
