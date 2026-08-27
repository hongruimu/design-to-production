## Why

The current Experiment 01 workflow now runs end-to-end with Figma API source evidence, but the latest visual evidence still reports `needs-review` with a mismatch ratio around `0.5154`. The gap is not workflow execution; it is missing source coverage, shallow Design IR extraction, and insufficient use of provider-exported assets for complex Figma regions.

## What Changes

- Strengthen Figma API source ingestion so selected complex nodes can be exported as real provider-backed image assets with traceable metadata.
- Strengthen Design IR generation so it recursively expands generic Figma containers, records section/text/asset coverage diagnostics, and preserves unresolved ambiguity instead of silently omitting nested regions.
- Strengthen asset-aware generation so exported Figma assets can be rendered inside semantic sections without falling back to `/placeholder.svg` or replacing the page with a single full-page screenshot.
- Strengthen delivery evidence so reports explain section coverage, text coverage, asset coverage, known differences, mismatch ratio, and review gate status together.
- Keep this change focused on generation quality and evidence. It does not write business code during proposal, does not target pixel-perfect output, and does not introduce a hosted design platform.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `figma-api-source-baseline`: Adds provider-backed node asset export requirements, asset metadata requirements, and explicit fallback behavior for failed or unavailable exports.
- `figma-to-design-ir-generation-quality`: Adds recursive Figma section extraction, coverage diagnostics, asset-aware Design IR linkage, hybrid rendering expectations, and the updated first milestone target from the latest `0.5154` mismatch evidence.
- `experiment-01-cruip-simple-light`: Adds Experiment 01 acceptance evidence for the full workflow after section and asset coverage improvements, including coverage metrics and explicit known differences when the visual target is not reached.

## Impact

- Affected Agent Fabric project boundaries: `source-adapters`, `design-understanding`, `project-generator`, and `delivery-runner` in separate scoped implementation slices.
- Verification remains evidence-oriented: build, browser screenshot, visual diff, coverage metrics, and delivery report evidence stay separate.
- Generated output remains maintainable HTML/CSS plus source-backed assets; a single full-page screenshot is explicitly out of scope.
- Baseline evidence from `docs/requirements/figma-api-section-and-asset-coverage.md` anchors this change: current source mode is `figma-api`, Design IR has only `4` sections, generated output has `11` asset references and `0` broken `/placeholder.svg`, and mismatch is about `0.5154`.
