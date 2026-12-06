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
- `src/content`: verified, typed biography and public project content, plus separate review-only candidates.
- `src/content/profile.ts` and `education.ts`: owner-confirmed identity and education used by public routes and metadata.
- `src/content/skills-review.ts`: candidate technical skills kept out of public route imports pending evidence.
- `src/hooks`: client hooks only when interaction needs them.
- `src/lib`: small shared utilities and validation.
- `src/types`: shared domain types.
- `public/images` and `public/branding`: approved legacy assets.

The homepage and all routes share the creative design system. `src/content/projects.ts` holds evidence-backed public case studies, while `projects-review.ts` keeps unverified titles out of routes. `ProjectCollection` owns accessible client-side filtering; server-rendered case study pages use optional typed sections. `ProjectVisual` supplies decorative typography when an image is absent, and `ProjectGallery` renders only with approved images. Unknown slugs return a styled 404. The contact form uses shared Zod validation and a bounded server route; delivery remains unavailable until owner-approved provider and distributed limiter setup. See `docs/CONTACT_SETUP.md`.

## Future implementation decisions

- Keep content and metadata on the server; isolate Motion, theme controls, and forms in small client components.
- Review each old project claim before creating detail routes or external links.
- Keep contact delivery fail-closed until provider credentials and distributed rate limiting are configured and tested.
- Add meaningful accessibility and responsive tests when interactive UI exists.
