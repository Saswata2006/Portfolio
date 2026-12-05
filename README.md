# Portfolio 2.0

Next.js App Router portfolio for Saswata. The visual direction is **Modern Creative Minimalism**: colour, full-colour photography, expressive typography, and measured motion. Project case studies and contact details await verification.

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
```

`npm run format` applies Prettier and Tailwind class ordering.

## Environment

The current foundation does not send contact messages. `.env.example` lists legacy EmailJS variable names for a later phase. Never commit `.env` or provider credentials. The existing local `.env` is preserved.

See [architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), and [content inventory](docs/CONTENT_INVENTORY.md).
