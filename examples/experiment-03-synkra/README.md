# Experiment 03: Synkra Design System And Multi-page Challenge

Experiment 03 is reserved for validating Design System extraction and multi-page production generation after Experiment 01 and Experiment 02 established the basic source-to-web workflow.

## Current Status

`source-selected`

The Synkra Figma API file key, selected light desktop page frames, selected responsive mobile page frames, viewport dimensions, and per-page/per-viewport visual thresholds are recorded in `experiment.json`. Provider-backed source ingest and generation are still future workflow work.

## Challenge Focus

- Preserve design tokens across pages: color, typography, spacing, radii, shadows, and reusable asset decisions.
- Represent reusable components and page templates in Design IR instead of flattening everything into one-off sections.
- Generate a multi-page project with stable routes and navigation behavior.
- Capture browser and visual-diff evidence for every accepted page/viewport.
- Keep unresolved source or layout ambiguity visible as `unclassified` until evidence supports attribution.

## Placeholder Policy

Every `TODO_USER_PROVIDED*`, `candidate-unverified`, or `placeholder-unverified` value in `experiment.json` is a hard blocker for provider refresh and final acceptance. The current source contract has no placeholder fields; the workflow now stops at `workflow-not-implemented` because Experiment 03 provider ingest and generation are intentionally not implemented in this prework change.

## Verification Contract

- `source.figmaNodeContract` defines which fields represent root/source nodes versus per-route page frames.
- `challengeFocus.pageSelection` and `expectedPages[].selectionStatus` prevent candidate routes from being mistaken for confirmed Figma frames.
- `visualAcceptance.targets` is the authoritative page × viewport threshold matrix.
- `designSystemEvidence` defines the required token, component, page-template, reuse, and `unclassified` evidence report locations.

## Commands

```bash
npm run workflow:experiment-03
npm run workflow:experiment-03:reuse-source
npm run workflow:experiment-03:provider-refresh
```

These commands are preflight/onboarding entrypoints until the Synkra source fields are filled. When a Figma token is required, keep it local and ask the agent for the exact command to run.

## Forbidden Claims During Prework

- Synkra source has been fetched or verified.
- Experiment 03 generated output is visually accurate.
- Accepted baseline artifacts exist or were replaced.
- Design System extraction is complete.
- Multi-page generation is correct.
- Any generator capability is promoted or globally improved.
