# Selection Decision: select-first-generator-capability-slice

## Decision

Decision: selected

Selected first capability slice: **Font Metrics and Fallback**.

## Rationale

Font Metrics and Fallback is the smallest safe generator capability slice because it is high-impact, recurrent across both accepted experiments, already partially represented in Design IR, and implementable through a narrow generator seam without changing provider credentials, accepted baselines, or the broader layout architecture.

The accepted baselines are close to the visual threshold:

- Experiment 01: `mismatchRatio = 0.00924021008517702`, `maxMismatchRatio = 0.01`.
- Experiment 02: `mismatchRatio = 0.009114063539587491`, `maxMismatchRatio = 0.01`.

Both experiments include substantial mapped text coverage, and current generator code already contains font asset handling plus fallback-specific behavior. That makes font metrics a better first capability than a broad layout system because the seam is observable, bounded, and unlikely to require a second design-understanding pass.

## Selected Capability Contract For Follow-Up

### Required Design IR Facts

- Text node content.
- Text node source bounds.
- Typography fields: `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, optional `letterSpacing`, optional `textAlign`.
- Source font asset references when available.
- Source artifact provenance and hash for debugging.

### Inferred Intent

- The generator may preserve explicit typography facts from Design IR.
- The generator may choose a declared fallback font stack when a source font is missing or unavailable.
- The generator must not silently infer semantic text hierarchy beyond Design IR roles and typography facts.

### Provenance

- Generated text rendering decisions must remain traceable to Design IR text nodes and source artifact metadata.
- Missing font assets must be recorded as fallback behavior rather than treated as stable support.

### Confidence

- Initial confidence: medium-high.
- Reason: text facts are available and cross-experiment evidence is strong, but browser/Figma font rasterization remains a fundamental mismatch source.

### Ambiguity

- If a text node has source bounds but lacks stable font evidence, the generator must record or expose fallback behavior in the follow-up capability evidence.
- If line breaks or wrapping differ because source intent is unavailable, the follow-up must preserve that ambiguity rather than hard-coding page-specific text.

### Generator Seam Expectations

- Scope the implementation to text/font rendering helpers and tests in `packages/project-generator/**`.
- Keep framework-specific output behind the existing Next.js generator adapter.
- Do not change source-adapter exports, Design IR schema, visual thresholds, provider credential handling, or accepted experiment baselines in the first implementation slice unless a new OpenSpec change explicitly authorizes it.

### Legacy Fallback Expectations

- Existing accepted Experiment 01 and Experiment 02 behavior must remain supported.
- Existing source-backed visual-region and asset rendering fallbacks must not be weakened.
- If a font cannot be bundled or matched, generated output must use an explicit fallback path instead of an implicit layout hack.

### Verification Evidence Required For Follow-Up

- Unit tests for stable font asset usage and missing-font fallback behavior.
- Unit tests for centered and bounded text behavior without page-specific selectors.
- At least one generated fixture or regression check showing no degradation for current accepted Experiment 01/02 evidence.
- A visual or structural report that records whether text fallback was used.

## Rejected Candidates

- Text Wrapping: strong runner-up, deferred because it depends on stable font metrics and should consume the selected capability's output.
- Asset Crop and Object Fit: strong existing evidence, but current accepted baselines already show no missing asset placeholders and no full-page screenshot substitution.
- Absolute Region: strong current fidelity lever, but selecting it first risks overfitting to page-coordinate rendering and delaying semantic generation.
- Responsive Reflow and Responsive Reorder: deferred because accepted evidence proves no overflow, not full responsive intent semantics.
- Container, Stack, Row, Grid, Wrap, Sizing Constraints, Alignment and Distribution, Mask and Clipping, Layering and Z-order, Background and Visual Effects, Repeated Component Composition, and Design Token Emission: valid future candidates, but not selected as the first slice because current evidence does not rank them above text metrics for immediate, bounded, cross-experiment generator improvement.

## Final Score Table

See `openspec/changes/select-first-generator-capability-slice/candidate-scorecard.md` for the weighted scoring table. The top-ranked candidates are:

1. Font Metrics and Fallback — 4.60
2. Text Wrapping — 4.50
3. Asset Crop and Object Fit — 4.20

## High-Impact Unclassified Review

- `UNC-001` region-level mismatch attribution does not block this selection because the follow-up slice is constrained to text/font behavior and must add direct tests.
- `UNC-002` responsive intent does not block this selection because responsive behavior is explicitly deferred.
- `UNC-003` source-backed visual-region dependence does not block this selection because asset behavior must remain unchanged.

## Follow-Up Change Boundary

The next implementation change should target **Font Metrics and Fallback** in `packages/project-generator/**`, with explicit tests and no broad layout-system rewrite. It should not implement Text Wrapping, Responsive Reflow, Layout Stack, or Design Token Emission unless new evidence re-scopes the change.

