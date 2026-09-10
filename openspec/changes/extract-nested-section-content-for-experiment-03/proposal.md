# Proposal: extract-nested-section-content-for-experiment-03

## Problem

Experiment 03 has real multi-page build, browser screenshot, and visual diff evidence, but the generated Synkra output remains far from the provider-backed Figma targets. The residual attribution from `experiment-03-multipage-generation-visual-evidence` shows the dominant failure is not runtime, screenshot sizing, or route generation. The Design IR covers all configured pages/viewports, but each page artifact preserves very little visible nested content, often only `text.total = 1` and `assets.referenced = 0`, while many component/instance-backed sections become sparse shells or layout notes.

A generator cannot reconstruct text, button labels, card content, or repeated component children that never enter the Design IR. The next safe slice must therefore improve nested source understanding first, then render the recovered content through a bounded generator fallback.

## Change Classification

- Risk level: high
- Change type: mixed implementation + verification
- Minimum loop applicability:
  - Characterize: use Experiment 03 residual attribution and current Design IR/generated output as baseline evidence.
  - Select: choose the smallest content-preservation slice before broad layout, asset, or Design System compiler work.
  - Contract: define section-local nested content fields and generator fallback behavior.
  - Compile: update `design-understanding` extraction and bounded `project-generator` rendering without broad compiler rewrite.
  - Prove: regenerate Experiment 03 Design IR/output and record full visual matrix delta against the current blocked evidence.

## Affected Foundations

- Layered problem space plus `unclassified`: moves part of the residual from `unclassified`/coarse section shell into explicit nested text/button-like content; unresolved component/asset/layout gaps remain classified or `unclassified`.
- Authoritative Design IR contract: extends Design IR consumption to preserve section-local nested visible content with source bounds and provenance.
- Deterministic generator compilation seam: renders recovered nested content deterministically from Design IR while preserving legacy fallback behavior.
- Visual evidence and regression acceptance: requires fresh Experiment 03 page/viewport visual diff evidence; visual delta may be reported, but stable mismatch reduction and promotion remain forbidden.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `experiment-03-multipage-generation-visual-evidence`
- Decision status: selected
- Candidate capability: `nested-section-content-extraction-and-rendering`
- Problem-space category: content semantics + component structure before layout composition
- Open `unclassified` findings: asset rendering, full component recognition, detailed layout composition, and Design System token/component generalization remain unresolved unless explicitly proven.
- Evidence consumed: `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md`, `VERIFICATION.md`, Experiment 03 Design IR artifacts, generated screenshots, and visual diff matrix.
- Allowed implementation claim: section-local nested content extraction/rendering was implemented and evaluated for Experiment 03.
- Forbidden implementation claim: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or Experiment 03 final acceptance.
- Promotion evidence required: future promotion-readiness change with cross-experiment/holdout evidence, source drift classification, and passing visual gates.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: the change implements a bounded output-affecting source-understanding/generator seam selected by residual attribution.
- Why other modes are excluded: it is not promotion-readiness because it edits behavior; it is not baseline-sync because accepted baselines must not change; it is not discovery-probe because the candidate was already selected from recorded evidence.
- Allowed actions:
  - Update `packages/design-understanding/**` to preserve nested visible text/button-like children with provenance and source-local bounds.
  - Update `packages/project-generator/**` using focused module files where possible to render recovered nested content through deterministic fallback paths.
  - Update Experiment 03 workflow/reporting only as needed to measure content coverage and visual delta.
  - Add focused tests or evidence reports for extraction and rendering behavior.
- Forbidden actions:
  - Do not update accepted baselines.
  - Do not hand-edit generated business code as the success path.
  - Do not rewrite the whole layout compiler or Design System compiler.
  - Do not claim promotion, stable mismatch reduction, global generator improvement, or Experiment 03 final acceptance.
- Required evidence gates:
  - Existing Experiment 01/02 compatibility checks or explicit scoped skip reason.
  - Experiment 03 Design IR content-count delta against current baseline.
  - Experiment 03 generated output build/browser evidence.
  - Experiment 03 full 14-target visual diff matrix and delta against current blocked evidence.
  - Generated-source drift classification.
