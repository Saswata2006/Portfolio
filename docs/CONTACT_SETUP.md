# Contact setup

The contact page, validation, server-side Resend adapter, and distributed rate-limit adapter are implemented. Resend is owner-approved. Live email delivery remains **inactive** until the owner configures a verified domain, sender, private recipient, Resend credentials, and Upstash Redis. Do not treat a rendered form or a successful mocked test as proof of email delivery.

## Provider recommendation

The legacy Vite site used EmailJS service, template, and public identifiers from browser code. Those identifiers are designed for client-side use, not private server credentials, but exposing the sending workflow to browsers makes abuse and quota control harder. The current Next.js app should send through a server-only provider. Resend is the approved provider; its API key must never be prefixed `NEXT_PUBLIC_` or added to source control. If a private EmailJS credential was ever exposed in Git history, rotate it in the EmailJS dashboard before relying on that service again.

As of 6 Dec 2026, [Resend's published pricing](https://resend.com/pricing) lists a free plan at **$0**, **3,000 transactional emails per month**, **100 per day**, and **3 domains**. Pro is listed at **$20 per month** for 50,000 emails, with optional overages. Pricing and limits can change; review them before creating an account. A verified sending domain and working DNS records are required for an owned sender address. The owner must also select a private destination mailbox; it is never rendered on the site. Provider acceptance does not guarantee inbox delivery. No real email has been sent during this phase.

## Server-only environment names

`.env.example` contains blank names only:

| Name                       | Purpose                                                        |
| -------------------------- | -------------------------------------------------------------- |
| `RESEND_API_KEY`           | Resend sending key.                                            |
| `CONTACT_FROM_EMAIL`       | Approved address at the verified sending domain.               |
| `CONTACT_TO_EMAIL`         | Private mailbox that receives the contact message.             |
| `UPSTASH_REDIS_REST_URL`   | HTTPS endpoint for a shared Redis rate limiter.                |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only Redis REST token.                                  |
| `CONTACT_RATE_LIMIT_SALT`  | Random server-only value for hashing IP-based rate-limit keys. |

Keep actual values in ignored `.env.local` for local development and in Vercel's project environment-variable settings for the intended deployment environments. Rebuild after adding them so the page's delivery-status text matches the server configuration. Do not copy the old `VITE_EMAILJS_*` variables: the Next.js site does not use them. Do not put provider keys or the recipient address in `NEXT_PUBLIC_*` variables, screenshots, logs, or documentation.

For local development, create `.env.local` from the blank names and fill it privately after creating the accounts. Run `npm run dev` and test with mocked delivery first. For Vercel, enter the same server-only names under the project's Environment Variables for each intended environment, verify the sending domain DNS, and redeploy. Do not add values to `vercel.json` or this repository. Review provider quota alerts and Vercel function logs without recording message bodies.

## Abuse protection

The route uses the same Zod schema as the browser form, strict field selection, a hidden honeypot, a 16 KiB streamed request limit, same-origin browser-request check, and neutral error text. Name and subject reject control characters and line breaks, preventing header injection. The distributed limiter uses [Upstash Redis REST](https://upstash.com/docs/redis/features/restapi) and an atomic Lua counter: 3 valid attempts per hashed IP per 10 minutes, plus a 60-per-hour global budget. A limiter outage must fail closed rather than permit unbounded delivery. [Vercel documents](https://vercel.com/docs/headers/request-headers) that it overwrites `X-Forwarded-For`; only that deployment-provided value should identify a visitor. Additional WAF limits on `POST /api/contact` are recommended for invalid-body floods.

The sender address always comes from server configuration; the validated visitor address is used only as Reply-To. Messages are sent as plain text. A keyed digest provides a stable [Resend idempotency key](https://resend.com/docs/api-reference/emails/send-email) for identical submissions, and the browser blocks concurrent submissions. Provider error bodies and credentials are never returned to visitors.

Upstash requires a separate account and Redis database. Its [pricing](https://upstash.com/pricing/redis) is usage based and may change; check current quotas before enabling it. The form must stay unavailable until both delivery and distributed limiting are configured and tested. A local in-memory map is not sufficient across Vercel instances.

## Social profiles and professional email

`src/content/socials.ts` is the publication list. The owner approved the verified GitHub profile for the contact page and footer. LinkedIn, LeetCode, and professional-email destinations remain hidden until individually confirmed. Do not publish the private recipient address or institutional mailbox by default.

## Résumé

Place the owner-approved final PDF at `public/documents/resume.pdf`. The page shows preview and download controls only when that exact file exists at build time. Rebuild and verify both actions after replacement. Review the PDF for private contact information and accessibility before publishing. No sample résumé is included.

## Remaining manual steps

1. Configure a verified sending domain, approved sender address, and private recipient mailbox.
2. Create the provider and Redis accounts, then supply server-only variables in local and Vercel settings.
3. Approve individual public social or email links.
4. Provide the final reviewed résumé PDF when ready.
5. Test a real delivery only after explicit approval, then review quotas, spam reports, and production WAF rules.
