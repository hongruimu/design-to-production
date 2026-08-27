## ADDED Requirements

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
