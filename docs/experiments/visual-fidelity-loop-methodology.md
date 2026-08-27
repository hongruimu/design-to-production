# Visual Fidelity Loop Methodology

Date: 2026-08-26

Related retrospective:

- `docs/experiments/experiment-01-visual-fidelity-iteration-retrospective.md`

## Purpose

This document turns the Experiment 01 visual-fidelity iteration experience into a repeatable operating model for future Figma-to-site work.

The core idea is simple: visual generation should not be an unbounded loop where an agent repeatedly looks at screenshots and tweaks CSS. It should be a staged control system with observable inputs, clear ownership, phase gates, rollback rules, and stop criteria.

## First Principles

### The Real Goal

The goal is not merely to reduce a screenshot diff number. The goal is to generate a maintainable website from design-source evidence and prove, with fresh visual evidence, that it is close enough to the source design.

A successful run must preserve both sides:

- Product fidelity: the generated page visually matches the source design well enough for review or handoff.
- Engineering fidelity: the generated page remains maintainable HTML/CSS/assets rather than becoming an opaque full-page screenshot.

### The Main Sources Of Uncertainty

Every mismatch comes from one or more uncertainty layers:

```text
Design Source
   ↓
Source Completeness
   ↓
Structure Coverage
   ↓
Asset Coverage
   ↓
Layout Geometry
   ↓
Text / Typography
   ↓
Runtime / Viewport
   ↓
Polish / Stop Decision
```

The job of each loop is to reduce one uncertainty layer without hiding or damaging the others.

### Why One Universal Loop Is Unstable

A generic loop like `inspect screenshot → make a tweak → inspect again` is unstable because it mixes unrelated causes:

- Missing source nodes can look like a layout problem.
- Missing exported assets can look like CSS spacing problems.
- Wrong text metrics can look like source coordinate errors.
- Fixed-canvas viewport issues can pass automated diff but fail manual Chrome review.
- Loading more source-like fonts can make the global mismatch worse.

A phased loop prevents the agent from optimizing the wrong layer.

## Phase Model

### Phase 0: Workflow Readiness Loop

Purpose: make the full delivery path executable before judging visual quality.

Focus:

- One project-local workflow entrypoint.
- Source ingest or explicit source reuse.
- Design IR generation.
- Project generation.
- Dependency install and build.
- Browser launch and screenshot capture.
- Baseline visual diff.
- Delivery report.

Required evidence:

- A single command runs the complete path.
- The workflow preserves step artifacts for debugging.
- The report distinguishes build, browser, screenshot, visual diff, deployment handoff, and final readiness.

Exit gate:

- The workflow can run end to end or fail with explicit blockers.
- There is a baseline screenshot, generated screenshot, diff image, and report.
- Failure is reproducible and attributable to a stage.

Do not do yet:

- Pixel-level CSS tweaks.
- Font tuning.
- Screenshot-substitution tricks.

Typical owner:

- `delivery-runner`, with support from `agent-environment`, `verification-loop`, and `deployment-adapters`.

## Phase 1: Source Completeness Loop

Purpose: ensure the design source artifacts contain enough truth to build from.

Focus:

- Figma file key and root node id.
- Node tree with children, text, fills, bounds, effects, images, and component references where available.
- Baseline PNG and optional SVG.
- Provider-exported node assets.
- Metadata, hashes, and source mode.
- Token redaction and runtime-only credentials.

Required evidence:

- `sourceMode` is `figma-api` for token-backed acceptance runs.
- Source metadata includes node tree, baseline image, hashes, and captured time.
- Provider export failures are recorded explicitly.
- Manual fallback artifacts are labeled as lower-confidence fallback evidence.

Exit gate:

- The source artifact set is reproducible from provider APIs when credentials are available.
- Missing source data has explicit warnings or fallback reasons.
- The source artifact hash and baseline hash are recorded with the visual metric.

Do not do yet:

- Guess sections from generated output.
- Patch generated HTML to compensate for missing source evidence.

Typical owner:

- `source-adapters`.

## Phase 2: Structure Coverage Loop

Purpose: make the generated page contain the same major regions as the source design.

Focus:

- Section discovery.
- Recursive traversal through generic containers.
- Section classification.
- Page order.
- Source-backed section ids.
- Text coverage and unmapped text reporting.
- Ambiguity recording.

