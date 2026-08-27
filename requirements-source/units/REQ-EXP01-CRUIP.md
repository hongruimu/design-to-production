# REQ-EXP01-CRUIP Experiment 01: Cruip Simple Light Design To Production

Validate the first agent delivery loop for turning a real design source into a generated, verifiable, and eventually deployable website.

## Acceptance Criteria

- AC-001: The source artifact is preserved with stable metadata and traceable file paths.
- AC-002: The Design IR v0 includes page, section, text, image, button, layout, spacing, and token fields.
- AC-003: A generated Next.js project can run npm run build successfully.
- AC-004: Playwright can render the generated page and capture a screenshot.
- AC-005: The verification report records screenshot paths, known visual differences, and manual follow-up items.
- AC-006: The deploy dry-run manifest records provider, mode, artifact path, build command, and expected URL fields.
- AC-007: The delivery report links source artifact, Design IR, generated project path, build evidence, browser evidence, and deployment handoff.
- AC-008: The workflow does not require building a custom hosting platform.
