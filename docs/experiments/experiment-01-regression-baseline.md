# Experiment 01 Regression Baseline

Experiment 01 is the current golden visual fidelity benchmark for the design-to-production pipeline. Its purpose is to prevent future package changes from silently breaking the accepted token-backed result before Experiment 02 challenges pipeline generalization.

## Accepted Baseline

The accepted baseline is the token-backed workflow run captured on 2026-08-27 with these gates:

- Source mode: `figma-api`.
- Text coverage: `54` total, `54` mapped, `0` unmapped.
- Structure coverage: `6` discovered sections, `6` classified sections, `0` ambiguous sections.
- Asset coverage: `25` candidates, `25` referenced, `14` exported, `0` failed, `0` deferred, `13` generated assets, `0` broken asset requests.
- Runtime: build passed, browser render passed, screenshot captured.
- Viewport: `1440 x 4083`.
- Visual diff: `passed` with mismatch ratio `0.00924021008517702`, below max `0.01`.
- Daily runner: owner phase `polish-stop`, decision `stop-and-archive`.

## Artifact Policy

Accepted evidence may include source metadata, source node tree snapshots, provider-exported assets, Design IR, generated project output, screenshots, diff images, verification reports, delivery reports, deploy dry-run reports, and daily runner evaluations when they come from the same accepted token-backed workflow run.

Local-only evidence should not be committed unless explicitly promoted through a baseline update. This includes no-token fallback runs, ad-hoc screenshots, temporary preview logs, debug-only diff experiments, and any file containing tokens, authorization headers, API keys, or other secrets.

Before committing accepted evidence, check that source mode is `figma-api`, the daily runner decision matches the commit purpose, no token-like secrets are present, and the artifact set is internally consistent.

## Baseline Update Protocol

Update the baseline only when the upstream Figma design, accepted viewport, visual threshold, generation strategy, or verification algorithm intentionally changes.

Each update should record why the baseline changed, which artifacts changed, old and new mismatch ratios, old and new source or baseline hashes when available, maintainability impact, and whether the decision should influence Experiment 02 or later baselines.

Normal regression checks should never overwrite accepted thresholds, hashes, viewport assumptions, or artifact expectations.

## Local Check Command

Run the baseline check against the latest Experiment 01 visual refinement evaluation:

```bash
npm run baseline:experiment-01
```

The command prints machine-readable JSON and exits non-zero when the accepted baseline regresses.

To point at a specific evaluation file:

```bash
EXPERIMENT_01_BASELINE_EVALUATION_PATH=/path/to/evaluation.json \
  npm run baseline:experiment-01
```

Normal check mode is read-only. Explicit update mode requires a reason and still does not silently overwrite the baseline manifest.

## Next Direction

Once this baseline check is implemented and passing, the next project direction is Experiment 02 with a structurally different design. Experiment 02 should be used to expose overfitting in source extraction, Design IR generation, asset handling, layout generation, typography, responsive assumptions, and verification gates.
