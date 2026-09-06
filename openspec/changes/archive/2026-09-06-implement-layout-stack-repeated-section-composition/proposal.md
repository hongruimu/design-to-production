# Proposal: implement-layout-stack-repeated-section-composition

## Problem

The archived selection decision `select-next-generator-capability-from-region-attribution` selected `Layout Stack / Repeated Section Composition` as the next implementation candidate. Region residual attribution shows the largest clear residual cluster in repeated/card/grid-like sections: Pricing, Features, and Testimonials.

The project now needs a minimal, deterministic `project-generator` seam that can compile supported repeated section layout facts from Design IR without turning into a broad layout compiler rewrite or experiment-specific patch.

## Change Classification

- **Type:** output-affecting generator capability implementation.
- **Risk:** high, because generated page output can change and visual evidence is mandatory.
- **Five-step loop:** required: Characterize → Select → Contract → Compile → Prove.
- **Output-affecting:** yes. Visual Diff Hard Gate is required and non-substitutable.

## Affected Foundations

- **Thirteen-layer problem space plus `unclassified`:** maps repeated/card/grid residuals to a bounded Layout Stack capability and leaves unsupported layout facts visible as `unclassified`.
- **Authoritative Design IR contract:** consumes only explicit/provenance-backed Design IR section, child bounds, layout intent, spacing, alignment, and ambiguity data.
- **Deterministic generator compile seam:** adds a narrow Layout Stack / Repeated Section Composition seam behind explicit predicates and preserves legacy fallback.
- **Visual evidence and regression acceptance:** requires fresh generated output, browser render, screenshots, visual diff, per-region delta, generated-source drift classification, and architecture drift checks.

## Goals

- Implement the smallest Layout Stack seam for repeated/card/grid-like section composition.
- Keep implementation modular under `packages/project-generator/**`; do not add bulk logic directly to `index.ts`.
- Preserve legacy fallback when predicates are absent, unsupported, ambiguous, or unsafe.
- Generate evidence-covered output through the normal delivery/generation workflow, not hand-edited generated projects.
- Record per-region delta for Pricing, Features, Testimonials, and guardrail regions such as Social proof and FAQ.
- Keep claims limited to implementation within the verified evidence scope.

## Non-Goals

- Do not build a broad layout compiler rewrite.
- Do not rewrite Design IR globally or introduce hidden inference from experiment id, file key, node id, page name, or benchmark identity.
- Do not promote Layout Stack to stable.
- Do not claim stable mismatch reduction, accepted baseline replacement, or global generator improvement.
- Do not modify accepted screenshots, accepted baselines, or accepted evidence.
- Do not use unit tests, OpenSpec validation, Agent Fabric doctor, or runtime drift checks as substitutes for Visual Diff Hard Gate evidence.

## Proposed Change

Add a bounded Layout Stack / Repeated Section Composition capability to `project-generator`. The seam should identify supported repeated/card/grid-like sections from Design IR facts and compile deterministic structure/CSS that better preserves section-level stack, card, grid, spacing, alignment, and sizing intent.

Unsupported or ambiguous sections must remain on legacy fallback and report why the capability did not apply.

## Capabilities

### New Capabilities

- `project-generator-layout-stack`: deterministic repeated section composition support for `project-generator`.

### Modified Capabilities

- None.

## Minimum Slice Rationale

- **Smallest safe change:** repeated/card/grid-like section composition only, because region evidence points to Pricing, Features, and Testimonials as the strongest clear cluster.
- **Broader work deferred:** global layout compiler, arbitrary nested layout solving, all section kinds, cross-page design systems, and promotion lifecycle are separate changes.
- **Stop/split conditions:** missing Design IR facts, unresolved high-impact `unclassified` ownership, visual regression, generated-source drift that cannot be classified, or pressure to hard-code known experiment identifiers.

## Affected Projects

- **Project:** `project-generator`
- **Reason:** this is an output-affecting generator capability implementation.
- **Boundary impact:** implementation may edit `packages/project-generator/**` only; orchestration/evidence changes may be requested separately if existing workflow cannot produce required Visual Diff Hard Gate evidence.

## Success Criteria

- A focused Layout Stack module exists outside `index.ts` and is wired through a narrow seam.
- Legacy fallback remains deterministic for unsupported sections.
- Tests cover supported repeated section compilation and unsupported/fallback behavior.
- Fresh Experiment 02 generated output is produced through the normal workflow.
- Visual Diff Hard Gate records generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result.
- Per-region delta reports Pricing, Features, Testimonials, Social proof, FAQ, Header, Hero, and Footer.
- Generated-source drift is classified and does not silently replace accepted baselines.
- Final claims explicitly exclude promotion, stable mismatch reduction, accepted baseline replacement, and global generator improvement.

## Issue Analysis Governance

- **Required:** yes.
- **Reason:** this output-affecting generator capability changes visual output and affects safety, delta, capability effect, baseline sync, promotion, archive, and workflow routing gates.
- **Problem Type:** Evidence Gap + Capability Effect Gate + Implementation Risk + Promotion Gate risk.
- **Affected Gate:** Visual Diff Hard Gate, Safety Gate, Delta Gate, Capability Effect Gate, Baseline Sync Gate, Promotion Gate, Archive Gate.
- **Allowed Claims:** after verification, Layout Stack / Repeated Section Composition may be claimed implemented only within the covered evidence scope.
- **Forbidden Claims:** stable mismatch reduction, capability promotion, accepted baseline replacement, global generator improvement, or proof from unit tests alone.

## Visual Diff Hard Gate

- **Required:** yes.
- **Reason:** this is an output-affecting `packages/project-generator/**` change and generator capability implementation.
- **Required evidence when `yes`:** generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- **Blocking rule:** skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- **Architecture docs expected to change:** none unless implementation reveals a durable Layout Stack rule or lifecycle constraint.
- **OpenSpec specs expected to change:** add `project-generator-layout-stack`.
- **Agent required reads expected to change:** none expected.
- **Evidence or baseline expected to change:** fresh candidate evidence under phase/change-scoped paths is expected; accepted baselines and accepted evidence must not change.

## Open Questions

- Whether current Design IR has enough explicit repeated-section/card layout facts for all selected target sections, or whether some sections must stay on legacy fallback and be recorded as `unclassified`.