Required evidence:

- Section coverage counts are present in Design IR and delivery report.
- Major source sections are discovered and classified.
- Text coverage reports total, mapped, and unmapped text counts.
- Ambiguous regions are recorded instead of silently omitted.

Exit gate:

- The generated page has the same major page regions as the source design.
- Missing or unmapped content is explainable.
- The mismatch is no longer dominated by whole missing sections.

Do not do yet:

- Fine-tune typography.
- Tune shadows or gradients.
- Add broad provider exports to hide missing semantic structure.

Typical owner:

- `design-understanding`, with report propagation through `delivery-runner`.

## Phase 3: Asset Coverage Loop

Purpose: use provider-rendered assets for complex visual regions that are not cost-effective to reconstruct semantically in the current milestone.

Focus:

- Asset candidate detection.
- Targeted Figma export node ids.
- Exported asset metadata, paths, sizes, hashes, and source refs.
- Asset-to-section ownership.
- Failed/deferred export evidence.
- Duplicate rendering suppression.

Required evidence:

- Asset coverage reports candidates, referenced, exported, failed, and deferred counts.
- Generated output references copied provider assets under a controlled public asset path.
- Broken placeholder requests are zero.
- Full-page and full-section screenshot substitution guardrails pass.

Exit gate:

- Complex decorative regions have explicit render decisions.
- Provider export failures are zero or have accepted fallback reasons.
- Primary headings, body copy, and calls to action remain semantic when practical.
- Duplicate semantic text/icons do not appear over exported visual regions.

Do not do yet:

- Export the entire page as a shortcut.
- Add many node ids without ownership evidence.
- Hide primary semantic content behind unrelated images.

Typical owners:

- `source-adapters` for export artifacts.
- `design-understanding` for asset ownership and render roles.
- `project-generator` for copied assets and generated references.

## Phase 4: Layout Geometry Loop

Purpose: align large positions, dimensions, stacking, and coordinate systems.

Focus:

- Source bounds.
- Section top/left/width/height.
- Relative child coordinates inside source-backed sections.
- Z-index and background layering.
- Fixed design canvas width.
- Page coordinate vs section coordinate systems.

Required evidence:

- Tests prove source bounds propagate into generated styles.
- Generated output preserves source-relative coordinates.
- Visual diffs no longer show large region displacement.
- Manual inspection confirms the page is not globally shifted.

Exit gate:

- Main sections and visual regions are positioned close to the source.
- Remaining mismatch is dominated by typography, rasterization, or small visual details.
- The page shell behavior is defined for both automated screenshot viewport and wider manual browser viewport.

Do not do yet:

- Change text metrics to compensate for large layout offset.
- Convert fixed source-coordinate layout into responsive synthesis without a new requirement.

Typical owner:

- `project-generator`, with source bounds supplied by `design-understanding`.

## Phase 5: Text And Typography Loop

Purpose: align semantic text rendering without throwing away maintainability.

Focus:

- Explicit text line breaks.
- Single-line button labels.
- Text alignment.
- Font family.
- Font weight.
- Letter spacing.
- Line height.
- Button label centering.
- Local font assets.

Required evidence:

- Source text metadata is represented in Design IR.
- Generated semantic text preserves source line breaks and alignment.
- Font changes are isolated and measured against a control.
- Button dimensions come from source bounds when available.

Exit gate:

- Text mismatch is not the dominant remaining issue.
- Enabled fonts improve or preserve the metric.
- Font assets have license and hash evidence.

Do not do yet:

- Globally enable all matching fonts without measurement.
- Change source text content or bounds to satisfy one screenshot.
- Add CSS hacks that are not tied to source metadata or a documented fallback rule.

Typical owners:

- `design-understanding` for typography metadata.
- `project-generator` for generated text/CSS/font files.
- `delivery-runner` for workflow-level font asset injection.

## Phase 6: Runtime And Viewport Loop

Purpose: ensure automated evidence and user-visible browser behavior describe the same product quality.

Focus:

- Browser dependency context.
- Playwright availability.
- Preview server lifecycle.
- Port conflicts.
- Screenshot viewport.
- Fixed-canvas centering.
- Manual Chrome review.
- Build/runtime warnings.

