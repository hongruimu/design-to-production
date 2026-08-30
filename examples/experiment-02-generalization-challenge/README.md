# Experiment 02: Generalization Challenge

Experiment 02 uses the Landwind community Figma design to challenge reusable component generation and desktop/mobile responsive behavior beyond Experiment 01.

## Current Status

`accepted locally; evidence is not repository-portable`

The Landwind source was captured through the Figma API and the final workflow evidence reached `ready` / `eligible` with a `stop-and-archive` decision. The accepted run generated all 10 sections, mapped all 114 source text nodes, exported all 42 asset candidates, captured desktop and mobile evidence without horizontal overflow, and reached a desktop visual mismatch ratio of `0.009114063539587491` against the `0.01` acceptance gate.

The reviewed source snapshot, reports, desktop/mobile evidence, and accepted visual artifacts are stored locally under `evidence/accepted/` and remain ignored by Git. Generated project source remains regenerable and is represented by a deterministic tree hash rather than committed dependencies or framework caches. When the local evidence is present, `npm run baseline:experiment-02` and `npm run baseline:all` verify it without a Figma token. Repository-level clean-checkout verification does not claim that these visual artifacts exist in a fresh clone.

The repository intentionally does not store a Figma token. An operator must provide a local token whenever provider-backed evidence needs to be refreshed.

Operational commands for archive checks, cached-source regeneration, provider refresh, explicit baseline update, and clean-checkout verification are documented in `docs/experiments/experiment-evidence-operations.md`.

Final acceptance and verification details are archived at `openspec/changes/archive/2026-08-27-add-experiment-02-generalization-challenge/evidence/final-acceptance.md`.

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

The archived acceptance uses real `figma-api` evidence. Future no-token runs may only produce fallback or non-acceptance evidence and must not replace the accepted provider-backed artifacts or claim refreshed visual success.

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
