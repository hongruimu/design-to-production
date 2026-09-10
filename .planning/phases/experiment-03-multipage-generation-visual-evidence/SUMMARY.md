# Summary: experiment-03-multipage-generation-visual-evidence

## Outcome

- Implemented a bounded Experiment 03 multi-page generation/evidence workflow entrypoint: `npm run workflow:experiment-03:generate-visual-evidence`.
- The workflow creates a generated Next.js app for the configured Synkra routes, installs/builds it, captures browser screenshots for the configured page/viewport matrix, compares them to provider-backed Figma render targets, and writes machine-readable evidence.
- Current safe delivery point is `effect-evidence-required`, not `ready-to-archive`, because the Visual Diff Hard Gate failed.

## Evidence

- Report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
- Generated project: `examples/experiment-03-synkra/generated/app`
- Visual matrix: 14 targets evaluated; 0 passed; 14 blocked by mismatch ratios above `0.01`.
- Build: passed.
- Browser render: completed for the configured visual targets.

## Decision

- Do not archive this change yet.
- Do not claim stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.
- Use the visual evidence to decide the next generator improvement slice or adjust the Experiment 03 scope through a separate OpenSpec change.

## Residual Attribution Follow-Up

- Attribution file: `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md`
- Selected next minimum slice: `nested-section-content-extraction-and-rendering`.
- Recommended change id: `extract-nested-section-content-for-experiment-03`.
- Rationale: current Design IR covers all pages/viewports but loses most nested visible content, so generator output is sparse before layout refinement can be meaningfully evaluated.
