<p align="center">
  <img src="docs/readme/hero.svg" width="100%" alt="Saswataduity Bhuin — Portfolio 2.1. Data becomes intelligence. Computer Science × Finance. Data Science, Machine Learning and Software Engineering." />
</p>

# Portfolio 2.1 — Data becomes intelligence.

**An engineering portfolio by Saswataduity Bhuin.** B.Tech Computer Science Engineering at **Newton School of Technology**, with a **Finance minor**. An exploration of Data Science, Machine Learning, AI, software engineering, and financial analytics through projects, readable evidence, and interactive tools.

**[Visit the portfolio ↗](https://portfolio-red-seven-tm6qhcypo7.vercel.app)** · **[GitHub ↗](https://github.com/Saswata2006)** · [Explore the code](#build-it-locally) · [Read the release notes](docs/PORTFOLIO_V2_1.md)

> **Inside this edition:** three flagship case studies, two working Lab experiments, two personal photographs, and a colourful interface built around careful motion. Repository facts and research measurements stay separate from unconfirmed personal contribution claims.

[01 / Interface](#01--an-interface-with-a-point-of-view) · [02 / Work](#02--three-projects-three-engineering-questions) · [03 / Lab](#03--the-lab-change-an-input-follow-the-consequence) · [04 / Architecture](#04--how-the-system-fits-together) · [05 / Quality](#05--quality-with-the-measurements-attached) · [06 / Develop](#build-it-locally)

<img src="docs/readme/divider.svg" width="100%" alt="" />

## 01 / An interface with a point of view

Modern Creative Minimalism: midnight and pearl surfaces, indigo typography, lavender, mint, and peach accents. The site uses horizontal sliding entrances, staggered reveals, image parallax, route transitions, and a scroll progress indicator. Lenis handles smooth scrolling for fine pointers; reduced-motion preferences are respected.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/screenshots/home-dark.webp" />
  <img src="docs/readme/screenshots/home-light.webp" width="100%" alt="Portfolio homepage in a desktop browser frame: Turning data into intelligence, project and About links, and the professional colour portrait." />
</picture>

<details>
<summary><strong>View both desktop themes</strong></summary>

**Pearl / Light**

![Homepage desktop light theme](docs/readme/screenshots/home-light.webp)

**Midnight / Dark**

![Homepage desktop dark theme](docs/readme/screenshots/home-dark.webp)

</details>

<table>
<tr>
<td width="34%" align="center"><img src="docs/readme/screenshots/home-mobile.webp" width="300" alt="Actual mobile homepage capture in a device frame, with compact navigation, the full introduction, project CTA and the beginning of the portrait." /></td>
<td valign="top">

### Small screen. Same intent.

A clear introduction, visible project CTA, and keyboard-operable navigation carry the same hierarchy to mobile. Light, dark, and system themes persist across visits.

**Two photographs, two contexts.** The professional WebP anchors the homepage hero. The original red-shirt JPEG appears in the homepage About preview and on the dedicated About page. Both retain natural colour and their own typed references.

**Evidence within reach.** Project filters, internal case studies, approved GitHub links, and skills linked to project evidence help visitors move from a claim to its context.

</td>
</tr>
</table>

_The images in this README are actual local Portfolio 2.1 captures with added presentation frames. Typographic project covers are decorative portfolio artwork, not screenshots of the underlying applications._

<img src="docs/readme/divider.svg" width="100%" alt="" />

## 02 / Three projects. Three engineering questions.

### 01 — Fraud Risk Intelligence

**Machine Learning / Explainable fraud research**

How can a review queue find rare fraud while keeping false alarms and model explanations visible? The repository compares models, calibrates a selected Random Forest, chooses a threshold on validation data, and records one held-out chronological test evaluation. Streamlit presents data exploration, predictions, batch screening, and explanations.

**Python · Pandas · scikit-learn · XGBoost · SHAP · DuckDB · Streamlit**

[Public repository ↗](https://github.com/Saswata2006/Fraud-Risk-Intelligence) · [Portfolio case study ↗](https://portfolio-red-seven-tm6qhcypo7.vercel.app/projects/fraud-risk-intelligence) · [Evaluation artifact ↗](https://github.com/Saswata2006/Fraud-Risk-Intelligence/blob/main/reports/final_test_metrics.json)

<img src="docs/readme/fraud-results.svg" width="100%" alt="Repository-reported held-out fraud research: 56,962 transactions, 75 fraud cases, 53 detected, 22 missed and 6 false positives. Precision 89.83%, recall 70.67%, PR-AUC 0.7917 and ROC-AUC 0.9662 at threshold 0.390. Each square represents one fraud case." />

| Evaluation detail                    | Repository-reported result |
| :----------------------------------- | -------------------------: |
| Test transactions / fraud cases      |                56,962 / 75 |
| Detected / missed fraud              |                    53 / 22 |
| False positives / true negatives     |                 6 / 56,881 |
| Precision / recall                   |            89.83% / 70.67% |
| ROC-AUC / average precision (PR-AUC) |            0.9662 / 0.7917 |
| F1 / decision threshold              |             0.7910 / 0.390 |

**Read the result in context.** These are repository-reported held-out research results, verified against the artifact and **not independently reproduced** for this portfolio. A short observation window and only 75 positive cases limit generalization. They do not establish production banking performance. TreeSHAP explains the underlying uncalibrated model; its contributions do not sum to the displayed calibrated probability.

<details>
<summary><strong>Open the actual portfolio evaluation and case-study captures</strong></summary>

![Featured fraud results as rendered on the portfolio](docs/readme/screenshots/featured-results.webp)

![Fraud Risk Intelligence case-study introduction in the portfolio](docs/readme/screenshots/fraud-case-study.webp)

</details>

### 02 — Khoj

**Full-Stack Engineering / Privacy-conscious community workflows**

Searchable marketplace listings meet Lost & Found reports. The engineering challenge is controlling ownership evidence and contact disclosure while enforcing sensitive decisions on the server. Route handlers call server-only services; Prisma and PostgreSQL express relational and transactional rules.

**Next.js · TypeScript · PostgreSQL · Prisma · Tailwind CSS**

The reviewed repository documents passwordless email codes, database-backed sessions, validation, authorization, encrypted sensitive fields, and rate limits. Hosted QA and release gates remain pending; no adoption or numerical outcome metric is published.

[Public repository ↗](https://github.com/Saswata2006/Khoj) · [Portfolio case study ↗](https://portfolio-red-seven-tm6qhcypo7.vercel.app/projects/khoj)

### 03 — Advocate Portfolio

**Client Work / Editorial clarity and content review**

A responsive professional-profile prototype built around typed content, optimized images, accessible navigation, and restrained Motion reveals. The design makes approved professional information readable across screen sizes.

**Next.js · React · TypeScript · Tailwind CSS · Motion**

Client identity, private materials, and repository details remain confidential. The public case study uses the approved generic summary. Personal contribution claims and client screenshots await confirmation; no production deployment or outcome metric is claimed.

[Generic portfolio case study ↗](https://portfolio-red-seven-tm6qhcypo7.vercel.app/projects/advocate-portfolio) · [Evidence and publication boundaries](docs/PROJECT_VERIFICATION.md)

<details>
<summary><strong>Browse the Projects page capture</strong></summary>

![Portfolio Projects page with discipline filters and three documented projects](docs/readme/screenshots/projects.webp)

</details>

<img src="docs/readme/divider.svg" width="100%" alt="" />

## 03 / The Lab: change an input, follow the consequence

<img src="docs/readme/lab.svg" width="100%" alt="Conceptual illustration of the two implemented Lab experiments: a four-outcome classification matrix and a two-asset risk-return curve. Editable inputs, explicit assumptions and tested formulas." />

### Classification Metrics Explorer

Edit true positives, false positives, true negatives, and false negatives. The browser recalculates the confusion matrix, accuracy, precision, recall, F1, and false-positive rate, alongside a detected-versus-missed visual. Zero denominators display **Undefined**. An optional preset loads the verified fraud counts; editing them produces an illustrative scenario, not a new model evaluation.

![Actual Classification Metrics Explorer with labelled inputs, confusion matrix and calculated metrics](docs/readme/screenshots/classification.webp)

### Finance Risk and Return Explorer

Explore expected annual returns, volatility, correlation, and allocation for two assets. The calculator shows expected return, variance, volatility, an allocation bar, and five risk-return scenarios. This is an educational model using illustrative inputs, without live financial data, forecasts, or investment recommendations.

```text
wB = 1 − wA
Expected return = wA × rA + wB × rB
Variance = wA² × σA² + wB² × σB² + 2 × wA × wB × ρ × σA × σB
Volatility = √Variance
```

Returns and volatilities are converted from percentages to decimals. Inputs assume constant annual values and exclude fees and rebalancing effects.

![Actual Finance Risk and Return Explorer with asset inputs, allocation, calculated outputs and risk-return plot](docs/readme/screenshots/finance.webp)

[Inspect the calculation module](src/lib/lab-calculations.ts) · [Read deterministic tests](tests/lab-calculations.mjs) · [Explore the Lab ↗](https://portfolio-red-seven-tm6qhcypo7.vercel.app/lab)

<img src="docs/readme/divider.svg" width="100%" alt="" />

## 04 / How the system fits together

```mermaid
flowchart TD
    Content["Typed content · src/content"] --> Pages["Next.js App Router · Server pages"]
    SEO["Metadata · JSON-LD · Sitemap · Robots"] --> Pages
    Pages --> UI["React · Tailwind CSS · shadcn/ui"]
    UI --> Motion["Motion · Lenis · Themes"]
    UI --> Lab["Lab client components"]
    Lab --> Math["Pure TypeScript calculation modules"]
    Math -. verified by .-> Tests["Deterministic unit tests"]
    UI --> Form["Contact form · shared Zod schema"]
    Form --> API["POST /api/contact · Node.js"]
    API --> Guard["Origin · JSON · 16 KiB limit · Zod · Honeypot"]
    Guard --> Config{"Delivery configured?"}
    Config -->|No| Unavailable["503 · delivery unavailable"]
    Config -->|Yes| Redis["Upstash Redis REST · atomic rate limits"]
    Redis -->|Allowed| Resend["Server-only Resend adapter"]
    Redis -->|Unavailable| Unavailable
    Redis -->|Limited| Limited["429 · retry later"]
    Resend --> Outcome["Confirmed provider response or honest failure"]
    classDef core fill:#e8e4ff,color:#17172b,stroke:#8b7bc5
    classDef mint fill:#d5f2e8,color:#17172b,stroke:#65a98f
    classDef peach fill:#ffe5d5,color:#17172b,stroke:#bc8c70
    class Content,Pages,SEO,UI core
    class Lab,Math,Tests,Motion mint
    class Form,API,Guard,Config,Redis,Resend,Unavailable,Limited,Outcome peach
```

Public pages are prerendered; interactive components own the controls, motion, themes, and filters. The Lab has no backend service or charting dependency. Approved screenshots use Next.js Image and a native enlargement dialog; absent project screenshots leave typography-led covers in place.

**Live email delivery remains disabled.** The contact API fails closed when delivery or the distributed limiter is unavailable. Valid visitor email is Reply-To; sender and recipient come only from server configuration. The limiter applies per-IP hashed budgets and a global budget. Provider success is not inferred from an animation or a mocked test. See [contact setup](docs/CONTACT_SETUP.md) and the [actual API](src/app/api/contact/route.ts).

| Layer                 | Implementation                                              |
| :-------------------- | :---------------------------------------------------------- |
| Application           | Next.js App Router, React, TypeScript                       |
| Interface             | Tailwind CSS, shadcn/ui, Radix UI, Lucide                   |
| Motion & themes       | Motion, Lenis, next-themes                                  |
| Images & type         | Next.js Image, local Geist fonts                            |
| Validation & delivery | Zod, server-only Resend and Upstash REST adapters           |
| Verification          | ESLint, TypeScript, Prettier, Node tests, Playwright/Chrome |

## 05 / Quality, with the measurements attached

<img src="docs/readme/quality.svg" width="100%" alt="Local homepage Lighthouse: mobile 99 Performance, 100 Accessibility, 100 Best Practices, 100 SEO; desktop all 100. Mobile LCP 2.2 seconds, CLS 0, TBT 40 milliseconds. 108 responsive route checks and zero dependency vulnerabilities at audit time." />

| Local production homepage | Performance | Accessibility | Best Practices |     SEO |
| :------------------------ | ----------: | ------------: | -------------: | ------: |
| Mobile                    |      **99** |       **100** |        **100** | **100** |
| Desktop                   |     **100** |       **100** |        **100** | **100** |

Lighthouse **13.7.0**, measured during the Portfolio 2.1 verification on 7 December 2026. Mobile LCP **2.2 s**, CLS **0**, TBT **40 ms**; desktop LCP **0.4 s**, CLS **0**, TBT **0 ms**. These are **local synthetic measurements**, not live production guarantees, field Core Web Vitals, or measured INP. Lighthouse reported 567 KiB transferred and an estimated 111 KiB of unused JavaScript. The original reports remain in local `tests/artifacts/lighthouse-home-{mobile,desktop}.json`; that generated directory is ignored by Git.

The stable production browser suite passed **108 route/viewport/theme combinations**, covering six widths (360–1920 px), mobile navigation, theme persistence, browser history, project filtering, motion, contact states, Lab calculations and input bounds, reduced motion, and server content without JavaScript. It recorded no console errors, broken images, or unexpected external requests. `npm audit` reported **zero vulnerabilities at audit time**; this is a dated result, not a continuing guarantee.

**Accessibility remains a review process.** Confirmed Lab markup and theme contrast findings were fixed. The final axe scan found no violations on 11 of 12 route/theme combinations. One light-theme homepage contrast report appeared during an animated state and did not reproduce on a focused rerun. Manual screen-reader review and production accessibility review remain outstanding. The mobile navigation regression retains its settled-load wait and diagnostic for anything intercepting the menu button.

The final default Turbopack rebuild hit a local worker-port permission error. The documented Next.js webpack fallback passed after all changes and supplied the stable build used for final browser and Lighthouse checks. The build script itself remains `next build`.

[Production readiness](docs/PRODUCTION_READINESS.md) · [Complete 2.1 verification notes](docs/PORTFOLIO_V2_1.md)

<img src="docs/readme/divider.svg" width="100%" alt="" />

## Build it locally

Use **Node.js 22.18+** and npm for the complete test workflow. Next.js itself requires Node 20.9+, but the Lab tests use Node's TypeScript stripping support.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. Optional email credentials are not required to explore the site or run the calculators.

| Task                               | Command                                   |
| :--------------------------------- | :---------------------------------------- |
| Development server                 | `npm run dev`                             |
| Production build                   | `npm run build`                           |
| Start the production build         | `npm run start`                           |
| ESLint / type validation           | `npm run lint` / `npm run typecheck`      |
| Check / apply formatting           | `npm run format:check` / `npm run format` |
| Delivery and rate-limit tests      | `npm run test:contact`                    |
| Lab calculation tests              | `npm run test:lab`                        |
| Browser regression suite           | `npm run test:visual`                     |
| Dependency audit / diff whitespace | `npm audit` / `git diff --check`          |

Run browser tests against a **stable production server**. Do not rebuild while that server is being tested.

```bash
npm run build
# If the documented local Turbopack worker-port issue occurs:
# npm run build -- --webpack
npm run start -- --hostname 127.0.0.1 --port 3100
```

In a second terminal:

```bash
PORTFOLIO_TEST_URL=http://127.0.0.1:3100 npm run test:visual
```

The suite uses installed Google Chrome at the default macOS path. Set `PLAYWRIGHT_CHROME_PATH` for another installation. Screenshots and its JSON report are written to ignored `tests/artifacts/`. All commands above map to [package.json](package.json) scripts or standard npm/Git commands.

### Repository map

```text
src/
├── app/                   # Routes, metadata, global styling
│   ├── api/contact/       # Validated, bounded contact endpoint
│   ├── projects/[slug]/   # Evidence-backed case studies
│   ├── about/ contact/ lab/
│   └── robots.ts sitemap.ts
├── components/
│   ├── layout/            # Navigation, providers, scrolling
│   ├── sections/          # Hero-adjacent content, skills, Lab, results, form
│   ├── shared/            # Reveals, parallax, project covers and dialogs
│   └── ui/                # shadcn/ui primitives
├── content/               # Typed profiles, projects, skills and results
├── config/                # Site navigation
├── lib/                   # SEO, calculations, schema, delivery and limiting
└── types/                 # Shared portfolio types
public/                    # Both portraits, icons and approved public assets
tests/                     # Contact, Lab and responsive browser checks
docs/                      # Evidence, design, setup and release documentation
└── readme/                # Original vectors and selected optimized captures
```

### Environment and contact setup

The exact server-only names in [.env.example](.env.example) are:

| Variable                   | Purpose                                    |
| :------------------------- | :----------------------------------------- |
| `RESEND_API_KEY`           | Approved Resend key                        |
| `CONTACT_FROM_EMAIL`       | Approved sender on a verified domain       |
| `CONTACT_TO_EMAIL`         | Private recipient mailbox                  |
| `UPSTASH_REDIS_REST_URL`   | Shared Redis REST endpoint                 |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only Redis token                    |
| `CONTACT_RATE_LIMIT_SALT`  | Secret used to hash rate-limit identifiers |

Keep values in ignored `.env.local` or Vercel's environment settings. Never use `NEXT_PUBLIC_` for these values. No live delivery should be enabled until the owner supplies approved configuration and the full delivery path is verified. Follow [CONTACT_SETUP.md](docs/CONTACT_SETUP.md).

### Vercel release guidance

Choose the **Next.js** framework preset, use the repository root, install dependencies with npm, and build with `npm run build`. Preview deployments use noindex metadata and disallow crawling; production canonical URLs use the confirmed [Vercel address](https://portfolio-red-seven-tm6qhcypo7.vercel.app). Do not substitute an unapproved domain.

Configure server variables only for the intended deployment environments and rebuild when contact configuration changes. Review Vercel build logs, preview indexing, production console output, and the release checklist before publishing. The local webpack fallback is documented for diagnosis; the default build should be verified in the deployment environment.

## Field notes and next edition

| Read more                                            | What it covers                                           |
| :--------------------------------------------------- | :------------------------------------------------------- |
| [Portfolio 2.1](docs/PORTFOLIO_V2_1.md)              | Branding, verified metrics, formulas and release caveats |
| [Architecture](docs/ARCHITECTURE.md)                 | Component boundaries and content organization            |
| [Design system](docs/DESIGN_SYSTEM.md)               | Colour, typography, motion and interaction               |
| [Project verification](docs/PROJECT_VERIFICATION.md) | Source evidence, links and confidentiality               |
| [Profile verification](docs/PROFILE_VERIFICATION.md) | Confirmed identity and publication boundaries            |
| [Skills verification](docs/SKILLS_VERIFICATION.md)   | Tools connected to project evidence                      |
| [Asset requirements](docs/ASSET_REQUIREMENTS.md)     | Exact future screenshot filenames and dimensions         |
| [Contact setup](docs/CONTACT_SETUP.md)               | Provider configuration and delivery safeguards           |
| [Production readiness](docs/PRODUCTION_READINESS.md) | Release checks and outstanding manual setup              |
| [README asset notes](docs/readme/ASSETS.md)          | Capture provenance, vector sources and reproduction      |

The next edition needs genuine approved project screenshots, the reviewed résumé PDF, and confirmed LinkedIn, LeetCode, and professional-email links. Those controls stay hidden until supplied. Live delivery needs approved Resend and Upstash setup. Future engineering work includes production verification, manual assistive-technology testing, and a review of unused JavaScript while preserving the approved motion system.

<img src="docs/readme/divider.svg" width="100%" alt="" />

**Saswataduity Bhuin** · Computer Science × Finance

Newton School of Technology · [GitHub ↗](https://github.com/Saswata2006)

_Built to make the work legible: the question, the engineering, the evidence, and what comes next._
