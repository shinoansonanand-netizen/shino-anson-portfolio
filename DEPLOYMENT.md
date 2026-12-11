# Deployment Guide — GitHub & Render Web Service

This portfolio is a **Next.js 16.5.1 (App Router)** application deployed from **GitHub** (`https://github.com/shinoansonanand-netizen/shino-anson-portfolio`) to a **Render Node.js Web Service** (`https://shino-anson-portfolio.onrender.com`), with planned custom domain attachment for **`shinoansonanand.co.in`** (registered on **Hostinger**, currently under review).

---

## 1. Render Web Service Configuration

| Setting | Value |
| --- | --- |
| **Service Type** | Web Service |
| **Runtime / Language** | `Node` |
| **Node.js Version** | `22.14.0` (automatically read from `.node-version`; compatible with Next.js 16 `>=20.9.0 <25.0.0`) |
| **Branch** | `main` |
| **Build Command** | `npm ci && npm run build` |
| **Start Command** | `npm run start` |

### Runtime & Network Notes
- **Port & host binding:** `npm run start` runs `next start -H 0.0.0.0`, binding to `0.0.0.0` while automatically listening on Render's injected `PORT` (default `10000`).
- **Full Next.js 16 runtime support:** Running as a Node.js Web Service supports `/api/contact` server delivery, `next/image` AVIF/WebP optimization, `next/og` social cards/icons, Cache Components, Partial Prefetching, HTTP security headers (`next.config.ts`), and custom error/404 handling.
- **Linux native binaries verified:** `package-lock.json` includes Linux `x64` binaries for `@next/swc`, `@next/safe-image-optimization`, `@img/sharp`, `@tailwindcss/oxide`, and `lightningcss`.

---

## 2. Environment Variables (Render Dashboard → Environment)

### Public Site Origin
| Variable | Required | Current Value | Post-DNS Value |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes (Production)** | `https://shino-anson-portfolio.onrender.com` | `https://shinoansonanand.co.in` |

- Keep `NEXT_PUBLIC_SITE_URL` set to `https://shino-anson-portfolio.onrender.com` while `shinoansonanand.co.in` is under Hostinger review.
- `RENDER_EXTERNAL_URL` is also wired as a server fallback in `src/lib/metadata.ts` so Render never emits `http://localhost:3000`.

### Server-Only Contact Email Delivery (Resend)
Configure these strictly as **server-side** environment variables in Render (never prefix with `NEXT_PUBLIC_*`, never commit keys to Git):

| Variable | Required for Auto-Delivery | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Private API key generated in Resend (`https://resend.com/api-keys`). |
| `CONTACT_FROM_EMAIL` | Yes | Verified sender address accepted by Resend (plain address or `"Display Name <address>"`). |
| `CONTACT_TO_EMAIL` | Yes | Recipient inbox address for portfolio inquiries (intended value: `shinoanson84@gmail.com`; kept strictly configurable via environment variable, never hardcoded in app logic). |

