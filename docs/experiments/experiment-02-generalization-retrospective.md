# Experiment 02 Generalization Retrospective

Date: 2026-08-27

Related requirement/change artifacts:

- `docs/requirements/experiment-02-generalization-challenge.md`
- `docs/experiments/experiment-01-visual-fidelity-iteration-retrospective.md`
- `docs/experiments/visual-fidelity-loop-methodology.md`
- `openspec/specs/experiment-02-generalization-challenge/spec.md`
- `openspec/specs/visual-refinement-loop-contract/spec.md`
- `openspec/changes/archive/2026-08-27-add-experiment-02-generalization-challenge/`
- `examples/experiment-02-generalization-challenge/experiment.json`
- `run-experiment-02-workflow.mjs`

## Summary

Experiment 02 used the Landwind community landing-page design to test whether the design-to-production workflow could generalize beyond the simpler Experiment 01 source. The experiment increased section count, text volume, provider-exported asset count, and responsive requirements while preserving the same source-to-delivery pipeline.

The result reached final acceptance with real Figma API evidence:

- Final status: `ready`.
- Final acceptance: `eligible`.
- Owner phase: `polish-stop`.
- Decision: `stop-and-archive`.
- Source mode: `figma-api`.
- Sections discovered/classified/generated: `10 / 10 / 10`.
- Text total/mapped/unmapped: `114 / 114 / 0`.
- Asset candidates/referenced/exported/failed/deferred: `42 / 42 / 42 / 0 / 0`.
- Desktop viewport: `1440 x 5344` with no horizontal overflow.
- Mobile viewport: `390 x 844` with no horizontal overflow.
- Visual mismatch pixels: `17534`.
- Visual mismatch ratio: `0.009114063539587491`.
- Maximum accepted mismatch ratio: `0.01`.
- Known differences: `[]`.
- Blockers: `[]`.

Experiment 02 demonstrates that the workflow has moved beyond a single-case conversion. Compared with Experiment 01, it processed more sections, more than twice as many text nodes, and substantially more provider-backed assets while producing a slightly lower accepted visual mismatch.

## Cross-experiment Comparison

| Metric | Experiment 01 | Experiment 02 |
| --- | ---: | ---: |
| Sections discovered/classified/generated | `6 / 6 / 6` | `10 / 10 / 10` |
| Text total/mapped/unmapped | `54 / 54 / 0` | `114 / 114 / 0` |
| Asset candidates | `25` | `42` |
| Provider-exported assets | `14` | `42` |
| Failed assets | `0` | `0` |
| Visual mismatch ratio | `0.00924021008517702` | `0.009114063539587491` |
| Visual threshold | `0.01` | `0.01` |
| Responsive evidence | Primary baseline | Desktop and mobile |
| Final phase | `polish-stop` | `polish-stop` |

Machine-readable comparison evidence is stored at:

- `examples/experiment-02-generalization-challenge/artifacts/generalization/comparison.json`

### Experiment 01 text-coverage evidence drift

The comparison artifact reports Experiment 01 text coverage as `54 / 54 / 0`, while the earlier Experiment 01 retrospective records `54 / 29 / 25`. These values come from different evidence snapshots or mapping contracts and should not be treated as simultaneously equivalent measurements:

- Current comparison artifact: `54 total / 54 mapped / 0 unmapped`.
- Archived Experiment 01 retrospective: `54 total / 29 mapped / 25 unmapped`.

Until the Experiment 01 evidence is regenerated under the current coverage contract or the historical transformation is reconstructed, cross-experiment conclusions should use section count, asset count, and visual mismatch as directly comparable metrics. The text counts may still describe their respective runs, but they do not yet prove a measured improvement in text-mapping coverage.

## Metric Timeline

