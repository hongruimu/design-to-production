# Proposal: tighten-format-only-drift-classification

## Problem

The generated-source comparator currently treats files as `format-only-drift` when their contents match after simple whitespace and semicolon normalization. That rule is too broad for code-like files because whitespace can be semantically meaningful in strings, JSX text, template literals, comments consumed by tooling, or generated runtime code.

This creates a gate-risk: real semantic generated-source drift could be classified as non-blocking and allow candidate completion without the intended conservative review.

## Goals

- Tighten `format-only-drift` so semantic changes are not accidentally marked non-blocking.
- Keep non-code metadata or clearly safe formatting cases possible when explicitly evidenced.
- Preserve deterministic comparator output and generated-source drift claim boundaries.
- Avoid changing project-generator output, accepted baselines, screenshots, promotion state, or mismatch claims.

## Non-Goals

- Do not implement full AST equivalence for all JavaScript, TypeScript, CSS, HTML, or JSON.
- Do not promote any generator capability.
- Do not replace accepted baselines.
- Do not claim stable mismatch reduction or visual improvement.

## Scope

- Primary implementation boundary: `packages/delivery-runner/**`.
- Main behavior: generated-source comparator classification only.
- No project-generator package changes.
- No generated page output changes.

## Decision Context

- Status: not-applicable.
- Reason: this change does not select, implement, or promote a generator capability; it only tightens delivery-runner comparator evidence classification.

## Visual Diff Hard Gate

- Required: no.
- Reason: this is a non-output delivery-runner comparator safety change and must not modify generated page output. Future output-affecting generator changes still require Visual Diff Hard Gate evidence.

## Issue Analysis Governance

- Applies: yes.
- Problem Type: Evidence Gap + Implementation Defect + Gate Bypass Risk.
- Affected Gate: Candidate Implementation Gate, Generated-Source Baseline Gate, Baseline Sync Gate, Promotion Gate, Archive Gate.
- Evidence Observed: current comparator uses simple formatting normalization to classify `format-only-drift` as non-blocking.
- Decision: make code-like source drift fail closed unless a stronger deterministic equivalence proof exists.
- Allowed Claims: comparator format-only classification is more conservative.
- Forbidden Claims: mismatch reduction, capability promotion, accepted baseline replacement, global generator improvement.
