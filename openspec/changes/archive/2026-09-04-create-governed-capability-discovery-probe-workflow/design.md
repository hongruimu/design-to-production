# Design: create-governed-capability-discovery-probe-workflow

## Overview

This change adds a governed `Discovery Probe` workflow layer for `project-generator` capability evolution. The layer addresses a specific deadlock: strict acceptance gates correctly block promotion and baseline replacement while generated-source drift is unresolved, but the project still needs a safe way to generate evidence for selecting the next capability.

The design preserves strict gates by separating probe evidence from acceptance evidence. A probe can influence candidate ranking; it cannot prove a capability is stable, replace baselines, or claim mismatch improvement.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: post-Font Metrics selection remains blocked by residual attribution uncertainty and generated-source drift normalization findings.
- Problem boundary: workflow and evidence governance for output-affecting discovery probes; no generator code or generated artifacts in this change.
- Known unknowns or `unclassified` items: which candidate capability has strongest causal evidence; Experiment 01 semantic generated-source drift remains mixed.

### 2. Select

- Selected smallest safe slice: define the probe workflow contract before running probes.
- Alternatives rejected: direct Layout Stack/Typography implementation, baseline replacement before source-drift closure, or weakening Visual Diff Hard Gate.
- Selection evidence: archived generated-source drift normalization concludes `split-investigation` and `no-output-capability-selected`, while the roadmap needs a way to avoid selection deadlock.

### 3. Contract

- Artifact contract: every probe must record hypothesis, candidate category, scope, isolated output path, source diff, visual diff, generated screenshot, target screenshot, mismatch ratio, viewport, threshold, command, timestamp, expected drift, unexpected drift, kill criteria, and exit decision.
- Claim contract: probes may rank or reject candidates; they may not claim production implementation, promotion, accepted baseline replacement, stable mismatch reduction, or default generator behavior.
- State contract: `investigation` → `discovery-probe` → `capability-implementation` → `promotion-or-baseline-replacement`.

### 4. Compile

- Implementation seam: OpenSpec specs, proposal/design/tasks, GSD handoff, and optional roadmap wording only.
- Fallback or rollback path: revert planning artifacts; no runtime behavior is affected.
- Module boundaries and ownership: no `packages/**` edits. Future TypeScript changes under `packages/**` must be modular and not placed directly into `index.ts` by default.

### 5. Prove

- Verification commands: OpenSpec validation, Agent Fabric doctor, generated runtime check, whitespace check, and `git status --short -- packages examples`.
- Visual Diff Hard Gate: not-applicable for this workflow-contract change because it does not modify output; required for every future output-affecting probe and implementation.
- Visual Diff Hard Gate required: not-applicable for this workflow-contract change because generated page output cannot change.
- Drift checks: verify specs, docs, GSD handoff, and runtime workflow files are synchronized.

## Discovery Probe Model

```text
Investigation
  explains blockers and unknowns
      │
      ▼
Discovery Probe
  isolated output-affecting experiment
  visual diff + source diff required
  candidate ranking only
      │
      ▼
Capability Implementation
  selected capability contract + code + fallback
  visual diff hard gate required
      │
      ▼
Promotion / Baseline Replacement
  stable acceptance only after drift closure
```

## Probe Completion Rules

A discovery probe is complete only when it records:

- A falsifiable hypothesis tied to one candidate capability and problem-space category.
- Isolated generated outputs under candidate/probe paths, never accepted evidence paths.
- Browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and result.
- Source diff that distinguishes expected capability drift from metadata/path, dependency lock, semantic unrelated, and `unclassified` drift.
- Allowed and forbidden claims.
- Exit decision: select one candidate for implementation, reject all candidates, split upstream/downstream issue, or request more design evidence.

## Anti-Bypass Rules

- Probe visual diff evidence is mandatory for probe completion.
- Probe evidence cannot satisfy promotion, baseline replacement, or stable capability implementation gates.
- Probe artifacts must not modify `evidence/accepted`, accepted screenshots, baseline manifests, or main OpenSpec specs as if the capability were accepted.
- A skipped, missing, deferred, or unavailable visual diff blocks probe completion.
- A probe with unexpected semantic drift cannot select a capability until that drift is classified or scoped into a follow-up.

## Compatibility

- Existing archived decisions remain valid.
- Existing baseline manifests remain unchanged.
- Existing `Advance` and `Archive` workflows continue to enforce Visual Diff Hard Gate for output-affecting work.
- This change adds a new evidence-producing lane; it does not downgrade any existing gate.

## Open Questions Deferred

- Exact probe runner CLI shape.
- Whether probe artifacts should be produced by delivery-runner, verification-loop, or a future project-generator harness.
- Which first probe candidates should be run; likely Typography, Layout Stack, and Responsive Constraints, but this change only defines the governance layer.