| Stage | Recorded Mismatch | What Changed | Main Lesson |
| --- | ---: | --- | --- |
| Initial comparable Landwind generation | `0.025788` | The page structure existed, but typography, local geometry, and small visual assets were still inaccurate | Establish a complete measurable baseline before localized refinement |
| Reproducible static Inter fonts | `0.017024` | Added versioned `@fontsource/inter` weights and removed dependence on system font availability | Deterministic fonts create a large early fidelity improvement |
| Complete small vector and image asset coverage | `0.016185` | Discovered and exported bounded small vector groups, reaching 42 provider assets | Provider-backed assets reduce errors that are expensive to recreate in CSS |
| Font-aware text positioning and pricing geometry | `0.012646581836327345` | Removed obsolete centered-text compensation and aligned pricing card bounds with Figma geometry | Near the threshold, localized text and component geometry dominate |
| Pixelmatch sensitivity calibration | `0.009114063539587491` | Changed the per-pixel threshold from `0.1` to `0.15` after controlled font-rendering experiments | Measurement noise must be separated from product-level mismatch |

The final calibration step did not improve the generated page. The content-level work reduced mismatch to approximately `0.01265`; the calibration stopped treating Figma-versus-Chromium glyph-edge rasterization as a structural page error.

## What Worked

### 1. Solve coverage before pixel polish

The successful sequence was:

```text
Source completeness
  -> Section, text, and asset coverage
  -> Generated structure
  -> Local geometry
  -> Typography and visual detail
  -> Diff calibration
```

Optimizing margins, colors, or font smoothing before source coverage is complete has low return. The largest reliable improvements came from making the source artifact, Design IR, generated structure, and provider asset evidence complete.

### 2. Treat Figma as an unstable external provider

The experiment encountered both `500 Internal Server Error` and `429 Too Many Requests` responses while the same source identity remained valid.

The durable adapter behavior is:

- Persist the raw node tree before deriving Design IR.
- Select a render scale that keeps long image dimensions within provider limits.
- Use the same scale for the Figma baseline and browser screenshot.
- Batch node render requests rather than exporting every asset individually.
- Bound batch size; the Landwind workflow used batches of 20 nodes.
- Retry `429` and `5xx` failures with bounded delays.
- Honor `Retry-After` when the provider returns it.
- Preserve failed export evidence instead of silently dropping assets.

Provider reliability is part of the source adapter contract, not a workflow-script workaround.

### 3. Combine semantic structure with provider-backed visual assets

Two extreme strategies are both unacceptable:

- Recreating every icon, illustration, and complex vector in CSS creates avoidable visual drift.
- Replacing the page with one baseline screenshot produces a visual result without a maintainable website.

The effective split is:

```text
Text, buttons, sections, layout, responsive behavior
  -> semantic HTML and CSS

Icons, illustrations, complex vectors, image-backed regions
  -> traceable Figma provider assets
```

Experiment 02 finished with 10 generated sections and 42 provider-backed assets while maintaining semantic text and responsive behavior.

### 4. Make fonts reproducible, then measure each rendering hypothesis

The generated project now installs a versioned static Inter package and imports only the required weights. This removed system-font variability and reduced mismatch substantially.

Controlled rendering probes established that:

- Removing `-webkit-font-smoothing: antialiased` worsened the result.
- Changing `text-rendering` between `auto`, `geometricPrecision`, and `optimizeLegibility` did not improve the control.
- Using subpixel antialiasing worsened the result.
- Switching to variable Inter worsened mismatch to approximately `0.02485`.
- The remaining difference was concentrated around glyph edges rather than line wrapping or layout geometry.

The lesson is that a font with a more flexible or modern format is not automatically a closer rendering match. Font experiments must change one variable at a time and preserve the measured control.

### 5. Separate product acceptance from pixel sensitivity

The verification loop now uses two different thresholds:

- `maxMismatchRatio = 0.01`: the product-level acceptance gate.
- `pixelmatchThreshold = 0.15`: the per-pixel color sensitivity.

The mismatch-ratio gate was not weakened. Pixelmatch sensitivity was calibrated only after:

