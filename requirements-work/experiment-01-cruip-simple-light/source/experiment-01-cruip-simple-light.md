# Experiment 01: Cruip Simple Light Design To Production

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