#### Safe Behavior Before Resend / Domain Setup Is Complete
- If any of `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, or `CONTACT_TO_EMAIL` is missing, malformed, or left as a placeholder, `POST /api/contact` returns HTTP `503` (`status: "not_configured"`).
- The Contact page never displays a fake sent-success message; it preserves the visitor's draft, clearly explains automated email delivery is not configured yet, and provides `"Open Draft in Email App"` (`mailto:`) alongside verified direct channels.

#### Setting Up `CONTACT_FROM_EMAIL` Safely
1. **Do NOT configure an unverified custom domain sender while `shinoansonanand.co.in` is under Hostinger review.** Resend rejects sends from unverified domains.
2. **Optional pre-domain testing:** Resend provides a sandbox testing sender (`onboarding@resend.dev`) that only delivers to the email address owning the Resend account. You may optionally test delivery to your own Resend account email before domain verification, or wait until your domain is verified.
3. **Production custom-domain sender (after Hostinger review completes):**
   - Add and verify `shinoansonanand.co.in` in Resend (adding the required SPF/DKIM DNS records in Hostinger only after domain review finishes).
   - Once Resend shows the domain as **Verified**, set:
     - `RESEND_API_KEY` = your Resend API key
     - `CONTACT_FROM_EMAIL` = your verified sender address on `shinoansonanand.co.in` (do not treat any sender address as verified until Resend confirms domain verification)
     - `CONTACT_TO_EMAIL` = `shinoanson84@gmail.com`
   - Redeploy / restart the Render service and send a live test inquiry from `/contact` to confirm real inbox delivery.

#### Built-in `/api/contact` Protections & Two-Email Workflow
- **Sequential two-email delivery:** Sends the owner inquiry notification (`to: CONTACT_TO_EMAIL`, `reply_to: visitor`) first. Only after Resend accepts the owner email does it send the visitor acknowledgement email (`to: visitor`, `reply_to: CONTACT_FROM_EMAIL`, subject `"Thank you for contacting Shino Anson"`).
- **Safe partial-failure handling:** If the owner notification fails, no confirmation email is sent and HTTP `502` is returned. If the owner notification succeeds but the visitor confirmation fails (for example, while using Resend's sandbox sender before custom-domain verification), the API returns HTTP `200` with `confirmationSent: false` so the visitor knows Shino received the inquiry without falsely claiming a confirmation email was sent or prompting duplicate submissions.
- Server-side validation matching client rules (`fullName`, `email`, `subject`, `message`) with CRLF/null header-injection rejection.
- Strict HTML entity escaping on all user-supplied fields in the email template plus plain-text fallback.
- Visually hidden honeypot field (`website`) rejecting bot submissions without invoking Resend or returning success.
- Sliding-window per-IP rate limiting (`5` requests per `15` minutes, returning HTTP `429` + `Retry-After`). *(In-memory per Node instance; resets on container restart—sufficient for a single-instance Render Web Service.)*
- `16 KB` payload cap, strict `Content-Type: application/json`, Fetch Metadata cross-site blocking (`Sec-Fetch-Site: cross-site` → `403`), `Cache-Control: no-store`, and `10s` provider request timeout.

---

## 3. Updating `NEXT_PUBLIC_SITE_URL` After Hostinger Domain Approval

> **Important:** Do **not** modify Hostinger DNS records while `shinoansonanand.co.in` is under review.

Once Hostinger completes domain review:
1. Add `shinoansonanand.co.in` (and optionally `www.shinoansonanand.co.in`) in **Render → Settings → Custom Domains**.
2. Add the exact `A` / `ALIAS` and `CNAME` records shown by Render into Hostinger DNS Zone Editor.
3. Wait for Render to mark the domain **Verified** and issue the HTTPS TLS certificate.
4. Update `NEXT_PUBLIC_SITE_URL=https://shinoansonanand.co.in` in **Render → Environment** and trigger **Manual Deploy → Clear build cache & deploy** so static pages, `sitemap.xml`, `robots.txt`, canonical links, and JSON-LD regenerate with `https://shinoansonanand.co.in`.

---

## 4. Security Headers & HTTPS

Configured globally in `next.config.ts`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
- `Cross-Origin-Opener-Policy: same-origin-allow-popups`
- `X-DNS-Prefetch-Control: on`
- `Content-Security-Policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'`
- `poweredByHeader: false` (`X-Powered-By` disabled)

---

## 5. Post-Deployment Verification Checklist

- [ ] `/` — Homepage loads cleanly with anime hero showcase, 3 featured projects, interactive controls, and Mini Shino assistant
- [ ] `/about`, `/experience`, `/projects`, `/skills`, `/achievements`, `/contact` — All navigation and footer links return HTTP `200`
- [ ] `/projects/cognova`, `/projects/laptopcast`, `/projects/event-media-control-system` — All 3 case studies load with previous/next navigation
- [ ] `/nonexistent-route` — Renders custom 404 page with HTTP `404` status
- [ ] `/robots.txt` & `/sitemap.xml` — Reflect the live HTTPS origin and list all 10 canonical public routes
- [ ] `/opengraph-image`, `/twitter-image`, `/manifest.webmanifest`, `/icon`, `/apple-icon`, `/favicon.ico` — Branded visuals and icons load cleanly
- [ ] `/contact` — Test client/server validation, honeypot, rate limit, and live email delivery after setting Resend env vars in Render
