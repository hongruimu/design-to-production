## 1. Source Adapter Completeness

- [x] 1.1 In `packages/source-adapters`, add representative Figma API node-tree fixtures containing children, text nodes, fills, bounds, effects, corner radius, constraints, image references, and component metadata; verify fixture coverage with `cd packages/source-adapters && npm test`.
- [x] 1.2 Add failing tests proving API-backed Figma ingestion preserves generation-relevant node-tree fields instead of reducing them to example-only fixture data; verify red state with `cd packages/source-adapters && npm test`.
- [x] 1.3 Implement source preservation updates without changing metadata secret-safety or manual fallback behavior; verify with `cd packages/source-adapters && npm test`.
- [x] 1.4 Add and satisfy tests proving manual fallback remains explicitly marked as lower-confidence evidence for generation-quality runs; verify with `cd packages/source-adapters && npm test`.

## 2. Multi-Section Design IR

- [x] 2.1 In `packages/design-understanding`, add failing tests that convert a Cruip-like Figma node-tree fixture into Design IR sections for header, hero, product preview, integration graphic area, dark feature section, testimonial, CTA, and footer; verify red state with `cd packages/design-understanding && npm test`.
- [x] 2.2 Extend Design IR section, token, asset-reference, and ambiguity contracts while preserving existing Design IR v0 compatibility; verify with `cd packages/design-understanding && npm test`.
- [x] 2.3 Implement Figma node-tree to multi-section Design IR extraction for visible text, button labels, layout intent, token candidates, and complex visual asset references; verify with `cd packages/design-understanding && npm test`.
- [x] 2.4 Add tests proving unsupported or ambiguous Figma regions are preserved as ambiguity or follow-up notes instead of being silently dropped; verify with `cd packages/design-understanding && npm test`.

## 3. Asset-Backed Project Generation

- [x] 3.1 In `packages/project-generator`, add failing tests proving multi-section Design IR generates header, hero, product preview, dark feature, testimonial, CTA, and footer page structure; verify red state with `cd packages/project-generator && npm test`.
- [x] 3.2 Add failing tests proving Figma-derived asset references are copied or referenced in generated output and `/placeholder.svg` is not emitted for those assets; verify red state with `cd packages/project-generator && npm test`.
- [x] 3.3 Implement asset-backed multi-section Next.js generation while keeping the simple Design IR path compatible; verify with `cd packages/project-generator && npm test`.
- [x] 3.4 Add tests proving the generator does not replace the whole page with a single full-page screenshot asset; verify with `cd packages/project-generator && npm test`.

## 4. Workflow Quality Evidence

- [x] 4.1 In `packages/delivery-runner`, add failing tests proving workflow reports include generation-quality evidence such as source mode, Design IR section count, generated section count, asset count, broken asset request count when available, mismatch ratio, known differences, and review gate state; verify red state with `cd packages/delivery-runner && npm test`.
- [x] 4.2 Implement delivery report wiring for generation-quality evidence without loosening visual diff thresholds or bypassing review gates; verify with `cd packages/delivery-runner && npm test`.
- [x] 4.3 Run the existing Experiment 01 workflow entrypoint with generation-quality artifacts and verify source evidence, Design IR, generated app, verification report, deploy dry-run manifest, and delivery report are refreshed.
- [x] 4.4 Verify the Experiment 01 mismatch ratio is materially reduced from the observed `0.456` baseline, targeting below `0.25` or recording explicit known differences if deferred complex regions dominate the remaining mismatch.

## 5. Cross-Project Validation

- [x] 5.1 Run affected package tests in order and verify all pass: `cd packages/source-adapters && npm test`, `cd ../design-understanding && npm test`, `cd ../project-generator && npm test`, `cd ../delivery-runner && npm test`.
- [x] 5.2 Validate this OpenSpec change with `openspec validate improve-figma-to-design-ir-generation --strict`.
- [x] 5.3 Run Agent Fabric verification with `./node_modules/.bin/agent-fabric verify --target .` and record any drift or capability failures before requesting review.
