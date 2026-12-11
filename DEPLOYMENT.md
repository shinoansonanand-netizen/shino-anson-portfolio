# Deployment Guide — GitHub & Render Web Service

This portfolio is a **Next.js 16.5.1 (App Router)** application configured for deployment from **GitHub** to a **Render Node.js Web Service**, with planned custom domain attachment for **`shinoansonanand.co.in`** (registered on **Hostinger**, currently under review).

---

## 1. Render Web Service Configuration

When creating a **New Web Service** on Render connected to your GitHub repository, use the following exact settings:

| Setting | Value |
| --- | --- |
| **Service Type** | Web Service |
| **Runtime / Language** | `Node` |
| **Node.js Version** | `22.14.0` (automatically read from `.node-version`; compatible with Next.js 16 `>=20.9.0 <25.0.0`) |
| **Root Directory** | *(leave blank if repository root is `portfolio`)* |
| **Build Command** | `npm ci && npm run build` |
| **Start Command** | `npm run start` |

### Why this works cleanly on Render
- **Port & host binding:** `npm run start` runs `next start -H 0.0.0.0`, explicitly binding to `0.0.0.0` (preventing container `HOSTNAME` overrides) while automatically listening on Render's injected `PORT` environment variable (default `10000`).
- **Full Next.js 16 runtime support:** Running as a Node.js Web Service preserves `next/image` AVIF/WebP optimization, `next/og` social preview/icon generation, Cache Components, Partial Prefetching, HTTP security headers (`next.config.ts`), and custom `404` status handling.
- **Linux native binaries verified:** `package-lock.json` includes Linux `x64` optional binaries for `@next/swc`, `@next/safe-image-optimization`, `@img/sharp`, `@tailwindcss/oxide`, and `lightningcss` so `npm ci && npm run build` succeeds on Render Linux builders.

---

## 2. Environment Variables

Configure these in the **Render Dashboard → Service → Environment**:

| Variable | Required | Value | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes (Production)** | Phase 1: `https://<your-service>.onrender.com`<br>Phase 2: `https://shinoansonanand.co.in` | Canonical HTTPS origin (no trailing slash) used at build & runtime for `<link rel="canonical">`, Open Graph/Twitter URLs, `/robots.txt`, `/sitemap.xml`, and JSON-LD. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional *(leave unset for now)* | *(unset)* | Only set once a real server-side email backend is connected. When unset, `/contact` honestly states delivery is not yet configured and provides `"Open Draft in Email App"`. Never place API keys in `NEXT_PUBLIC_*` variables. |

### Built-in Render Variables Handled Automatically
- **`PORT`** — Injected by Render (default `10000`); automatically read by `next start`. Do not hardcode a port flag in `npm run start`.
- **`RENDER_EXTERNAL_URL`** — Injected by Render; configured as a secondary fallback in `src/lib/metadata.ts` so the site never emits `http://localhost:3000` on Render even before `NEXT_PUBLIC_SITE_URL` is manually set.
- **`NODE_ENV`** — Set to `production` automatically by Render / Next.js production scripts.

---

## 3. Updating `NEXT_PUBLIC_SITE_URL` After Domain Verification

> **Important:** Because `shinoansonanand.co.in` is currently under Hostinger review, **do not configure DNS records yet**. Deploy initially using your temporary Render URL (`https://<your-service>.onrender.com`).

Once Hostinger completes domain review and you are ready to connect **`shinoansonanand.co.in`**:

1. **Add Custom Domain in Render:**
   - Open your Render Web Service → **Settings → Custom Domains**.
   - Add `shinoansonanand.co.in` (and optionally `www.shinoansonanand.co.in` redirecting to the apex domain).
2. **Configure Hostinger DNS Records (only after review completes):**
   - In Hostinger DNS Zone Editor, add the exact `A` / `ALIAS` (for `@`) and `CNAME` (for `www`) records displayed in Render's Custom Domains panel.
3. **Wait for Verification & Automatic HTTPS:**
   - Confirm Render marks the domain as **Verified** and issues the TLS/SSL certificate so `https://shinoansonanand.co.in` loads cleanly over HTTPS and `http://` redirects to `https://`.
4. **Update `NEXT_PUBLIC_SITE_URL` & Trigger a Redeploy:**
   - In Render Dashboard → **Environment**, change:
     ```text
     NEXT_PUBLIC_SITE_URL=https://shinoansonanand.co.in
     ```
   - Trigger **Manual Deploy → Clear build cache & deploy** (or Deploy latest commit).
   - **Why a redeploy is required:** Routes such as `/`, `/about`, `/projects`, `/sitemap.xml`, and `/robots.txt` are statically prerendered at build time (`next build`), so rebuilding bakes `https://shinoansonanand.co.in` into every canonical link, Open Graph tag, JSON-LD graph, `robots.txt`, and `sitemap.xml`.

---

## 4. Security & HTTPS Notes

- Baseline HTTP security headers are already enforced via `next.config.ts`:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
  - `Cross-Origin-Opener-Policy: same-origin-allow-popups`
  - `X-DNS-Prefetch-Control: on`
  - `Content-Security-Policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'`
  - `X-Powered-By` disabled (`poweredByHeader: false`)
- Render automatically provisions and renews TLS certificates for both `.onrender.com` and verified custom domains.

---

## 5. GitHub Pre-Push Checklist (Run Locally When Ready)

1. Confirm Git identity is configured locally:
   ```bash
   git config user.name "Shino Anson"
   git config user.email "shinoansonanand@gmail.com"
   ```
2. Review staged files (`git status`) and verify `.next/`, `node_modules/`, `next-env.d.ts`, `tsconfig.tsbuildinfo`, and any `.env.local` are excluded.
3. Commit locally and push to your GitHub repository when ready (`git branch -M main`, `git commit`, `git remote add origin ...`, `git push -u origin main`).

---

## 6. Post-Deployment Verification Checklist

Verify these URLs on the live Render URL (and re-verify on `https://shinoansonanand.co.in` after DNS switchover):

- [ ] `/` — Homepage loads cleanly with anime workspace hero, 3 featured projects, interactive controls, and Mini Shino assistant
- [ ] `/about`, `/experience`, `/projects`, `/skills`, `/achievements`, `/contact` — All navigation and footer links return HTTP `200`
- [ ] `/projects/cognova`, `/projects/laptopcast`, `/projects/event-media-control-system` — All 3 case studies load with previous/next navigation
- [ ] `/nonexistent-route` — Renders custom 404 page with HTTP `404` status
- [ ] `/robots.txt` — Lists `Allow: /` and `Sitemap: https://<live-origin>/sitemap.xml`
- [ ] `/sitemap.xml` — Lists all 10 canonical public URLs with your live HTTPS origin
- [ ] `/opengraph-image` & `/twitter-image` — Render `1200x630` PNG social preview cards
- [ ] `/manifest.webmanifest`, `/icon`, `/apple-icon`, `/favicon.ico` — Branded `S.` dark/violet icons load cleanly
- [ ] `/contact` — Verify `mailto:`, `tel:+918122795064`, LinkedIn link, form validation, and `"Open Draft in Email App"` behavior
- [ ] Check response headers confirm security headers are present and `X-Powered-By` is absent
