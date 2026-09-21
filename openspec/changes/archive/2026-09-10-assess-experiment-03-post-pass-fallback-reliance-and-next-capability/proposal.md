# Proposal: assess-experiment-03-post-pass-fallback-reliance-and-next-capability

## Problem

Experiment 03 now has archived multi-page visual evidence with all configured page × viewport targets passing the Visual Diff Hard Gate. However, the passing evidence is heavily influenced by source-backed `visual-region fallback`: the final report records 14/14 passing targets and 103 visual-region fallback sections out of 110 measured sections. Without a separate post-pass assessment, the project could incorrectly treat a visual pass as proof of semantic generation quality, generator promotion readiness, stable mismatch reduction, or broad Experiment 03 final acceptance.

The project needs a small evidence-only decision change that quantifies fallback reliance, measures semantic generation coverage, reconciles Experiment 03 roadmap status, and selects the next minimal capability slice without changing generated output.

## Change Classification

- Risk level: low
- Change type: verification
- Minimum loop applicability: Characterize consumes archived Experiment 03 visual/content evidence; Select chooses exactly one next outcome or capability slice; Contract records allowed/forbidden claims and required evidence; Compile is N/A because this change does not edit packages or generated output; Prove records a durable assessment, OpenSpec validation, handoff checks, and architecture drift status.

## Affected Foundations

- Layered problem space plus `unclassified`: strengthens attribution by separating visual pass, fallback reliance, semantic coverage, and unresolved residual categories instead of hiding them behind a pass/fail result.
- Authoritative Design IR contract: evaluates whether Design IR currently carries enough semantic facts for multi-page generation or whether visual fallback is compensating for missing source-understanding facts.
- Deterministic generator compilation seam: does not change the seam, but identifies whether the next slice should reduce fallback reliance through a deterministic source-understanding or generator contract.
- Visual evidence and regression acceptance: preserves the Visual Diff Hard Gate result while preventing it from being over-claimed as promotion, accepted baseline replacement, stable mismatch reduction, or global improvement.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: post-pass Experiment 03 evidence assessment and next capability selection from archived evidence only.
- Decision status: provisional
- Candidate capability: to be selected by the assessment; likely candidates include reducing visual-region fallback reliance, component recognition, Design System semantics, asset/vector handling, page-template inference, or no immediate output capability.
- Problem-space category: content and semantics; component recognition; asset/vector rendering; layout composition; source artifact completeness; `unclassified` if evidence is insufficient.
- Open `unclassified` findings: any section/page whose visual pass cannot be attributed to semantic generation, explicit fallback, or known evidence semantics must remain `unclassified`.
- Evidence consumed: archived Experiment 03 source-preparation, Design IR source-consumption, nested-content extraction, residual-attribution, visual-region fallback, and final multi-page visual evidence artifacts.
- Allowed implementation claim: no implementation claim; this change may claim only that a post-pass fallback reliance assessment exists and selected the next bounded outcome.
- Forbidden implementation claim: stable mismatch reduction, generator promotion, accepted baseline replacement, global generator improvement, broad Experiment 03 final acceptance, or that visual-region fallback proves semantic generation quality.
- Promotion evidence required: a later promotion-readiness change with holdout/cross-experiment evidence, generated-source drift classification, visual delta attribution, and explicit promotion decision.

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: the change evaluates archived evidence to decide whether an implemented/fallback-assisted capability path is ready for a next step, defer, split, or further evidence; it must not edit packages or generated output.
- Why other modes are excluded: implementation-iteration is excluded because no package or generated-output changes are allowed; baseline-sync is excluded because accepted baselines must not be updated; discovery-probe is excluded because this consumes existing archived evidence rather than producing isolated candidate probes.
- Allowed actions: inspect archived reports; compute fallback reliance and semantic coverage summaries; classify residual categories; update planning/spec/docs if required; select one next outcome; update GSD evidence and roadmap status.
- Forbidden actions: edit `packages/**`; regenerate pages; update accepted baselines; change thresholds; create provider artifacts; promote a capability; claim stable mismatch reduction or global generator improvement.
- Required evidence gates: cited archived report paths, measured fallback reliance, semantic coverage summary, residual category decision, OpenSpec validation, Agent Fabric handoff/doctor checks, and architecture drift assessment.
- Allowed claims: bounded Experiment 03 post-pass assessment exists; final visual evidence passed for configured targets; fallback reliance was quantified; one next safe outcome was selected.
- Forbidden claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, final broad Experiment 03 product acceptance, or semantic generation quality proven by fallback-assisted visual pass.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable for this change because it does not change generated output; archived visual evidence must still be cited as consumed evidence.
- Stop/split conditions: stop if final visual evidence cannot be located, if fallback reliance cannot be measured, if selected next work would require implementation, if roadmap status conflicts cannot be reconciled, or if high-impact evidence remains `unclassified` without a follow-up path.

