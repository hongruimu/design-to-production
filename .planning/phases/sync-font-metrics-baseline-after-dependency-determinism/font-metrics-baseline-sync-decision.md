# Font Metrics Baseline Sync Decision After Dependency Determinism

## Decision Summary

- Change: `sync-font-metrics-baseline-after-dependency-determinism`
- Work mode: `baseline-sync`
- Capability: Font Metrics and Fallback
- Decision: `split-investigation`
- Accepted artifact writes: none
- Next concrete change: `create-font-metrics-deterministic-baseline-sync-candidate`

Font Metrics cannot be baseline-synced safely in this change because no available candidate simultaneously satisfies both required conditions:

1. **Font Metrics-scoped output only**: the candidate must not silently include Responsive Constraints, Layout Stack, or unrelated project-generator semantic output changes.
2. **Post-dependency-determinism runtime policy**: the candidate manifest must use deterministic exact dependency declarations rather than broad semver ranges.

The old Font Metrics candidates are capability-scoped but still emit broad dependency ranges. The post-dependency-determinism candidates use exact dependencies but include broader current-generator source drift beyond Font Metrics scope. Accepting either would collapse baseline-sync into unrelated implementation or dependency drift acceptance.

## Candidate Evidence Reviewed

| Candidate | Scope finding | Dependency finding | Visual finding | Baseline-sync decision |
| --- | --- | --- | --- | --- |
| `font-metrics-gate-exp01` | Font Metrics implementation-era candidate | Broad dependency ranges remain, including `@fontsource/inter: ^5.3.0`, `next: ^15.0.0`, `react: ^19.0.0`, `playwright: ^1.62.1` | Passed, mismatch `0.008882187661577817 <= 0.01` | Not acceptable after dependency determinism |
| `font-metrics-gate-exp02` | Font Metrics implementation-era candidate | Broad dependency ranges remain, including `@fontsource/inter: ^5.3.0`, `next: ^15.0.0`, `react: ^19.0.0`, `playwright: ^1.62.1` | Passed, mismatch `0.009114063539587491 <= 0.01` | Not acceptable after dependency determinism |
| `dependency-determinism-exp01-fixed2` | Current generator candidate includes semantic source drift beyond baseline-sync scope, including responsive and visual decoration changes in CSS/page output | Exact dependency declarations present | Passed, mismatch `0.008882187661577817 <= 0.01` | Not acceptable as Font Metrics-only baseline-sync |
| `dependency-determinism-exp02-fixed` | Current generator candidate includes semantic source drift beyond baseline-sync scope | Exact dependency declarations present | Passed, mismatch `0.009114063539587491 <= 0.01` | Not acceptable as Font Metrics-only baseline-sync |

## Drift Classification

### Old Font Metrics Candidates

- `font-metrics-gate-exp01` and `font-metrics-gate-exp02` have visual safety and earlier update eligibility, but their generated `package.json` uses broad semver ranges.
- This violates the dependency determinism requirement introduced after the original Font Metrics implementation.
- Accepting these candidates would preserve the exact blocker this change was created to resolve.

### Post-Dependency-Determinism Candidates

- `dependency-determinism-exp01-fixed2` and `dependency-determinism-exp02-fixed` have deterministic exact dependency declarations and visual safety.
- Their baseline-comparison reports still fail at `generated-source` and mark update eligibility as `ineligible` because generated-source baseline-sync status is not current.
- The generated-source drift includes `app/globals.css`, `app/page.tsx`, and for Experiment 01 `app/layout.tsx`, plus package manifest/lockfile drift.
- Diff inspection shows non-Font-Metrics source changes such as responsive CSS rules, section decoration classes, button variants, and broader generated source evolution.
- Under this change's Font Metrics-only authority, those changes remain semantic unrelated or out-of-scope drift, not accepted Font Metrics drift.

## Baseline-Sync Decision

Decision: `split-investigation`.

Reason:

