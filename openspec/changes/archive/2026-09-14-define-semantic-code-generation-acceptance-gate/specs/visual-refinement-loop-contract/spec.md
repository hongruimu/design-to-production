## ADDED Requirements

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
