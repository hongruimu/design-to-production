# Experiment Evidence Operations

This runbook defines the supported operator workflows for the Experiment 01 and Experiment 02 accepted evidence archives.

## Storage Policy

Accepted evidence is materialized locally beneath:

- `examples/experiment-01-cruip-simple-light/evidence/accepted/`
- `examples/experiment-02-generalization-challenge/evidence/accepted/`

The repository-wide `evidence` ignore rule applies to these roots. Accepted evidence, candidate runs, generated projects, dependency directories, framework caches, browser downloads, and temporary logs remain outside normal Git commits.

Archive and regeneration commands therefore require the accepted evidence to be present in the current workspace. Do not interpret a passing local archive check as proof that another clone can retrieve the same binary evidence. Do not commit a Figma token or authorization header.

## Archive Check

Archive checks are read-only, require no Figma token, and must not regenerate or update accepted evidence.

```bash
npm run baseline:experiment-01
npm run baseline:experiment-02
npm run baseline:all
```

## Cached-source Regeneration

Cached-source regeneration validates and reuses the accepted provider snapshot, creates a new ignored candidate run, and makes no Figma API request.

```bash
EXPERIMENT_01_RUN_ID=<new-run-id> npm run workflow:experiment-01:reuse-source
EXPERIMENT_02_RUN_ID=<new-run-id> npm run workflow:experiment-02:reuse-source
```

The command may exit `1` when strict baseline comparison detects generated-source drift. Inspect the candidate `reports/baseline-comparison.json`; implementation review and baseline replacement are separate decisions. A candidate can be implementation-safe only when `candidateGateStatus` is `passed`, while explicit baseline replacement requires `updateEligibility.status` to be `eligible` and `baselineSyncStatus` to be `current`.

## Provider Refresh

Provider refresh requires a runtime token, fetches new provider evidence into an ignored candidate root, and never accepts the candidate automatically.

```bash
read -s "FIGMA_ACCESS_TOKEN?Figma token: "
export FIGMA_ACCESS_TOKEN
echo

EXPERIMENT_01_RUN_ID=<new-run-id> npm run workflow:experiment-01:provider-refresh
EXPERIMENT_02_RUN_ID=<new-run-id> npm run workflow:experiment-02:provider-refresh

unset FIGMA_ACCESS_TOKEN
```

A provider-refresh command may exit `1` when refreshed source or generated-source hashes differ from the accepted baseline. Confirm that the workflow stages passed, the run manifest mode is `provider-refresh`, `candidateGateStatus` reflects the intended implementation decision, and baseline update is considered only when `updateEligibility.status` is `eligible` and `baselineSyncStatus` is `current`.

## Explicit Baseline Update

Baseline update is the only operation allowed to replace accepted evidence. It requires an existing update-eligible candidate and a non-empty review reason. The updater preserves the previous manifest under accepted history and performs no provider request.

```bash
EXPERIMENT_CANDIDATE_RUN_ID=<candidate-run-id> \
EXPERIMENT_BASELINE_UPDATE_REASON="<reviewed reason>" \
npm run baseline:update:experiment-01

EXPERIMENT_CANDIDATE_RUN_ID=<candidate-run-id> \
EXPERIMENT_BASELINE_UPDATE_REASON="<reviewed reason>" \
npm run baseline:update:experiment-02
```

Review the resulting accepted manifest, history entry, source identity, gates, artifact inventory, and Git diff before committing.

## Clean-checkout Verification

The clean-checkout verifier constructs a temporary snapshot from files visible to Git and excludes ignored workspace artifacts, including accepted evidence. It installs the verification-loop dependencies and runs the focused clean-checkout contract tests without forwarding `FIGMA_ACCESS_TOKEN`. The complete Delivery Runner suite remains a separate normal-workspace verification because some integration tests intentionally consume local experiment evidence.

When both accepted baseline manifests are Git-visible, the verifier additionally runs `baseline:all` and Experiment 01 cached-source regeneration. Under the default local-evidence policy they are absent, so the command succeeds only after reporting `acceptedEvidence.status = "skipped"`. This proves repository-code reproducibility, not visual-baseline portability.

```bash
npm run verify:clean-checkout
```

The command requires Node.js 24 and network access for package installation and generated-project dependencies. By default, a successful temporary snapshot is removed. Retain it for inspection with:

```bash
CLEAN_CHECKOUT_KEEP=1 npm run verify:clean-checkout
```

Use a deterministic candidate run id when recording release evidence:

```bash
CLEAN_CHECKOUT_RUN_ID=<new-run-id> CLEAN_CHECKOUT_KEEP=1 npm run verify:clean-checkout
```