- `accept` is rejected because no available candidate is both Font Metrics-scoped and dependency-deterministic.
- `reject` is too strong because Font Metrics still has bounded positive/neutral visual evidence and dependency determinism is implemented; the blocker is candidate isolation/scope, not evidence that the capability is harmful.
- `split-investigation` is the smallest safe outcome because the project needs a deterministic Font Metrics-only baseline-sync candidate before accepted artifacts can be updated.

## Accepted Artifact Scope

No accepted artifacts may be updated in this change.

Explicitly unchanged scopes:

- `examples/experiment-01-cruip-simple-light/evidence/accepted/**`
- `examples/experiment-02-generalization-challenge/evidence/accepted/**`
- `examples/experiment-01-cruip-simple-light/generated/**`
- `examples/experiment-02-generalization-challenge/generated/**`
- provider source artifacts
- accepted screenshots
- accepted baseline manifests

## Next Concrete Change

Initialize `create-font-metrics-deterministic-baseline-sync-candidate`.

Minimum scope:

- Produce or authorize a deterministic Font Metrics-only candidate suitable for baseline-sync.
- Candidate must use exact generated dependency declarations from `generated-runtime-dependencies.ts`.
- Candidate must exclude unrelated Responsive Constraints and Layout Stack semantic output unless the change explicitly broadens baseline-sync scope and records why that is safe.
- Candidate must include browser render, screenshot, visual diff, generated-source drift classification, and protected-scope evidence.
- The change must still forbid promotion, stable mismatch reduction, and global generator improvement.

## Issue Analysis

Problem: Font Metrics baseline-sync is requested after dependency determinism, but available candidates are either old and dependency-nondeterministic or current and not Font Metrics-scoped.
Problem Type: Baseline Drift, Evidence Gap, Workflow Routing Gate, Generated-Source Drift.
Affected Gate: Baseline Sync Gate, Generated Source Drift Gate, Visual Diff Hard Gate, Promotion Gate, Archive Gate.
Evidence Observed: old Font Metrics candidate manifests use broad dependency ranges; post-dependency candidates have exact dependencies but generated-source drift includes broader current-generator semantic output.
First-Principles Impact: Accepted baselines are the replay contract. Updating them with an impure candidate would make future regressions impossible to attribute to Font Metrics alone.
Root Cause: The generator evolved after Font Metrics implementation, so the current deterministic replay contains multiple capability changes while the older Font Metrics evidence predates dependency determinism.
Adversarial Objections: The current candidates visually pass, so one might argue baseline-sync is safe. Rejected: visual safety is not scope purity, and baseline-sync must not silently accept unrelated semantic output or unpromoted capabilities. One might argue broadening baseline-sync to all current generator output is simpler. Rejected: Responsive Constraints requires holdout and Layout Stack is deferred, so broad acceptance would contradict the promotion decision.
Decision: split investigation to create a deterministic Font Metrics-only baseline-sync candidate.
Minimal Fix: do not update accepted artifacts; record the blocker and next concrete change.
Durable Fix: introduce a capability-scoped replay or baseline-sync candidate path so accepted baseline updates can be attributed to the intended capability.
Verification Evidence: candidate package manifests, baseline-comparison reports, visual reports, and source diffs listed in this artifact and `VERIFICATION.md`.
Allowed Claims: Font Metrics baseline-sync was evaluated and split; no accepted writes were made; a concrete next change is selected.
Forbidden Claims: Font Metrics baseline accepted, Font Metrics promoted, stable mismatch reduction proven, accepted baseline replaced, or global generator improvement proven.

## Allowed Claims

- Font Metrics baseline-sync after dependency determinism was evaluated.
- The safe decision is `split-investigation`.
- No accepted artifacts were updated.
- The next concrete action is to create a deterministic Font Metrics-only baseline-sync candidate.

## Forbidden Claims

- Font Metrics baseline-sync is accepted.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Accepted baseline replacement occurred.
- Current generator output is globally accepted as the new baseline.
