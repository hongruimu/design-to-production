## ADDED Requirements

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
