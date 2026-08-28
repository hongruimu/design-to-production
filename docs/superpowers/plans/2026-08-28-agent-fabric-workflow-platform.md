# Agent Fabric Workflow Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished responsive landing page for the Agent Fabric workflow platform.

**Architecture:** Create a self-contained static web application under `examples/agent-fabric-workflow-platform/`. Keep semantic markup, visual styling, and interaction behavior in separate files so the page can be reviewed and run without changing existing packages or generated experiment applications.

**Tech Stack:** HTML5, modern CSS, browser JavaScript, Lucide browser icons, Node.js built-in test runner.

**Spec:** User-provided Agent Fabric landing-page brief in the current conversation.

## Global Constraints

- Keep the visual language light, technical, and editorial rather than startup-generic.
- Use cobalt blue as the primary accent and pale yellow for warnings and handoff states.
- Avoid gradients, excessive rounded cards, and decorative pill-shaped UI.
- Use Lucide icons for interface symbols and keep all controls keyboard accessible.
- Do not modify TypeScript implementation under `packages/**` for this page.

---

### Task 1: Page Contract

**Files:**
- Create: `examples/agent-fabric-workflow-platform/test/site.test.mjs`

**Interfaces:**
- Consumes: The approved landing-page content and interaction brief.
- Produces: Automated assertions for required sections, responsive navigation, and workflow actions.

- [x] Write tests that require the page shell, architecture cards, terminal strip, responsive CSS, Lucide integration, and interaction hooks.
- [x] Run `node --test test/site.test.mjs` and confirm failure because the page files do not exist.

### Task 2: Semantic Landing Page

**Files:**
- Create: `examples/agent-fabric-workflow-platform/index.html`
- Create: `examples/agent-fabric-workflow-platform/styles.css`

**Interfaces:**
- Consumes: Required section IDs and interaction hooks from Task 1.
- Produces: A complete responsive page with the requested navigation, hero, pipeline, control-plane, verification, sandbox, and closing CTA.

- [x] Add semantic HTML for every requested section and accessible controls.
- [x] Implement the cream canvas, navy headings, cobalt accents, pale blue panels, pale yellow warnings, workflow arrows, and responsive layouts.
- [x] Run `node --test test/site.test.mjs` and confirm remaining failures are limited to missing interaction behavior.

### Task 3: Workflow Interactions

**Files:**
- Create: `examples/agent-fabric-workflow-platform/app.mjs`

**Interfaces:**
- Consumes: `data-action`, `data-status`, and navigation hooks from the page markup.
- Produces: `formatRunId`, `createRunResult`, and browser interactions for run simulation, docs navigation, mobile navigation, and copyable commands.

- [x] Implement deterministic interaction helpers and export them for Node tests.
- [x] Wire Run Now, View Demo, documentation, navigation, and copy actions.
- [x] Run `node --test test/site.test.mjs` and confirm all tests pass.

### Task 4: Visual Verification

**Files:**
- Create: `examples/agent-fabric-workflow-platform/README.md`

**Interfaces:**
- Consumes: The completed static application.
- Produces: Reproducible local preview instructions and verified desktop/mobile presentation.

- [x] Document `python3 -m http.server 4173` from the example directory.
- [ ] Open the local page in the in-app browser and inspect desktop and mobile layouts.
- [x] Exercise primary interactions through deterministic contracts and correct responsive overflow risks found during source review.
- [x] Re-run `node --test test/site.test.mjs` and `git diff --check`.

Browser inspection was attempted on August 28, 2026, but the installed browser runtime could not initialize because the restricted execution environment rejected its required `node:process` import. No alternate browser automation path was used.
