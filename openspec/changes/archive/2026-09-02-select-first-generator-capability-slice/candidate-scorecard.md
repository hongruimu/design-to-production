# Candidate Scorecard: select-first-generator-capability-slice

## Scoring Method

Scores use a 0-5 scale per dimension and the OpenSpec-approved weights:

- Visual-fidelity impact: 30%
- Recurrence: 20%
- Cross-design relevance: 20%
- Observability and testability: 15%
- Semantic readiness: 10%
- Migration safety: 5%

Weighted score is reported on a 0-5 scale. Evidence is intentionally limited to accepted Experiment 01/02 artifacts and current generator code paths.

## Candidate Pool

| Candidate | Visual 30% | Recurrence 20% | Cross-Design 20% | Observable 15% | Semantic 10% | Safety 5% | Weighted | Evidence Summary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Font Metrics and Fallback | 5 | 5 | 5 | 4 | 4 | 3 | 4.60 | Exp01/02 have 29 and 114 text nodes; both accepted mismatch ratios are close to the 1% threshold; generator already has font assets and a centered fallback offset. |
| Text Wrapping | 5 | 5 | 5 | 4 | 3 | 3 | 4.50 | Text is fully mapped in both experiments, but line-break intent is not yet an explicit stable IR contract. |
| Asset Crop and Object Fit | 4 | 4 | 4 | 5 | 4 | 5 | 4.20 | Asset evidence is strong: Exp02 has 42/42 exported assets and no missing placeholders; generator already copies renderable assets and uses object-fit behavior. |
| Absolute Region | 5 | 4 | 3 | 5 | 2 | 2 | 3.85 | Existing page-coordinate rendering drives current accepted fidelity, but improving it first risks reinforcing page-specific absolute positioning. |
| Responsive Reflow | 4 | 3 | 4 | 4 | 2 | 3 | 3.55 | Exp02 has desktop/mobile no-overflow evidence, but generalized responsive intent is not yet explicit enough. |
| Sizing Constraints | 4 | 3 | 4 | 4 | 2 | 3 | 3.50 | Source bounds exist, but constraints/anchors are not first-class enough to support a safe first implementation. |
| Alignment and Distribution | 4 | 3 | 4 | 3 | 2 | 3 | 3.35 | Layout intent includes alignment, but detailed distribution evidence is not yet isolated from absolute coordinates. |
| Container | 3 | 4 | 4 | 3 | 3 | 4 | 3.45 | Useful as a semantic wrapper, but too broad as the first fidelity-improving slice. |
| Stack | 3 | 4 | 4 | 3 | 3 | 4 | 3.45 | Common layout primitive, but current evidence does not show it is the first mismatch limiter. |
| Row | 3 | 4 | 4 | 3 | 3 | 4 | 3.45 | Present in navigation/header/footer patterns, but should follow a clearer layout contract. |
| Grid | 3 | 4 | 4 | 3 | 3 | 3 | 3.40 | Relevant to feature/pricing sections, but more structural and riskier than text calibration. |
| Wrap | 3 | 3 | 4 | 3 | 2 | 3 | 3.05 | Responsive wrapping matters, but current IR does not clearly separate wrap intent from generic responsive fallback. |
| Responsive Reorder | 3 | 2 | 3 | 3 | 2 | 2 | 2.65 | Hero-specific mobile ordering exists, but generalized reorder intent is under-specified. |
| Mask and Clipping | 3 | 2 | 3 | 3 | 2 | 3 | 2.80 | Important for advanced visuals, but current accepted evidence does not isolate it as a first recurring blocker. |
| Layering and Z-order | 4 | 3 | 3 | 4 | 2 | 3 | 3.45 | Current CSS uses z-indexed positioned elements; evidence is not yet enough to select it over text. |
| Background and Visual Effects | 3 | 3 | 3 | 4 | 3 | 4 | 3.30 | Current generator supports background layers, gradients, shadows, and special decorations; not first limiting factor. |
| Repeated Component Composition | 3 | 3 | 4 | 3 | 2 | 3 | 3.20 | Relevant to pricing/FAQ/testimonials, but component semantics are not yet strong enough for a first slice. |
| Design Token Emission | 3 | 4 | 4 | 4 | 3 | 4 | 3.65 | Cross-cutting and maintainable, but visual-fidelity impact is less direct than text rendering for the first slice. |

## Ranking

1. Font Metrics and Fallback — 4.60
2. Text Wrapping — 4.50
3. Asset Crop and Object Fit — 4.20
4. Absolute Region — 3.85
5. Design Token Emission — 3.65

## Selection Pressure

- The top two candidates are text-related and supported by both experiments.
- Font Metrics and Fallback is selected over Text Wrapping because current Design IR already carries font family, size, line height, weight, source bounds, and font asset references, making the first implementation seam narrower.
- Text Wrapping remains a near-follow-up because wrapping behavior depends on stable font metrics and line-height behavior.
- Layout Stack is not selected by default because it is foundational but not proven as the first mismatch limiter by current accepted evidence.
- Responsive Reflow is deferred because current responsive evidence primarily proves no horizontal overflow, not explicit responsive intent.

## Unclassified Review

- `UNC-001` region-level mismatch attribution is non-blocking because the selected slice is narrow, testable, and does not claim to solve all visual mismatch.
- `UNC-002` responsive intent remains unclassified for future responsive capability work and is out of scope for the selected text metrics slice.
- `UNC-003` source-backed visual-region dependence remains a guardrail for later asset/layout work and must not be weakened by the selected text capability.

