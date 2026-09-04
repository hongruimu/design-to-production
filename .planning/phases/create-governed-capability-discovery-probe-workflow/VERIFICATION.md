# Verification

## Scope

- Change: `create-governed-capability-discovery-probe-workflow`.
- Phase: `create-governed-capability-discovery-probe-workflow`.
- Scope class: workflow-contract governance.
- Verification timestamp: `2026-09-04T07:15:54Z`.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase updates workflow contracts, runtime instructions, OpenSpec deltas, and architecture documentation only; it does not modify `packages/**`, generated page output, generated artifacts, screenshots, accepted baselines, or experiment evidence.
- Blocking status: not-blocked for this non-output phase.

Future output-affecting discovery probes must record the full Visual Diff Hard Gate evidence in their own probe phase. That future requirement is intentionally not used as completion evidence for this non-output workflow-contract phase.

## Command Evidence

| Command | Status | Evidence |
| --- | --- | --- |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff ready --target . --change create-governed-capability-discovery-probe-workflow --phase create-governed-capability-discovery-probe-workflow --check` | passed | OpenSpec change, GSD phase, handoff bridge, and pre-execute plan gate passed. |
| `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase create-governed-capability-discovery-probe-workflow` | passed | `runnable_count` was `1`, with `PLAN.md` runnable; typed GSD agents were unavailable, so execution used Codex inline fallback. |
| `jq empty agent-workflow/agents.json agent-workflow/policies.json agent-workflow/phase-wrappers.json` | passed | Agent Fabric registry, policy, and wrapper JSON files are syntactically valid. |
| `openspec validate create-governed-capability-discovery-probe-workflow --strict` | passed | Change is valid. |
| `openspec status --change create-governed-capability-discovery-probe-workflow` | passed | Proposal, specs, design, and tasks artifacts are complete. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .` | passed | Agent workflow registry, capabilities, policies, phase wrappers, verification config, templates, OpenSpec local schema, and runtime files passed. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check` | passed | Generated runtime files are current after `agent-fabric generate --target . --runtime all`. |
| `git diff --check` | passed | No whitespace errors. |
| `git status --short -- packages examples` | passed | No `packages/**` business-code changes and no `examples/**` generated evidence, screenshot, or baseline changes. |
| `openspec instructions apply --change create-governed-capability-discovery-probe-workflow --json` | passed | State is `all_done`, with `46/46` tasks complete. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change create-governed-capability-discovery-probe-workflow --phase create-governed-capability-discovery-probe-workflow --check` | passed | OpenSpec tasks complete, verification evidence recorded, Visual Diff Hard Gate not required, and summary evidence recorded. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change create-governed-capability-discovery-probe-workflow --phase create-governed-capability-discovery-probe-workflow --write` | passed | `.planning/STATE.md` updated and handoff complete write passed. |
| Review wording correction plus `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all` | passed | Tightened probe claim wording from broad `ready-to-archive` prohibition to `capability/baseline ready-to-archive` prohibition, while preserving normal archive readiness for a completed discovery-probe OpenSpec change. |

## Contract Verification

- `AGENTS.md`, `GEMINI.md`, and `.claude/agents/*` include `Capability Discovery Probe Workflow Trigger` generated from `agent-workflow/agents.json`.
- `agent-workflow/policies.json` includes `governed_discovery_probe` and extends `visual_diff_hard_gate` to output-affecting probes.
- `agent-workflow/phase-wrappers.json` includes `discovery-probe` with required reads and outputs.
- `docs/architecture/project-generator.md` defines governed discovery probes and states probe evidence cannot claim completion, promotion, default generator behavior, accepted baseline replacement, or stable mismatch reduction.
- `docs/architecture/project-generator-system-roadmap.md` routes the next safe work to a first bounded discovery-probe batch, not direct capability implementation.

## Issue Analysis Record

```text
Problem: Strict acceptance gates correctly prevent false baseline replacement and promotion, but can create a capability-selection deadlock if evidence-producing probes are also blocked.
Problem Type: Workflow Routing + Evidence Sufficiency + Capability Effect Attribution + Gate Bypass Risk.
Affected Gates: Visual Diff Hard Gate, Baseline Sync Gate, Capability Effect Gate, Promotion Gate, Archive Gate, future implementation selection.
Observed Evidence: Prior generated-source drift normalization kept baseline sync at split-investigation and output capability selection at no-output-capability-selected; user explicitly warned not to turn the fix into a gate bypass.
Root Cause: The workflow had investigation and implementation/promotion states but lacked a governed evidence-producing discovery state.
Adversarial Objections: A probe lane could bypass Visual Diff Hard Gate; rejected by requiring visual diff for every output-affecting probe. A probe lane could mutate accepted baselines; rejected by isolated artifact boundaries. Probe evidence could be overclaimed; rejected by explicit allowed/forbidden claims.
Decision: Add a governed discovery-probe workflow layer that produces candidate-ranking evidence only.
Minimal Fix: Surface trigger, policy, wrapper, and architecture rules for discovery probes.
Durable Fix: Future probe changes must use OpenSpec/GSD with mandatory visual/source evidence and explicit exit decisions before implementation selection.
Verification Evidence: JSON validation, OpenSpec validation, Agent Fabric doctor, runtime generation check, whitespace check, and packages/examples clean status.
Allowed Claims: the workflow now defines how to run governed discovery probes without weakening acceptance gates.
Forbidden Claims: do not claim any probe has run, any capability is selected or implemented, visual mismatch improved, baselines are replaceable, or promotion is allowed.
```

## Claim Boundary

### Allowed Claims

- This phase implements the workflow contract for governed discovery probes.
- Future probe requests have runtime trigger guidance and policy gates.
- Probe evidence can support candidate ranking only.

### Forbidden Claims

- Do not claim this phase ran a discovery probe.
- Do not claim this phase selected or implemented a generator capability.
- Do not claim visual mismatch improved.
- Do not claim accepted baselines can be replaced.
- Do not claim any capability can be promoted from probe evidence alone.
