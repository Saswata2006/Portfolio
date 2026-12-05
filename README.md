# Portfolio 2.0

Next.js App Router foundation for Saswata's portfolio. The design direction is **The Minimalist Engineer**. Content and final sections are pending review.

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