Required evidence:

- Build passes in the generated project.
- Browser render passes.
- Screenshot is captured from the intended URL and viewport.
- Visual diff compares images with matching dimensions.
- Wide-browser manual review does not reveal global framing issues.

Exit gate:

- Automated screenshot and manual browser review are both explainable.
- Runtime warnings are recorded and classified as blocking or non-blocking.
- The final workflow run refreshes screenshot, diff, verification report, and delivery report.

Do not do yet:

- Treat a fixed-viewport diff pass as proof of all viewport behavior.
- Ignore package install warnings when they affect browser/image/font execution.

Typical owners:

- `agent-environment`, `verification-loop`, `delivery-runner`, and `project-generator` for canvas behavior.

## Phase 7: Polish And Stop Loop

Purpose: decide whether to continue optimizing, stop, archive, or open a new change.

Focus:

- User-visible defects.
- Metric threshold.
- Remaining known differences.
- Test health.
- Artifact cleanliness.
- OpenSpec archive readiness.
- Whether the next change is still the same capability.

Required evidence:

- Mismatch is below threshold or known differences are accepted.
- `readyForReview` is true.
- Blockers are empty.
- Active change tasks are complete.
- Validation matrix is green or exceptions are explicitly dispositioned.
- Disposable probes are cleaned or ignored.

Exit gate:

- Archive the current change, or open a new follow-up change with a fresh scope.

Do not do yet:

- Keep optimizing only because the number might improve.
- Mix responsive-layout generation into a fixed-canvas visual fidelity change.
- Commit noisy probe artifacts by accident.

Typical owner:

- `delivery-runner` for final evidence, plus the human reviewer for acceptance.

## Phase Gates

Use these gates to prevent jumping ahead.

| From | To | Gate |
| --- | --- | --- |
| Phase 0 | Phase 1 | Workflow runs or fails with explicit stage blockers |
| Phase 1 | Phase 2 | API-backed source artifacts exist with metadata, hashes, and baseline image |
| Phase 2 | Phase 3 | Major sections are present and coverage metrics are reported |
| Phase 3 | Phase 4 | Asset candidates have render decisions and no silent placeholder substitution remains |
| Phase 4 | Phase 5 | Large layout/coordinate errors are no longer the dominant mismatch |
| Phase 5 | Phase 6 | Text/font fixes are measured and do not introduce larger regressions |
| Phase 6 | Phase 7 | Automated screenshot/diff and manual browser review are both understood |
| Phase 7 | Archive / New Change | Stop criteria are met, artifacts are clean, and OpenSpec status is ready |

If a later phase exposes an earlier-phase defect, go back to the owning phase instead of patching symptoms downstream.

## Mismatch Diagnostic Tree

Use this decision tree before choosing an implementation owner.

```text
What is visibly wrong?

1. The page is missing major regions or content.
   → Phase 1 or Phase 2
   → Check source artifacts, section extraction, text coverage.

2. The page has the right regions, but complex graphics are missing or simplified.
   → Phase 3
   → Check export node ids, asset candidates, failed/deferred exports.

3. The right elements exist, but large blocks are shifted or wrongly sized.
   → Phase 4
   → Check source bounds, page coordinates, section ownership, shell width.

4. The layout is close, but text wraps, aligns, or sizes incorrectly.
   → Phase 5
   → Check newline preservation, textAlign, font family, weight, letter spacing.

5. The automated diff is acceptable, but manual browser review looks wrong.
   → Phase 6
   → Check viewport, canvas centering, browser runtime, font loading.

6. Everything is close and below threshold.
   → Phase 7
   → Stop, clean evidence, archive, or open a new scoped change.
```

## Iteration Ledger Template

Every non-trivial visual-fidelity round should leave a short ledger entry. This turns subjective screenshot iteration into reusable evidence.

```text
Round:
Date:
Active change:
Phase:
Source mode:
Source artifact hash:
Baseline hash:
Observed mismatch ratio:
Observed mismatch pixels:
Dominant visual gap:
Hypothesis:
Owner package:
Files changed:
Test added or updated:
Metric after:
New issue introduced:
Decision:
- continue same phase
- advance to next phase
- rollback
- open new change
- stop
Evidence:
- source metadata path
- design-ir path
- generated screenshot path
- diff path
- verification report path
- delivery report path
- tests run
Notes:
```

