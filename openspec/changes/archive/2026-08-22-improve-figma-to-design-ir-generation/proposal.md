## Why

The executable Figma baseline workflow can now measure visual mismatch, but the generated Experiment 01 page is still a simplified placeholder-style implementation. The latest workflow evidence shows a mismatch ratio around `0.456` because Design IR contains only a small subset of the Figma page and the generator still emits placeholder assets.

## What Changes

- Add a generation-quality capability that turns Figma node-tree evidence into richer, multi-section Design IR.
- Strengthen Figma source requirements so API-backed node-tree artifacts include enough structure for design understanding when credentials are available.
- Strengthen Experiment 01 quality semantics from “workflow produces evidence” to “workflow produces a structurally aligned, asset-backed generated page”.
- Extend Design IR expectations to preserve major landing page sections, visible text, layout hints, token candidates, asset references, and ambiguity notes.
- Extend project generation expectations to render multiple sections and copy or reference Figma-derived assets instead of relying on `/placeholder.svg`.
- Keep pixel-perfect output, full-page screenshot substitution, visual repair, and local browser-runner productization out of this change.

## Capabilities

### New Capabilities

- `figma-to-design-ir-generation-quality`: Defines the first generation-quality milestone for converting Figma structure into multi-section Design IR and asset-backed generated pages with measurable visual improvement.

### Modified Capabilities

- `figma-api-source-baseline`: Requires API-backed Figma node-tree artifacts to preserve enough source structure for downstream Design IR generation when credentials are available.
- `experiment-01-cruip-simple-light`: Strengthens Experiment 01 output quality expectations so the generated page includes the major Cruip Simple Light sections and no longer depends on broken placeholder assets.

## Impact

- Affected packages: `packages/source-adapters`, `packages/design-understanding`, `packages/project-generator`, and `packages/delivery-runner`.
- Verification package behavior remains evidence-oriented and should not loosen visual thresholds to hide generation gaps.
- Workflow reliability issues such as Playwright installation, dynamic port selection, and dev-server lifecycle may be recorded as follow-up work unless they block screenshot generation entirely.
- Source requirement: API-backed Figma evidence is preferred; manual fallback remains supported but must be marked as lower-confidence generation input.
- Output quality target: reduce Experiment 01 mismatch ratio materially from the observed `0.456`, with a first milestone target below `0.25` unless remaining mismatch is explicitly attributed to deferred complex visual regions.
