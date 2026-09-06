# Design: implement-layout-stack-repeated-section-composition

## Overview

This change implements a minimal Layout Stack / Repeated Section Composition generator seam. It must use existing Design IR facts to compile supported repeated/card/grid-like sections, while preserving the current generator fallback for unsupported or ambiguous sections.

The implementation must be modular: add focused files under `packages/project-generator/src/` and keep `index.ts` limited to orchestration and wiring.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: region attribution selected Layout Stack / Repeated Section Composition from repeated/card/grid-like residuals in Pricing, Features, and Testimonials.
- Problem boundary: project-generator output can change only through a bounded seam.
- Known unknowns or `unclassified` items: Social proof and FAQ remain high-residual guardrail regions and cannot be claimed fixed by this change unless fresh per-region evidence proves it.

### 2. Select

- Selected smallest safe slice: repeated/card/grid-like section composition.
- Alternatives rejected: broad layout compiler rewrite, direct Typography follow-up, direct Responsive Constraints follow-up, source/Design IR gap first, and asset/token-only work.
- Selection evidence: `.planning/phases/select-next-generator-capability-from-region-attribution/CAPABILITY_SELECTION_DECISION.md`.

### 3. Contract

- Input contract: explicit Design IR section kind, layout intent, child/card repetition, source bounds, spacing, alignment, confidence/provenance when present, and ambiguity lists.
- Output contract: deterministic section/card wrapper structure and CSS/classes for supported repeated sections.
- Degraded behavior: unsupported, ambiguous, or missing facts fall back to existing generator behavior and record findings.
- Compatibility: existing generated output remains available through legacy fallback outside the predicate.

### 4. Compile

- Add a focused Layout Stack module, for example `packages/project-generator/src/layout-stack.ts`.
- Add focused rendering helpers if needed, for example `packages/project-generator/src/layout-stack-css.ts`.
- Wire the seam into `packages/project-generator/src/index.ts` with minimal orchestration only.
- Add or update project-generator tests for supported repeated sections and fallback cases.

### 5. Prove

- Run focused `project-generator` tests.
- Regenerate the covered experiment output through the normal workflow.
- Capture browser render evidence, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, generated artifacts, and source drift classification.
- Produce per-region delta evidence for Pricing, Features, Testimonials, Social proof, FAQ, Header, Hero, and Footer.
- Stop at `effect-evidence-required` if any visual evidence is missing or failing.

## Implementation Seam

The seam should expose a deterministic compile report similar to existing capability reports:

- capability id: `Layout Stack / Repeated Section Composition`
- applied sections
- unsupported sections
- degraded/unclassified findings
- fallback reasons
- source evidence references where available

The generated page should use the seam only for sections that satisfy the predicate. Unsupported sections must not be coerced into the new layout path.

## Predicate Sketch

A section can enter the first Layout Stack seam only when all are true:

- section has source bounds and page-coordinate alignment can be reasoned about;
- section kind or layout intent indicates repeated composition such as pricing, feature grid, testimonial/cards, or equivalent card groups;
- repeated child/card candidates can be derived from bounded text/button/asset groupings without using experiment-specific ids;
- section ambiguity list does not contain unresolved layout blockers;
- generated fallback can remain available if the predicate fails.

## Visual Diff Hard Gate

- Required: yes.
- Reason: generator output can change.
- Minimum required evidence: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, result, generated-source drift classification, and artifact paths.
- Per-region evidence: Pricing, Features, Testimonials, Social proof, FAQ, Header, Hero, and Footer must be reported as improved, neutral, regressed, or unclassified.
- Blocking rule: skipped/deferred visual diff evidence blocks handoff completion and archive readiness.

## Claim Boundaries

- Allowed after sufficient proof: Layout Stack / Repeated Section Composition is implemented for the covered evidence scope.
- Forbidden: promotion, stable mismatch reduction, accepted baseline replacement, global generator improvement, or claims that all layout stack problems are solved.

## Architecture Drift Control

- Confirm no broad layout compiler rewrite occurred.
- Confirm no experiment-specific branching was introduced.
- Confirm Design IR remains authoritative and hidden inference is not introduced.
- Confirm future promotion remains separate and requires holdout/regression evidence.
