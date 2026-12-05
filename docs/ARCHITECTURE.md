# Architecture

## Foundation

- Next.js App Router under `src/app`, with React Server Components by default.
- TypeScript strict mode and `@/*` imports rooted at `src`.
- Tailwind CSS v4 and a small global token layer in `src/app/globals.css`.
- Geist and Geist Mono self-hosted through the `geist` package and `next/font/local`.
- npm lockfile is the dependency source of truth.

## Boundaries

- `src/app`: routes, root layout, metadata, and global styling.
- `src/components`: reusable layout, section, shared, and UI components as the site develops.
- `src/config`: nonsecret site configuration.
- `src/content`: verified, typed biography and project content after review.
- `src/hooks`: client hooks only when interaction needs them.
- `src/lib`: small shared utilities and validation.
- `src/types`: shared domain types.
- `public/images` and `public/branding`: approved legacy assets.

The home page is a token demonstration, not the final design. About, Projects, Lab, and Contact are route placeholders. Project detail slugs return 404 until projects are verified. Contact delivery is not implemented.

## Future implementation decisions

- Keep content and metadata on the server; isolate Motion, theme controls, and forms in small client components.
- Review each old project claim before creating detail routes or external links.
- Validate contact input server side and add rate limiting before enabling delivery.
- Add meaningful accessibility and responsive tests when interactive UI exists.
