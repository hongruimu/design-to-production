# Spec Delta: Experiment 03 Synkra Design System Multipage

## ADDED Requirements

### Requirement: Nested content extraction delta evidence
The Experiment 03 workflow SHALL record content-coverage and visual-delta evidence when nested section content extraction/rendering changes affect generated output.

#### Scenario: Evaluate nested content extraction delta
- **WHEN** nested section content extraction/rendering is changed for Experiment 03
- **THEN** the workflow records current and previous content coverage counts for every configured page/viewport, including visible text-like candidates, button-like candidates, sections with recovered nested children, and remaining ambiguous or unsupported content
- **AND** the workflow records a visual delta against the current blocked visual evidence from `experiment-03-multipage-generation-visual-evidence`.

#### Scenario: Preserve hard gate boundaries after nested content changes
- **WHEN** fresh Experiment 03 visual evidence is generated after nested content extraction/rendering changes
- **THEN** the workflow still requires target screenshots, generated screenshots, visual diff or mismatch reports, thresholds, viewports, commands, timestamps, and results for all 14 configured page/viewport targets
- **AND** the workflow does not treat content-count improvement or partial visual delta as accepted baseline replacement, generator promotion, stable mismatch reduction, global generator improvement, or final Experiment 03 acceptance.
