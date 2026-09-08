# Issue Analysis: Experiment 03 Prework Routing

Problem: Project work had drifted into Font Metrics baseline-sync long-tail tasks while Experiment 03 had not yet been onboarded.

Problem Type: Workflow Routing Gate + Requirement Gap + Evidence Gap.

Affected Gate: Requirement Initialization, Source Completeness Gate, Design IR Gate, Multi-page Generation Gate, Visual Diff Hard Gate, Archive/Handoff Gate.

Evidence Observed: `.planning/STATE.md` had no active change after the Font Metrics baseline-sync archive. The roadmap had Experiment 01/02 completed and the user explicitly requested Experiment 03 prework with missing Synkra details to be left as placeholders.

First-Principles Impact: A new experiment must start from an explicit source contract and evidence gates. Guessing Figma IDs or claiming visual quality before source evidence would corrupt downstream baseline and generator-improvement claims.

Root Cause: Experiment 03 had not yet been represented as a repo-local experiment definition, workflow entrypoint, or OpenSpec contract.

Adversarial Objections:
- Objection: We should immediately implement full Experiment 03 generation.
  Response: Source details are missing and must remain user-provided placeholders; generation would be fake or based on guessed facts.
- Objection: Placeholder workflow is not useful.
  Response: It creates a safe fail-closed entrypoint and makes missing operator inputs machine-readable before token-backed work begins.
- Objection: This should modify `project-generator` now.
  Response: Multi-page/design-system generator work should be split after Experiment 03 source evidence exists.

Decision: Add Experiment 03 prework only: definition, README, fail-closed workflow entrypoints, OpenSpec/GSD contract, and explicit TODO provider fields.

Minimal Fix: Create the Experiment 03 placeholder structure and npm scripts that report `source-details-required` until user fields are supplied.

Durable Fix: Use this Experiment 03 contract as the next source onboarding path, then split future generator capability work only after real Synkra evidence identifies gaps.

Verification Evidence: Experiment 03 default, provider-refresh, and reuse-source workflow scripts all exit `1` with `status: source-details-required`; OpenSpec/Fabric checks pass; no `packages/**`, generated output, or accepted evidence changed.

Allowed Claims: Experiment 03 prework/onboarding exists and fails closed with explicit placeholders.

Forbidden Claims: Synkra source verified, generated output exists, visual mismatch is low, accepted baseline exists, Design System extraction is complete, or generator capability improved.
