## Context

See `proposal.md` for motivation. The current real-token Experiment 01 run is API-backed, has 6 discovered/generated sections, 12 provider-exported assets, 11 generated assets, 0 failed exports, 0 broken asset requests, and `mismatchRatio=0.0130`. The remaining mismatch is concentrated in `hero_top`, `feature`, `footer`, and `hero_orbit`.

The previous change already added recursive section extraction, provider-backed node exports, source-positioned rendering, text metric preservation, gradient/blur backgrounds, and source-backed asset bounds fitting. This change should not undo those behaviors or collapse the output into a screenshot.

## Goals / Non-Goals

**Goals:**

- Improve hero and feature composite visual-region coverage where exported nodes contain nested decorative visuals, cards, labels, and transparent effects.
- Link provider exports by visual ownership when direct parent/child section matching is insufficient.
- Suppress duplicated nested content only when covered by a provider-backed visual-region export.
- Measure every slice against the current `0.0130` real-token baseline.

**Non-Goals:**

- Do not change the visual diff threshold to pass artificially.
- Do not replace the full page or full section with a screenshot when primary semantic content would be lost.
- Do not introduce new hosted services, Figma OAuth, or unrelated package-management changes.
- Do not hand-edit generated business page output as the fix.

## Decisions

### Decision: Improve ownership/linking before adding more exports

The current evidence already includes 12 provider exports, but one exported node (`201:71`) remains unlinked and the largest residuals are in composite regions. The first implementation slice should improve linking/ownership heuristics using section overlap and source node ancestry before expanding the export list.

Alternative considered: add many new export node ids first. This risks masking the root cause and increasing duplicate rendering without improving the IR ownership model.

### Decision: Keep semantic exclusions explicit and bounded

Generated output should only suppress nested text/icons when a visual-region export covers those nodes. Primary headings, body copy, and calls to action outside the composite bounds stay semantic.

Alternative considered: render composites over everything in the section. This could reduce mismatch but would violate maintainability and the existing no-full-screenshot guardrail.

### Decision: Use reuse-source workflow for fast local evidence, then require real-token confirmation

Implementation slices can use the latest real-token metadata in `reuse` mode to validate generator/IR behavior quickly. Completion evidence still requires a token-backed workflow run when source artifacts or export selection changes.

Alternative considered: require a real-token run after every small patch. That slows iteration and makes it harder to isolate generator-only effects.

## Risks / Trade-offs

- Overlap heuristics may link an export to the wrong section → require tests for competing sections and ambiguous fallback.
- Suppressing covered nodes may hide content that should remain semantic → preserve primary content outside export bounds and add tests for that boundary.
- Additional exports can improve pixels but reduce maintainability if overused → only add exports after linking/coverage evidence shows they are necessary.
- Browser/font rendering differences may remain after composite fixes → keep the strict `0.01` gate and record region-level follow-ups.