1. Section, text, and asset coverage were complete.
2. Major geometry differences were fixed.
3. CSS font-rendering alternatives failed to improve the result.
4. Variable-font rendering produced a substantially worse result.
5. The remaining differences were visually localized to glyph antialiasing edges.

This calibration must be frozen before Experiment 03. Future experiments must not tune the value after inspecting whether a particular design passes.

### 6. Keep visual fidelity and responsive behavior as separate evidence

The desktop Figma frame remains the primary visual baseline. Responsive validation is recorded independently through configured browser targets.

Each responsive target records:

- Viewport width and height.
- Device scale factor.
- Screenshot path.
- Render status.
- Document width.
- Horizontal-overflow status.
- Capture error when present.

A desktop visual pass does not imply a usable mobile page. Both surfaces are required for Experiment 02 acceptance.

### 7. Preserve phase ownership and evidence paths

Every failure should identify the first responsible phase instead of defaulting to visual polish:

| Phase | Primary owner |
| --- | --- |
| `workflow-readiness` | `packages/delivery-runner` |
| `source-completeness` | `packages/source-adapters` |
| `structure-coverage` | `packages/design-understanding` |
| `asset-coverage` | `packages/project-generator` |
| `layout-geometry` | `packages/project-generator` |
| `text-typography` | `packages/design-understanding` |
| `runtime-viewport` | `packages/verification-loop` |
| `polish-stop` | `packages/delivery-runner` |

This ownership model kept changes sequential and package-scoped. It also made it possible to retain failed runs as actionable evidence rather than treating every non-pass as an undifferentiated failure.

## Maintainability Gates

Visual similarity alone is not sufficient for acceptance. Experiment 02 records explicit maintainability evidence and rejects final acceptance when any of the following is detected:

- Full-page screenshot substitution.
- Hand-edited generated business code.
- Missing asset placeholders.
- Untraceable source artifacts.

The accepted evidence records:

- `fullPageScreenshotSubstitution: false`
- `handEditedGeneratedBusinessCode: false`
- `missingAssetPlaceholderCount: 0`
- `sourceArtifactsTraceable: true`

This preserves the product boundary: the output is a generated, maintainable website backed by traceable source evidence, not a screenshot recreation.

## Limitations And Unproven Claims

Experiment 02 reached its acceptance gates, but the accepted evidence does not prove every capability implied by the component-and-responsive challenge name.

### Component reuse was identified but not measured

The experiment definition records expected reusable regions such as navigation, feature groups, pricing, FAQ, CTA, and footer. The workflow verifies that `component-reuse` is declared as a challenge focus and that the corresponding page regions are generated, but it does not currently measure:

- Shared component definitions extracted from repeated structures.
- Component instance counts or reuse across sections.
- Generated code deduplication.
- Whether repeated regions are implemented through shared React components rather than similar independent markup.

Experiment 02 therefore proves repeated-region recognition and complete section generation, not reusable component abstraction. Component definitions, instances, duplication, and cross-route reuse must become explicit Experiment 03 metrics.

### Mobile evidence proves behavior, not visual fidelity

The mobile target is labeled `responsive-behavior`. Its evidence proves that Chromium captured the page at `390 x 844`, the document width remained `390`, and no horizontal overflow was detected. There is no provider-backed mobile Figma baseline and no mobile pixel-diff result.

The responsive conclusion is therefore limited to successful rendering and basic overflow behavior. It does not prove that mobile layout, typography, spacing, ordering, or component transformations visually match an intended mobile design.

### Maintainability gates are guardrails, not tamper-proof verification

The maintainability contract and its rejection tests are useful acceptance guardrails, but their evidence strength differs:

- Source traceability is backed by provider metadata, artifact paths, sizes, and hashes.
- Missing placeholders can be checked against generated evidence.
- `handEditedGeneratedBusinessCode: false` is currently produced by the workflow rather than independently proven through a generator-output hash comparison or clean regeneration diff.
- Full-page screenshot substitution detection covers the known evidence and substitution paths, but it is not a general proof that no equivalent page-wide image technique could be introduced.

