# visual-refinement-loop-contract Specification Delta

## ADDED Requirements

### Requirement: Visual comparison ignores fully transparent provider baseline pixels

The visual comparison loop SHALL exclude fully transparent provider baseline pixels from mismatch scoring while preserving the existing mismatch threshold for opaque comparable design pixels.

#### Scenario: Transparent provider canvas does not count as visual mismatch

- **GIVEN** a provider-rendered baseline PNG contains fully transparent pixels outside the visible design content
- **AND** the generated browser screenshot contains opaque browser background pixels in the same coordinates
- **WHEN** the visual diff evidence is computed
- **THEN** fully transparent baseline pixels MUST be ignored for mismatch scoring
- **AND** the mismatch ratio MUST be computed against the remaining comparable non-transparent baseline pixels
- **AND** the evidence MUST record the comparable pixel count and ignored transparent baseline pixel count
- **AND** the existing max mismatch threshold MUST still apply to the comparable pixels
- **AND** opaque baseline pixels MUST NOT be masked or ignored by this rule
