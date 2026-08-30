# Experiment Evidence Regression Foundation Summary

Date: 2026-08-28

Storage-policy update: 2026-08-30

Related archived OpenSpec change: `2026-08-30-add-experiment-evidence-regression-foundation`

## Current Status

- OpenSpec implementation progress: `35 / 35` tasks complete.
- The change was archived on 2026-08-30.
- Delivery Runner verification: `199` tests passed and `0` failed.
- Experiment 01 archive verification: `35` required artifacts verified and `0` optional artifacts missing.
- Experiment 02 archive verification: `58` required artifacts verified and `0` optional artifacts missing.
- `baseline:all`, repository-only clean-checkout, strict OpenSpec validation, and Agent Fabric verification pass.
- Accepted evidence remains local and ignored; repository commits do not contain the binary evidence archive.

## What Was Implemented

### Local Accepted Evidence

Experiment 01 and Experiment 02 have local accepted evidence roots:

- `examples/experiment-01-cruip-simple-light/evidence/accepted/`
- `examples/experiment-02-generalization-challenge/evidence/accepted/`

Each local accepted archive contains reviewed source artifacts, structured reports, visual evidence, an artifact inventory, a run manifest, and a baseline manifest. Required files record workspace-relative locators, byte sizes, SHA-256 hashes, run identity, source identity, and accepted quality gates.

Generated project source is represented by a deterministic tree hash. Installed dependencies, `.next` output, browser downloads, temporary logs, exploratory probes, and candidate runs remain local or ignored.

### Strict Archive Verification

The baseline evaluator now distinguishes archive integrity from reported metrics. A baseline fails when required evidence is:

- Missing or unreadable.
- The wrong file kind.
- Different in size or SHA-256 hash.
- Associated with a different run or source identity.
- Unsafe because it contains token-like secret material.
- Referenced as required but absent from the accepted archive.

Responsive identity is required only when the experiment declares responsive gates or a responsive report. This keeps Experiment 02 strict while correctly treating responsive evidence as not applicable to the accepted Experiment 01 contract.

### Baseline Commands

The repository exposes three read-only archive checks:

```bash
npm run baseline:experiment-01
npm run baseline:experiment-02
npm run baseline:all
```

Experiment 01 now reads its accepted v1 manifest by default rather than depending on ignored legacy `artifacts/` output. `EXPERIMENT_01_BASELINE_EVALUATION_PATH` remains available as an explicit compatibility override for older evaluation fixtures.

All normal baseline commands report that provider access, regeneration, and accepted-evidence writes are disabled.

### Cached-source Regeneration

Accepted provider-backed source snapshots can regenerate downstream evidence without reading `FIGMA_ACCESS_TOKEN` or calling Figma:

```bash
EXPERIMENT_01_RUN_ID=<new-run-id> npm run workflow:experiment-01:reuse-source
EXPERIMENT_02_RUN_ID=<new-run-id> npm run workflow:experiment-02:reuse-source
```

These commands write isolated candidate runs under ignored artifact directories. They regenerate Design IR, project source, build evidence, browser screenshots, visual comparisons, and delivery reports without overwriting accepted evidence.

### Provider Refresh

Provider refresh is a separate credentialed operation:

```bash
export FIGMA_ACCESS_TOKEN=<your-token>
EXPERIMENT_01_RUN_ID=<new-run-id> npm run workflow:experiment-01:provider-refresh
EXPERIMENT_02_RUN_ID=<new-run-id> npm run workflow:experiment-02:provider-refresh
unset FIGMA_ACCESS_TOKEN
```

The operation fails before network access when the token is missing. Successful refreshes write candidate evidence and never replace the accepted baseline automatically.

### Explicit Baseline Update

Baseline replacement requires an update-eligible candidate and an explicit review reason:

```bash
EXPERIMENT_CANDIDATE_RUN_ID=<candidate-run-id> \
EXPERIMENT_BASELINE_UPDATE_REASON="<reviewed reason>" \
npm run baseline:update:experiment-01

EXPERIMENT_CANDIDATE_RUN_ID=<candidate-run-id> \
EXPERIMENT_BASELINE_UPDATE_REASON="<reviewed reason>" \
npm run baseline:update:experiment-02
```

The update records previous and new identities and metrics, and preserves the previous manifest in accepted history.

### Clean-checkout Verification

The clean-checkout verifier creates an isolated snapshot from Git-visible files, excludes ignored workspace artifacts and dependency directories, installs the required verification dependencies, and runs the focused clean-checkout contract tests. The full Delivery Runner suite remains a normal-workspace check because some integration cases consume local experiment evidence:

```bash
npm run verify:clean-checkout
```

When both accepted baseline manifests are Git-visible, the verifier can additionally run `baseline:all` and Experiment 01 cached-source regeneration. Under the adopted local-evidence policy, those manifests are absent from a real clean checkout, so the command reports `acceptedEvidence.status = "skipped"` and `candidate = null`.

A historical workspace snapshot run on 2026-08-28 included then-visible accepted evidence and completed baseline and cached-source checks. That run remains useful historical evidence but is not a guarantee that the binary archive is available from a fresh repository clone.

## Benefits

Accepted experiment results still depend on ignored files in the local development workspace. The foundation prevents missing or inconsistent files from being silently accepted when that local archive is present, but it does not distribute the archive to another machine.

The new foundation provides four separate guarantees:

