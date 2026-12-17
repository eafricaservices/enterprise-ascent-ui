# eafricaservices.com: audit and implementation plan

Audit date: 16–17 December 2026. Scope: the live site at https://www.eafricaservices.com, this repository, and its hosting (Render static site `srv-d6ld2a4hg0os73ca40vg`, Supabase, Paystack, Meta Pixel).

Tool budget: free first, paid only where clearly worth it.

## Progress

- [ ] Phase 0: owner actions (database recovery, auto-deploy, email domain)
- [ ] Phase 1: quick wins (code and Render settings): code done 17 Dec 2026, awaiting deploy. Render headers live.
- [ ] Phase 2: structural fixes
- [ ] Phase 3: ongoing growth

## 1. Audit findings

| Area | Finding | Severity |
|---|---|---|
| **Database** | The production Supabase project `aoemhptqreyrbkpwmtan` (created 3 Mar 2026 through the Vercel integration `icfg_cYi95dtVlfHIIqpw1kYW5lyK`, storage `store_n7aPkNshfL1cH7iF`) was marked **"uninstalled" on 30 Nov 2026 15:06 UTC**. The Vercel activity log shows no team action at that time. Its URL now returns NXDOMAIN. The contact form, talent applications, starter-pack orders, CV scoring and all email sending depend on it, so they are failing for every visitor. A second, older project `gmxrqablzbhpkxslppot` ("E-Africa-temp-project", in a different Vercel-created Supabase org) is also offline. | Critical |
| **Deploys** | Push-to-deploy has been broken since 26 Mar 2026. The repo moved to `eafricaservices/enterprise-ascent-ui`, but Render still points at `Jaaystones/enterprise-ascent-ui`, and Render's GitHub app may not have access to the org repo. All deploys since then were manual. | High |
| **Routing** | Every route except `/` returned 404 on direct visits or refreshes (Render had no SPA rewrite). **Fixed 16 Dec 2026** with a Render rewrite `/* → /index.html`. | Fixed |
| **Social sharing** | `og:image` / `twitter:image` point at `www.hireeafrica.com`, which doesn't resolve, so shared links show no image. The image is a small logo, not 1200×630. No `og:url` or canonical. | High |
| **Performance** (390px, slow 4G, 4× CPU) | FCP 2.4s, **LCP 7.7s** (poor; target under 2.5s), CLS 0, 42 requests, 547 KB. Render-blocking: Google Fonts CSS, **Paystack `inline.js`** (only needed on `/checkout`), main CSS. Meta Pixel is **219 KB** on every page. Inter is downloaded but never used. The hero headline fades in from opacity 0 with a blur, which delays LCP. | High |
| **Caching** | Hashed `/assets/*` files are served with `max-age=0`, so every visit revalidates them. They should be cached for a year (immutable). | Medium |
| **SEO** | Client-side rendering only (empty `<div id="root">`). Every page shares the homepage title and description. No `sitemap.xml`. `robots.txt` has no `Sitemap:` line. No structured data (Organization / WebSite). | High |
| **Blog** | Six hard-coded teaser cards with no article pages. "Uploaded" posts are stored only in the uploader's own browser (localStorage), so visitors and Google never see them. | High |
| **Security headers** | Only `x-content-type-options`. Missing HSTS, Referrer-Policy, Permissions-Policy, X-Frame-Options and CSP. | Medium |
| **Accessibility** (axe, WCAG A/AA) | 5 colour-contrast failures (faint white text in new homepage sections) and 1 malformed list. Otherwise clean. | Medium |
| **Analytics** | Meta Pixel only (PageView, InitiateCheckout, Purchase, PaymentFailed). No web analytics, no Search Console, no lead events on the contact and talent forms. | Medium |
| **Email** | Two providers doing one job: `parse-and-score-cv` uses **Resend** (`talent@eafricaservices.com`), `process-notifications` uses **SendGrid** (`no-reply@eafricaservices.com`, alerts to a Gmail address). **Neither is set up for the domain:** no DKIM records, and SPF covers only Hostinger. Mail will be rejected or land in spam. DMARC is `p=none` with no reports. No buyer receipt after a Paystack purchase. No confirmation to applicants or contact-form senders. The gift page collects marketing consent, but there is no mailing-list tool. The site shows both `info@eafricaservices.com` and `eafrica.ng@gmail.com`. DNS and mailboxes are at Hostinger. | High |
| **Reliability** | No error boundary (one runtime error leaves a blank page), no uptime monitoring, no error tracking, no CI. One placeholder test. | Medium |
| **Content trust** | Employer testimonials look like placeholders (TechScale Inc., Launchpad Digital, EuroConnect). Partner logo files are tiny, low-resolution icons. | Medium |

