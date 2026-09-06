# Design: decide-generator-capability-promotion-after-dependency-determinism

## Intent

This change is a direct promotion-readiness decision, not another generic evaluation pass. It exists to close the lifecycle loop for already implemented generator capabilities after dependency determinism removed the immediate manifest-range blocker.

## Scope

In scope:

- Read archived evidence for Font Metrics, Responsive Constraints, Layout Stack, generated-source drift normalization, dependency determinism, residual attribution, and work-mode governance.
- Produce a per-capability decision matrix.
- Route each non-promoted capability to one concrete next change type.
- Preserve claim boundaries and forbidden claims.

Out of scope:

- Editing `packages/**`.
- Updating accepted baselines or screenshots.
- Refreshing provider artifacts.
- Generating new output-affecting candidates unless the change stops and splits.
- Declaring stable mismatch reduction or global generator improvement from threshold-pass evidence alone.

## Decision Model

Each capability must be evaluated against these gates:

1. Implementation seam: bounded, deterministic, fallback-preserving, not fixture-specific.
2. Visual safety: fresh or archived Visual Diff Hard Gate evidence under threshold.
3. Delta evidence: improvement, neutral result, or regression relative to a relevant prior candidate.
4. Capability effect: evidence that the capability caused the observed result.
5. Generated-source drift: classified and compatible with the claimed decision.
6. Dependency determinism: direct generated dependency policy and lockfile evidence are not blocking the claimed decision.
7. Baseline-sync readiness: accepted generated-source, screenshot, and baseline replacement state is explicit.
8. Holdout/cross-experiment: generalization evidence exists, is uncontaminated, or is explicitly required as follow-up.
9. Architecture drift: docs, OpenSpec specs, workflow reads, and runtime instructions do not contradict the decision.
10. `unclassified`: high-impact unknowns block promotion unless classified or explicitly scoped out.

## Decision States

- `promote`: allowed only when every promotion gate passes and promoted scope is explicitly bounded.
- `baseline-sync-required`: used when capability evidence is otherwise plausible but accepted baseline/generated-source replacement must happen first.
- `holdout-required`: used when implementation and visual safety exist but generalization evidence is insufficient.
- `defer`: used when the capability remains plausible but evidence or prerequisites are insufficient.
- `kill`: used when the capability lacks effect, requires hidden intent, causes unacceptable complexity, or belongs outside `project-generator`.

## Required Decision Artifact

Execution should create a GSD evidence artifact such as `.planning/phases/decide-generator-capability-promotion-after-dependency-determinism/capability-promotion-decision.md` with:

| Field | Requirement |
| --- | --- |
| Capability | Font Metrics, Responsive Constraints, or Layout Stack |
| Problem-space category | Typography, Responsive Reflow, or Repeated Component Composition |
| Prior implementation evidence | Archived change and artifact references |
| Visual safety | Evidence path, threshold, mismatch, timestamp, result |
| Delta/effect | improved, neutral, regressed, or unproven with rationale |
| Generated-source drift | accepted, classified, blocking, or baseline-sync-required |
| Dependency determinism | pass, block, or not applicable |
| Holdout/cross-experiment | pass, required, or not applicable with rationale |
| Architecture drift | pass, block, or requires doc/spec update |
| Decision | one allowed state |
| Next concrete change | required unless decision is terminal `promote` or `kill` |
| Allowed claims | explicit list |
| Forbidden claims | explicit list |

## Stop/Split Rules

Stop and split if execution requires:

- modifying generator business code;
- changing accepted baseline/source/screenshot/provider evidence;
- running a new holdout benchmark as required evidence;
- updating package runtime behavior;
- resolving high-impact `unclassified` findings with new implementation.

## Expected Outcome

The expected outcome is a decision artifact and one selected next concrete change. It is acceptable if no capability can be promoted, as long as the result avoids generic follow-up language and routes each capability to a concrete lifecycle state.