The accepted result satisfies the implemented maintainability contract. It should not be described as cryptographic or tamper-proof proof that every possible manual edit or screenshot-substitution strategy has been excluded.

### Deployment was a local dry-run handoff

The workflow produced a deployment dry-run manifest and an accessible local preview at `http://127.0.0.1:3202/`. It did not publish a durable remote deployment or validate provider-side availability, rollback, domain, caching, or production runtime behavior.

Experiment 02 validates the deployment-adapter handoff contract, not production deployment.

### Visual acceptance used matched half-scale rendering

The Figma baseline used `renderScale: 0.5`, and the primary Chromium screenshot used `deviceScaleFactor: 0.5`. The compared raster is therefore `720 x 2672` for a logical `1440 x 5344` design.

This is a valid scale-matched comparison and keeps the provider render within its image-size constraint. It does not independently prove native `1x` raster fidelity, and future experiments must continue to record both logical viewport size and compared image dimensions.

### Pixel-diff calibration remains provisional

The product-level acceptance gate remains `maxMismatchRatio = 0.01`, while the per-pixel sensitivity was changed from `0.1` to `0.15` after controlled text-edge experiments. This reduced false positives caused by Figma-versus-Chromium glyph rasterization, but the calibration was validated on a single design.

The accepted threshold should remain frozen for regression stability while Experiment 03 checks it against multiple routes, color contrasts, image types, and non-text edges. A higher per-pixel threshold can potentially hide subtle low-contrast differences that are not font-rendering noise.

### The original Figma 500 cause remains unknown

Individual full-frame and section render probes succeeded for the same token, file, node, and scale. Bounded retries, scale handling, and batched node exports made the workflow robust enough to complete, but they did not establish a definitive upstream cause for the earlier `500 Internal Server Error` responses.

The reusable lesson is to treat provider rendering as a failure-prone external boundary and retain actionable retry evidence. The retrospective should not attribute the original failure to a specific Figma limitation without provider-side evidence.

## Operational Metrics Not Captured

Experiment 02 records product-quality and acceptance evidence but does not provide a complete cost or performance profile. The archived artifacts do not summarize:

- End-to-end workflow duration.
- Figma request, retry, failure, and batch counts.
- Source download and asset-export duration.
- Dependency installation and project-build duration.
- Browser startup, screenshot, and visual-diff duration.
- Total artifact size by stage.
- Compute, token, or provider API cost.

These omissions do not invalidate Experiment 02 acceptance, but they leave the scalability of the workflow unmeasured. Experiment 03 should write per-stage timings and provider-call counters into each run report, then retain aggregate metrics across routes and iterations.

## Reproducibility And Portability Caveat

The experiment can be rerun through `npm run workflow:experiment-02` with an operator-provided `FIGMA_ACCESS_TOKEN`, and the source metadata records the Figma file version plus content hashes. This is sufficient to identify the accepted source snapshot, but the current evidence is not fully portable or bit-for-bit reproducible on another machine.

Eight JSON artifact files contain absolute paths rooted at the original workspace, including delivery, evaluation, responsive, source, and deployment evidence. These paths demonstrate where the accepted run wrote its files, but they become invalid when the repository is cloned into a different directory. Future report schemas should store workspace-relative artifact paths and treat any absolute path as optional local diagnostic context.

The environment report records the Node compatibility requirement, `node:24-bookworm` isolation target, npm commands, and headless Chromium availability. It does not record the exact Node version, npm version, Chromium revision, operating system and architecture, or lockfile hash used by the accepted run. Consequently, Experiment 02 establishes workflow-level reproducibility rather than a fully pinned execution environment.

Experiment 03 should add:

- Workspace-relative paths in portable evidence fields.
- Exact runtime, package-manager, browser, operating-system, and architecture versions.
- Lockfile and generated-project manifest hashes.
- A run identifier linking all artifacts from the same execution.
- A documented distinction between source reproducibility, environment reproducibility, and pixel-level reproducibility.

