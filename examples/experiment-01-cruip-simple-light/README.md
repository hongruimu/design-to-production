# Experiment 01: Cruip Simple Light

This example captures the end-to-end output for `REQ-EXP01-CRUIP`.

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

## Re-run Locally

```bash
cd examples/experiment-01-cruip-simple-light/generated/cruip-simple-light
npm install
npm run build
npm run start -- -H 127.0.0.1 -p 3100
```

Then open `http://127.0.0.1:3100/`.

The checked-in screenshot and reports are captured evidence from the accepted E2E run. Re-running can update build output or screenshots depending on local dependencies and browser versions.
