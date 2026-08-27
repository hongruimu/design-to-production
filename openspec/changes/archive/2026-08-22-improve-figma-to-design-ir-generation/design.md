## Context

See `proposal.md` for motivation. The baseline workflow can now produce source metadata, Design IR, generated projects, screenshots, visual diffs, deploy dry-run manifests, and delivery reports. The current generated Experiment 01 page is still a one-section placeholder-style page, while the Figma baseline is a multi-section landing page.

Implementation must respect Agent Fabric project boundaries. Each package slice must write only inside its selected project scope, except OpenSpec task checkboxes. The existing delivery workflow entrypoint remains the acceptance surface; this change improves the quality of the artifacts flowing through it rather than replacing the workflow.

The current evidence shows two separate concerns:

1. Generation quality: Design IR and project generation do not represent the source page.
2. Local runner reliability: Playwright dependency handling, server startup, and port selection still require cleanup.

This design addresses generation quality. Runner reliability may be captured as follow-up work unless it prevents the workflow from producing screenshot evidence at all.

## Goals / Non-Goals

**Goals:**

- Prefer API-backed Figma node-tree evidence for generation-quality work.
- Preserve generation-relevant source structure from Figma instead of relying on minimal example fixtures.
- Extend Design IR to represent major Experiment 01 sections, visible content, token candidates, layout hints, asset references, and ambiguity notes.
- Extend project generation to render a multi-section, asset-backed Next.js page from Design IR.
- Remove broken placeholder asset behavior for Figma-derived visuals.
- Use the existing workflow evidence to measure visual improvement and record remaining known differences.

**Non-Goals:**

- Do not target pixel-perfect output in this change.
- Do not implement automatic visual repair.
- Do not replace the generated site with a single full-page screenshot.
- Do not build a Figma plugin, SaaS dashboard, OAuth setup, hosting platform, or deployment provider integration.
- Do not productize all browser-runner reliability concerns in this change unless required for evidence generation.

## Decisions

### Decision 1: Improve source completeness before generation heuristics

Use Figma API node-tree artifacts as the preferred input for quality work. The `source-adapters` slice should verify that generation-relevant fields are preserved when the provider returns them: hierarchy, children, text, fills, absolute bounds, effects, corner radius, constraints, image references, and component metadata.

Alternative considered: infer the page from the rendered PNG only. Rejected because image-only inference would require a separate vision system and would not preserve source traceability or maintainable semantic output.

### Decision 2: Keep Design IR framework-independent but richer

Design IR should gain enough section, layout, token, and asset-reference structure for generation without importing Next.js concepts. Section kinds should be semantic or intent-based, such as header, hero, product preview, feature grid, testimonial, CTA, and footer. Unknown regions should remain represented as ambiguous sections or asset-backed regions instead of being dropped.

Alternative considered: add Next.js component names directly into Design IR. Rejected because it would couple design understanding to one generator target and violate the project boundary constraints.

### Decision 3: Use asset-backed generation for complex visuals

Project generation should combine semantic HTML/CSS for structure and content with copied or referenced assets for complex visual regions. Terminal cards, globe/network illustrations, integration icon clusters, avatars, decorative gradients, logos, and icons can be asset-backed in the first milestone.

Alternative considered: recreate every Figma vector and effect in CSS immediately. Rejected because it would make the first quality milestone too broad and fragile. Alternative considered: use the full Figma frame image as the web page. Rejected because it fails maintainability and accessibility goals.

### Decision 4: Measure quality with layered evidence

Keep the existing visual diff threshold at `0.01` and do not treat the first quality milestone as full readiness unless it passes. Add milestone evidence that shows section coverage, asset coverage, broken asset requests, and mismatch ratio improvement. The first mismatch target is below `0.25`, but reports must still record review gates when visual diff exceeds the configured threshold.

Alternative considered: loosen the threshold for this experiment. Rejected because it would hide generation gaps rather than improving generated output.

### Decision 5: Split implementation by project boundary

Implement in package-scoped slices:

1. `source-adapters`: source completeness and fixture coverage.
2. `design-understanding`: multi-section Design IR and ambiguity evidence.
3. `project-generator`: asset-backed multi-section generation.
4. `delivery-runner`: workflow evidence check and final quality report linkage.

`agent-environment` and `verification-loop` should remain follow-up reliability work unless the quality workflow cannot produce screenshot evidence.

Alternative considered: implement all logic in `delivery-runner`. Rejected because it would bypass the intended package responsibilities and make generated quality harder to test independently.

## Risks / Trade-offs

- Figma node hierarchy may not map cleanly to semantic sections → Preserve ambiguity notes and asset-backed regions instead of dropping content.
- API fixtures may diverge from live Figma responses → Use representative fixtures and keep source metadata/version fields for debugging.
- Asset-backed output can drift toward screenshot-like implementation → Prohibit full-page screenshot substitution and require semantic page sections for text and layout.
- Initial mismatch may remain above `0.25` because complex visual regions are deferred → Record known differences and review gates rather than weakening visual thresholds.
- Generator changes may overfit Experiment 01 → Keep section kinds and asset contracts general enough for future landing pages, while using Experiment 01 as the acceptance fixture.
- Browser-runner issues can obscure generation-quality results → Use the existing workflow when it can capture screenshots; otherwise pause and create a separate runner reliability change.

## Migration Plan

1. Add source fixture tests and source completeness behavior without changing existing metadata compatibility.
2. Extend Design IR types and tests while preserving existing fields consumed by project generation and delivery reports.
3. Extend generator behavior to support richer Design IR; keep current minimal generation path compatible for simple IR inputs.
4. Run the existing delivery workflow for Experiment 01 and compare quality evidence before and after.
5. If the output regresses or artifacts become unusable, roll back by reverting the package slice that introduced the regression; source and delivery artifacts remain traceable for debugging.

## Open Questions

- Which Figma regions should be asset-exported as one region versus reconstructed as nested HTML/CSS can be decided per fixture during implementation, as long as the full-page screenshot substitution guardrail is preserved.
- The exact mismatch ratio target after the first implementation may be tightened later after API-backed node-tree coverage is verified.
