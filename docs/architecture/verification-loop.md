# Verification Loop Architecture

Project ID: `verification-loop`

Purpose: Run browser checks, Playwright screenshots, visual comparison, and verification reports for generated websites

Stack: `typescript-package-playwright`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/verification-loop`.

## Boundaries

- Write scope: `packages/verification-loop/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Responsibility Model

`verification-loop` turns generated project output into browser evidence, visual comparison evidence, and capability attribution evidence.

It must keep the following concerns separate:

- Build success.
- Browser startup and page rendering.
- Screenshot capture.
- Visual comparison against a source-backed baseline.
- Responsive behavior evidence.
- Mismatch attribution to the earliest responsible stage.
- Regression, holdout, and hard-guard decisions.

It should not decide how to fix a mismatch. It should produce evidence that lets source adapters, design understanding, Design IR, project generation, runtime, or comparison calibration own the next change.

## Evidence Layers

Visual fidelity evidence should be captured at multiple layers because a whole-page mismatch ratio alone cannot guide generator capability evolution.

Required evidence layers are:

1. **Runtime evidence**: install, build, run, browser engine, viewport, device scale, preview URL, and runtime fingerprint.
2. **Screenshot evidence**: generated screenshot path, dimensions, capture status, and browser context.
3. **Full-page visual diff**: baseline path, screenshot path, diff path, mismatch pixels, mismatch ratio, threshold, and comparison settings.
4. **Region evidence**: named or bounded visual regions when available, with localized mismatch data and source references.
5. **Capability attribution evidence**: stage, category, candidate capability, confidence, evidence paths, and reason.
6. **Responsive evidence**: each viewport's screenshot, dimensions, overflow status, and available visual baseline or explanation for absence.
7. **Hard-guard evidence**: no full-page screenshot substitution, no hand-edited generated business code, source traceability, and threshold governance.

## Attribution Contract

Every mismatch or verification failure should be classified using the same attribution vocabulary as `project-generator` architecture:

- `stage`: `source-adapters`, `design-understanding`, `design-ir`, `project-generator`, `framework-adapter`, `agent-environment`, `verification-loop`, or `unknown`.
- `category`: one of the thirteen generator problem-space categories when the owner is generator-related.
- `candidateCapability`: the smallest plausible capability slice, when known.
- `confidence`: the confidence level and rationale.
- `evidence`: reports, screenshots, diff regions, generated files, IR excerpts, source artifacts, or runtime fingerprints.
- `reason`: why this attribution is preferred over plausible alternatives.

`unclassified` is valid when evidence cannot support a specific category or capability. High-impact `unclassified` findings must block capability promotion and first-slice selection until they are resolved, explicitly scoped out, or used to update the taxonomy.

## Regression And Holdout Rules

Known experiments, capability fixtures, composition cases, and holdout designs serve different purposes and must not be collapsed into one acceptance score.

- **Capability fixtures** prove isolated capability semantics and deterministic output.
- **Composition cases** prove capabilities work together without depending on a full real page.
- **Known experiments** protect accepted behavior for Experiment 01, Experiment 02, and later regression benchmarks.
- **Holdout designs** test generalization outside the derivation examples.

A holdout becomes contaminated when its failure directly guides implementation tuning. Contaminated holdouts must be demoted to regression benchmarks and replaced before claiming generalization.

## Threshold Governance

- Thresholds, mismatch budgets, viewport matrices, and hard guards must be declared before running the acceptance evaluation for a capability change.
- Thresholds must not be relaxed after seeing the result.
- Renderer-noise calibration must be recorded separately from product-level mismatch improvement.
- A lower mismatch ratio is not sufficient if generated output violates responsiveness, semantics, maintainability, source traceability, or hard guards.
- Acceptance claims must name the exact evidence suite that ran; they must not imply universal low mismatch.

## Promotion Decisions

Verification evidence should support one of these decisions for a generator capability slice:

- `promote`: visual and structural targets pass, regressions remain within budget, hard guards hold, and holdout evidence supports generalization.
- `revise`: evidence identifies a bounded failure that can be addressed without expanding scope or violating architecture rules.
- `kill`: the slice only improves known experiments, requires page-specific logic, violates hard guards, exceeds complexity budget, or cannot prove measurable value.

The decision should cite evidence paths and preserve enough detail for a future agent to reproduce or challenge the result.

## Change Notes

- Required read path: `docs/architecture/verification-loop.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
