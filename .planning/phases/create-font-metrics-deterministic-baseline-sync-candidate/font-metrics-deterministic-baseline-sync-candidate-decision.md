# Font Metrics Deterministic Baseline-Sync Candidate Decision

## Decision Summary

- Change: `create-font-metrics-deterministic-baseline-sync-candidate`
- Work mode: `baseline-sync`
- Capability: `Font Metrics and Fallback`
- Problem-space category: Typography and text layout
- Decision: `split-required`
- Candidate-ready status: not ready for the combined Font Metrics baseline-sync scope
- Accepted artifact writes: none
- Packages business-code changes: none
- Next concrete change: `add-font-metrics-only-baseline-candidate-replay-seam`

A deterministic Font Metrics-only baseline-sync candidate cannot be safely produced for the combined Experiment 01/02 scope with the current workflow seam. Existing evidence is split:

1. Experiment 01 post-dependency deterministic candidate is effectively clean: generated source drift from the Font Metrics candidate is metadata/path plus formatting-only whitespace, dependencies are exact, and visual evidence passes.
2. Experiment 02 post-dependency deterministic candidate is contaminated by Layout Stack semantic output: `section-layout-stack` classes and layout-stack CSS are present in current deterministic output, so it is not Font Metrics-only.
3. Older Font Metrics candidates are visually passing and capability-scoped, but their generated `package.json` and lockfile root dependency declarations still use broad semver ranges.

Therefore this change must not declare `candidate-ready` for Font Metrics baseline-sync. A separate implementation-iteration change is required to add a deterministic, candidate-scoped replay seam that can produce Font Metrics-only output with exact dependency declarations without enabling later generator capabilities.

## Candidate Evidence Reviewed

| Experiment | Candidate | Dependency finding | Source drift finding | Visual finding | Eligibility |
| --- | --- | --- | --- | --- | --- |
| Experiment 01 | `font-metrics-gate-exp01` | Broad root dependency declarations, including `@fontsource/inter: ^5.3.0`, `next: ^15.0.0`, `react: ^19.0.0`, `playwright: ^1.62.1` | Font Metrics implementation-era source; baseline-comparison update eligibility was `eligible` before dependency determinism | Passed, mismatch `0.008882187661577817 <= 0.01` | Not acceptable after dependency determinism |
| Experiment 01 | `dependency-determinism-exp01-fixed2` | Exact root dependency declarations, including `@fontsource/inter: 5.3.0`, `next: 15.5.25`, `react: 19.2.8`, `playwright: 1.63.0` | Only observed `app/page.tsx` metadataPath change plus `app/globals.css` whitespace against the old Font Metrics candidate | Passed, mismatch `0.008882187661577817 <= 0.01` | Locally candidate-clean, but not enough for combined scope |
| Experiment 02 | `font-metrics-gate-exp02` | Broad root dependency declarations, including `@fontsource/inter: ^5.3.0`, `next: ^15.0.0`, `react: ^19.0.0`, `playwright: ^1.62.1` | Font Metrics implementation-era source; baseline-comparison update eligibility was `eligible` before dependency determinism | Passed, mismatch `0.009114063539587491 <= 0.01` | Not acceptable after dependency determinism |
| Experiment 02 | `dependency-determinism-exp02-fixed` | Exact root dependency declarations, including `@fontsource/inter: 5.3.0`, `next: 15.5.25`, `react: 19.2.8`, `playwright: 1.63.0` | Contains non-Font-Metrics Layout Stack semantic drift in `app/page.tsx` and `app/globals.css` | Passed, mismatch `0.009114063539587491 <= 0.01` | Not acceptable as Font Metrics-only candidate |

## Drift Classification

### Experiment 01

- Dependency drift: resolved for the current deterministic candidate because root dependency declarations are exact.
- Generated-source drift: metadata/path drift in `sourceArtifact.metadataPath` plus format-only whitespace in `app/globals.css`.
- Visual drift: existing visual evidence passes the configured threshold.
- Classification: candidate-clean for Experiment 01 only.

