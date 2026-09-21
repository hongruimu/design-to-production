# Text/Action Compile Impact Assessment

## Scope

- Change: `assess-exp03-text-action-semantic-compile-impact-and-next-slice`
- Work mode: `promotion-readiness`
- Business-code scope: none; `packages/**` unchanged by this assessment.
- Output-affecting: no.
- Visual Diff Hard Gate: not required for this assessment; archived visual evidence is consumed.

## Evidence Consumed

- Text/Action compile evidence: `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`
- Verification evidence: `.planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md`
- Summary evidence: `.planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md`
- Visual evidence report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
- Generated source manifest: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`
- Design IR page artifacts: `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`

## Archived Visual Evidence Summary

| Field | Value |
| --- | --- |
| Run id | `experiment-03-2026-09-18T03-01-26-015Z` |
| Status | `visual-evidence-passed` |
| Visual targets | `14` |
| Passed targets | `14` |
| Blocked targets | `0` |
| Max mismatch | `0.007827812643958012` |
| Threshold | `0.01` |
| Generated source drift | expected capability drift |
| Dependency drift | none introduced by Text/Action Semantics compile |
| Accepted baseline mutation | none |

Interpretation: the archived implementation is visually safe for the configured Experiment 03 matrix, but this is a safety gate only. It does not prove stable mismatch reduction, promotion, accepted baseline replacement, or final broad semantic acceptance.

## Semantic/Fallback Impact

| Metric | Before compile | After compile | Interpretation |
| --- | ---: | ---: | --- |
| Total sections | `110` | `110` | unchanged scope |
| Section semantic coverage | `7/110` | not promoted beyond `7/110` | fallback-backed sections remain degraded |
| Text DOM readiness | `42/49` available in Design IR | `28` text facts emitted in selected generated DOM slice | generator consumed a subset of available facts |
| Action facts | `14` available in selected family | `14` action facts emitted in selected generated DOM slice | all selected action facts compiled |
| Text/Action applied sections | `0` generated overlay sections before compile | `28` sections | all observed candidates are announcement/cookie/banner-like `Announcement Bar` sections |
| Visual-region fallback reliance | `103/110` | `103/110` | no raster fallback reduction yet |
| Raster Fallback Budget | over budget for semantic-generation acceptance | still over budget | compile overlay did not retire raster UI regions |

## Residual Attribution

### What Improved

- Source-backed text/action facts now appear as editable generated DOM/CSS for the selected announcement/cookie/banner-like section family.
- The seam is deterministic and avoids benchmark-specific keys.
- The generated source now separates semantic DOM overlays from retained `visual-region-fallback` raster evidence.

### What Did Not Improve

- Visual-region fallback reliance remains `103/110`; no raster-backed section was retired.
- Section semantic coverage did not become broad semantic generation coverage because fallback-backed sections are still degraded.
- The visual pass remains fallback-assisted; it cannot be interpreted as real component/layout generation success.
- Non-text internal component semantics remain unresolved for the selected sections.

### Remaining `unclassified`

- `internal component semantics unavailable` remains attached to the selected announcement/cookie/banner fallback records.
- This finding is high-impact for promotion and final semantic acceptance because it explains why fallback remains required.
- It is non-blocking for selecting a follow-up implementation candidate if the follow-up explicitly targets fallback retirement under strict visual and semantic gates.

## Candidate Evaluation

| Candidate | Owner stage | Problem-space category | Decision | Rationale |
| --- | --- | --- | --- | --- |
| Retire raster fallback for fully covered announcement/cookie/banner Text/Action sections | `project-generator` | asset-vs-raster distinction + text/action semantic compilation | selected | smallest direct follow-up that tests whether existing semantic facts can replace, not merely overlay, raster fallback for a bounded repeated family |
| Expand Text/Action Semantics to broader fallback-backed sections | mixed | text extraction + component recognition | deferred | broader predicates risk inventing structure before proving fallback retirement on the already-supported family |
| Component-structure compilation for cards/nav/pricing | mixed | component recognition + layout composition | deferred | likely higher impact later, but current evidence first needs a fallback-budget decrement path |
| Asset/vector handling | source-adapters / design-understanding / project-generator | asset and vector handling | deferred | important future work, but not the smallest continuation from Text/Action Semantics evidence |
| Broad layout composition | project-generator | layout composition | rejected for now | too broad and risks compiler rewrite without isolating semantic fallback retirement |
| Governed discovery probe | workflow/probe | evidence discovery | not selected | current evidence is sufficient to choose a narrow implementation candidate; probe is unnecessary unless fallback retirement fails or candidate ranking becomes ambiguous |
| Promotion-readiness for Text/Action Semantics | planning | promotion | deferred | promotion requires visual delta, holdout/cross-design evidence, baseline-sync readiness, and fallback-budget improvement that do not exist yet |
| Baseline sync | planning/baseline | baseline-sync | rejected | no accepted baseline replacement authority and no baseline-sync decision |

## Decision

Selected next safe OpenSpec candidate: `retire-exp03-announcement-cookie-banner-raster-fallback`.

Recommended work mode: `implementation-iteration`.

Purpose: for the already-supported announcement/cookie/banner-like Text/Action Semantics sections, attempt to replace retained `visual-region-fallback` raster UI regions with real DOM/CSS when source-backed text/action facts, source bounds, simple background/style facts, and ambiguity checks are sufficient. The implementation must keep legacy fallback for unsupported or ambiguous sections and must fail closed if visual or semantic evidence does not pass.

Expected minimum acceptance:

- No broad layout compiler rewrite.
- No source-understanding changes unless split.
- No provider refresh, accepted baseline replacement, visual threshold relaxation, or hand-edited generated app code.
- Visual Diff Hard Gate must pass for affected Experiment 03 targets.
- Semantic Coverage Gate must show which sections moved from raster-backed degraded fallback to source-backed DOM/CSS for this slice.
- Raster Fallback Budget must show whether fallback reliance decreases from `103/110` and by how much.
- Generated-source drift must be classified as expected capability drift with no unrelated semantic drift.
- Allowed claim is bounded implementation completion only; promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, and global generator improvement remain forbidden.

## Allowed Claims

- The archived Text/Action Semantics compile produced real DOM/CSS overlays for 28 announcement/cookie/banner-like sections while preserving visual safety.
- The next smallest safe implementation candidate is raster fallback retirement for fully covered announcement/cookie/banner Text/Action sections.
- The roadmap has enough evidence to move from semantic overlay to controlled fallback-budget reduction for one section family.

## Forbidden Claims

- Do not claim stable mismatch reduction.
- Do not claim generator promotion.
- Do not claim accepted baseline replacement.
- Do not claim final broad Experiment 03 acceptance.
- Do not claim global generator improvement.
- Do not claim universal semantic generation quality.
