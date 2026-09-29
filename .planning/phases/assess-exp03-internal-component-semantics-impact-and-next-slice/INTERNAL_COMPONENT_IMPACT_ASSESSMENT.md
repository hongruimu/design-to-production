# Internal Component Semantics Impact Assessment

## Scope

- Change: `assess-exp03-internal-component-semantics-impact-and-next-slice`
- Work mode: `promotion-readiness`
- Output-affecting: no
- Package edits allowed: no
- Decision outcome: `split-required`
- Next OpenSpec candidate: `recover-exp03-figma-instance-component-source-evidence`

## Evidence Consumed

- Archived change: `openspec/changes/archive/2026-09-21-extract-exp03-internal-component-semantics-for-fallback-sections/`
- GSD evidence: `.planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/INTERNAL_COMPONENT_SEMANTICS.md`
- Verification evidence: `.planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/VERIFICATION.md`
- Source-consumption report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`
- Design IR page artifacts: `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`
- Provider source artifact: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json`

## Characterized Metrics

| Metric | Value | Interpretation |
| --- | ---: | --- |
| Design IR page/viewport artifacts | 14 | Full configured Experiment 03 matrix is available for source-consumption assessment. |
| Total sections | 110 | Assessment covers the complete configured page/viewport set. |
| Source-backed sections | 7 | Broad section-level semantic coverage is still low. |
| Degraded/fallback-backed sections | 103 | Raster fallback remains dominant at Design IR level. |
| Extracted internal components | 28 | Movement exists, but it is concentrated in repeated announcement/cookie-like bars. |
| Extracted internal text facts | 14 | Text fact movement is narrow and mostly cookie copy. |
| Extracted action labels | 14 | Action movement exists but includes generic placeholder-like `Your Text` labels. |
| Internal asset classifications | 0 | Asset/vector semantic readiness did not move. |
| Remaining `internal component semantics unavailable` | 75 | High-volume blocker remains. |
| Aggregate component recognition | 77/77 | Ratio is bounded after denominator fix, but this does not mean broad compile readiness. |
| Aggregate text DOM readiness | 56/63 | Text readiness improved, but broad section/component readiness remains incomplete. |

## Residual Blockers

| Blocker | Evidence | Impact |
| --- | --- | --- |
| Internal facts are narrow | Extracted facts repeat across Announcement Bar / cookie-like sections. | Downstream compile would likely duplicate previous Text/Action work rather than unlock major new semantic sections. |
| Generic placeholder labels | Several action labels are `Your Text`. | Unsafe to treat as user-facing semantic intent without stronger source evidence. |
| Header/Footer source child evidence is shallow | Sampled `Top navigation` and `Footer` source nodes contain child containers with no nested text or component-property facts. | Generator cannot compile real nav/footer DOM from current facts without inventing content. |
| Hero/Feature/CTA source children are often absent | Sampled Hero, Feature, and CTA sections have `childCount: 0` in Design IR source-node summaries. | Broad semantic generation remains blocked upstream. |
| Internal asset movement is zero | Internal asset classifications remain `0`. | Asset-vs-raster retirement cannot be selected from this evidence. |
| Fallback reliance is unchanged | 103/110 sections remain fallback-backed. | This assessment cannot claim fallback reduction or final acceptance. |

## Candidate Scoring

Scale: 1 low / unsafe, 5 high / strong.

| Candidate | Owner Stage | Expected Metric Movement | Compile Determinism | Visual Risk | Migration Safety | Blockers | Decision |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| Compile covered internal component facts downstream | `project-generator` | 1 | 2 | 3 | 3 | facts are mostly announcement/cookie-like, some placeholder labels, no asset/layout breadth | rejected for now |
| Recover Figma instance/component source evidence | `source-adapters` + `design-understanding` | 5 | 4 | 5 | 4 | may require provider/token run; must remain evidence-only until later generator change | selected next split |
| Extract asset/vector semantics from current evidence | `design-understanding` | 2 | 2 | 4 | 4 | current internal asset classifications are `0`, likely source evidence is insufficient | deferred |
| Extract layout/style semantics from current evidence | `design-understanding` | 3 | 2 | 3 | 3 | too broad without recovered component children | deferred |
| Run discovery probe | workflow/probe | 2 | 2 | 3 | 3 | candidate blocker is source evidence availability, not generator ranking | deferred |
| No-selection / more-evidence-required | planning | 0 | 5 | 5 | 5 | would avoid risk but provide no concrete next step | not selected because a source-evidence split is identifiable |

## Decision

Outcome: `split-required`.

The next safe candidate is `recover-exp03-figma-instance-component-source-evidence`.

Rationale:

- The latest extraction proved the semantic extraction seam works, but the usable facts are too narrow for another downstream generator implementation.
- The dominant blocker has shifted from extractor logic alone to source evidence depth: many high-value sections expose empty or shallow instance/container children in the current source artifact.
- A downstream generator slice would have to invent navigation, footer, hero, feature, CTA, FAQ, or asset structure from screenshot/raster evidence, which violates the semantic-generation direction.
- The smallest safe next move is to recover richer Figma instance/component source evidence and then re-run semantic extraction/assessment.

## Next Candidate Contract

`recover-exp03-figma-instance-component-source-evidence` should be an implementation-iteration change with a narrow evidence-only scope.

Expected scope:

- Recover or preserve deeper Figma instance/component source evidence for Experiment 03 reusable sections such as Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks.
- Prefer provider-backed source artifacts when credentials are available; if user token is required, stop and provide exact commands.
- Keep generated pages, project-generator behavior, accepted baselines, screenshots, visual thresholds, and promotion claims unchanged.
- Produce refreshed source-preparation/source-consumption evidence showing whether header/footer/hero/feature/CTA/FAQ source nodes now contain usable child text/action/asset/component facts.

Expected allowed claims:

- Richer source evidence exists for covered Figma instances/components.
- Design IR/source-consumption can or cannot use the recovered evidence.
- The next downstream generator slice is now better informed, or remains blocked.

Expected forbidden claims:

- Generated output changed.
- Raster fallback reduced.
- Visual mismatch improved.
- Stable mismatch reduction is proven.
- A generator capability is promoted.
- Accepted baseline replacement occurred.
- Final broad Experiment 03 acceptance or global generator improvement is achieved.

## Rejected Alternatives

- Direct `project-generator` implementation: rejected because current facts are too narrow and duplicate the announcement/cookie Text/Action area already handled by earlier changes.
- Direct asset/vector fallback retirement: rejected because internal asset classifications are currently zero.
- Mobile fallback retirement: rejected because previous evidence classified mobile visual risk as deferred and no new mobile layout facts were produced.
- Broad layout/style reconstruction: rejected as too large and likely to become a layout compiler rewrite.
- Baseline sync or promotion: rejected because this evidence is source-understanding movement only.

## Allowed Claims

- A post-internal-component semantics impact assessment exists.
- Current evidence is insufficient for a safe downstream generator implementation slice.
- The next safe action is to recover deeper Figma instance/component source evidence before selecting another output-affecting generator change.

## Forbidden Claims

- Do not claim package implementation.
- Do not claim generated page output changed.
- Do not claim raster fallback reduction.
- Do not claim visual mismatch improvement or stable mismatch reduction.
- Do not claim generator promotion.
- Do not claim accepted baseline replacement.
- Do not claim final broad Experiment 03 acceptance.
- Do not claim global generator improvement.
