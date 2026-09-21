# Design: retire-exp03-announcement-cookie-banner-raster-fallback

## Summary

Implement a narrow project-generator fallback-retirement seam for announcement/cookie/banner-like sections that already satisfy the Text/Action Semantics predicate. The seam may remove the `visual-region-fallback` raster UI region only when source-backed semantic facts and simple visual style/bounds facts are sufficient to render a safe real DOM/CSS section. All unsupported cases keep legacy fallback and explicit degraded evidence.

## Requirements Trace

- Roadmap candidate: `docs/architecture/project-generator-system-roadmap.md` names `retire-exp03-announcement-cookie-banner-raster-fallback` as the next safe candidate.
- Upstream decision: `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md` selects controlled fallback retirement.
- Prior implementation evidence: `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md` proves Text/Action DOM/CSS overlays for 28 sections while fallback reliance remains `103/110`.
- Main contract: `openspec/specs/project-generator-text-action-semantics/spec.md` defines the existing Text/Action Semantics seam and evidence gates.

## Work Mode Contract

- Mode: `implementation-iteration`.
- Output-affecting: yes.
- Visual Diff Hard Gate: required.
- Protected scopes: do not edit `packages/design-understanding/**`, provider artifacts, accepted baselines/screenshots/source, generated app business code by hand, or visual thresholds.
- Allowed scope: `packages/project-generator/**`, plus OpenSpec/GSD evidence and roadmap updates.

## Characterize

Before implementation, inspect:

- Current Text/Action Semantics generator code and reports.
- Current `visual-region-fallback` generator path.
- Experiment 03 Design IR section facts for announcement/cookie/banner-like sections.
- Existing generated source manifest fields and visual evidence report.

Record the starting metrics from archived evidence:

- Selected Text/Action sections: `28`.
- Text facts emitted: `28`.
- Action facts emitted: `14`.
- Visual targets passing: `14/14`.
- Max mismatch: `0.007827812643958012` under threshold `0.01`.
- Remaining fallback reliance: `103/110`.

## Select

The first-slice retirement predicate should require all of:

- Section matches existing announcement/cookie/banner-like Text/Action Semantics predicate.
- Text hierarchy or action facts are source-backed and already compile to real DOM/CSS.
- Source bounds or safe placement metadata exists for supported facts.
- Section visual style can be represented by simple supported DOM/CSS primitives without reconstructing unresolved internal components.
- Ambiguity and confidence records do not mark the section unsafe.

Rejected within this change:

- Broad layout compiler rewrite.
- Internal component semantics reconstruction.
- Asset/vector rendering work.
- Source-understanding changes.
- Baseline update or promotion decision.
- Visual-only screenshot substitution or threshold relaxation.

## Contract

### Input Contract

Use only Design IR facts and generator-internal derived facts already available to `project-generator`:

- section role/type/category;
- semantic text hierarchy;
- action labels/button-like facts;
- source bounds or safe placement metadata;
- provenance, confidence, ambiguity;
- existing visual-region fallback metadata;
- existing section visual style facts when present.

Do not key on experiment id, file key, node id, page name, route name, screenshot-only observations, or benchmark identity.

### Output Contract

For a retired supported section, generated output should:

- emit real DOM text/action elements;
- render supported section-level visual styling in CSS;
- omit the `visual-region-fallback` raster UI region for that section;
- record a report entry with section id, predicate inputs, retired fallback status, emitted facts, fallback ratio contribution, and unresolved facts.

For unsupported sections, generated output should:

- preserve the current fallback behavior;
- record a degraded/unsupported/unclassified reason;
- avoid invented DOM/component semantics.

### Report Contract

Generation evidence should distinguish:

- `retired`: fallback removed for supported source-backed section;
- `preserved`: fallback intentionally retained;
- `unsupported`: insufficient facts or out of predicate;
- `unsafe`: ambiguity/confidence/visual risk blocks retirement;
- `unclassified`: missing category requiring issue-analysis routing.

## Compile Plan

Expected modular implementation shape:

- Add a small fallback-retirement module under `packages/project-generator/src/**` instead of expanding `index.ts` with broad logic.
- Reuse or compose existing `text-action-semantics.ts` and `visual-region-fallback.ts` behavior.
- Add minimal wiring through the existing generator entrypoint.
- Add targeted tests in `packages/project-generator/test/**` for retirement, fallback preservation, report fields, source-drift safety, and no benchmark-specific keying.

## Prove Plan

Required verification:

- Targeted `packages/project-generator` tests.
- Experiment 03 generation/visual evidence workflow.
- Visual Diff Hard Gate evidence for generated project artifacts, browser render, screenshots, diff/mismatch report, threshold, viewport, command, timestamp, result, and artifact paths.
- Semantic Coverage Gate and Raster Fallback Budget evidence, including fallback retired count, fallback preserved count, fallback ratio movement, text DOM coverage, component recognition coverage, asset-vs-raster classification, and unresolved `unclassified` findings.
- Generated-source drift classification: expected capability drift only; no unrelated semantic or dependency drift.
- OpenSpec validation, Agent Fabric doctor/generate checks, and `git diff --check`.

## Architecture Drift Control

Update roadmap only after implementation evidence exists. The next roadmap candidate should not be advanced if Visual Diff Hard Gate fails, fallback retirement is zero, source drift is unrelated, or the change reveals missing upstream Design IR facts that must be split first.

## Risks

- Risk: removing fallback exposes incomplete visual styling and increases mismatch.
  - Mitigation: fail closed through Visual Diff Hard Gate and preserve fallback when safety predicates fail.
- Risk: benchmark-specific logic sneaks into the generator.
  - Mitigation: test generic fixtures and forbid experiment/file/node/page identity keying.
- Risk: fallback ratio improves numerically while semantics remain weak.
  - Mitigation: require Semantic Coverage Gate and unresolved facts in evidence; forbid final acceptance/promotion claims.
- Risk: implementation grows broad layout compiler behavior.
  - Mitigation: stop/split if internal components, multi-section layout, or asset/vector semantics are required.
