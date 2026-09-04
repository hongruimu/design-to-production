# Summary

## Outcome

- Governed capability discovery-probe workflow implemented at the workflow-contract level.
- Decision: discovery probes are allowed as candidate-ranking evidence only.
- Next safe delivery point after handoff completion: `ready-to-archive`.

## What Changed

- Added `Capability Discovery Probe Workflow Trigger` to generated runtime instructions through `agent-workflow/agents.json`.
- Added `governed_discovery_probe` policy and extended `visual_diff_hard_gate` to output-affecting probes.
- Added a `discovery-probe` phase wrapper with required reads and outputs.
- Updated `project-generator` architecture with the Investigation → Discovery Probe → Capability Implementation → Promotion/Baseline Replacement model.
- Updated the system roadmap so the next safe work is a bounded discovery-probe batch rather than direct output capability implementation.

## Anti-Bypass Result

- Discovery probes must include visual diff and source drift evidence.
- Discovery probes must write only isolated candidate or phase-scoped artifacts.
- Discovery probes cannot update accepted evidence, accepted screenshots, accepted generated source, baseline manifests, or promoted specs.
- Discovery probes cannot claim stable mismatch improvement, implementation completion, promotion, baseline replacement, or default generator behavior.

## Follow-Up

- Archive this workflow change after review.
- Create the first bounded discovery-probe batch to compare two or three candidate hypotheses, likely Typography stabilization, Layout Stack, and Responsive Constraints unless newer evidence changes the candidate set.
- Keep generated-source comparator/dependency determinism as a separate follow-up if probe evidence still cannot isolate source drift.
