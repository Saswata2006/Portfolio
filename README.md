# Portfolio 2.0

Next.js App Router portfolio for Saswataduity Bhuin, a B.Tech Computer Science Engineering student at Newton School of Technology with a minor in Finance. The visual direction is **Modern Creative Minimalism**: colour, full-colour photography, expressive typography, and measured motion. Project case studies and contact details await verification.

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
npm run test:visual
```

`npm run format` applies Prettier and Tailwind class ordering.
The visual suite uses headless Chrome, tests six viewport widths in both themes, and saves screenshots and a JSON report under `tests/artifacts/`. Set `PORTFOLIO_TEST_URL` to a running local server and `PLAYWRIGHT_CHROME_PATH` if Chrome is installed outside the default macOS path.

## Environment

The current foundation does not send contact messages. `.env.example` lists legacy EmailJS variable names for a later phase. Never commit `.env` or provider credentials. If a local `.env` is supplied, Git ignores it.

See [architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), [content inventory](docs/CONTENT_INVENTORY.md), and [profile verification](docs/PROFILE_VERIFICATION.md).
