# Whitelist.Guide — Workspace Rules & Editorial Guide

## Project Overview & Deployment State

- **Stack:** [Chobble Template v2](ARCHITECTURE.md) (Eleventy v4, LiquidJS, Sass, esbuild, Pagefind) styled with the `"Old Mac"` theme ([theme.scss](src/css/theme.scss) and [\_whitelist-guide.scss](src/css/design-system/_whitelist-guide.scss)).
- **Hosting & Backend:** Deployed to **Cloudflare Workers + Workers Static Assets + Cloudflare D1** ([wrangler.jsonc](wrangler.jsonc), [worker/index.js](worker/index.js), [0001\_init.sql](migrations/0001_init.sql)).
  - Staging URL: `https://whitelist-guide.jmarty18.workers.dev` (Worker: `whitelist-guide`, D1 database: `whitelist-guide-db` / `c33a57b2-2e5b-4d63-8721-ed76d0ed3b77`).
  - **Cutover Gate:** Production `https://whitelist.guide` stays on the legacy WordPress host until the guide content refresh is complete and approved. Do **not** attach custom domains or alter `whitelist.guide` DNS unless explicitly asked.
- **Template Rules & Commands:** Follow [CLAUDE.md](CLAUDE.md) for general Chobble engineering conventions (`const`-only FP JavaScript, block-only page frontmatter, 100% unit test coverage) and [README.md](README.md) for local dev, D1, and deployment commands.

## Editorial & Tone Rules (Guide Refresh)

- **Reader Persona:** Assume **very low technical familiarity**. Keep instructions clear, reassuring, and concrete — never use jargon when everyday words work.
- **Device Terminology:** Always write **"On a computer"** (not *"In a web browser"* or *"Desktop webmail client"*) and **"In the &lt;Provider&gt; mobile app"** (or **"On an iPhone or iPad"** / **"On an Android phone or tablet"**).
- **Visual Cues:** Name exact UI labels, menu locations, and icon shapes (for example, *"Click the **Settings** gear icon in the top-right corner"*).
- **Step Structure:** Keep numbered steps short (one action per step). Put the strongest safelisting method (Safe Senders / Allowlist / Filter) clearly alongside quick methods (Add to Contacts / Mark as Not Spam).

## Guide Page Format (`src/pages/<slug>.md`)

Every page uses **YAML frontmatter only** — placing Markdown below the closing `---` delimiter intentionally fails the Chobble build. Use this exact 4-part `blocks:` layout:

```yaml
---
name: How to white list in Example Mail
meta_title: How to white list in Example Mail
meta_description: Step-by-step instructions to keep important emails out of your Example Mail spam folder.
permalink: /example-mail/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to white list in Example Mail

      Short plain-English introduction explaining how to keep important emails in your inbox **on a computer** or **in the mobile app**.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Safe Senders list

      ### On a computer

      1. Open Example Mail on your computer
      2. Click **Settings** in the top-right corner
      3. Enter <strong data-sender-placeholder>the sender email address</strong> and click **Save**
  - type: snippet
    reference: guide-feedback
---
```

- **Dynamic `?sender=` Placeholders:** Wrap every sender email/domain placeholder inside guide steps with `<strong data-sender-placeholder>the sender email address</strong>` (or `<strong data-sender-placeholder>email address</strong>`). [sender-param.js](src/_lib/public/ui/sender-param.js) swaps these at runtime into an accessible click-to-copy badge when `?sender=` is present, while `sender-banner.html` stays read-only.
- **Images & Unused-Asset Gate:** Store guide screenshots in `src/images/guides/` (prefixed with `<slug>-`) and provider logos in `src/images/providers/`. If you replace or remove an image in a guide, delete the unused file from `src/images/` immediately — builds fail if any image in `src/images/` is unreferenced.

## Directory, Search Aliases & Redirects

- **Homepage Directory:** Provider cards live in [home.md](src/pages/home.md) (`image-cards` block with no `image_aspect_ratio`; logos are standardized by `.page--home ul.items`).
- **Live Filter Keywords:** Keep `PROVIDER_KEYWORDS` in [provider-filter.js](src/_lib/public/ui/provider-filter.js) in sync when adding, renaming, or retiring providers or email domains.
- **Legacy 301 Redirects:** Add 301 redirects in [\_redirects](src/assets/root/_redirects). Never use `redirect_from` frontmatter — it emits `200 OK` meta-refresh HTML pages that override edge `_redirects` and drop `?sender=` query parameters.

## Verification & Windows Workspace Notes

- After editing guides, copy, or images, run:
  - `npm run build` (validates YAML block schemas, internal `#anchor` links, Pagefind search index, and unused images)
  - `npm run check:a11y` (WCAG 2.2 AA audit over `_site/`)
- On this Windows machine: run `npm run build`, `npm run check:a11y`, `git push`, and `npx wrangler` commands with `BypassSandbox: true`; do not chain PowerShell commands with `&&`.