## 2. Phase 0: owner actions (cannot be done in code)

1. **Recover the database (urgent).**
   - Send the support request to Supabase (https://supabase.com/dashboard/support/new) quoting project `aoemhptqreyrbkpwmtan`, the Vercel IDs above and the 30 Nov 2026 "uninstalled" date. Ask them to preserve the data and either restore it or provide the latest backup and Storage objects.
   - Search the `eafrica.ng@gmail.com` inbox for Supabase emails from November (pause or deletion notices, backup links).
   - Ask Erubamigodstime about `gmxrqablzbhpkxslppot`.
   - **Do not** create a replacement database and point the site at it until recovery is settled, or the data will be split across two places.
   - Once recovered: take a full backup (database + Storage), move the project into an organisation you own, and consider the Supabase Pro plan, which doesn't pause projects.
2. **Fix Render auto-deploy.** On GitHub, go to eafricaservices org → Settings → GitHub Apps → Render and add `enterprise-ascent-ui`. Then, in Render → service `eafricaservices` → Settings → Build & Deploy, set the repository to `eafricaservices/enterprise-ascent-ui` on `main`.
3. **Set up the email domain (Resend + Hostinger DNS, about 15 minutes).**
   - In Resend, add the domain `eafricaservices.com`.
   - In Hostinger → DNS, add the records Resend shows (DKIM TXT `resend._domainkey`, SPF TXT and MX on the `send` subdomain). Leave the existing Hostinger MX and SPF for the inbox untouched.
   - In Supabase Edge Function secrets, set `RESEND_API_KEY`, and set `ADMIN_EMAIL=info@eafricaservices.com`.

## 3. Phase 1: quick wins (free)

**`index.html`**
- [x] Remove the render-blocking Paystack `<script>`. It loads on demand at checkout instead (`src/lib/paystack.ts`).
- [x] Self-host Montserrat (`@fontsource-variable/montserrat`) and drop the Google Fonts request, including the unused Inter.
- [x] Load the Meta Pixel after the page has loaded, not in `<head>`. PageView is still tracked.
- [x] Point `og:image` / `twitter:image` at `https://www.eafricaservices.com/og-image.png`. Add `og:url`, `og:site_name`, `twitter:title`, `twitter:description` and a canonical link.
- [x] Add JSON-LD `Organization` + `WebSite`.

**Files**
- [x] `public/og-image.png`: 1200×630 branded share image.
- [x] `public/sitemap.xml` (`/`, `/pricing`, `/blog`, `/contact`). Add a `Sitemap:` line to `public/robots.txt` and disallow `/checkout`, `/thank-you`, `/payment-failed`.
- [x] `src/lib/paystack.ts`: `loadPaystack()` loads Paystack once. Used by `src/pages/Checkout.tsx`.
- [x] `src/hooks/usePageMeta.ts`: per-route title, description, canonical, `og:url` and optional `noindex`. Used by every page in `src/pages/`.
- [x] `src/components/ErrorBoundary.tsx`: branded fallback around the routes in `src/App.tsx`.
- [x] `src/pages/NotFound.tsx`: on-brand 404 with `noindex`.
- [x] `src/components/Hero.tsx`: headline visible from the first paint (animate movement only), for a faster LCP.
- [x] Accessibility: fix the contrast failures and the malformed list flagged by axe.
- [x] Meta Pixel `Lead` event on successful contact-form and talent-application submissions.

**Email code** (goes live once the database is back and the domain is verified)
- [x] `supabase/functions/process-notifications`: switch from SendGrid to Resend (one provider). Send from `no-reply@eafricaservices.com` with reply-to `info@eafricaservices.com`. Update its README.
- [x] Replace `eafrica.ng@gmail.com` with `info@eafricaservices.com` in the Footer, ThankYou and PaymentFailed pages.

**Render settings** (reversible)
- [x] `/assets/*`: `Cache-Control: public, max-age=31536000, immutable`.
- [x] `/*`: `Strict-Transport-Security: max-age=31536000`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: SAMEORIGIN`.
- [x] SPA rewrite `/* → /index.html` (done 16 Dec 2026).

## 4. Phase 2: structural fixes (weeks 1–4)

- **Prerendering:** build-time prerendering of public routes so Google and social previews get real HTML (free, Playwright-based build step).
- **Blog:** store posts in Supabase, add real `/blog/:slug` article pages, and make the admin upload save to Supabase instead of the browser.
- **Bundle size:** load the Supabase client (191 KB) only when a form or pricing data needs it.
- **CSP:** add it in Report-Only mode first (Paystack, Meta, Supabase and the Google Script iframe need allow-listing), then enforce it.
- **Meta Conversions API:** send events from the existing `paystack-webhook` function.
- **Transactional emails** via Resend, with a shared helper in `supabase/functions/_shared/email.ts`:
  - buyer receipt with the download link;
  - "we got your application" to talent applicants;
  - contact-form acknowledgement;
  - instant team alerts to `info@eafricaservices.com`.
- **Mailing list:** sync consenting gift-page and talent-pool signups to Brevo or MailerLite, with double opt-in, and send a monthly "remote jobs" newsletter.
- **DMARC:** add a reporting address (`rua=`), watch the reports for 2–4 weeks, then move `p=none` → `p=quarantine`.
- **Reliability:** uptime monitoring, Sentry error tracking, and GitHub Actions CI (lint, test, build).

## 5. Phase 3: ongoing

- Two articles a month targeting the keywords the site already ranks for.
- Real testimonials and case studies in place of the placeholders.
- High-resolution partner logos.
- A Lighthouse CI performance budget.

## 6. Tools

| Need | Recommended | Cost |
|---|---|---|
| Search indexing and keyword data | Google Search Console, Bing Webmaster Tools | Free |
| Speed checks | PageSpeed Insights, Lighthouse, WebPageTest | Free |
| Web analytics | Google Analytics 4, or Umami Cloud | Free (Plausible: paid) |
| Heatmaps and session recordings | Microsoft Clarity | Free (Hotjar: free tier, paid above) |
| Ads tracking | Meta Pixel + Conversions API | Free |
| SEO crawl | Screaming Frog SEO Spider | Free up to 500 URLs, paid licence above |
| Backlinks and keywords | Ahrefs Webmaster Tools | Free for verified sites (full Ahrefs/Semrush: paid) |
| Structured data check | Google Rich Results Test, Schema.org validator | Free |
| Social preview check | Facebook Sharing Debugger, LinkedIn Post Inspector | Free |
| Security headers check | securityheaders.com, Mozilla Observatory | Free |
| Accessibility | axe DevTools, WAVE | Free (axe Pro: paid) |
| Uptime monitoring | UptimeRobot or Better Stack | Free tier, paid for faster checks |
| Error tracking | Sentry | Free developer tier, paid team plans |
| CI | GitHub Actions + Lighthouse CI | Free for public repos |
| Image optimisation | Squoosh, vite-imagetools | Free |
| Database and forms backend | Supabase | Free tier pauses inactive projects; **Pro (paid) is worth it for a business site** |
| Hosting | Render static site | Free (current) |
| Transactional email | **Resend** (already in the code) | Free tier with monthly/daily caps, paid above |
| Newsletter | Brevo or MailerLite | Free tiers with caps, paid for more volume |
| Business inbox | Hostinger Email (current) | Usually bundled with the Hostinger plan (Google Workspace: paid) |
| Email deliverability | mail-tester.com, MXToolbox, Google Postmaster Tools | Free |
| DMARC reports | Postmark DMARC Digests or dmarcian | Free tier |
| Local visibility | Google Business Profile | Free |

Prices change often, so check each tool's pricing page before committing.

## 7. How to verify

- **Code checks:** `npx tsc -p tsconfig.app.json --noEmit`, `npx eslint`, `pnpm build`, `pnpm test`.
- **Locally:** every route has its own title and canonical. The Paystack popup still opens at checkout. The error boundary renders on a thrown error. axe reports no serious violations.
- **After deploy:**
  - Mobile LCP is well below 7.7s, with no Paystack or Google Fonts render-blocking.
  - `/assets/*` is cached as immutable, and `/` sends the security headers.
  - `/sitemap.xml` returns XML.
  - The Facebook Sharing Debugger shows the share image.
- **Email:**
  - Resend shows the domain as Verified, and the DKIM records resolve.
  - A test notification arrives at `info@eafricaservices.com` with DKIM pass.
  - mail-tester.com scores 9/10 or better.
