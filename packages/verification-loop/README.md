# Verification Loop

Project ID: `verification-loop`

Project Root: `packages/verification-loop`

Purpose: Run browser checks, Playwright screenshots, visual comparison, and verification reports for generated websites

Stack: `typescript-package-playwright`

## Agent Boundary

- Agent: `verification-loop-agent`
- Write scope: `packages/verification-loop/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Required Reads

- `docs/architecture/verification-loop.md`
- `docs/experiments/experiment-01.md`

## Verification

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Verification Report

`createPlaywrightCheckPlan` and `createVerificationReport` keep build success, browser rendering, screenshot capture, and visual diff evidence separate.

- Builds a Playwright check plan from the upstream environment report, including run/build commands, browser engine, headless mode, route, and screenshot path.
- Records build status, browser render status, screenshot path, known visual differences, and manual follow-up items.
- Records SHA-256 identities for baseline, screenshot, and diff images alongside logical viewport, compared dimensions, render scale, device scale factor, per-pixel threshold, product mismatch threshold, mismatch pixels, and mismatch ratio.
- Blocks deployment handoff when build, browser render, or screenshot evidence is missing.
- Allows visual diff `needs-review` with documented known differences so manual follow-up is explicit.

Run the package verification with:

```bash
npm test --prefix packages/verification-loop
```
