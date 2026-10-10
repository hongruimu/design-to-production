# Issue Analysis: Multimodal Phase ROADMAP Drift

Date: 2026-10-10

Problem: The active OpenSpec change initially used `add-multimodal-design-understanding-evaluation-contract` as the GSD phase id, but `.planning/ROADMAP.md` contained no phase entry that GSD could parse. The project could not honestly claim `ready-for-planning` while `roadmap.get-phase` rejected the active phase.

Problem Type: Workflow Gap + Architecture Drift.

Affected Gate: Workflow Routing Gate and planning readiness.

Evidence Observed:
- The initial `.planning/STATE.md` and handoff directory used the OpenSpec change id as the phase id.
- `roadmap.get-phase add-multimodal-design-understanding-evaluation-contract` returned `found: false`.
- `roadmap.validate` reported `V004`: no recognizable `### Phase N:` headings.
- `init.plan-phase add-multimodal-design-understanding-evaluation-contract` found the directory, but the plan workflow later required `roadmap.get-phase` to succeed.
- The repository historically records completed work as change-id checklist entries, while the installed GSD parser accepts numeric or letter-prefixed numeric phase ids such as `2` or `M1`, not arbitrary kebab-case ids.

First-Principles Impact: ROADMAP must provide the phase identity and goal used by GSD planning. A directory-only match is insufficient because planning validates the phase through `roadmap.get-phase`. Adding only another free-form checklist item would hide the drift without satisfying the planning gate.

Root Cause: Agent Fabric defaults `<phase-id>` to the OpenSpec change id, while the installed GSD roadmap parser requires a phase-detail heading whose id matches `[A-Za-z]?\d...`. This project retained a custom change-id checklist ROADMAP and therefore never supplied a canonical GSD phase entry for the new handoff.

Adversarial Objections:
- Objection: Add the change id as another checklist bullet.
  Response: That satisfies a text search but `roadmap.get-phase` still fails, so planning remains blocked.
- Objection: Run `$gsd-phase` and accept the generated integer directory.
  Response: The initial handoff already owned a change-id directory, and an uncoordinated add would create a second phase directory without updating Agent Fabric bridge identity.
- Objection: Modify the bundled GSD parser to accept arbitrary kebab-case ids.
  Response: Project-local provider capability code is generated/vendor-managed and must not be hand-patched for one workspace.

Decision: Register the change as canonical GSD phase `02` under a dedicated active phase queue, rerun Agent Fabric handoff with `--phase 02`, and remove the obsolete change-id and `M1` handoff directories after the new bridge passes validation.

Minimal Fix: Add `### Phase 02:` with goal, dependency, OpenSpec change mapping, status, and plan count; migrate the handoff bridge and STATE phase identity to `02`.

Durable Fix: Use GSD-compatible phase ids for future active phases while retaining OpenSpec change ids as explicit mappings inside each phase section. A future Agent Fabric/GSD integration change may automate this mapping, but provider runtime code is not modified here.

Verification Evidence:
- `roadmap.get-phase 02` returns `found: true` with the expected goal.
- `roadmap.validate` no longer reports `V004`.
- `init.plan-phase 02` resolves `.planning/phases/02` and its context.
- `.planning/STATE.md`, `.planning/phases/02/OPEN_SPEC_HANDOFF.md`, and ROADMAP agree on phase `02` and the same OpenSpec change.
- Agent Fabric doctor, runtime generation check, OpenSpec strict validation, and `git diff --check` pass.
- The obsolete change-id handoff directory was removed after the `M1` bridge passed validation.
- GSD health continues to emit `W005` because Agent Fabric requires the phase directory to equal the phase id (`.planning/phases/02`) while the GSD health convention prefers `NN-name`. This is accepted non-blocking integration drift: `roadmap.get-phase`, `roadmap.validate`, `init.plan-phase`, STATE projection, and Agent Fabric handoff checks all pass. Eliminating it requires a future Agent Fabric/GSD directory-resolution change rather than a workspace-specific alias or provider patch.

Allowed Claims: ROADMAP, STATE, and the handoff bridge consistently register the active requirement as GSD phase `02`; the change is ready for GSD planning. The remaining `W005` directory-style warning is documented and non-blocking for this phase.

Forbidden Claims: GSD health is globally warning-free, a GSD plan exists, implementation has started, multimodal evaluation is implemented, or the project-wide historical ROADMAP has been fully migrated to canonical GSD format.
