# Experiment 02: Generalization Challenge

Experiment 02 uses the Landwind community Figma design to challenge reusable component generation and desktop/mobile responsive behavior beyond Experiment 01.

## Current Status

`source-selected; token-backed evidence pending`

The Landwind source is selected. The repository intentionally does not store a Figma token; an operator runs the workflow locally when token-backed evidence is needed.

## Challenge Focus

- Recognize repeated navigation, feature, social-proof, pricing, FAQ, CTA, and footer structures as reusable component candidates.
- Preserve the primary desktop composition for visual comparison.
- Render a mobile viewport and record screenshot plus horizontal-overflow evidence.
- Do not use Landwind's existing HTML or Tailwind implementation as generation input.

## Required Source Fields

The selected URL, file key, and node id are stored in `experiment.json`. Before final acceptance, confirm the primary frame dimensions from token-backed source evidence and retain desktop/mobile responsive reports.

## Acceptance Guard

Experiment 02 work must keep Experiment 01 passing:

```bash
npm run baseline:experiment-01
```

Without a real Figma source, Experiment 02 may only produce placeholder registration evidence. It must not claim `figma-api` acceptance or fake visual success with fallback artifacts.

## Workflow Entrypoint

Run the local Experiment 02 workflow from the repository root:

```bash
npm run workflow:experiment-02
```

No-token runs exit non-zero and write non-acceptance evaluation evidence to `artifacts/generalization/evaluation.json`.

After a real source is selected, run with a local Figma token:

```bash
read -s FIGMA_ACCESS_TOKEN && export FIGMA_ACCESS_TOKEN
npm run workflow:experiment-02
unset FIGMA_ACCESS_TOKEN
```

The workflow writes Experiment 02 outputs only under this experiment's `artifacts/` and `generated/` roots. Do not send the token through chat or commit it to the repository.
