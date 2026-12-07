# README asset provenance

The README kit mentioned in the request was not present under `docs/readme/` or in the checked workspace/Downloads locations. These original vectors follow the existing Modern Creative Minimalism palette. No application files or photographs were edited.

## Original vectors

- `hero.svg`: typography and geometric signal-path illustration.
- `fraud-results.svg`: 75-cell chart, with 53 detected and 22 missed fraud cases. Source: the reviewed `reports/final_test_metrics.json` artifact linked from the README. No independent reproduction is claimed.
- `lab.svg`: explicitly labelled conceptual illustration of the implemented experiments.
- `quality.svg`: dated local synthetic measurements documented in `docs/PORTFOLIO_V2_1.md`.
- `divider.svg`: decorative geometric divider.

All vectors are self-contained XML with local typography fallbacks, explicit colours, titles and descriptions. They contain no scripts, external images, fonts, or embedded private data. Essential text and metrics are repeated in Markdown for accessibility and mobile readability.

## Actual screenshots

All WebP images in `screenshots/` are derived from local Portfolio 2.1 test artifacts. Only a surrounding desktop/browser or mobile/device frame was added. Images were proportionally resized to at most 1280 pixels wide and encoded as WebP at quality 86. No interface content was generated, retouched, or recoloured.

| Output                  | Original under `tests/artifacts/`        |
| ----------------------- | ---------------------------------------- |
| `home-light.webp`       | `home-1440-light.png`                    |
| `home-dark.webp`        | `home-1440-dark.png`                     |
| `home-mobile.webp`      | `home-390-light.png`                     |
| `featured-results.webp` | `v2-1-featured-results-1440-light.png`   |
| `projects.webp`         | `v2-1-projects-1440-light.png`           |
| `fraud-case-study.webp` | `v2-1-fraud-case-study-1440-light.png`   |
| `classification.webp`   | `v2-1-lab-classification-1440-light.png` |
| `finance.webp`          | `v2-1-lab-finance-1440-light.png`        |

The `v2-1-*` homepage captures stop at intermediate scroll positions. The clear top-of-page captures from the same version's regression suite were selected instead. All project captures show the portfolio itself; none purports to show an underlying project application. The Advocate client identity and private materials are absent.

## Reproduction

From the repository root, run `node docs/readme/build-assets.mjs` after `npm ci`. It uses Sharp already present through Next.js and the original local test artifacts; no new npm dependency is introduced. The generated test-artifact directory is ignored by Git, so image regeneration requires those local captures. The committed WebP assets render without that directory.

Native SVG graphics, WebP images, HTML picture sources, Markdown, and Mermaid are supported by GitHub. Other Markdown viewers may omit the theme source or Mermaid diagram. The complete prose and architecture explanation remain readable without them.

## Validation

All five SVGs parse as XML. Every relative README image and documentation path exists. The eight WebP captures total 340,092 bytes; the five SVGs total 14,658 bytes. Approved public GitHub links, the evaluation artifact, and all linked portfolio routes returned HTTP 200 during verification.

A local Markdown preview was checked at 390 px and 1280 px in both light and dark themes: all 19 image instances loaded, with no page-level horizontal overflow. Original graphics were also visually inspected after rasterization. Formatting and `git diff --check` passed. Review found only documented environment variable names, public identity, and approved project information; no credential values or confidential client information were added.

GitHub's Markdown API returned HTTP 403, so the preview used a temporary local Markdown renderer with GitHub-like styling. Native GitHub sanitization, anchor generation, and Mermaid rendering were not directly previewed. No project dependency was added; the temporary renderer and preview files remain outside the repository.
