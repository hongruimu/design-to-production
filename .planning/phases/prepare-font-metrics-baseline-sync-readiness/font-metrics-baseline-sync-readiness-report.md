# Font Metrics Baseline-Sync Readiness Report

## Decision

- Capability: `Font Metrics and Fallback`
- Work mode: `promotion-readiness`
- Decision: `blocked-by-drift`
- Next safe action: resolve or explicitly authorize the Experiment 01 package manifest/runtime dependency drift before creating a `baseline-sync` change.
- Allowed claim: Font Metrics baseline-sync readiness has been evaluated against archived evidence and current conservative generated-source comparator semantics.
- Forbidden claims: Font Metrics is promoted; accepted baselines are replaced; stable mismatch reduction is proven; generated output changed in this phase; global `project-generator` improvement is proven.

## Evidence Inventory

| Evidence | Path | Status | Notes |
| --- | --- | --- | --- |
| Font Metrics implementation summary | `.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md` | present | Records implementation-complete-not-promoted, visual safety for Experiment 01/02, and deferred baseline replacement. |
| Font Metrics implementation verification | `.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md` | present | Records unit, workflow, browser, screenshot, and visual diff evidence. |
| Font Metrics visual delta/effect review | `.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md` | present | Separates visual safety, visual delta, capability effect, and forbidden promotion claims. |
| Promotion readiness decision | `.planning/phases/evaluate-generator-capabilities-promotion-readiness/CAPABILITY_PROMOTION_READINESS.md` | present | Classifies Font Metrics as `needs-baseline-sync`. |
| Comparator semantics | `.planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md` | present | Defines dependency/runtime drift and generated-source policy boundaries. |
| Format-only tightening | `.planning/phases/tighten-format-only-drift-classification/format-only-drift-characterization.md` | present | Requires code-like generated-source drift to fail closed unless specifically proven equivalent. |
| Conservative comparator report, Experiment 01 | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-01-cruip-simple-light.conservative.json` | produced | Blocking generated-source drift remains. |
| Conservative comparator report, Experiment 02 | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-02-generalization-challenge.conservative.json` | produced | Non-blocking generated-source drift under conservative expected-capability scope. |

## Visual Evidence Review

| Experiment | Candidate | Visual Status | Mismatch | Interpretation |
| --- | --- | --- | --- | --- |
| Experiment 01 | `font-metrics-gate-exp01` | passed | `0.008882187661577817 <= 0.01` | Safe for covered fixture and slightly improved per archived Font Metrics report. |
| Experiment 02 | `font-metrics-gate-exp02` | passed | `0.009114063539587491 <= 0.01` | Safe for covered fixture and neutral per archived Font Metrics report. |

Visual evidence supports the prior bounded implementation-complete-not-promoted state. It does not authorize accepted baseline replacement or promotion by itself.

## Generated-Source Drift Review

The conservative comparator was run against accepted generated-source roots and Font Metrics candidate generated-source roots, with only generator output source files treated as expected Font Metrics capability paths:

```text
expectedCapability.paths = app/globals.css, app/layout.tsx, app/page.tsx
```

| Experiment | Comparator Status | Changed Items | Blocking Items | Classification Summary |
| --- | --- | --- | --- | --- |
| Experiment 01 | `blocking` | 5 | 2 | `app/globals.css`, `app/layout.tsx`, and `app/page.tsx` are expected capability drift; `package.json` and `package-lock.json` are blocking `semantic-output-drift`. |
| Experiment 02 | `non-blocking` | 2 | 0 | `app/page.tsx` is expected capability drift; `package-lock.json` is non-blocking `dependency-drift`. |

The Experiment 01 `package.json` change replaces `@next/font` with `@fontsource/inter`. Under current conservative comparator semantics, package manifest runtime field changes are classified as `semantic-output-drift` owned by `agent-environment`, because dependency semantics may affect generated output. That blocks baseline-sync readiness unless a separate change proves or explicitly accepts this dependency/runtime migration.

## Baseline-Sync Readiness Matrix

| Gate | Result | Evidence | Blocking |
| --- | --- | --- | --- |
| Implementation evidence | pass | Font Metrics implementation summary and verification exist. | no |
| Visual safety | pass | Experiment 01/02 visual diff passed under threshold. | no |
| Visual delta/effect | partial | Experiment 01 improved slightly; Experiment 02 neutral; capability effect is bounded. | no for readiness, still insufficient for promotion |
| Generated-source drift | fail | Experiment 01 conservative comparator reports blocking `semantic-output-drift` in `package.json` and `package-lock.json`. | yes |
| Dependency determinism | partial | Experiment 02 lockfile-only drift is non-blocking; Experiment 01 manifest dependency substitution is blocking. | yes |
| Baseline-sync authority | fail | No current readiness decision authorizes accepted baseline mutation while Experiment 01 package manifest drift remains blocking. | yes |
| Holdout/cross-experiment | partial | Experiment 01/02 evidence exists, but no promotion claim is made. | no for readiness, still insufficient for promotion |
| Architecture drift | pass | The decision follows the work-mode governance and roadmap boundaries. | no |

## Issue Analysis

- Problem: Font Metrics has visual-safe implementation evidence, but generated-source baseline replacement remains blocked by Experiment 01 package manifest/runtime dependency drift.
- Problem Type: generated-source drift, dependency/runtime drift, baseline-readiness gap, claim-boundary risk.
- Affected Gate: baseline sync, promotion readiness, generated-source drift, archive readiness.
- Evidence Observed: conservative comparator reports Experiment 01 `status: blocking` with `package.json` and `package-lock.json` classified as `semantic-output-drift`; Experiment 02 reports `status: non-blocking` with lockfile-only `dependency-drift`.
- First-Principles Impact: accepted baseline replacement changes the future reference state, so dependency/runtime semantic drift cannot be accepted merely because visual mismatch is under threshold.
- Root Cause: Font Metrics introduced or required a runtime dependency substitution in Experiment 01 (`@next/font` to `@fontsource/inter`) that current comparator semantics correctly treats as semantic output risk unless explicitly authorized.
- Adversarial Objections: the dependency substitution may be an intended part of Font Metrics, so blocking readiness may feel overly strict; however accepting it silently would collapse implementation evidence into baseline-sync authority.
- Decision: `blocked-by-drift` until a follow-up explicitly resolves or accepts the package manifest/runtime dependency drift.
- Minimal Fix: create a follow-up to classify/authorize the Font Metrics dependency migration or produce normalized dependency evidence.
- Durable Fix: future Font Metrics baseline-sync must cite that dependency/runtime decision and preserve previous-baseline rollback references.
- Verification Evidence: conservative comparator reports under `.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/`.
- Allowed Claims: Font Metrics baseline-sync readiness was evaluated and is blocked by Experiment 01 dependency/runtime semantic drift.
- Forbidden Claims: baseline replacement, promotion, stable mismatch reduction, output behavior change, or global generator improvement.

## Next Safe Action

Initialize a small follow-up change such as `resolve-font-metrics-runtime-dependency-baseline-drift` with an appropriate work mode:

- Use `promotion-readiness` if it only decides whether the `@next/font` to `@fontsource/inter` dependency migration is an authorized Font Metrics baseline-sync prerequisite.
- Use `baseline-sync` only after explicit authority exists to mutate accepted generated-source baselines.
- Do not use `implementation-iteration` unless generator code must change to avoid or normalize the dependency drift.
