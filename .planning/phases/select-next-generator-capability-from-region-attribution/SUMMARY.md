# Summary

## Completed

- Produced `.planning/phases/select-next-generator-capability-from-region-attribution/CAPABILITY_SELECTION_DECISION.md`.
- Consumed region-level residual attribution evidence from `.planning/phases/add-region-level-residual-attribution-evidence/`.
- Scored candidate capabilities with the approved weighted criteria.
- Reviewed high-impact region-hint `Unclassified` records.
- Completed OpenSpec tasks for this non-output selection decision.

## Decision

- Outcome: `select-for-implementation`.
- Selected next implementation candidate: `Layout Stack / Repeated Section Composition`.
- Suggested next change id: `implement-layout-stack-repeated-section-composition`.
- Decision confidence: medium-high for implementation-candidate selection; low for promotion or stable mismatch-improvement claims.

## Why This Candidate

- Layout Stack-hinted regions account for `9,555` of `17,534` residual pixels, the largest clear region-level cluster.
- The evidence concentrates in repeated/card/grid-like sections: Pricing, Features, and Testimonials.
- Typography remains a runner-up and must be a guardrail because component-level text residuals overlap layout-heavy sections.
- Region-hint `Unclassified` records do not block this scoped selection, but they block broad Layout Stack claims and must be monitored as per-region delta guardrails.

## Claim Boundaries

- Allowed claim: Layout Stack / Repeated Section Composition is selected as the next implementation candidate.
- Allowed claim: the decision consumed region attribution evidence and weighted scoring.
- Forbidden claim: Layout Stack is implemented.
- Forbidden claim: Layout Stack is promoted or stable.
- Forbidden claim: stable mismatch reduction.
- Forbidden claim: accepted baseline replacement.
- Forbidden claim: generated output or global generator behavior improved.

## Next Safe State

- Handoff completion can be checked after recorded evidence.
- If handoff completion passes, the next safe state is `ready-to-archive`.
- After archive, the next requirement can initialize `implement-layout-stack-repeated-section-composition` with Visual Diff Hard Gate requirements.
