# Whitelist.Guide

Static email-safelisting documentation for 40+ email providers, built on
[Chobble Template](ARCHITECTURE.md) (Eleventy v4, LiquidJS, Sass, esbuild, and
Pagefind) and hosted on **Cloudflare Workers + Workers Static Assets + D1**.

## Architecture

- **Guide Pages & Content Blocks:** All provider guides live under `src/pages/`
  using Chobble's schema-validated YAML `blocks:` frontmatter (with the `"Old Mac"`
  theme configured in [src/css/theme.scss](src/css/theme.scss) and custom styles in
  [src/css/design-system/\_whitelist-guide.scss](src/css/design-system/_whitelist-guide.scss)).
  See [CLAUDE.md](CLAUDE.md), [ARCHITECTURE.md](ARCHITECTURE.md), the
  [block reference](skills/chobble-template-site-builder/references/blocks.md), and
  the [developer reference](docs/developer-reference.md) for template conventions.
- **Dynamic `?sender=` Personalization:**
  [sender-param.js](src/_lib/public/ui/sender-param.js) validates `?sender=`
  email/domain query parameters, shows the read-only header notice, replaces
  placeholder spans inside guides with click-to-copy badges, and preserves
  `?sender=` across internal links.
- **Instant Provider Search:**
  [provider-filter.js](src/_lib/public/ui/provider-filter.js) filters the
  homepage directory by provider name, brand alias, or email domain (such as
  `@sbcglobal.net` or `@hotmail.com`).
- **Cloudflare Worker & D1 Backend:**
  [worker/index.js](worker/index.js) serves the static `_site/` output via
  Cloudflare Assets (`run_worker_first: ["/api/*"]` in
  [wrangler.jsonc](wrangler.jsonc)) and stores anonymous aggregate counts in
  Cloudflare D1 ([migrations/0001_init.sql](migrations/0001_init.sql)):
  - `POST /api/guide-report` — increments `report_count` per guide slug when a
    visitor taps **Report outdated guide**.
  - `POST /api/provider-request` — records requested missing providers from
    `/other/` with `request_count` deduplication and honeypot filtering.
- **Edge Redirects, Ads & Analytics:**
  [src/assets/root/\_redirects](src/assets/root/_redirects) preserves query
  parameters across legacy WordPress 301 redirects (and Cloudflare edge rules
  redirect `www.whitelist.guide` to `https://whitelist.guide` with `?sender=`
  preserved). [src/assets/root/ads.txt](src/assets/root/ads.txt) and
  [head-scripts.html](src/_includes/head-scripts.html) publish Google AdSense
  Auto Ads (`ca-pub-4065297368284944`, suppressed on `no_index` pages such as
  `/404.html`), EEA/UK/CH Consent Mode v2 defaults, and Google Analytics 4
  (`G-LXGJBXMXME`) with `?sender=` PII scrubbing on production builds
  (`WORKERS_CI=1` or `ENABLE_EXTERNAL_SCRIPTS=1`, gated to `whitelist.guide`).

## Local Development

```bash
npm install
npm run serve        # Dev server on http://localhost:8080/
npm run build        # Clean build + Pagefind index + internal link check
npm run check:a11y   # WCAG 2.2 AA audit across built HTML pages
npm test             # Full lint, typecheck, CPD, build, a11y, unit & integration suite
```

To test the Worker API + local D1 + `_redirects` together via Wrangler:

```bash
npm run build
npm run d1:migrate:local
npm run cf:dev
```

## Reviewing D1 Reports & Provider Requests

Inspect submissions in **Cloudflare Dashboard → Storage & Databases → D1 →
`whitelist-guide-db` → Data Studio**, or query via CLI:

```bash
npx wrangler d1 execute whitelist-guide-db --remote --command "SELECT * FROM guide_reports ORDER BY report_count DESC, last_reported_at DESC;"
npx wrangler d1 execute whitelist-guide-db --remote --command "SELECT * FROM provider_requests ORDER BY request_count DESC, last_requested_at DESC;"
```

## Deployment

Pushes and pull requests run [GitHub Actions CI](.github/workflows/test.yml).
Manual CLI deployment runs:

```bash
npm run d1:migrate:remote
npm run cf:deploy
```
