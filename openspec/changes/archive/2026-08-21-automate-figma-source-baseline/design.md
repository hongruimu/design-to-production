## Context

The requirement source is `docs/requirements/figma-api-source-baseline.md`. Experiment 01 already has local package slices for preserving source artifacts, creating Design IR, generating a Next.js project, reporting environment capabilities, creating verification reports, creating deploy dry-run manifests, and creating delivery reports. The gap is that the current flow can report screenshots without a source-backed visual baseline.

Implementation must stay inside one Agent Fabric project write scope at a time. The change is planning-only until an apply workflow is explicitly requested; no business code is part of this promotion.

## Goals / Non-Goals

**Goals:**

- Replace manual-only Figma artifact placement with API-backed capture of `figma-node-tree.json`, `figma-frame.png`, and secret-safe `metadata.json`.
- Preserve manual local artifact ingestion as explicit fallback evidence.
- Carry source metadata into Design IR so downstream packages use traceable source artifacts instead of example fixtures.
- Compare generated screenshots against the Figma PNG baseline and write real visual diff evidence.
- Propagate visual evidence, blockers, and review gates through deployment and delivery reports.

**Non-Goals:**

- Do not build a Figma plugin, OAuth app setup, SaaS dashboard, payment system, visual repair engine, custom hosting platform, DNS/SSL/CDN management, or production deployment flow.
- Do not require SVG capture for the first implementation; SVG remains optional.
- Do not duplicate baseline files into example artifact directories; reports reference the canonical source artifact path.

## Decisions

- **Figma input contract:** support both full Figma URLs and explicit `fileKey + nodeId`. This keeps human workflows and automation workflows first-class. Alternative considered: URL-only input; rejected because CI and generated handoffs often have already-normalized identifiers.
- **API boundary:** use an injectable Figma API client in `source-adapters`. This allows deterministic unit tests without live network calls. Alternative considered: direct `fetch` calls in high-level ingestion functions; rejected because token and failure-path tests would be brittle.
- **Artifact layout:** write `figma-node-tree.json`, `figma-frame.png`, optional `figma-frame.svg`, and `metadata.json` under `artifacts/<change>/source/`. This matches the existing requirement handoff and gives downstream reports stable paths.
- **Metadata version:** use `source-adapters.figma-source.v0` for automated and manual-fallback Figma source metadata. This separates the richer Figma capture contract from the existing generic `source-adapters.artifact.v0` metadata.
- **Visual comparison:** implement real PNG diff generation in `verification-loop` with a default max mismatch ratio of `0.01` and image comparison threshold of `0.1`. Alternative considered: reserve a `diffPath` without generating a diff; rejected because the requirement calls for baseline-backed evidence.
- **Readiness semantics:** visual `failed`, `not-run`, and above-threshold `needs-review` statuses create blockers or review gates that propagate through deploy dry-run and delivery reports. This prevents `baselinePath: null` or screenshot-only evidence from being presented as complete visual readiness.
- **Package sequencing:** implement `source-adapters` first, then `design-understanding`, then `verification-loop`, then `deployment-adapters`, then `delivery-runner`. Downstream packages depend on stable upstream metadata and report fields.

## Risks / Trade-offs

- Figma API response shape or image rendering errors could break ingestion → Mitigation: isolate API calls behind an injectable client and test failure paths with fixtures.
- Visual comparison can be noisy because generated layouts may differ slightly from design renders → Mitigation: expose mismatch metrics, threshold, known differences, and review gate fields instead of reducing results to pass/fail only.
- Adding PNG diff dependencies increases `verification-loop` dependency surface → Mitigation: keep dependencies package-local and verify with the existing package test command.
- Propagating richer visual evidence changes report shapes → Mitigation: preserve existing fields where possible and add tests in every downstream package that consumes the new fields.
- Manual fallback could be confused with API evidence → Mitigation: require `sourceMode: "manual-fallback"` and explicit warnings for missing automated evidence.

## Migration Plan

- Implement and verify each package slice independently in Agent Fabric boundary order.
- Keep existing Experiment 01 fields compatible while adding richer source and visual evidence fields.
- After all slices pass, run package tests for affected packages, OpenSpec validation for this change, and Agent Fabric verification/drift checks.
- Rollback is documentation and package-code reversion by slice; no data migration is required because artifacts are generated files.
