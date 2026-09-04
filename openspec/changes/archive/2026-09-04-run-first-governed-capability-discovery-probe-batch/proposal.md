# Proposal: run-first-governed-capability-discovery-probe-batch

## Problem

The project now has a governed discovery-probe workflow, but the next `project-generator` capability still cannot be selected safely from existing evidence alone. Generated-source drift remains unresolved for acceptance, while direct capability implementation would risk mixing new output changes with existing source drift and overclaiming visual improvements.

The next safe requirement is to run the first bounded discovery-probe batch. The batch should generate isolated visual and source evidence for a small set of candidate capabilities so the project can choose, reject, or split the next implementation target without weakening Visual Diff Hard Gate, baseline replacement, or promotion rules.

## Why

The generator roadmap needs fresh candidate-ranking evidence, but the project must not treat exploration as acceptance. A bounded probe batch creates the missing evidence while preserving baseline, promotion, and Visual Diff Hard Gate boundaries.

## What Changes

- Define the first governed discovery-probe batch with no more than three candidate hypotheses.
- Require visual diff and source drift evidence for every output-affecting probe before candidate ranking.
- Keep probe artifacts isolated from accepted evidence and baselines.
- Produce an explicit exit decision that can feed a later implementation change without promoting behavior.

## Change Classification

- Risk level: medium
- Change type: discovery-probe | evidence | generator capability selection
- Minimum loop applicability: Characterize blocked candidate selection and current evidence; Select two or three bounded hypotheses; Contract probe artifact, visual diff, source diff, and claim boundaries; Compile isolated probe outputs only; Prove with visual/source evidence, architecture drift checks, and explicit exit decision.

## Affected Foundations

- Layered problem space plus `unclassified`: required; each probe must map to a generator problem-space category or remain explicitly `unclassified`.
- Authoritative Design IR contract: required; each probe must identify required Design IR facts and must not infer stable design intent from experiment identity.
- Deterministic generator compilation seam: required; probe code or configuration must be isolated and must not become default behavior without a later implementation change.
- Visual evidence and regression acceptance: required; each output-affecting probe requires fresh browser visual diff and source drift evidence before it can influence candidate selection.

## Decision Context

- Applies to generator capability governance: yes
- Source decision changes:
  - `openspec/changes/archive/2026-09-04-investigate-generated-source-drift-normalization/`
  - `openspec/changes/archive/2026-09-04-create-governed-capability-discovery-probe-workflow/`
- Decision status: governed-discovery-probe
- Candidate capabilities to probe:
  - Typography stabilization
  - Layout Stack
  - Responsive Constraints
- Problem-space categories:
  - Typography and text layout
  - Layout primitives and component composition
  - Responsive behavior and geometry/constraints
- Open `unclassified` findings: Experiment 01 semantic generated-source drift remains mixed; dependency lock drift remains unresolved; probe evidence must classify unexpected drift before any candidate can be selected for implementation.
- Allowed implementation claim: this change may run bounded probes and produce candidate-ranking evidence.
- Forbidden implementation claim: this change does not implement, promote, or stabilize any generator capability; it does not replace baselines or claim stable mismatch reduction.
- Promotion evidence required: not applicable to the probe batch; any later capability implementation or promotion requires separate evidence.

## Goals

- Define and run the first bounded discovery-probe batch using two or three candidate hypotheses.
- Produce fresh visual diff and source diff evidence for each output-affecting probe.
- Keep probe artifacts isolated from accepted evidence, accepted screenshots, baseline manifests, accepted generated source, and promoted specs.
- Produce an exit decision: `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`.
- Preserve claim boundaries so probe evidence can rank candidates but cannot prove implementation, promotion, baseline replacement, or stable mismatch improvement.

## Non-Goals

- Do not replace accepted baselines.
- Do not promote Font Metrics or any new generator capability.
- Do not make probe behavior the default generator behavior.
- Do not update accepted screenshots, accepted generated source, baseline manifests, or promoted specs.
- Do not claim visual mismatch improvement beyond isolated probe evidence.

## Proposed Change

Create a governed discovery-probe batch for the next generator capability selection. The batch will compare up to three candidate hypotheses:

1. **Typography stabilization probe**: tests whether additional text metric, line-height, letter-spacing, or font fallback stabilization explains the strongest residual visual bands.
2. **Layout Stack probe**: tests whether section flow, header/hero ordering, and component stacking explain residual mismatch not attributable to typography.
3. **Responsive Constraints probe**: tests whether breakpoint, container, and proportional scaling constraints explain desktop/mobile mismatch behavior.

The batch must produce isolated probe records, visual evidence, source drift classification, and a final candidate-ranking decision. It may select a candidate for a later implementation change only if evidence is complete and claim boundaries remain intact.

## Capabilities

### New Capabilities

- `first-governed-capability-discovery-probe-batch`: Defines the first bounded probe batch for choosing the next output-affecting generator capability.

### Modified Capabilities

- `governed-capability-discovery-probe-workflow`: Applies the accepted probe workflow to a concrete first batch.
- `generator-capability-selection-post-font-metrics`: Consumes the probe batch exit decision as candidate-ranking evidence, not as implementation or promotion evidence.

## Minimum Slice Rationale

The smallest useful slice is a three-candidate probe batch. A single probe could overfit the next decision to one favored capability. More than three probes would increase exploration cost and make source drift harder to isolate. The batch is bounded to Typography stabilization, Layout Stack, and Responsive Constraints because they are the most plausible next candidates from the current roadmap and residual evidence, while Asset/Vector and Token/Theme can remain deferred unless the probes expose them as better owners.

## Risks And Mitigations

- Risk: probe code becomes production behavior. Mitigation: isolate any probe implementation behind explicit probe scope and forbid default generator behavior claims.
- Risk: visual diff is skipped due time or tooling friction. Mitigation: skipped/pending/unavailable visual diff blocks probe completion and candidate selection.
- Risk: source drift pollutes candidate ranking. Mitigation: each probe must classify expected capability drift versus metadata, dependency, semantic unrelated, and `unclassified` drift.
- Risk: accepted baselines are accidentally changed. Mitigation: write outputs only to candidate or phase-scoped probe paths and verify `examples/**/evidence/accepted` remains unchanged.
- Risk: probe ranking overclaims improvement. Mitigation: allowed claim is candidate-ranking evidence only; stable mismatch improvement requires a later implementation/promotion change.

## Success Criteria

- The first probe batch has a GSD plan with bounded candidate hypotheses and kill criteria.
- Each executed output-affecting probe records visual diff and source drift evidence.
- The final report records per-probe results, candidate ranking, rejected alternatives, unresolved drift, allowed claims, forbidden claims, and next safe action.
- No accepted baselines, accepted screenshots, accepted generated source, or promoted specs are changed.
- If evidence is insufficient, the change exits with `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required` rather than forcing a capability selection.

## Out Of Scope

- Promoting or stabilizing a capability.
- Accepting generated-source baseline replacement.
- Running an unbounded search over many candidate capabilities.
- Solving dependency determinism globally unless it blocks probe evidence and is split as a follow-up.
