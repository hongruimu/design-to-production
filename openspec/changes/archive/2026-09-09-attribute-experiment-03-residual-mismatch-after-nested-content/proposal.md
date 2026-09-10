# Proposal: attribute-experiment-03-residual-mismatch-after-nested-content

## Problem

After `extract-nested-section-content-for-experiment-03`, the project can recover and render some Synkra nested component-property text, but the refreshed Experiment 03 visual matrix still fails all 14 configured page/viewport targets. The latest evidence shows `nestedContent = 35`, yet mismatch values are effectively unchanged from the previous blocked matrix.

Without a governed residual-attribution change, the next implementation could drift into continuing text extraction work just because it was the last slice, or jump into layout/component/asset work without evidence that it is now the highest-impact bottleneck.

## Change Classification

- Risk level: medium.
- Change type: verification / decision governance.
- Minimum loop applicability: Characterize refreshed visual evidence, Select the next safest slice or no-selection outcome, Contract attribution outputs and claim boundaries, Compile planning evidence only, Prove with validation and no business-code changes.

## Affected Foundations

- Layered problem space plus `unclassified`: required; this change must re-classify residual loss across text extraction, component recognition/section structure, section classification, asset/vector rendering, layout composition, responsive behavior, source artifact completeness, and `unclassified` buckets.
- Authoritative Design IR contract: observed only; this change may identify missing Design IR facts for a follow-up but must not change Design IR schema or packages.
- Deterministic generator compilation seam: observed only; this change may recommend a future generator/source-understanding seam but must not implement it.
- Visual evidence and regression acceptance: required; current screenshots/diffs remain hard evidence inputs, and the decision cannot replace Visual Diff Hard Gate for any later output-affecting implementation.

## Decision Context

- Applies to generator capability governance: yes.
- Source decision change: `extract-nested-section-content-for-experiment-03`.
- Decision status: pending attribution and selection.
- Candidate capability: not selected yet.
- Problem-space category: Experiment 03 residual visual mismatch attribution after nested content recovery.
- Open `unclassified` findings: high-impact residuals may remain unclassified until the attribution pass separates component, asset, layout, section, and source-understanding losses.
- Evidence consumed: `.planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md`, `.planning/phases/extract-nested-section-content-for-experiment-03/SUMMARY.md`, refreshed `generation-visual-evidence-report.json`, generated screenshots, target screenshots, visual reports, Design IR page artifacts, generated source manifest, and prior residual attribution.
- Allowed implementation claim: no implementation claim; planning may claim a residual-attribution decision was produced.
- Forbidden implementation claim: packages changed, generated output changed, stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.
- Promotion evidence required: not applicable; this is not a promotion-readiness or baseline-sync change.

## Generator Capability Work Mode

- Mode: promotion-readiness.
- Why this mode: the work evaluates existing evidence to decide the next generator/source-understanding capability direction and must not change output behavior.
- Why other modes are excluded: not implementation-iteration because no business code or generated output changes are allowed; not baseline-sync because accepted baselines must not change; not discovery-probe because it consumes existing governed evidence rather than running isolated candidate probes.
- Allowed actions: inspect refreshed visual evidence, compute/record residual attribution, classify losses, score candidate slices, choose one follow-up outcome, update OpenSpec/GSD planning artifacts.
- Forbidden actions: edit `packages/**`, edit generated business source as an implementation, update accepted baselines, run ad hoc provider refreshes, claim mismatch reduction, promote capabilities, or replace baseline evidence.
- Required evidence gates: cited visual matrix, content coverage, screenshots/diff artifact paths, classification criteria, score/rationale, rejected alternatives, allowed/forbidden claims, OpenSpec/Agent Fabric validation.
- Allowed claims: residual mismatch after nested content recovery was attributed and a follow-up direction was selected or explicitly deferred.
- Forbidden claims: stable mismatch reduction, promotion, accepted baseline replacement, global generator improvement, final Experiment 03 acceptance.
- Output-affecting: no.
- Visual Diff Hard Gate: not-applicable for this planning-only change; fresh visual evidence from the prior output-affecting change is required as input.
- Stop/split conditions: if evidence cannot distinguish candidate categories, output `more-evidence-required`; if a fix would require package edits, split to a later implementation change; if evidence quality is mixed/stale, stop and require evidence refresh.

## Goals

- Attribute residual mismatch after nested-content recovery using the refreshed Experiment 03 visual evidence.
- Decide the next smallest safe project-generator or source-understanding capability slice, or explicitly choose `more-evidence-required` / `split-upstream-downstream`.
- Record high-impact `unclassified` findings and why they do or do not block selection.
- Produce follow-up-ready requirements for a later implementation change if a candidate is selected.
- Preserve strict claim boundaries around mismatch, promotion, and baselines.

## Non-Goals

- Do not edit `packages/**` or generated output.
- Do not implement component recognition, asset/vector rendering, layout composition, section classification, or text extraction changes.
- Do not run provider refresh or require Figma credentials.
- Do not update accepted baselines or accepted screenshots.
- Do not declare stable mismatch reduction, generator promotion, global improvement, or final Experiment 03 acceptance.

## Proposed Change

Create a planning-only residual attribution and selection decision based on the refreshed `extract-nested-section-content-for-experiment-03` evidence. The decision must compare candidate categories, explain why text extraction is or is not still the bottleneck, and select exactly one next safe outcome.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `experiment-03-synkra-design-system-multipage`: adds a post-nested-content residual-attribution decision requirement for Experiment 03.

## Minimum Slice Rationale

This is the smallest safe slice because the previous output-affecting change produced evidence but did not pass Visual Diff Hard Gate. The project needs a decision before another implementation. Broader implementation work is deferred until attribution identifies the next highest-value seam.

Stop/split/re-scope conditions:

- If visual artifact paths are missing or stale, stop and require evidence refresh.
- If no candidate can be selected without new code experiments, select `more-evidence-required`.
- If the top cause spans both source-understanding and generator rendering, select `split-upstream-downstream` and specify the first seam.
- If a selected candidate would require broad compiler rewrite, reject it and pick the smallest observable prerequisite.

## Affected Projects

- OpenSpec planning artifacts under `openspec/changes/attribute-experiment-03-residual-mismatch-after-nested-content/**`.
- GSD phase artifacts under `.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/**` after handoff.
- `.planning/STATE.md` / `.planning/ROADMAP.md` workflow state only.
- No `packages/**` project boundary is selected for implementation in this change.

## Success Criteria

- OpenSpec proposal, design, tasks, and delta spec exist and validate strictly.
- GSD handoff exists for the new phase.
- The change records that work mode is `promotion-readiness` and output-affecting status is `no`.
- Tasks require attribution evidence, candidate scoring, selected outcome, rejected alternatives, allowed/forbidden claims, and no package changes.
- `openspec validate attribute-experiment-03-residual-mismatch-after-nested-content --strict`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check` pass.

## Drift Expectations

- Architecture docs expected to change: none during initialization.
- OpenSpec specs expected to change: `experiment-03-synkra-design-system-multipage` delta spec only.
- Agent registry or required reads expected to change: none.
- Evidence, baseline, or artifact policy expected to change: no accepted baselines or screenshots; later Advance may write planning evidence under GSD phase artifacts.

## Open Questions

- None blocking. The selected next implementation slice is intentionally deferred to the attribution decision produced by this change.