## Goals

- Quantify visual-region fallback reliance in the final archived Experiment 03 visual evidence.
- Quantify semantic generation coverage using existing content coverage and Design IR reports.
- Reconcile the Experiment 03 top-level roadmap state with archived sub-change evidence.
- Select exactly one next safe outcome or minimal capability slice based on evidence.
- Preserve claim boundaries around visual pass, semantic generation quality, promotion, baselines, and stable mismatch reduction.

## Non-Goals

- Do not edit `packages/**` or generated application code.
- Do not regenerate Experiment 03 pages or rerun provider/Figma source fetches.
- Do not update accepted baselines, thresholds, screenshots, or accepted generated source.
- Do not promote any generator capability.
- Do not claim stable mismatch reduction, global generator improvement, or final broad Experiment 03 acceptance.

## Proposed Change

Add a post-pass Experiment 03 assessment requirement and execution plan. The assessment consumes archived Experiment 03 evidence, computes fallback reliance and semantic coverage, classifies the implication of the 14/14 visual pass, and records a single next outcome. It also reconciles `.planning/ROADMAP.md` so Experiment 03 status reflects completed visual evidence while keeping broader claims explicitly forbidden.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `experiment-03-synkra-design-system-multipage`: add post-pass fallback reliance and next-capability assessment requirements after visual evidence passes.

## Minimum Slice Rationale

- Why this is the smallest safe change: it turns existing archived evidence into a bounded decision before more implementation work, without touching generator behavior or baselines.
- Why broader work is deferred: reducing fallback reliance, implementing component recognition, improving Design System semantics, or changing generator output each require separate output-affecting changes with their own Visual Diff Hard Gate.
- What would make this change stop, split, or be re-scoped: missing final evidence, inability to distinguish fallback-assisted sections from semantic sections, unresolved high-impact `unclassified` findings, or any need to edit `packages/**`.

## Affected Projects

- Project: none for business packages
- Reason: this is planning/evidence-only and consumes archived artifacts.
- Boundary impact: may update OpenSpec change artifacts, GSD phase artifacts, roadmap status, and architecture notes; must not edit protected package implementation scopes.

## Success Criteria

- A machine-readable or Markdown assessment records final Experiment 03 visual pass status, fallback reliance ratio, semantic coverage, evidence paths, and selected next outcome.
- The decision states allowed and forbidden claims.
- The Experiment 03 top-level roadmap status is reconciled without overstating final acceptance.
- OpenSpec delta spec, design, and tasks encode the evidence-only boundary.
- `openspec validate <change-id> --strict`, `openspec status --change <change-id>`, `agent-fabric handoff start --write`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check` are run during initialization when available.

## Issue Analysis Governance

- Required: yes
- Reason: this change exists because a non-trivial evidence sufficiency issue affects claims, gates, architecture interpretation, roadmap status, and next capability selection.
- Problem Type: evidence sufficiency / claim-boundary risk
- Affected Gate: Visual Diff Hard Gate interpretation, generator capability work mode governance, Experiment 03 roadmap closure, next capability selection.
- Allowed Claims: bounded post-pass assessment exists; fallback reliance and semantic coverage are measured from archived evidence; a next safe outcome is selected.
- Forbidden Claims: stable mismatch reduction, promotion, accepted baseline replacement, global generator improvement, final broad Experiment 03 acceptance.

## Visual Diff Hard Gate

- Required: no
- Reason: this change is non-output-affecting and does not modify generated pages; it consumes already archived visual evidence rather than producing new output.
- Required evidence when `yes`: N/A.
- Blocking rule: if the archived final visual evidence is missing, stale, blocked, unavailable, deferred, or cannot be tied to the assessment, the change must stop and cannot claim a post-pass decision.

## Drift Expectations

- Architecture docs expected to change: possibly `docs/architecture/project-generator-system-roadmap.md` if the next architecture candidate needs to reflect Experiment 03 post-pass evidence.
- OpenSpec specs expected to change: `experiment-03-synkra-design-system-multipage` delta spec.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: new GSD assessment evidence only; no accepted baseline or generated-output artifact changes.

## Open Questions

- None blocking. The selected next capability or stop/defer outcome must be decided during the assessment from archived evidence.
