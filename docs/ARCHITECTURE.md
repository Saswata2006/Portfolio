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
- `src/content/profile.ts` and `education.ts`: owner-confirmed identity and education used by public routes and metadata.
- `src/content/skills-review.ts`: candidate technical skills kept out of public route imports pending evidence.
- `src/hooks`: client hooks only when interaction needs them.
- `src/lib`: small shared utilities and validation.
- `src/types`: shared domain types.
- `public/images` and `public/branding`: approved legacy assets.

The homepage and all routes share the creative design system. Project detail routes show owner-supplied titles with clearly pending case studies; unknown slugs return a styled 404. Contact delivery is not implemented.

## Future implementation decisions

- Keep content and metadata on the server; isolate Motion, theme controls, and forms in small client components.
- Review each old project claim before creating detail routes or external links.
- Validate contact input server side and add rate limiting before enabling delivery.
- Add meaningful accessibility and responsive tests when interactive UI exists.