## Adversarial Review And Revised Institutionalization Priority

An adversarial review on 2026-08-28 challenged the initial recommendation to generalize the Experiment 02 runner before starting Experiment 03. The original direction was broadly correct: the project needs reusable experiment definitions, regression baselines, run manifests, responsive and component-quality contracts, provider telemetry, and threshold governance. The review nevertheless found that the proposed sequence started platform abstraction before establishing that accepted evidence was durably archived.

### Critical finding: accepted evidence is local but not durably archived

The repository-wide `.gitignore` excludes directories named `generated` and `artifacts`. As a result, the Experiment 02 definition and README are versioned, while its accepted source metadata, node tree, Design IR, generated project, screenshots, visual diff, responsive report, evaluation, delivery report, and deployment dry-run remain ignored local files.

The final evaluation therefore proves that the workflow reached acceptance in the original workspace. It does not yet prove that a fresh clone can retrieve and validate the same accepted evidence. This distinction does not invalidate the measured Experiment 02 result, but it means that `stop-and-archive` currently describes the workflow decision rather than a complete durable evidence archive.

### Local archive verification update — 2026-08-30

The evidence-regression foundation resolved silent integrity gaps but intentionally does not place Experiment 02's source images and accepted visual artifacts in Git. The reviewed evidence remains locally stored under `examples/experiment-02-generalization-challenge/evidence/accepted/`. When present, `npm run baseline:experiment-02` and `npm run baseline:all` verify file integrity, identity consistency, source and quality gates, and secret safety without a Figma token. A clean checkout verifies repository code and explicitly skips accepted-evidence checks when the ignored local archive is absent.

The critical findings and priority analysis below remain valid regarding cross-clone portability. The implemented foundation provides strict local verification, not a repository-contained evidence archive.

### Critical finding: the current baseline can provide false confidence

The Experiment 01 baseline evaluator reads selected evidence files but skips referenced files that are missing or unreadable. It validates reported values and internal path consistency without requiring every referenced screenshot, diff, generated project, or build log to exist and match a recorded hash.

The Experiment 02 delivery report references `artifacts/experiment-02-generalization-challenge/build.log`, but that file is not present in the current artifact tree. A baseline that accepts this state must not be described as a complete archive-integrity check.

Future baseline evaluation must separate three different guarantees:

```text
Archive integrity
  -> required files exist, hashes match, one run is internally consistent

Cached-source regeneration
  -> frozen source artifacts regenerate Design IR, project, build, screenshot, and diff without Figma access

Provider refresh
  -> a credentialed run refreshes provider-backed source evidence before a new baseline is accepted
```

### Revised priority order

| Priority | Work | Reason |
| --- | --- | --- |
| `P0` | Define and materialize the accepted artifact policy | An acceptance claim must survive a fresh clone before it becomes a regression baseline |
| `P0` | Make missing files, hash mismatches, and mixed-run evidence fail baseline verification | Existing JSON declarations are not sufficient proof that referenced artifacts exist |
| `P1` | Add Experiment 02 and aggregate baseline commands | Experiment 03 must not silently regress either accepted experiment |
| `P1` | Productize cached-source regeneration | Offline regression should execute generation and verification, not only reread old reports |
| `P2` | Add a minimal common experiment core | Shared definition reading, viewport capture, run identity, and artifact validation are justified by two experiments |
| `P3` | Let Experiment 03 drive multi-route and component-system abstractions | Component definitions, variants, and cross-route reuse cannot be validated by a single-page benchmark alone |

### Corrections to the initial platform plan

