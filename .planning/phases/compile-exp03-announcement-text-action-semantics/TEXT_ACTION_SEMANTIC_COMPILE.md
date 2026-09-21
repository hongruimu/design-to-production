# Text/Action Semantic Compile Evidence

## Scope

- Change: `compile-exp03-announcement-text-action-semantics`
- Work mode: `implementation-iteration`
- Business-code boundary: `packages/project-generator/**`
- Capability seam: `project-generator-text-action-semantics`
- Output-affecting: yes, generated page source changes.
- Visual Diff Hard Gate: required and satisfied by the latest elevated local run.

## Work Mode Decision

- Selected mode: `implementation-iteration`.
- Why selected: this change implements a bounded generator output seam that compiles already-extracted Experiment 03 text/action semantic facts into generated DOM/CSS.
- Excluded `promotion-readiness`: this change edits generator implementation and does not evaluate cross-run promotion.
- Excluded `baseline-sync`: this change does not update accepted baselines, accepted screenshots, or accepted generated source.
- Excluded `discovery-probe`: the slice was already selected by archived semantic classification and selection changes.

## Baseline From Upstream Evidence

| Metric | Baseline |
| --- | ---: |
| Section semantic coverage | 7/110 |
| Text DOM readiness | 42/49 |
| Component recognition | 49/49 |
| Visual-region fallback reliance | 103/110 |

Reference: `.planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md`.

## Characterization

- Current project-generator fallback path rendered `visualRegionFallbacks` for `source-semantics-missing`, `sparse-section`, and empty fallback sections.
- Before this change, `renderFallbackOnly` suppressed normal section text/buttons/nested content, so fallback-backed announcement/cookie/banner-like sections had source-backed semantic facts in Design IR but no emitted text/action DOM.
- Existing `nestedContent` rendering worked for non-fallback-only sections, but did not satisfy this fallback-backed first slice.
- Existing visual fallback remains necessary because non-text component/layout semantics are still unresolved for the majority of Experiment 03 sections.

## Selection

Selected first-slice predicate:

- Section has `semantic.textHierarchy`, `semantic.actionLabels`, or action-like `semantic.components`.
- Section retains at least one `visualRegionFallbacks` record.
- Section is announcement/cookie/banner/notice/alert/bar-like based on Design IR facts: section `kind`, section/source node name, layout intent, or semantic role.
- Section semantic facts are not low confidence and do not carry unresolved semantic ambiguities.

Rejected alternatives:

- Broad layout compiler rewrite.
- Source-understanding changes.
- Provider refresh or token-dependent source mutation.
- Asset/vector extraction work.
- Page-template inference.
- Visual-only fallback polishing.
- Baseline update, threshold relaxation, promotion, or stable mismatch claim.

## Implementation

- Added `packages/project-generator/src/text-action-semantics.ts` as a focused seam.
- Added `TextActionSemanticsReport` to generated project and project generation stage results.
- Added minimal `packages/project-generator/src/index.ts` wiring to render text/action semantic nodes for supported fallback-backed sections.
- Preserved legacy fallback behavior for unsupported sections and sections outside the first-slice predicate.
- Kept visual-region raster fallback rendered for unresolved non-text semantics.
- Did not modify `packages/design-understanding/**`, provider artifacts, accepted baselines/screenshots/source, visual thresholds, or generated app business code by hand.

## TDD Evidence

| Step | Command | Result |
| --- | --- | --- |
| RED | `npm --prefix packages/project-generator test` | failed as expected: 44/47 passed, 3 targeted Text/Action Semantics tests failed because `textActionSemanticsReport` and generated DOM seam were absent. |
| GREEN | `npm --prefix packages/project-generator test` | passed: 47/47 tests. |

Targeted tests added:

- Supported announcement fallback text/action compiles into source-backed DOM while retaining raster fallback.
- Unsupported fallback section preserves legacy fallback with no Text/Action Semantics DOM.
- Generic cookie/banner fixture applies from Design IR facts without experiment id, file key, node id, page name, route name, or screenshot-observation keying.

## Experiment 03 Application Evidence

Command: `npm run workflow:experiment-03:generate-visual-evidence`

Latest run:

- Run id: `experiment-03-2026-09-18T03-01-26-015Z`
- Status: `visual-evidence-passed`
- Report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
- Generated source manifest: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`
- Generated project root: `examples/experiment-03-synkra/generated/app`

Observed first-slice application from current Experiment 03 Design IR artifacts:

| Metric | Value |
| --- | ---: |
| Total sections | 110 |
| Sections retaining visual-region fallback | 103 |
| First-slice applied sections | 28 |
| Text facts emitted as Text/Action Semantics DOM | 28 |
| Action facts emitted as Text/Action Semantics DOM | 14 |
| Visual-region fallback sections remaining | 103 |

Interpretation:

- Text/action DOM coverage is now emitted for the selected announcement/cookie/banner-like slice.
- Raster fallback reliance is not reduced by this change; unsupported non-text semantics continue on degraded visual-region fallback.
- This is a semantic-code-generation step, not a visual mismatch improvement proof.

## Issue Analysis: Local Server EPERM During First Visual Run

Problem: first local visual evidence run was blocked before visual matrix completion.
Problem Type: `External Constraint` + `Evidence Gap`.
Affected Gate: Visual Diff Hard Gate, Archive Gate, Workflow Routing Gate.
Evidence Observed: `npm-run-start.log` reported `listen EPERM: operation not permitted 127.0.0.1:4373`; build log passed with `next build` exit code `0`; report status was `visual-evidence-blocked` with 14 browser server timeout blockers.
First-Principles Impact: browser-rendered screenshots and visual diffs require a local preview server; without a server, unit tests/build evidence cannot prove output visual safety.
Root Cause: sandbox denied local port binding for `next start`, not a generator implementation defect.
Adversarial Objections: a blocked visual run could hide visual regressions; build success cannot substitute for screenshot/diff evidence; rerun must use the same workflow command rather than manual screenshot substitution.
Decision: rerun the same workflow with approved elevated local server permission.
Minimal Fix: execute `npm run workflow:experiment-03:generate-visual-evidence` with local server permission.
Durable Fix: keep Visual Diff Hard Gate fail-closed; do not mark handoff complete on server timeout.
Verification Evidence: elevated rerun produced `visual-evidence-passed`, 14/14 targets passed, 0 blockers.
Allowed Claims: local environment blocker was cleared and fresh visual evidence exists.
Forbidden Claims: do not claim server blocker absence proves mismatch improvement, promotion, baseline replacement, or broad Experiment 03 acceptance.

## Source Drift Classification

- Classification: expected capability drift.
- Reason: generated page source and CSS changed because the selected generator seam now emits `text-action-semantic` DOM/CSS and a report field.
- Blocking unrelated semantic drift observed: no.
- Dependency drift observed: no new generated runtime dependency was introduced by this change.
- Baseline mutation: none.

## Claim Boundaries

Allowed claims:

- Bounded Text/Action Semantics implementation is present for covered announcement/cookie/banner-like fallback-backed sections.
- Fresh unit, build, browser render, screenshot, and visual diff evidence exists for this implementation iteration.
- Visual Diff Hard Gate passed for the current Experiment 03 configured page/viewport matrix.

Forbidden claims:

- Stable mismatch reduction.
- Generator promotion.
- Accepted baseline replacement.
- Final broad Experiment 03 acceptance.
- Global project-generator improvement.
- Universal semantic generation quality.
