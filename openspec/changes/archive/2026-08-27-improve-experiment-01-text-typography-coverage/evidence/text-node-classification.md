# Experiment 01 Text Node Coverage Classification

Generated from the current daily runner evidence. This is an inspection artifact for `improve-experiment-01-text-typography-coverage`; it does not change production behavior.

## Source Evidence

- Evaluation: `examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json`
- Source metadata: `/Users/ligen120/code/acgn/design-to-production/examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/metadata.json`
- Node tree: `/Users/ligen120/code/acgn/design-to-production/examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/figma-node-tree.json`
- Design IR: `/Users/ligen120/code/acgn/design-to-production/examples/experiment-01-cruip-simple-light/artifacts/design-ir.json`
- Text coverage: total `54`, mapped `29`, unmapped `25`

## Classification Summary

- `asset-rendered`: 25

All 25 currently unmapped text nodes are exact-referenced by Design IR asset coverage through `sections[*].assets[*].coveredNodeIds`. None are hidden or missing from the source tree. The current blocker is therefore an accounting/modeling issue: asset-rendered text is still counted as unmapped text coverage.

## Nodes

| Node ID | Classification | Section | Parent | Text | Typography | Bounds | Exact Design IR References | Rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `201:10` | asset-rendered | 1 (201:4) | 1 (201:9) | Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more. | Inter / 400 / 15px / LEFT | 450,725 288x92 | $.sections[2].assets[0].coveredNodeIds[2], $.coverage.text.unmappedNodeIds[0] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:11` | asset-rendered | 1 (201:4) | 1 (201:9) | Instant Analytics | Inter Tight / 500 / 16px / LEFT | 476,693 198x24 | $.sections[2].assets[0].coveredNodeIds[3], $.coverage.text.unmappedNodeIds[1] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:17` | asset-rendered | 1 (201:4) | 2 (201:16) | Metadata | Inter Tight / 500 / 16px / LEFT | 844,693 198x24 | $.sections[2].assets[0].coveredNodeIds[9], $.coverage.text.unmappedNodeIds[2] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:18` | asset-rendered | 1 (201:4) | 2 (201:16) | Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more. | Inter / 400 / 15px / LEFT | 818,725 288x92 | $.sections[2].assets[0].coveredNodeIds[10], $.coverage.text.unmappedNodeIds[3] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:30` | asset-rendered | 1 (201:4) | 3 (201:22) | SEO & Performance | Inter Tight / 500 / 16px / LEFT | 1212,693 198x24 | $.sections[2].assets[0].coveredNodeIds[22], $.coverage.text.unmappedNodeIds[4] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:31` | asset-rendered | 1 (201:4) | 3 (201:22) | Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more. | Inter / 400 / 15px / LEFT | 1186,725 288x92 | $.sections[2].assets[0].coveredNodeIds[23], $.coverage.text.unmappedNodeIds[5] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:33` | asset-rendered | 1 (201:4) | 4 (201:32) | Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more. | Inter / 400 / 15px / LEFT | 450,946 288x92 | $.sections[2].assets[0].coveredNodeIds[25], $.coverage.text.unmappedNodeIds[6] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:34` | asset-rendered | 1 (201:4) | 4 (201:32) | Custom Code | Inter Tight / 500 / 16px / LEFT | 476,914 198x24 | $.sections[2].assets[0].coveredNodeIds[26], $.coverage.text.unmappedNodeIds[7] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:40` | asset-rendered | 1 (201:4) | 5 (201:39) | Localization | Inter Tight / 500 / 16px / LEFT | 844,914 198x24 | $.sections[2].assets[0].coveredNodeIds[32], $.coverage.text.unmappedNodeIds[8] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:41` | asset-rendered | 1 (201:4) | 5 (201:39) | Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more. | Inter / 400 / 15px / LEFT | 818,946 288x92 | $.sections[2].assets[0].coveredNodeIds[33], $.coverage.text.unmappedNodeIds[9] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:51` | asset-rendered | 1 (201:4) | 6 (201:50) | Canonical URL | Inter Tight / 500 / 16px / LEFT | 1212,914 198x24 | $.sections[2].assets[0].coveredNodeIds[43], $.coverage.text.unmappedNodeIds[10] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:52` | asset-rendered | 1 (201:4) | 6 (201:50) | Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more. | Inter / 400 / 15px / LEFT | 1186,946 288x92 | $.sections[2].assets[0].coveredNodeIds[44], $.coverage.text.unmappedNodeIds[11] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:66` | asset-rendered | 1 (201:4) | Text (201:65) | mark-s/website-tweaks | Inter / 500 / 14px / LEFT | 693,229 160x22 | $.sections[2].assets[1].coveredNodeIds[5], $.coverage.text.unmappedNodeIds[12] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:67` | asset-rendered | 1 (201:4) | Text (201:65) | Amsterdam, Netherlands | Inter / 400 / 12px / LEFT | 693,251 142x18 | $.sections[2].assets[1].coveredNodeIds[6], $.coverage.text.unmappedNodeIds[13] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:227` | asset-rendered | 1 (201:4) | Text (201:226) | eric-w/freeform-canvas | Inter / 500 / 14px / LEFT | 1063,365 160x22 | $.sections[2].assets[1].coveredNodeIds[166], $.coverage.text.unmappedNodeIds[14] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:228` | asset-rendered | 1 (201:4) | Text (201:226) | London, UK | Inter / 400 / 12px / LEFT | 1063,387 67x18 | $.sections[2].assets[1].coveredNodeIds[167], $.coverage.text.unmappedNodeIds[15] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:236` | asset-rendered | 1 (201:4) | Text (201:235) | mary-w/new-redesign | Inter / 500 / 14px / LEFT | 724,401 150x22 | $.sections[2].assets[1].coveredNodeIds[175], $.coverage.text.unmappedNodeIds[16] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:237` | asset-rendered | 1 (201:4) | Text (201:235) | New York, NYC | Inter / 400 / 12px / LEFT | 724,423 87x18 | $.sections[2].assets[1].coveredNodeIds[176], $.coverage.text.unmappedNodeIds[17] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:245` | asset-rendered | 1 (201:4) | Text (201:244) | mary-w/saas-website | Inter / 500 / 14px / LEFT | 1028,189 148x22 | $.sections[2].assets[1].coveredNodeIds[184], $.coverage.text.unmappedNodeIds[18] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:246` | asset-rendered | 1 (201:4) | Text (201:244) | Milan, Italy | Inter / 400 / 12px / LEFT | 1028,211 61x18 | $.sections[2].assets[1].coveredNodeIds[185], $.coverage.text.unmappedNodeIds[19] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:261` | asset-rendered | 2 (201:250) | Text (201:260) | “Simple has simplified my life in more ways than one. From managing my sites to keeping track of tasks, it's become my go-to tool for everything.” | Inter Display / 700 / 24px / CENTER | 641,1453 640x102 | $.sections[3].assets[0].coveredNodeIds[5], $.coverage.text.unmappedNodeIds[20] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:262` | asset-rendered | 2 (201:250) | Text (201:260) | Mary Sullivan / CTO at Microsoft | Inter Display / 500 / 14px / CENTER | 840,1567 243x22 | $.sections[3].assets[0].coveredNodeIds[6], $.coverage.text.unmappedNodeIds[21] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:318` | asset-rendered | Hero (201:281) | Main (201:317) | npm login --registry=https://npm.pkg.github.com --scope=@phanatic Successfully logged-in. | Courier / 400 / 14px / LEFT | 597,-1007 460x66 | $.sections[1].assets[6].coveredNodeIds[2], $.coverage.text.unmappedNodeIds[22] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:319` | asset-rendered | Hero (201:281) | Main (201:317) | npm publish Package published. | Courier / 400 / 14px / LEFT | 597,-925 460x44 | $.sections[1].assets[6].coveredNodeIds[3], $.coverage.text.unmappedNodeIds[23] | Visible source text is covered by a section asset export rather than semantic text. |
| `201:320` | asset-rendered | Hero (201:281) | Main (201:317) | cruip.com | Inter / 500 / 13px / LEFT | 930,-1051 62x20 | $.sections[1].assets[6].coveredNodeIds[4], $.coverage.text.unmappedNodeIds[24] | Visible source text is covered by a section asset export rather than semantic text. |

## Implementation Implication

The next implementation slice should update Design IR text coverage so source text nodes that are covered by exported section assets are explicitly accounted for as asset-rendered or ignored-for-semantic-text, instead of being reported as unexplained unmapped text. This should preserve maintainability: semantic website copy remains in section text, while text embedded in source-backed visual assets is tracked as asset evidence.