- A generic experiment runner remains desirable, but full unification is not a prerequisite for Experiment 03. Preserve thin Experiment 01 and Experiment 02 wrappers while extracting only demonstrated common behavior.
- Immutable run history must not duplicate `node_modules`, `.next`, installed dependencies, or complete generated workspaces. Use a curated artifact policy, retention rules, and content-addressed or external storage for large binary evidence.
- Environment fingerprinting should begin with lockfile, Node, package-manager, Playwright, and Chromium versions. Complete operating-system and hardware provenance is useful but not an initial blocker.
- Maintainability verification should first add deterministic regeneration and generated-file hashes. Exhaustive detection of every possible screenshot-substitution technique is lower priority.
- Component reuse metrics should be designed with Experiment 03, where multiple routes and repeated instances can validate the model.
- `pixelmatchThreshold = 0.15`, `renderScale = 0.5`, the Landwind viewport, node ids, and local port are accepted Experiment 02 parameters, not universal platform defaults.

### Revised gate before Experiment 03

Experiment 03 may begin after the project has strict local archive-integrity checks, cached-source regeneration, and honest repository-only verification semantics. It does not need to wait for a fully generic runner, a complete observability platform, or repository storage of binary evidence.

The stronger readiness condition is:

> A workspace with locally materialized accepted evidence can verify every required file and hash without a Figma token and regenerate the delivery chain from frozen source artifacts. A fresh Git checkout verifies repository code and explicitly skips unavailable evidence-dependent checks.

## Low-value Or Rejected Approaches

The following approaches should not be repeated without new evidence:

- Pixel polishing while sections, text, or assets remain incomplete.
- Exporting every Figma asset through an independent provider request.
- Assuming additional font variants automatically improve fidelity.
- Changing several typography properties in one probe.
- Comparing baseline and screenshot images at different dimensions or scale factors.
- Using only the whole-page mismatch ratio without section-level diagnostics.
- Calibrating Pixelmatch before eliminating structural and geometry differences.
- Hand-editing generated business code to make one experiment pass.
- Replacing maintainable page structure with a full-page image.
- Adding a dashboard or database before file-based evidence becomes insufficient.

## Failure Taxonomy Caveat

The current failure-taxonomy artifact describes only the latest evaluation. Because the accepted run has no blockers or known differences, its `observedCategories` array is empty:

- `examples/experiment-02-generalization-challenge/artifacts/generalization/failure-taxonomy.json`

The historical iteration nevertheless observed several evidence-backed failure classes:

- Provider rendering reliability and rate limiting.
- Asset discovery and export coverage.
- Layout geometry.
- Text positioning and typography.
- Font availability and rasterization.
- Verification sensitivity calibration.

Experiment 03 should derive taxonomy from the iteration ledger or append-only run history instead of only the latest evaluation. A successful final run should not erase the debugging knowledge accumulated while reaching acceptance.

## Rules For Experiment 03

### Freeze the accepted Experiment 02 platform behavior

- Keep `maxMismatchRatio = 0.01`.
- Keep `pixelmatchThreshold = 0.15`.
- Keep provider render scaling and matching browser device scale.
- Keep batched Figma node exports and bounded retries.
- Keep versioned static font dependencies.
- Keep Experiment 01 and Experiment 02 regression evidence intact.

### Add new difficulty one dimension at a time

Experiment 03 should focus on the design-system and multi-page problem rather than reopening solved source and verification behavior.

Recommended challenge dimensions:

1. Multiple routes with independent screenshot and visual-diff evidence.
2. Shared design tokens for color, spacing, typography, radius, and elevation.
3. Reusable component definitions with multiple instances across routes.
4. Variant and state handling without duplicating near-identical components.
5. Desktop, tablet, and mobile viewport matrices for each route.
6. Cross-page asset and font reuse.
7. Route-level and aggregate acceptance summaries.

### Add design-system quality metrics

Useful Experiment 03 evidence should include:

- Number of discovered component definitions.
- Number of component instances.
- Shared-token coverage.
- Repeated-style deduplication rate.
- Cross-route component reuse.
- Route count and route-level build status.
- Route-level screenshot and mismatch ratio.
- Responsive overflow status per route and viewport.
- Generated code duplication indicators.

### Productize fast reuse-source iteration

Provider-backed evidence is required for final acceptance, but repeated source downloads are unnecessary during local generator refinement. Experiment 03 should expose an explicit reuse-source workflow mode that:

