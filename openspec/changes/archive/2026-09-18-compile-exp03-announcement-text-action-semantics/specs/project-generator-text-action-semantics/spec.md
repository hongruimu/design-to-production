## ADDED Requirements

### Requirement: Text/action semantic facts compile to real DOM and CSS

`project-generator` SHALL compile selected source-backed text hierarchy and action/button-like Design IR facts into editable DOM/CSS when a section satisfies the narrow text/action semantic predicate.

#### Scenario: Compile supported text/action semantic section
- **WHEN** Design IR contains a section with explicit source-backed `semantic.textHierarchy`, `semantic.actionLabels`, or button-like `semantic.components`
- **AND** the section matches the configured announcement/cookie/banner-like first-slice predicate
- **THEN** the generator MUST emit real DOM text and action elements for those facts instead of relying only on visual-region raster fallback
- **AND** the generated source MUST preserve provenance-backed labels, hierarchy roles, source bounds or safe placement metadata, confidence, and unresolved ambiguity records in the generation report.

#### Scenario: Avoid hidden benchmark-specific inference
- **WHEN** the generator decides whether to apply Text/Action Semantics
- **THEN** it MUST use Design IR facts such as section role, semantic text/action facts, layout intent, bounds, provenance, confidence, and ambiguity
- **AND** it MUST NOT key behavior on experiment id, file key, node id, page name, benchmark identity, route name, or screenshot-only observations.

#### Scenario: Unsupported facts remain fallback-backed
- **WHEN** a section lacks required text/action facts, has ambiguous unsupported semantics, or falls outside the first-slice predicate
- **THEN** the generator MUST preserve legacy fallback behavior
- **AND** it MUST record a degraded, unsupported, or `unclassified` reason rather than silently inventing DOM structure.

### Requirement: Text/action semantic compilation preserves legacy fallback boundaries

Text/Action Semantics SHALL remain a bounded generator seam that can apply partially while unsupported regions continue to use deterministic legacy fallback behavior.

#### Scenario: Partial section support
- **WHEN** only text/action facts are supported for a fallback-backed section
- **THEN** the generator MAY emit real DOM/CSS for supported text/action facts
- **AND** it MUST keep unresolved non-text semantics on a degraded fallback path with explicit raster fallback evidence.

#### Scenario: Existing sections without supported facts are unchanged
- **WHEN** generated output is requested for Design IR sections that do not satisfy the Text/Action Semantics predicate
- **THEN** the generator MUST preserve existing output behavior and record that Text/Action Semantics did not apply.

### Requirement: Text/action semantic implementation completion is evidence-gated

Text/Action Semantics SHALL NOT be considered handoff complete, ready to archive, capability-complete, promoted, baseline-replacing, stable mismatch-reducing, or final Experiment 03 accepted unless the relevant evidence gates for that claim are present and passing.

#### Scenario: Output-affecting implementation evidence is required
- **WHEN** this capability changes generated output
- **THEN** verification MUST record generated project artifacts, generated source manifest, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and generated-source drift classification
- **AND** missing or failing Visual Diff Hard Gate evidence MUST block handoff completion and ready-to-archive claims.

#### Scenario: Semantic and raster fallback evidence are required
- **WHEN** the change claims implementation completion for the selected text/action seam
- **THEN** evidence MUST report section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster distinction, visual-region fallback ratio, fallback budget status, and unresolved `unclassified` findings
- **AND** visual pass alone MUST NOT authorize semantic code-generation acceptance, promotion, baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, or global generator improvement.

#### Scenario: Promotion remains separate
- **WHEN** the implementation seam is proven on covered Experiment 03 fixtures
- **THEN** the change MAY claim bounded implementation completion only
- **AND** promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, and global generator improvement MUST remain forbidden until a later authorized work mode supplies separate evidence.