- Allowed claims: bounded nested content extraction/rendering behavior exists and has measured Experiment 03 evidence.
- Forbidden claims: promotion, accepted baseline replacement, stable mismatch reduction, global generator improvement, final Experiment 03 acceptance.
- Output-affecting: yes
- Visual Diff Hard Gate: required
- Stop/split conditions:
  - Stop if implementation requires broad layout compiler rewrite.
  - Stop if asset extraction/rendering becomes the dominant required change.
  - Stop if Design IR schema changes break Experiment 01/02 without migration or fallback.
  - Stop if visual evidence cannot be generated for all configured Experiment 03 targets.

## Goals

- Preserve significantly more visible nested text/button-like content from Experiment 03 Figma sections in Design IR.
- Render recovered nested content deterministically in generated Synkra pages without hand-editing generated output.
- Produce fresh Experiment 03 visual evidence and explicit delta against the current blocked evidence.
- Keep unresolved asset, full component, and layout gaps classified instead of hidden.

## Non-Goals

- Full Design System extraction or component compiler.
- Broad layout compiler rewrite.
- Pixel-perfect Synkra completion.
- Accepted baseline replacement.
- Generator capability promotion.
- Stable mismatch-reduction or global generator-improvement claims.

## Proposed Change

Add a bounded nested-content preservation seam:

1. During Figma-to-Design IR conversion, recursively inspect section/component/instance descendants for visible text and button-like nodes.
2. Attach recovered child content to section-local Design IR structures with source node id, text value, role hint, typography/style hints when available, and bounds relative to the containing section.
3. Update project generation to render these section-local children when the existing typed section renderer has no richer structured content.
4. Preserve deterministic output, existing fallbacks, and compatibility with previous experiments.
5. Extend Experiment 03 evidence to record content extraction counts and visual delta against the current blocked report.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `figma-to-design-ir-generation-quality`: preserve nested visible content in Design IR and render it through bounded generator fallback.
- `experiment-03-synkra-design-system-multipage`: use Experiment 03 residual attribution as the validation surface for nested content extraction/rendering.

## Minimum Slice Rationale

The current residual evidence shows generated output is sparse because visible content is missing before generation. Fixing layout first would tune empty shells. Implementing full components or assets first is broader and less deterministic. Nested text/button-like extraction is the smallest slice that makes more of the design observable to the generator and creates a measurable visual delta.

Broader work is deferred until this slice proves whether content recovery materially changes Experiment 03 mismatch distribution.

## Affected Projects

- `packages/design-understanding/**`: add nested child-content extraction in focused modules where possible.
- `packages/project-generator/**`: render recovered section-local children through a bounded fallback; split new helpers into modules instead of expanding `index.ts` when TypeScript changes are needed.
- `run-experiment-03-workflow.mjs`: may be updated only to record content coverage/delta evidence.
- `.planning/phases/extract-nested-section-content-for-experiment-03/**`: records GSD plan, verification, and summary.
- `openspec/changes/extract-nested-section-content-for-experiment-03/**`: owns durable requirements.

## Success Criteria

- Experiment 03 Design IR artifacts show increased nested visible content coverage relative to the current baseline where every page has `text.total = 1` and `assets.referenced = 0`.
- Generated Synkra pages render recovered text/button-like content from Design IR without manual page edits.
- Fresh full 14-target Experiment 03 visual matrix exists with target screenshots, generated screenshots, visual diff artifacts, thresholds, viewports, commands, timestamps, and results.
- Visual delta against the current blocked evidence is recorded; if the hard gate still fails, the change stops at `effect-evidence-required` with next residual attribution.
- Accepted baselines remain unchanged.
- OpenSpec validation, Agent Fabric doctor/generate checks, and relevant tests pass.

## Drift Expectations

- Architecture docs expected to change: only if a durable Design IR nested-content contract or generator fallback contract is established.
- OpenSpec specs expected to change: `figma-to-design-ir-generation-quality` and `experiment-03-synkra-design-system-multipage` delta specs.
- Agent required reads expected to change: not expected.
- Evidence or baseline expected to change: new generated evidence under ignored Experiment 03 artifacts; accepted baselines must not change.

## Open Questions

- None blocking. Implementation must preserve `unclassified` records for assets/components/layout gaps not solved by nested text/button-like extraction.
