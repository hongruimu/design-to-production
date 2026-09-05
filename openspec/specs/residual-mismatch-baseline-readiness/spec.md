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
