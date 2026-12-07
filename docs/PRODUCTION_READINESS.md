# Production readiness — Phase 10

Portfolio 2.1 adds a functional Lab and repository-attributed fraud evaluation. See [Portfolio 2.1 notes](PORTFOLIO_V2_1.md). The final local browser suite passed; Lighthouse measured 99/100/100/100 mobile and 100/100/100/100 desktop on the homepage. A Turbopack worker-port error blocked the final default build, while the Next.js webpack build passed. Earlier Phase 10 notes below remain historical.

## Photograph

The approved `public/images/professional-portrait.webp` is the homepage hero photograph. The original `public/images/sb.jpg` is the About-page photograph and appears in the homepage About preview. Both have separate typed references. The WebP is 1122 × 1402 pixels and 2.4 MB on disk; the supplied specification said 1120 × 1400. The JPEG is 853 × 1280 pixels. Next.js Image serves responsive optimized variants. Frames reserve each image's natural ratio and use `object-contain` to preserve the full colour images. Reveal and parallax components remain active.

## SEO

All public routes have unique titles, descriptions, canonical URLs, Open Graph and Twitter card metadata. Project metadata and `CreativeWork` JSON-LD use reviewed project content. Site-wide `Person` and `WebSite` JSON-LD use confirmed identity and GitHub profile. Generated `/sitemap.xml` lists public routes and case studies; `/robots.txt` allows production and disallows preview builds. Preview metadata includes noindex/nofollow. The confirmed production URL is `https://portfolio-red-seven-tm6qhcypo7.vercel.app`.

The approved portrait is currently the social preview image. A dedicated wide social graphic could improve cropping on social platforms after owner approval.

## Performance and accessibility

Production build: Next.js 16.5.0, all public pages statically generated, contact API dynamic. Portrait uses Next.js Image priority in the hero, responsive sizes, and reserved aspect ratios. Existing font loading uses local Geist packages. Motion and Lenis remain enabled, with reduced-motion handling. Automated browser suite passed 108 route checks across six viewport widths and both themes, with zero recorded console errors, broken images, or external requests. It verified navigation, filtering, motion, contact form states, and content without JavaScript. The first keyboard Tab reaches the visible skip link. Screenshots are in `tests/artifacts/`, including Home, About, Projects, and Contact. Lighthouse and a dedicated axe audit were not available in the installed toolchain; no scores are claimed. LCP, CLS, INP, and bundle-size improvements have not been measured.

## Security and deployment

`npm audit` reported zero vulnerabilities. Lint, typecheck, build, format check, diff check, six contact tests, and the visual suite passed. Contact delivery remains disabled without valid server-only Resend, recipient, sender, salt, and Upstash configuration; unavailable delivery returns HTTP 503. No credentials are added to source. Vercel must use the Next.js framework preset. No deployment or Vercel logs were accessed in this phase.

## Remaining assets and setup

Await actual project screenshots, résumé PDF, additional photographs, LinkedIn and LeetCode URLs, professional email, and approved Resend/Upstash credentials. Do not invent or publish placeholders for these assets.

## Release checklist

- Review the portrait's slight dimension discrepancy and social crop.
- Run Lighthouse mobile and desktop and a dedicated axe audit against the final deployment.
- Confirm preview `noindex` response and production indexing after deployment.
- Configure and verify Resend and Upstash before enabling live delivery.
- Review Vercel build logs and production browser console.
- Add approved deferred assets and verify their links.