1. **Archive check** verifies that accepted evidence exists, matches its manifest, and is internally consistent.
2. **Cached-source regeneration** proves that downstream delivery can be reproduced without provider credentials.
3. **Provider refresh** explicitly refreshes external source evidence without silently changing acceptance.
4. **Baseline update** makes acceptance a reviewed, reasoned, and auditable operation.

This gives Experiment 03 a stable local regression boundary when the accepted evidence roots are materialized. A clean clone without those roots has code-level verification only.

## Impact On Visual Mismatch

This change does not directly optimize generated page fidelity. It does not change Design IR layout inference, component recognition, CSS generation, typography, spacing, positioning, or image/SVG generation. The accepted visual measurements therefore remain:

- Experiment 01: `0.00924021008517702`.
- Experiment 02: `0.009114063539587491`.
- Product mismatch threshold: `0.01`.

The clean-checkout Experiment 01 cached-source run produced a lower mismatch ratio of `0.008882187661577817`. This is useful evidence that the accepted source can still generate output within the product gate in an isolated environment, but the improvement must not be attributed to this evidence-foundation change. The regenerated project tree hash differed from the accepted hash, so the result remains a reviewable candidate rather than a replacement accepted measurement.

The direct visual benefit of this work is measurement reliability rather than pixel improvement. A mismatch result must now be backed by materialized baseline, screenshot, and diff files with verified hashes and recorded comparison parameters. When a later generator change alters the result, the workflow can distinguish source, generated-source, runtime, responsive, and visual changes instead of treating the mismatch ratio as an isolated number.

## Impact On New Design Generation

This foundation improves the engineering process for new designs in several ways:

1. Provider source snapshots, node trees, baseline images, SVGs, and exported assets can be retained with traceable identities and hashes.
2. A captured provider source can be reused repeatedly without requiring a Figma token for every Design IR or generator iteration.
3. Every candidate run is isolated by run id and cannot silently overwrite the accepted baseline.
4. Section, text, asset, runtime, responsive, maintainability, visual, and terminal-decision evidence can be evaluated together.
5. Changes made for Experiment 03 can run against Experiment 01 and Experiment 02 baselines to detect cross-experiment regressions.

This change does not itself add stronger Auto Layout inference, design-token extraction, reusable component discovery, responsive synthesis, multi-page generation, typography correction, or automatic visual repair. Those capabilities still need to be implemented in their owning packages.

The practical effect is that a new design is not automatically generated with a lower first-pass mismatch, but the iteration loop becomes safer and more efficient:

```text
capture source
  -> generate Design IR and project
  -> build and render
  -> capture screenshots and visual diff
  -> identify the responsible phase
  -> change one pipeline capability
  -> rerun against new and existing experiment baselines
```

In short, this work provides the experiment platform, measurement system, and regression guardrails needed to improve visual generation deliberately. It is an enabling foundation for Experiment 03 rather than a visual-generation algorithm by itself.

## Recommended Operating Workflow

### During Normal Development

Run the aggregate archive check after changes that could affect source handling, Design IR, generation, environment execution, visual verification, or delivery evaluation:

```bash
npm run baseline:all
```

### After Pipeline Changes

Run cached-source regeneration with a new run id and inspect the candidate comparison report:

```bash
EXPERIMENT_01_RUN_ID=<new-run-id> npm run workflow:experiment-01:reuse-source
EXPERIMENT_02_RUN_ID=<new-run-id> npm run workflow:experiment-02:reuse-source
```

Generated-source hash drift is a review signal rather than automatic acceptance. Confirm that product gates pass and `updateEligibility.status` is `eligible` before considering a baseline update.

### When The Figma Design Changes

Use provider refresh with a locally supplied token. Do not send the token through chat, persist it in configuration, or commit it to Git.

### Before Release Or OpenSpec Archive

Run:

```bash
npm run verify:clean-checkout
openspec validate --archived --strict
./node_modules/.bin/agent-fabric verify --target .
```

Detailed operator instructions are available in `docs/experiments/experiment-evidence-operations.md`. Historical final verification counts and artifact locations are recorded in `openspec/changes/archive/2026-08-30-add-experiment-evidence-regression-foundation/task-7-final-verification-evidence.md`.

## Important Git Note

The `.gitignore` rules exclude all `evidence/` directories, including the two reviewed `evidence/accepted/` roots.

The accepted binary evidence remains local and will not appear in a remote repository or a real fresh clone. Consequently, the project claims local baseline integrity rather than durable archive portability. A future external immutable artifact store may strengthen this guarantee without placing images in Git.

## Verification Summary

| Verification | Result |
| --- | --- |
| `npm --prefix packages/source-adapters test` | `34` passed, `0` failed |
| `npm --prefix packages/agent-environment test` | `6` passed, `0` failed |
| `npm --prefix packages/verification-loop test` | `12` passed, `0` failed |
| `npm run test:delivery-runner` | `199` passed, `0` failed |
| `npm run baseline:experiment-01` | passed |
| `npm run baseline:experiment-02` | passed |
| `npm run baseline:all` | passed |
| `npm run verify:clean-checkout` | passed; accepted evidence explicitly skipped |
| `openspec validate --all --strict` | `8` passed, `0` failed |
| `./node_modules/.bin/agent-fabric verify --target .` | passed |

The clean-checkout dependency installation also reported two npm audit findings (`1` moderate and `1` high). They did not block the requested build and verification workflow. Dependency upgrades should be handled separately and should not use an unreviewed forced update.
