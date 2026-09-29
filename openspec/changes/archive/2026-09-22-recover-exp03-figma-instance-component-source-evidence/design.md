# Design: recover-exp03-figma-instance-component-source-evidence

## Overview

This change will recover or preserve deeper Figma instance/component source evidence for Experiment 03 before any downstream generator work continues. The approach is to first characterize existing provider artifacts, then implement the smallest source-adapter/design-understanding seam that distinguishes recovered children, shallow instances, provider-blocked components, and unrecoverable evidence gaps.

The design intentionally keeps generated output unchanged. If the provider requires a Figma token to fetch component evidence, the workflow stops and gives the user a concrete command to run.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: archived assessment selected this split because internal component facts were too narrow, Header/Footer instances exposed shallow containers, Hero/Feature/CTA sections often exposed no children, internal asset classifications were `0`, and 75 internal-component unavailable findings remained.
- Problem boundary: source evidence recovery and Design IR consumption only; no generator compile or visual output work.
- Known unknowns or `unclassified` items: whether existing Figma artifacts already contain component definitions elsewhere, whether Figma API endpoints can recover component children with token access, and whether recovered evidence is sufficient for Header/Footer/Hero/Feature/CTA/FAQ/repeated blocks.

### 2. Select

- Selected smallest safe slice: inspect and recover provider-backed Figma instance/component source evidence, then consume it into Design IR/source-consumption evidence.
- Alternatives rejected: direct project-generator implementation, screenshot-based inference, visual fallback polishing, baseline sync, promotion readiness, and broad design-system reconstruction.
- Selection evidence: `.planning/phases/assess-exp03-internal-component-semantics-impact-and-next-slice/INTERNAL_COMPONENT_IMPACT_ASSESSMENT.md` and roadmap next candidate.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: source artifacts/recovery reports must record recovered component evidence or explicit blockers; Design IR/source-consumption reports must classify section family coverage and remaining gaps.
- Compatibility and migration expectations: existing source artifacts remain valid; recovered evidence is additive and backward-compatible.
- Unsupported, degraded, or legacy behavior: unavailable provider evidence remains explicit `unclassified` or recovery blocker evidence.

### 4. Compile

- Implementation seam or documentation landing point: focused modules under `packages/source-adapters/**` and/or `packages/design-understanding/**`; avoid expanding package `index.ts` with broad logic.
- Fallback or rollback path: if no provider/source evidence can be recovered, record classified blockers and stop without generator changes.
- Module boundaries and ownership: `source-adapters` owns provider artifact capture/recovery; `design-understanding` owns consuming recovered evidence into Design IR/source facts; `project-generator` remains protected.

### 5. Prove

- Verification commands or skipped-check rationale: targeted package tests, Experiment 03 provider-refresh or reuse-source when possible, Experiment 03 consume-source, OpenSpec validation, Agent Fabric doctor/generate, handoff checks, and `git diff --check`.
- Evidence to capture: before/after counts for child-bearing sections, shallow instances, empty source nodes, recovered text/action facts, recovered asset/component facts, provider-blocked sections, and remaining `unclassified` findings.
- Visual diff hard gate: not-applicable; no generated output can change. If output changes become necessary, stop and split.
- Regression, holdout, or hard-guard expectations: no `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, or threshold changes.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this implements a bounded upstream source-evidence/source-understanding seam required for later generator capabilities.
- Why other modes are excluded: promotion-readiness already selected this slice; baseline-sync is forbidden; discovery-probe is not being run; downstream generator implementation is explicitly out of scope.
- Mode-specific design constraints: source evidence only, explicit recovery blockers, no output mutation, no baseline changes, no visual/mismatch claims.
- Evidence gates this design must satisfy: Source Evidence Gate, Semantic Coverage Gate interpretation, Visual Diff Hard Gate non-applicability, protected-scope check, source-consumption evidence, OpenSpec/Fabric validation.
- Claims this design intentionally does not make: visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, or global generator improvement.
- Stop/split conditions: need for `packages/project-generator/**`, page generation, visual evidence, baseline mutation, threshold changes, broad layout compiler rewrite, or provider access that must be run by the user.

## Issue Analysis Governance

- Trigger conditions: provider evidence missing, source artifacts insufficient, semantic coverage interpretation changes, token needed, or next-slice routing changes.
- Problem types: source evidence gap, provider access blocker, semantic coverage blocker, owner-stage attribution, claim-boundary governance.
- Affected gates: Source Evidence Gate, Semantic Coverage Gate, Raster Fallback Budget interpretation, Visual Diff Hard Gate boundary, next-slice selection gate.
- Ownership routing: source capture gaps route to `source-adapters`; source consumption gaps route to `design-understanding`; downstream compile gaps route to future `project-generator` change only after evidence exists.
- Allowed claims: recovered source evidence exists for covered sections, or recovery is blocked with classified reasons.
- Forbidden claims: generated output change, visual improvement, fallback reduction, promotion, baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Contracts

- API or CLI contract: existing Experiment 03 workflow commands remain the entrypoints. If token is required, ask the user to run:

```bash
read -s FIGMA_ACCESS_TOKEN
export FIGMA_ACCESS_TOKEN
EXPERIMENT_03_RUN_ID=recover-instance-source-user npm run workflow:experiment-03:provider-refresh > /tmp/exp03-provider-refresh.log 2>&1
echo $? > /tmp/exp03-provider-refresh.exit
unset FIGMA_ACCESS_TOKEN
```

- Data contract: source artifacts include recovered evidence or recovery blockers; Design IR/source-consumption evidence reports family-level recovery status and counts.
- Runtime instruction contract: no Agent Fabric runtime instruction changes expected.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/source-adapters.md`, `docs/architecture/design-understanding.md`, `docs/architecture/design-ir.md`, and `docs/architecture/project-generator-system-roadmap.md`.
- Architecture docs requiring updates: `docs/architecture/project-generator-system-roadmap.md` after execution outcome.
- OpenSpec specs requiring updates: `figma-api-source-baseline` and `figma-to-design-ir-generation-quality` deltas.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: source-preparation/source-consumption evidence may change; accepted baselines and visual evidence must not change.
- Effect drift status: non-output; no visual or generator-output effect claims allowed.
- Accepted drift, if any, with reason and follow-up: if provider evidence is unavailable, record blocked state and exact user/provider follow-up.

## Alternatives Considered

- Option: downstream generator implementation from current facts.
- Trade-off: faster but would infer structure from sparse facts and screenshots.

- Option: screenshot/AI visual-region semantic inference.
- Trade-off: may look good visually but is not source-backed and would undermine deterministic semantic generation.

- Option: broad design-system reconstruction.
- Trade-off: too large and not the smallest safe slice.

## Risks

- Risk: Figma API may not return component internals for instances in the existing node response.
- Mitigation: classify provider blockers and ask for token-backed commands only when needed.

- Risk: recovered evidence remains too sparse for downstream generator implementation.
- Mitigation: record `more-evidence-required` or select another upstream slice rather than forcing generator work.

- Risk: token leaks into logs or artifacts.
- Mitigation: require env-var token use, redact secrets, and never persist token values.

## Rollout

- Migration: additive source evidence and Design IR evidence only.
- Compatibility: existing artifacts remain readable; missing recovery data is explicit and non-breaking.
- Fallback: if recovery fails, preserve explicit blocker classifications and keep downstream generator work blocked.