### Experiment 02

- Dependency drift: resolved for the current deterministic candidate because root dependency declarations are exact.
- Generated-source drift: semantic unrelated drift because Layout Stack output appears in the deterministic candidate:
  - `app/page.tsx` adds `section-layout-stack` and `section-layout-stack-content` classes.
  - `app/globals.css` adds `.section-layout-stack-content` rules and responsive layout-stack CSS.
- Visual drift: existing visual evidence passes the configured threshold, but visual pass does not override semantic source contamination.
- Classification: split-required for Font Metrics-only baseline-sync.

## Candidate Decision

Decision: `split-required`.

Reason:

- `candidate-ready` is invalid because Experiment 02 deterministic output includes non-Font-Metrics Layout Stack semantic drift.
- `candidate-blocked` is too broad because Experiment 01 evidence shows a clean deterministic candidate is possible, and the blocker is specifically the absence of a clean replay/candidate seam for the combined scope.
- `split-required` is the smallest safe decision because producing a clean combined candidate requires a separate implementation-iteration seam rather than baseline-sync authority.

## Next Concrete Change

Create `add-font-metrics-only-baseline-candidate-replay-seam` as an implementation-iteration change.

Minimum scope for that follow-up:

- Add a deterministic candidate-scoped replay path that can generate or materialize Font Metrics-only output with exact dependency declarations.
- Keep default generator behavior unchanged.
- Keep Responsive Constraints and Layout Stack disabled or excluded only inside the candidate replay boundary.
- Produce fresh candidate visual/source/dependency evidence for Experiment 01 and Experiment 02.
- Do not update accepted baselines, promote Font Metrics, or claim stable mismatch reduction.

## Issue Analysis Record

Problem: Font Metrics baseline-sync requires a candidate that is both Font Metrics-only and dependency-deterministic, but the currently available combined evidence is either dependency-nondeterministic or semantically contaminated by later generator capabilities.
Problem Type: Baseline Drift, Evidence Gap, Generated-Source Drift, Workflow Routing Gate.
Affected Gate: Baseline Sync Gate, Generated Source Drift Gate, Dependency Determinism Gate, Visual Diff Hard Gate, Promotion Gate.
Evidence Observed: old Font Metrics candidates have broad root dependency declarations; Experiment 02 current deterministic candidate contains Layout Stack classes and CSS; both candidate families visually pass.
Root Cause: Dependency determinism was implemented after later generator capabilities, so current deterministic replay is not a Font Metrics-only replay; old clean Font Metrics output predates exact dependency declarations.
Decision: choose `split-required`; do not update accepted artifacts; implement a Font Metrics-only deterministic candidate replay seam next.
Verification Evidence: candidate package manifests, old/current source diffs, baseline-comparison reports, and visual reports listed in `VERIFICATION.md`.
Allowed Claims: deterministic Font Metrics-only candidate creation was assessed; Experiment 01 has clean candidate evidence; Experiment 02 blocks combined candidate readiness; no accepted artifacts were changed.
Forbidden Claims: Font Metrics baseline accepted, Font Metrics promoted, stable mismatch reduction proven, accepted baseline replaced, or global generator improvement proven.

## Allowed Claims

- The deterministic Font Metrics-only candidate requirement was evaluated.
- Experiment 01 has a locally clean deterministic candidate classification.
- The combined Experiment 01/02 Font Metrics baseline-sync candidate is not ready.
- The safe decision is `split-required` with a concrete implementation-iteration follow-up.
- No accepted artifacts or `packages/**` business code were changed.

## Forbidden Claims

- Font Metrics baseline-sync is accepted.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Accepted baseline replacement occurred.
- Layout Stack or current generator output is accepted as Font Metrics baseline evidence.
- Global generator improvement is proven.
