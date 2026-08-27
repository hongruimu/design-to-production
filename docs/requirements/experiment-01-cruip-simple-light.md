# Experiment 01: Cruip Simple Light Design To Production

Requirement ID: `REQ-EXP01-CRUIP`

Readiness: implementation-ready for the local delivery baseline. Baseline-backed Figma API ingestion and pixel comparison are tracked separately by `REQ-FIGMA-API-BASELINE` in `docs/requirements/figma-api-source-baseline.md`.

## Goal

Validate the first agent delivery loop for turning a real design source into a generated, verifiable, and eventually deployable website.

The experiment starts with Cruip Simple Light as the reference landing page design. Figma is the first design source adapter, but the system must stay source-agnostic enough to support future screenshot, SVG, HTML, or other design inputs.

## Scope

Build the first workflow handoff for:

1. ingesting a design source artifact,
2. preserving raw source evidence,
3. producing an initial Design IR,
4. generating a Next.js landing page project,
5. running build/browser verification,
6. preparing deployment adapter handoff metadata,
7. producing a delivery report.

## Phase 1 Scope

Phase 1 is local delivery only:

- read or import a Figma frame artifact,
- save node tree JSON,
- save rendered design screenshot,
- generate `design-ir.json`,
- generate a minimal Next.js project,
- run install/build locally or in Docker,
- capture a Playwright screenshot,
- produce a visual verification report,
- produce a deploy dry-run manifest.

## Acceptance Criteria

- The source artifact is preserved with stable metadata and traceable file paths.
- The Design IR v0 includes page, section, text, image, button, layout, spacing, and token fields.
- A generated Next.js project can run `npm run build` successfully.
- Playwright can render the generated page and capture a screenshot.
- The verification report records screenshot paths, known visual differences, and manual follow-up items.
- The deploy dry-run manifest records provider, mode, artifact path, build command, and expected URL fields.
- The delivery report links source artifact, Design IR, generated project path, build evidence, browser evidence, and deployment handoff.
- The workflow does not require building a custom hosting platform.

## Implementation Handoff

Use this requirement as the stable baseline for the local Experiment 01 workflow. Implementation work must stay inside one project boundary at a time and preserve each step artifact so failed deliveries can be debugged and retried.

### Project Slices

- `source-adapters`: preserve raw source artifacts and metadata. Read `docs/architecture/source-adapters.md`; write only `packages/source-adapters/**`; verify with `cd packages/source-adapters && npm test`.
- `design-understanding`: normalize preserved source artifacts into Design IR v0. Read `docs/architecture/design-ir.md`; write only `packages/design-understanding/**`; verify with `cd packages/design-understanding && npm test`.
- `project-generator`: generate a maintainable Next.js project from Design IR. Read `docs/architecture/project-generator.md`; write only `packages/project-generator/**`; verify with `cd packages/project-generator && npm test`.
- `agent-environment`: report install, build, run, and browser runtime capability. Read `docs/architecture/agent-environment.md`; write only `packages/agent-environment/**`; verify with `cd packages/agent-environment && npm test`.
- `verification-loop`: keep build success, browser rendering, screenshot capture, and visual review as separate evidence. Read `docs/architecture/verification-loop.md`; write only `packages/verification-loop/**`; verify with `cd packages/verification-loop && npm test`.
- `deployment-adapters`: produce provider-neutral deploy dry-run handoff metadata. Read `docs/architecture/deployment-adapters.md`; write only `packages/deployment-adapters/**`; verify with `cd packages/deployment-adapters && npm test`.
- `delivery-runner`: link all upstream artifacts into the delivery report. Read `docs/architecture/delivery-pipeline.md` and `docs/experiments/experiment-01.md`; write only `packages/delivery-runner/**`; verify with `cd packages/delivery-runner && npm test`.

### Evidence Contract

- Source evidence includes raw artifact path, metadata path, source kind, capture timestamp, and SHA-256 hash.
- Design evidence includes `design-ir.json` with page, section, content, layout, spacing, token, and source traceability fields.
- Generated project evidence includes output path, framework, package scripts, and build command.
- Environment evidence includes install command, build command, run command, runtime mode, and browser engine availability.
- Verification evidence includes build status, browser render status, screenshot status/path, visual diff status, known differences, and manual follow-ups.
- Deployment handoff evidence includes provider, mode, operations, artifact path, build command, expected URL, and blockers.
- Delivery evidence links source, Design IR, generated project, environment report, verification report, deployment handoff, accessible preview URL, readiness summary, and blockers.

### Follow-Up Boundary

`REQ-FIGMA-API-BASELINE` upgrades this baseline by replacing manual Figma artifact placement with Figma API ingestion and by requiring a rendered Figma PNG baseline for pixel comparison. Do not broaden Experiment 01 implementation tasks with that work unless the follow-up OpenSpec change is active.

## Non-Goals

- Do not build a Figma Plugin yet.
- Do not build a SaaS dashboard.
- Do not implement payment.
- Do not build a custom deployment platform.
- Do not manage DNS, SSL, CDN, or Kubernetes.
- Do not implement automatic visual repair yet.
- Do not require a real production deployment in Phase 1.

## Related Projects

- source-adapters
- design-understanding
- project-generator
- agent-environment
- verification-loop
- deployment-adapters
- delivery-runner
