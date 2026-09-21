# Semantic Code Generation Acceptance Gate

## Issue Analysis

Problem: Visual diff can pass while generated output is mostly raster-backed fallback instead of maintainable DOM/CSS/component code.

Problem Type: Acceptance Gap; Evidence Gap; Architecture Drift; Workflow Gap.

Affected Gate: Visual Diff Hard Gate interpretation; Semantic Coverage Gate; Raster Fallback Budget; Capability Effect Gate; Promotion Gate; Workflow Routing Gate.

Evidence Observed:

- Experiment 03 final configured visual evidence passed 14/14 page × viewport targets.
- Experiment 03 post-pass assessment recorded 103 fallback-backed sections out of 110 measured sections.
- Fallback reliance ratio was 93.64%.

First-Principles Impact: The product goal is design-to-production code generation, not screenshot assembly. A visual pass proves rendered similarity for a configured matrix; it does not prove editable DOM, CSS layout, component structure, token usage, text accessibility, maintainability, or generator generalization.

Root Cause: The previous acceptance model treated Visual Diff Gate as the dominant hard gate and did not require a separate semantic coverage or raster fallback budget before code-generation quality claims.

Adversarial Objections:

- A visual pass is still valuable and should not be discarded.
- Fallback can be useful as degraded scaffold, reference evidence, or temporary visual safety.
- Exact universal budgets are not yet calibrated and should not be invented prematurely.
- A strict semantic gate can slow implementation if it is treated as a broad rewrite requirement.

Decision: Define a composite acceptance model: Visual Diff Gate + Semantic Coverage Gate + Raster Fallback Budget. Visual pass remains necessary for output-affecting work, but semantic code-generation acceptance requires additional semantic/raster evidence. Raster fallback remains allowed only as degraded/scaffold/reference evidence and cannot count as semantic success.

Minimal Fix: Add OpenSpec requirements and architecture documentation that block semantic success, promotion, baseline replacement, stable mismatch reduction, and final broad acceptance from visual diff alone.

Durable Fix: Future implementation changes must emit evidence fields for section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio/budget, and unresolved `unclassified` findings.

Verification Evidence: See `VERIFICATION.md` for OpenSpec validation, Agent Fabric checks, and protected-scope checks.

Allowed Claims:

- Semantic code generation acceptance gate is defined.
- Visual Diff Gate is necessary but insufficient for semantic code-generation acceptance.
- Raster fallback is degraded/scaffold/reference evidence and must be budgeted.
- Future capability selection must account for semantic coverage and raster fallback reduction.

Forbidden Claims:

- Any `packages/**` implementation changed.
- Any generated output changed.
- Any generator capability was promoted.
- Stable mismatch reduction was proven.
- Accepted baselines were replaced.
- Experiment 03 is semantically accepted.
- Visual-region fallback proves real code generation quality.

## Gate Model

### 1. Visual Diff Gate

Purpose: prove rendered browser output is visually safe for the configured target.

Required for: output-affecting generated page changes.

Insufficient for: semantic code-generation acceptance, generator promotion, stable mismatch reduction, accepted baseline replacement, or final broad acceptance.

### 2. Semantic Coverage Gate

Purpose: prove generated output represents design structure as real code.

Required metrics:

- Section semantic coverage: semantic sections / evaluated sections.
- Text DOM coverage: selectable/editable DOM text / expected visible text.
- Component recognition coverage: recognized component-like regions / expected component-like regions.
- Asset-vs-raster classification: design assets and icons separated from rasterized UI regions.
- `unclassified` semantic findings: unresolved regions and why they block or do not block the current claim.

### 3. Raster Fallback Budget

Purpose: keep screenshot-like fallback bounded and explicit.

Rules:

- `visual-region fallback` is degraded evidence.
- Fallback-backed UI regions do not count toward semantic coverage unless real DOM/CSS/component code also represents the same facts.
- If budget is not configured, record `budget-not-established` and block semantic acceptance for fallback-heavy output.
- Full-page raster fallback or section-dominant raster fallback cannot support semantic success.

## Experiment 03 Implication

Experiment 03 currently supports this bounded claim: configured page × viewport visual evidence passed.

Experiment 03 does not support these claims:

- semantic code-generation success;
- stable mismatch reduction;
- generator promotion;
- accepted baseline replacement;
- final broad acceptance;
- global generator improvement.

## Next Candidate Rule

The next implementation candidate remains `classify-experiment-03-semantic-section-components`, but its success criteria must be reframed under the new gate:

- It should target `packages/design-understanding/**` first.
- It should expose explicit Design IR facts before downstream generator compilation.
- It should report expected movement in semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio, and visual mismatch safety.
- It must not claim promotion, stable mismatch reduction, baseline replacement, or final acceptance by itself.
