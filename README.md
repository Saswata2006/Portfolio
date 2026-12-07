# Portfolio 2.1

Next.js App Router portfolio for Saswataduity Bhuin, a B.Tech Computer Science Engineering student at Newton School of Technology with a minor in Finance. The visual direction is **Modern Creative Minimalism**: colour, full-colour photography, expressive typography, and measured motion. Three evidence-backed project case studies are published; two approved repository links are live. Screenshots, contribution details, and public contact information await approval.

## Requirements

- Node.js 20.9 or newer (Node 22 recommended)
- npm

## Development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Checks:

```bash
npm run lint
npm run typecheck
npm run build
npm run format:check
npm run test:contact
npm run test:lab
npm run test:visual
```

`npm run format` applies Prettier and Tailwind class ordering.
The visual suite uses headless Chrome, tests six viewport widths in both themes, and saves screenshots and a JSON report under `tests/artifacts/`. Set `PORTFOLIO_TEST_URL` to a running local server and `PLAYWRIGHT_CHROME_PATH` if Chrome is installed outside the default macOS path.

## Environment

The contact form currently does not deliver messages. `.env.example` lists blank server-only configuration names for the proposed provider and distributed limiter; see `docs/CONTACT_SETUP.md`. Never commit `.env`, `.env.local`, or provider credentials.

See [architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), [content inventory](docs/CONTENT_INVENTORY.md), [profile verification](docs/PROFILE_VERIFICATION.md), and [project verification](docs/PROJECT_VERIFICATION.md).

The `/lab` route contains two client-side educational calculators. Calculation logic is separate from the UI and covered by `npm run test:lab`. Fraud research metrics are attributed to the repository's held-out evaluation; the Lab's editable scenarios are illustrative. See [Portfolio 2.1 notes](docs/PORTFOLIO_V2_1.md).

Production SEO uses the confirmed Vercel URL, route-specific metadata, structured data, and generated sitemap and robots files. Preview deployments are configured noindex. See [production readiness](docs/PRODUCTION_READINESS.md) for checks, outstanding setup, and release steps.
