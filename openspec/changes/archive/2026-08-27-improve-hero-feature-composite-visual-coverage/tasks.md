## 1. Composite Region Ownership

- [x] 1.1 Add failing `packages/design-understanding` coverage proving an exported composite node that visually overlaps a hero or feature section links to that strongest owning section instead of remaining unlinked, then verify the targeted test fails with `cd packages/design-understanding && npm test -- --test-name-pattern "links overlapping composite"`.
- [x] 1.2 Implement overlap-aware provider export ownership in Design IR without changing direct parent/child linking behavior, then verify with `cd packages/design-understanding && npm test`.
- [x] 1.3 Add coverage proving unresolved low-confidence exports still record ambiguity evidence instead of being forced into a section, then verify with `cd packages/design-understanding && npm test`.

## 2. Composite Covered-Content Hygiene

- [x] 2.1 Add failing `packages/design-understanding` or `packages/project-generator` coverage proving nested decorative text/icons covered by a visual-region export are not duplicated as visible semantic content, then verify the targeted test fails.
- [x] 2.2 Implement covered-content suppression for visual-region exports while preserving primary section headings, body copy, and calls to action outside export bounds, then verify affected package tests pass.
- [x] 2.3 Add regression coverage proving full-page and full-section screenshot substitution remain rejected, then verify with `cd packages/project-generator && npm test`.

## 3. Experiment 01 Evidence

- [x] 3.1 Rerun affected package tests in dependency order and verify all pass: `cd packages/design-understanding && npm test`, `cd ../project-generator && npm test`, and `node --experimental-strip-types --check ../../run-experiment-01-workflow.mjs` from the relevant package root or repo root.
- [x] 3.2 Validate OpenSpec and Agent Fabric with `openspec validate improve-hero-feature-composite-visual-coverage --strict` and `./node_modules/.bin/agent-fabric verify --target .`.
- [x] 3.3 Run the Experiment 01 workflow with reuse-source artifacts for fast local evidence and record the mismatch ratio against the latest real-token `0.0130` baseline.
- [x] 3.4 Ask for or record a real-token Experiment 01 workflow rerun, then verify source mode is `figma-api`, provider export failures are zero or explicitly explained, and mismatch is below `0.0130` or remaining gaps are tied to concrete hero/feature/footer/orbit regions.

## 4. Source Text Line-Break Fidelity

- [x] 4.1 Add failing `packages/project-generator` coverage proving explicit Figma text newlines render as visible semantic line breaks instead of collapsed browser whitespace.
- [x] 4.2 Implement semantic text line-break rendering without changing Design IR source text or converting primary text into screenshots.
- [x] 4.3 Add coverage and implementation for single-line button labels and source-bounds header/footer content positioning.
- [x] 4.4 Run package and workflow evidence to compare mismatch against the real-token `0.01296` baseline.

## 5. Footer Chrome Export Coverage

- [x] 5.1 Add targeted footer logo and social icon node exports to the Experiment 01 workflow for the next real-token run.

## 6. Source Text Alignment Fidelity

- [x] 6.1 Add failing `packages/design-understanding` coverage proving Figma `textAlignHorizontal` is preserved in Design IR text typography.
- [x] 6.2 Add failing `packages/project-generator` coverage proving source-positioned semantic text emits captured `textAlign` and centered text applies fallback-font optical alignment compensation.
- [x] 6.3 Disable fallback button padding for source-positioned buttons so Figma frame dimensions own the control box and label centering.
- [x] 6.4 Run targeted package tests and reuse-source Experiment 01 workflow evidence, lowering mismatch to `0.009320658829292188` with `sourceMode` reuse and no visual blockers.

## 7. Source Font Asset Fidelity

- [x] 7.1 Pull OFL-licensed Inter and Inter Tight `.woff2` source assets into `examples/experiment-01-cruip-simple-light/source/fonts/` with a manifest and license evidence.
- [x] 7.2 Add failing `packages/project-generator` coverage proving declared source font assets are copied to generated `public/fonts` and emitted as `@font-face` rules.
- [x] 7.3 Add workflow support for passing source font assets into generated Design IR without embedding fonts in business code.
- [x] 7.4 Enable only the verified positive-impact `Inter Tight` 700 asset in Experiment 01 workflow and record reuse-source mismatch improvement to `0.00924021008517702`.

## 8. Source Canvas Centering Fidelity

- [x] 8.1 Add failing `packages/project-generator` coverage proving source-coordinate pages use the Figma page width as their natural canvas width and center with automatic horizontal margins.
- [x] 8.2 Implement source canvas centering in the generator without changing section, text, button, or asset source coordinates.
- [x] 8.3 Regenerate the Experiment 01 local preview so wide Chrome windows show the 1440px source canvas centered instead of left-aligned.
