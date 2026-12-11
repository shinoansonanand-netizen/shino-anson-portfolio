# Shino Anson — Personal Portfolio

Personal portfolio website for **Shino Anson**, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, Cache Components)
- **Runtime:** React `19.3.1`, Node.js `22.14.0` (`.node-version`; compatible with `>=20.9.0 <25.0.0`)
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` with centralized design tokens (`src/styles/tokens.css`)
- **Motion:** Framer Motion `^15.0.2` & GSAP `^3.15.1` (with `prefers-reduced-motion` support)
- **Icons:** Lucide React `^1.89.0`

## Routes

- `/` — Cinematic homepage with interactive hero showcase, featured projects, About & speaking previews, tech stack, experience preview, and Contact CTA
- `/about` — Personal story, journey milestones, development philosophy, and education
- `/experience` — Internships, Data Analyst roles, and Toastmasters communication & leadership
- `/projects` — Interactive project gallery with category filters
- `/projects/[slug]` — Individual case studies (`/projects/cognova`, `/projects/laptopcast`, `/projects/event-media-control-system`)
- `/skills` — Evidence-backed technical & communication skills showcase
- `/achievements` — Verified academic, industry, leadership, and engineering milestones
- `/contact` — Direct verified channels (Email, Phone, LinkedIn) and accessible validated inquiry form
- `/api/contact` — Server-side Resend email delivery endpoint with validation, honeypot, rate limiting, and HTML escaping
- SEO & App Metadata Routes — `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, `/twitter-image`, `/icon`, `/apple-icon`, `/favicon.ico`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks & Production Build

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` for local overrides, or set them in your hosting provider's environment settings:

| Variable | Required | Scope | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Public | Canonical domain origin (no trailing slash) used for canonical links, Open Graph/Twitter URLs, `robots.txt`, `sitemap.xml`, and JSON-LD. Defaults to `RENDER_EXTERNAL_URL` on Render or `http://localhost:3000` locally. |
| `RESEND_API_KEY` | For email delivery | Server-only | Resend API key used by `POST /api/contact`. Never expose via `NEXT_PUBLIC_*`. |
| `CONTACT_FROM_EMAIL` | For email delivery | Server-only | Verified sender address accepted by Resend (configure after domain verification). |
| `CONTACT_TO_EMAIL` | For email delivery | Server-only | Recipient inbox address for portfolio contact inquiries. |

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for platform comparisons, estimated costs, DNS/HTTPS setup, and launch verification steps.
