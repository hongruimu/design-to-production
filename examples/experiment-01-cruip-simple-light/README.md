# Experiment 01: Cruip Simple Light

This example captures the end-to-end output for `REQ-EXP01-CRUIP`.

## Current Status

`accepted locally; evidence is not repository-portable`

The accepted provider-backed source snapshot, reports, and visual evidence are stored locally under `evidence/accepted/` and remain ignored by Git. When those files are present, `npm run baseline:experiment-01` verifies every required accepted artifact by size and SHA-256 without a Figma token. Repository-level clean-checkout verification validates Git-visible code but explicitly skips accepted-evidence verification when the local archive is absent.

## Contents

- `source/` — input design-source fixture used by the local delivery run.
- `artifacts/raw/` and `artifacts/metadata/` — preserved source artifact and traceability metadata.
- `artifacts/design-ir.json` — Design IR v0 produced from the source artifact.
- `generated/cruip-simple-light/` — generated Next.js App Router project source.
- `artifacts/build.log` — successful `npm run build` evidence from the generated project.
- `artifacts/screenshots/home.png` — Playwright Chromium screenshot of the generated page.
- `artifacts/verification-report.json` — browser, screenshot, visual-review, and manual-follow-up evidence.
- `artifacts/deploy-dry-run.json` — provider-neutral deployment handoff manifest.
- `artifacts/delivery-report.json` — final delivery report linking every step artifact.
- `evidence/accepted/` — ignored local accepted source, report, and visual evidence plus the v1 baseline and run manifests.

## Verify The Accepted Archive

```bash
npm run baseline:experiment-01
EXPERIMENT_01_RUN_ID=<new-run-id> npm run workflow:experiment-01:reuse-source
```

See `docs/experiments/experiment-evidence-operations.md` for provider refresh, explicit baseline update, and clean-checkout procedures.

## Re-run Locally

```bash
cd examples/experiment-01-cruip-simple-light/generated/cruip-simple-light
npm install
npm run build
npm run start -- -H 127.0.0.1 -p 3100
```

Then open `http://127.0.0.1:3100/`.

The accepted screenshot and reports under `evidence/accepted/` are locally protected baseline evidence. Re-running writes ignored local or candidate output and does not replace the accepted baseline automatically.
