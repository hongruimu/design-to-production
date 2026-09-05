# Capability Selection Decision From Region Attribution

## Decision Summary

- **Outcome:** `select-for-implementation`
- **Selected next implementation candidate:** `Layout Stack / Repeated Section Composition`
- **Selected scope:** repeated, card/grid-like section composition for high-residual sections such as Pricing, Features, and Testimonials.
- **Not selected:** broad Layout Stack platform, Typography promotion, Responsive Constraints follow-up, Asset and Vector Handling, Token and Theme Emission, Source/Design IR gap follow-up.
- **Status boundary:** selected for a future implementation change only; not implemented, not promoted, not proven to reduce mismatch stably, and not accepted as a baseline replacement.

## Evidence Inventory

| Evidence | Path | Decision Use |
| --- | --- | --- |
| Region attribution interpretation | `.planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md` | Primary human-readable attribution source |
| Region attribution JSON | `.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json` | Machine-readable region/component totals |
| Region attribution verification | `.planning/phases/add-region-level-residual-attribution-evidence/VERIFICATION.md` | Confirms evidence was derived without output mutation |
| Project generator roadmap | `docs/architecture/project-generator-system-roadmap.md` | Confirms capability lifecycle and hard gates |
| Capability adversarial review | `docs/architecture/project-generator-capability-system-adversarial-review.md` | Provides weighted scoring model and anti-bias rules |
| Generator selection spec | `openspec/specs/generator-capability-selection/spec.md` | Provides selection contract and `unclassified` blocking rules |

## Prior Capability Boundary

Responsive Constraints is already implemented as a bounded generator capability, but it is not promoted and does not prove stable mismatch reduction. It remains visually safe under covered Experiment 02 evidence, while generated-source baseline replacement and promotion remain separate decisions.

This decision does not change the Responsive Constraints implementation status and does not replace accepted baselines.

## Region Evidence Characterization

| Candidate Hint | Regions | Mismatch Pixels | Share of Total | Interpretation |
| --- | ---: | ---: | ---: | --- |
| Layout Stack | 3 | 9,555 | 54.49% | Largest clear region-level cluster; concentrated in Pricing, Features, and Testimonials. |
| Unclassified region hint | 4 | 5,362 | 30.58% | Social proof, FAQ, CTA, and Customer logos need follow-up mapping but do not have missing bounds. |
| Responsive Constraints | 3 | 2,617 | 14.93% | Header, Hero, and Footer residuals exist, but Responsive Constraints was just implemented and is not the dominant new cluster. |

## Component Evidence Characterization

| Component Hint | Components | Mismatch Pixels | Interpretation |
| --- | ---: | ---: | --- |
| Typography | 101 | 14,116 | High supporting signal, but component evidence overlaps region evidence and may reflect layout-induced text wrapping or vertical alignment, not purely font metrics. |
| Asset and Vector Handling | 14 | 1,348 | Present but lower residual concentration than layout/text clusters. |
| Unclassified component hint | 15 | 1,224 | Mostly labels/buttons; useful as guardrail for implementation but insufficient as primary selection target. |
| No residual/no hint | 34 | 0 | Does not affect ranking. |

## Weighted Candidate Scoring

Scores use the approved weights: visual-fidelity impact 30%, recurrence 20%, cross-design relevance 20%, observability/testability 15%, semantic readiness 10%, migration safety 5%. Scores are on a 0-5 scale.

| Candidate | Visual Impact | Recurrence | Cross-Design | Observability | Semantic Readiness | Migration Safety | Weighted Score | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Layout Stack / Repeated Section Composition | 4.5 | 4.0 | 4.0 | 4.0 | 3.5 | 3.5 | 4.08 | Select for implementation |
| Typography Stabilization Follow-up | 3.5 | 3.5 | 4.0 | 4.5 | 4.0 | 4.0 | 3.78 | Reject for next slot; keep as guardrail/runner-up |
| Responsive Constraints Follow-up | 2.0 | 2.0 | 3.5 | 4.0 | 3.5 | 4.0 | 2.80 | Reject for next slot; existing seam already covers first pass |
| Source / Design IR Gap Follow-up | 2.8 | 2.0 | 3.0 | 2.5 | 2.0 | 3.0 | 2.66 | Reject for next slot; no missing-bounds blocker in current report |
| Token and Theme Emission | 1.8 | 2.5 | 3.5 | 3.0 | 3.0 | 3.5 | 2.58 | Reject for next slot |
| Asset and Vector Handling | 1.5 | 2.0 | 3.0 | 3.5 | 4.0 | 4.0 | 2.58 | Reject for next slot |