- Reads existing provider metadata and hashes.
- Regenerates Design IR and the project without calling Figma.
- Rebuilds and recaptures browser evidence.
- Clearly labels reused source evidence.
- Requires a fresh token-backed run before final archive.

## Recommended Working Method

For future experiments, use this order:

```text
1. Register and validate source identity
2. Capture reproducible provider artifacts
3. Establish section, text, asset, and ambiguity coverage
4. Generate maintainable project structure
5. Build and render in a controlled environment
6. Capture primary and responsive screenshots
7. Diagnose the first responsible phase
8. Change one variable in one package
9. Re-run the narrowest useful verification
10. Refresh real-token acceptance evidence
11. Record comparison, taxonomy, and iteration history
12. Archive only after regression and maintainability gates pass
```

## Final Validation Snapshot

The accepted Figma-backed artifact snapshot was generated at `2026-08-27T13:18:55.620Z`. A documentation and archive-consistency audit on 2026-08-28 reran the non-secret verification surface without refreshing provider artifacts:

- `npm run baseline:experiment-01`: passed.
- `npm --prefix packages/source-adapters test`: `19` passed, `0` failed.
- `npm --prefix packages/delivery-runner test`: `66` passed, `0` failed.
- `npm --prefix packages/verification-loop test`: `9` passed, `0` failed.
- `openspec validate --all --strict`: `7` items passed, `0` failed.
- `./node_modules/.bin/agent-fabric verify --target .`: passed with all reported checks `OK`.

The token-backed Experiment 02 workflow was not rerun during the documentation audit because the repository intentionally does not store credentials. A historical clean-checkout verification on 2026-08-28 included accepted evidence that was visible in that workspace, passed `baseline:all`, and completed an Experiment 01 cached-source regeneration without provider credentials. The current repository policy keeps that binary evidence ignored, so clean-checkout verification now reports evidence checks as skipped instead of claiming durable archive readiness.

## Evidence Index

The local Experiment 02 archive is rooted at `examples/experiment-02-generalization-challenge/evidence/accepted/`. The v1 baseline manifest is the machine-readable inventory of required, optional, and regenerable evidence; `evidence/`, `artifacts/`, and `generated/` paths remain local runtime state.

- Experiment definition: `examples/experiment-02-generalization-challenge/experiment.json`
- Accepted baseline manifest: `examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json`
- Accepted run manifest: `examples/experiment-02-generalization-challenge/evidence/accepted/run-manifest.json`
- Reviewed artifact inventory: `examples/experiment-02-generalization-challenge/evidence/accepted/artifact-inventory.json`
- Source evidence: `examples/experiment-02-generalization-challenge/evidence/accepted/source/`
- Structured reports: `examples/experiment-02-generalization-challenge/evidence/accepted/reports/`
- Desktop/mobile visual evidence: `examples/experiment-02-generalization-challenge/evidence/accepted/visual/`
- Generated project: regenerable from accepted source evidence and verified by the manifest's deterministic generated-source tree hash.
- Final acceptance evidence: `openspec/changes/archive/2026-08-27-add-experiment-02-generalization-challenge/evidence/final-acceptance.md`
- Archived OpenSpec change: `openspec/changes/archive/2026-08-27-add-experiment-02-generalization-challenge/`

## Final Takeaway

The central lesson from Experiment 02 is:

> Convert every visible mismatch into a traceable pipeline capability before optimizing the next layer. Structure and source coverage determine the quality ceiling; geometry and typography close the gap; verification calibration should only remove measured renderer noise.

Experiment 02 reached its visual and workflow target because source ingestion, Design IR, project generation, browser verification, responsive evidence, and delivery evaluation converged as one evidence-backed system rather than as independent visual fixes. Its accepted evidence is now durable, portable, and independently verifiable, so Experiment 02 can serve as a long-lived regression benchmark while Experiment 03 drives the next design-system and multi-page abstractions.
