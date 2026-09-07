# Issue Analysis: Font Metrics Baseline-Sync Decision

Problem: Existing deterministic Font Metrics replay candidates cannot be safely accepted as Font Metrics-only baselines through the explicit drift decision seam.

Problem Type: Baseline Drift + Generated-Source Drift + Evidence Gap + Baseline Sync Gate.

Affected Gate: Visual Diff Hard Gate, Generated Source Drift Gate, Dependency Determinism Gate, Baseline Sync Gate, Promotion Gate, Archive/Handoff Gate.

Evidence Observed:
- Experiment 01 candidate `font-metrics-replay-exp01-v3` visual evidence passes, but generated-source diff includes `app/globals.css` and `app/page.tsx` changes that contain layout, responsive, decoration, or insufficiently scoped provenance drift beyond Font Metrics-only authority.
- Experiment 02 candidate `font-metrics-replay-exp02-v2` visual evidence passes, but generated-source diff includes `app/globals.css` changes that contain layout/responsive/section-decoration behavior outside Font Metrics-only authority.
- Both official baseline update commands fail closed with `Baseline update candidate must pass update eligibility checks.`
- Accepted evidence and generated accepted artifacts remain unchanged.

First-Principles Impact: Baseline replacement changes the reference truth used by future regression gates. It cannot be justified by visual threshold pass alone or by a broad generated-source drift override; the accepted artifact set must only change when the drift is scoped, reproducible, and attributable to the capability being synchronized.

Root Cause: The replay candidates were generated with the Font Metrics baseline-candidate profile, but their whole generated-source diff against current accepted baselines still includes non-Font-Metrics or insufficiently attributable semantic output drift. The explicit drift decision seam correctly prevents treating these paths as baseline-sync eligible without scoped evidence.

Adversarial Objections:
- Objection: The visual gate passes, so accepted baselines should update.
  Response: Visual threshold pass is a safety gate, not a generated-source scope or baseline replacement proof.
- Objection: The new explicit drift decision could label all paths expected-capability-drift.
  Response: That would bypass the purpose of the seam and hide non-Font-Metrics layout/responsive drift.
- Objection: Baseline-sync can accept only Experiment 01 or only Experiment 02.
  Response: Both selected replay candidates have blockers; a narrower future candidate may be accepted, but not these artifacts as-is.

Decision: `split-investigation`. Do not update accepted baselines in this change. The next safe work is to produce a cleaner Font Metrics-only baseline-sync candidate or add a narrower source/evidence filter that separates Font Metrics expected drift from existing layout/responsive/provenance drift without modifying `packages/**` in this baseline-sync change.

Minimal Fix: Record candidate-level generated-source classification evidence, run official update commands to prove fail-closed behavior, and leave accepted artifacts unchanged.

Durable Fix: A future change should generate fresh Font Metrics-only replay candidates against the current accepted baseline shape, or build a governed candidate/source-drift preparation step that emits explicit drift decision artifacts only for paths proven Font Metrics-related.

Verification Evidence:
- `.planning/phases/sync-font-metrics-baseline-with-explicit-drift-decision/evidence/generated-source-drift-classification.json`
- `/tmp/font-metrics-exp01-baseline-sync.log`
- `/tmp/font-metrics-exp02-baseline-sync.log`
- Protected-scope status check shows no accepted evidence or generated accepted artifact changes.

Allowed Claims: Existing replay candidates were evaluated and baseline-sync was split before accepted mutation; official update path failed closed; accepted artifacts remain unchanged.

Forbidden Claims: Font Metrics baseline accepted, accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, holdout readiness, or global generator improvement.