## Unclassified Review

### Region-hint `Unclassified`

| Region | Mismatch Pixels | Reason It Does Not Block Selection | Follow-up Constraint |
| --- | ---: | --- | --- |
| Social proof | 2,829 | It is high-impact, but the selected implementation target is the clear repeated section composition cluster; selection does not claim Social proof will be fixed. | Future Layout Stack implementation must report per-region delta so Social proof does not hide regressions. |
| FAQ | 2,174 | It can influence future ranking, but it does not invalidate the largest clear Layout Stack cluster when scoped narrowly. | Future implementation must keep FAQ as a monitored holdout/guardrail region. |
| CTA | 325 | Low enough residual share that it cannot change the top candidate ranking. | Keep as non-blocking evidence. |
| Customer logos | 34 | Low residual share and likely asset/vector-specific; cannot change ranking. | Keep as non-blocking evidence. |

### Blocking Decision

`Unclassified` region hints do not block this selection because:

1. The report has `0` missing-bounds `unclassified` findings and `0` unattributed pixels.
2. The selected scope is narrow: repeated/card/grid-like section composition, not all residual layout or all sections.
3. The clear Layout Stack region cluster alone accounts for `9,555` residual pixels, more than the complete `Unclassified` region-hint set of `5,362` pixels.
4. The decision does not claim promotion or mismatch improvement; the future implementation must prove effects with fresh visual diff and per-region delta.

## Rejected Alternatives

### Direct Typography Follow-up

Rejected as next slot because the component-level Typography signal overlaps layout-heavy sections and can be caused by layout width, wrapping, vertical spacing, or font metrics. Typography should remain a guardrail in the Layout Stack implementation rather than the primary next capability.

### Direct Responsive Constraints Follow-up

Rejected as next slot because the previous implementation already addressed the first Responsive Constraints seam and the remaining Responsive-tagged residual share is materially smaller than the Layout Stack cluster.

### Source / Design IR Gap First

Rejected as next slot because the current region attribution report has complete region attribution, no missing bounds, and no unattributed pixels. Source/Design IR gaps remain possible but are not the current blocker.

### Asset, Vector, Token, Or Theme First

Rejected as next slot because the residual evidence is lower and less concentrated than Layout Stack or Typography.

## Follow-up Implementation Contract

A future implementation change may be initialized for `implement-layout-stack-repeated-section-composition`, subject to these requirements:

- Treat Layout Stack as an implementation candidate, not a promoted capability.
- Scope the first seam to repeated/card/grid-like section composition and avoid a broad layout compiler rewrite.
- Preserve legacy fallback for sections outside the input predicate.
- Define input predicate from Design IR section kind, layout intent, child/card repetition, spacing, alignment, and bounds confidence.
- Do not use experiment id, Figma file key, node id, page name, or benchmark-specific branches.
- Run fresh generated project artifacts, browser render, target/generated screenshots, visual diff, threshold, viewport, command, timestamp, and result.
- Include per-region delta reporting for Pricing, Features, Testimonials, Social proof, FAQ, Header, Hero, and Footer.
- Include generated-source drift classification and keep accepted baseline replacement separate.
- Keep Typography, Responsive Constraints, Asset/Vector, and Token/Theme effects as guardrails rather than promotion claims.

## Decision Output

- **Primary decision:** `select-for-implementation`.
- **Selected capability:** `Layout Stack / Repeated Section Composition`.
- **Suggested next change id:** `implement-layout-stack-repeated-section-composition`.
- **Decision confidence:** medium-high for selecting the next implementation candidate; low for any promotion or stable improvement claim.

## Allowed Claims

- A governed selection decision selected `Layout Stack / Repeated Section Composition` as the next implementation candidate.
- The decision consumed region residual attribution evidence and weighted candidate scoring.
- The selected candidate is follow-up-ready for a separate implementation change.

## Forbidden Claims

- Do not claim Layout Stack has been implemented.
- Do not claim Layout Stack is promoted or stable.
- Do not claim stable mismatch reduction.
- Do not claim generated output changed or improved.
- Do not claim accepted baseline replacement.
- Do not claim global generator improvement.
- Do not claim this decision satisfies the Visual Diff Hard Gate for a future output-affecting implementation.