Minimum useful entry:

```text
Round: 7
Phase: Text/Typography Loop
Observed mismatch ratio: 0.009320658829292188
Dominant visual gap: centered text and button label alignment
Hypothesis: Figma text alignment and source button frames are not preserved end-to-end
Owner package: design-understanding + project-generator
Change made: preserve textAlignHorizontal, apply deterministic centered-text compensation, disable fallback padding for source-positioned buttons
Metric after: 0.009320658829292188
New issue introduced: none observed
Decision: advance to font probe
Evidence: verification-report.json, delivery-report.json, project-generator tests, design-understanding tests
```

## Agent Operating Pattern

Future agents should not start with arbitrary screenshot tweaks. They should first identify the phase and owner package.

Recommended sequence:

1. Read the latest delivery and verification reports.
2. Inspect baseline, screenshot, and diff artifacts.
3. Classify the dominant gap using the diagnostic tree.
4. Pick the owning package boundary.
5. Add or update one targeted test for that behavior.
6. Implement the smallest durable fix.
7. Regenerate output through the workflow or stage entrypoint.
8. Compare mismatch before/after.
9. Update OpenSpec tasks/specs and the iteration ledger.
10. Stop, continue the same phase, or move to the next phase.

Agent roles should follow evidence boundaries:

- Source agent: source artifacts, provider APIs, hashes, credentials, export failures.
- Design IR agent: source interpretation, section/text/asset coverage, ownership, ambiguity.
- Generator agent: generated HTML/CSS/assets/fonts and maintainability guardrails.
- Verification agent: screenshot, diff, thresholds, viewport assumptions, report fields.
- Workflow agent: end-to-end orchestration, rerun ergonomics, artifact freshness.
- Review agent: user-visible quality, cross-viewport checks, stop/archive decision.

## Negative Feedback And Rollback Rules

Visual fidelity work is not monotonic. A change that sounds more source-correct can make pixel diff worse.

Examples from Experiment 01:

- Loading all Inter-family fonts worsened mismatch compared with no explicit font assets.
- `Inter Tight` 700 improved mismatch only when enabled narrowly.
- Probe outputs helped reject broad typography changes that were not source-backed.

Rules:

- Always keep a control run.
- Change one variable at a time for probes.
- If a probe worsens the metric, either revert it or leave the asset available but disabled by default.
- Do not hide a regression by changing the threshold.
- Record rejected hypotheses when they are likely to be tried again.

## OpenSpec Change Boundaries

Use OpenSpec changes to preserve the why behind each capability.

Continue the current active change when:

- The work completes the same acceptance surface.
- The behavior belongs to the same requirement delta.
- New slices are small, testable, and explainable as follow-ups.

Open a new change when:

- The previous change has been archived.
- The product goal changes, such as fixed-canvas fidelity becoming responsive layout synthesis.
- The implementation boundary changes materially.
- The next work needs a separate design conversation or acceptance standard.
- The work generalizes beyond Experiment 01 into a benchmark suite or production feature.

Amend main specs through a new change when:

- An old accepted behavior is wrong.
- A previous requirement needs a semantic correction.
- A documented acceptance criterion should become stricter or broader.

Do not edit archived change artifacts as if they were active implementation plans.

## Stop Criteria

Stop the current visual-fidelity loop when all are true:

- The latest accepted real-token run is below the mismatch threshold.
- Build, browser render, screenshot, visual diff, deploy dry-run, and delivery report are all fresh.
- `readyForReview` is true.
- `reviewGate` is false.
- Blockers are empty.
- Remaining visible issues are minor, expected, or better handled by a new scoped change.
- Disposable probe artifacts are cleaned or excluded.
- OpenSpec tasks are complete and validation passes.

Continue only when one is true:

- A user-visible defect remains.
- A known blocker or failed test remains and belongs to the active change.
- A high-ROI mismatch region has a clear owner package and a testable hypothesis.
- The next fix generalizes into a reusable pipeline capability.

Open a new change when:

- The next work has a different goal, such as responsive layout generation, benchmark automation, or production deployment hardening.
- The current change has already delivered its acceptance evidence and further work would obscure the archive boundary.
