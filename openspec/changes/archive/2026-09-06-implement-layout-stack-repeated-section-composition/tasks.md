# Tasks: implement-layout-stack-repeated-section-composition

## 1. Characterize

- [x] 1.1 Review archived selection decision and record the boundary: implementation candidate only, no promotion, no stable mismatch reduction, no accepted baseline replacement.
- [x] 1.2 Inspect current `packages/project-generator/**` generation flow and identify where Layout Stack can be compiled without adding bulk logic directly to `index.ts`.
- [x] 1.3 Classify expected mismatch ownership against layout/repeated-section problem-space categories and record unsupported facts as `unclassified`.
- [x] 1.4 Inventory required evidence inputs and target regions: Pricing, Features, Testimonials, Social proof, FAQ, Header, Hero, and Footer.

## 2. Select

- [x] 2.1 Confirm the first slice is repeated/card/grid-like section composition only, not a broad layout compiler rewrite.
- [x] 2.2 Define the Layout Stack input predicate from Design IR facts and legacy fallback conditions.
- [x] 2.3 Define kill/split conditions for missing Design IR facts, high-impact `unclassified` ownership, visual regression, source drift, or experiment-specific branching pressure.

## 3. Contract

- [x] 3.1 Define the Layout Stack report contract: applied sections, unsupported sections, degraded findings, fallback reasons, and evidence references.
- [x] 3.2 Define the generated output contract for supported, degraded, unsupported, and `unclassified` Layout Stack cases.
- [x] 3.3 Add or update focused tests/fixtures for deterministic repeated section compilation without experiment-specific branching.

## 4. Implementation

- [x] 4.1 Add focused `project-generator` Layout Stack module(s), for example `layout-stack.ts` and optional `layout-stack-css.ts`, instead of adding large logic directly to `index.ts`.
- [x] 4.2 Wire the Layout Stack seam into the existing generator entrypoint with legacy fallback behavior for unsupported inputs.
- [x] 4.3 Ensure generated output remains maintainable, runnable, and independent of probe-only scripts or hand-edited generated projects.
- [x] 4.4 Ensure `runProjectGenerationStage` or its report surface exposes Layout Stack findings needed by delivery/evidence checks.

## 5. Verification

- [x] 5.1 Run focused project-generator tests covering deterministic Layout Stack compilation and fallback/degraded reporting.
- [x] 5.2 Regenerate the covered experiment output through the normal delivery/generation workflow, not by editing generated project output by hand.
- [x] 5.3 Capture browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- [x] 5.4 Produce per-region delta for Pricing, Features, Testimonials, Social proof, FAQ, Header, Hero, and Footer.
- [x] 5.5 Classify generated-source drift as expected capability drift, metadata/dependency drift, semantic unrelated drift, or `unclassified`.
- [x] 5.6 Record Capability Effect Gate results: safer, neutral, regressed, or inconclusive versus the previous generated output within the covered evidence scope.
- [x] 5.7 Run `openspec validate implement-layout-stack-repeated-section-composition --strict`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, `git diff --check`, and relevant repository checks.

## 6. Architecture Drift Check

- [x] 6.1 Confirm no broad layout compiler rewrite, experiment-specific branching, accepted baseline mutation, promoted spec claim, or global generator-improvement claim was introduced.
- [x] 6.2 Update architecture docs only if the implementation reveals a durable Layout Stack rule or changes the capability lifecycle.
- [x] 6.3 Confirm final allowed claims are limited to implemented-and-evidence-covered Layout Stack behavior.
