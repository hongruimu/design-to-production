# Tasks: implement-responsive-constraints-generator-capability

## 1. Characterize

- [x] 1.1 Review archived probe-batch decision and record the selection boundary: implementation candidate only, no promotion or baseline replacement.
- [x] 1.2 Inspect current `packages/project-generator/**` generation flow and identify where responsive/container facts can be compiled without adding bulk logic to `index.ts`.
- [x] 1.3 Classify expected mismatch ownership against problem-space category 6, Responsive behavior, and record any unsupported facts as `unclassified`.

## 2. Select

- [x] 2.1 Confirm the first slice is `responsive-constraints` only, not Layout Stack, Typography, asset handling, or baseline synchronization.
- [x] 2.2 Define kill/split conditions for missing Design IR facts, unrelated source drift, visual regression, or protected-scope changes.

## 3. Contract

- [x] 3.1 Define the responsive input contract consumed from Design IR, including provenance/confidence/ambiguity handling where data exists.
- [x] 3.2 Define the generator output contract for supported, degraded, unsupported, and `unclassified` responsive cases.
- [x] 3.3 Add or update focused tests/fixtures for deterministic responsive compilation without experiment-specific branching.

## 4. Implementation

- [x] 4.1 Add focused `project-generator` responsive modules instead of adding large logic directly to `index.ts`.
- [x] 4.2 Wire the Responsive Constraints seam into the existing generator entrypoint with legacy fallback behavior for unsupported inputs.
- [x] 4.3 Ensure generated output remains maintainable, runnable, and independent of probe-only scripts or hand-edited generated projects.

## 5. Verification

- [x] 5.1 Run focused project-generator checks covering deterministic responsive compilation and fallback/degraded reporting.
- [x] 5.2 Regenerate the covered experiment output through the normal delivery/generation workflow, not by editing generated project output by hand.
- [x] 5.3 Capture browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- [x] 5.4 Classify generated-source drift as expected capability drift, metadata/dependency drift, semantic unrelated drift, or `unclassified`.
- [x] 5.5 Record Capability Effect Gate results: whether the implementation is safer, neutral, or regressed versus the previous generated output within the covered evidence scope.
- [x] 5.6 Run `openspec validate implement-responsive-constraints-generator-capability --strict`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, and relevant repository checks.

## 6. Architecture Drift Check

- [x] 6.1 Confirm no accepted baselines, promoted specs, or global generator-improvement claims changed in this implementation change.
- [x] 6.2 Update architecture docs only if the implementation reveals a durable Responsive Constraints rule or changes the capability lifecycle.
- [x] 6.3 Confirm final allowed claims are limited to implemented-and-evidence-covered Responsive Constraints behavior.
