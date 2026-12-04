# Whitelist.Guide — Workspace Rules & Editorial Guide

## Project Overview & Deployment State

- **Stack:** [Chobble Template v2](ARCHITECTURE.md) (Eleventy v4, LiquidJS, Sass, esbuild, Pagefind) styled with the `"Old Mac"` theme ([theme.scss](src/css/theme.scss) and [\_whitelist-guide.scss](src/css/design-system/_whitelist-guide.scss)).
- **Hosting & Backend:** Deployed to **Cloudflare Workers + Workers Static Assets + Cloudflare D1** ([wrangler.jsonc](wrangler.jsonc), [worker/index.js](worker/index.js), [0001\_init.sql](migrations/0001_init.sql)).
  - Production URL: `https://whitelist.guide` (Workers Route `whitelist.guide/*` on `whitelist-guide`, `.workers.dev` disabled, and D1 database `whitelist-guide-db` / `c33a57b2-2e5b-4d63-8721-ed76d0ed3b77`).
  - Analytics & Ads: GA4 (`G-LXGJBXMXME`, with `?sender=` PII scrubbing and Consent Mode v2 defaults) and AdSense Auto Ads (`ca-pub-4065297368284944`, suppressed on `no_index` pages).
- **Template Rules & Commands:** Follow [CLAUDE.md](CLAUDE.md) for general Chobble engineering conventions (`const`-only FP JavaScript, block-only page frontmatter, 100% unit test coverage) and [README.md](README.md) for local dev, D1, and deployment commands.

## Editorial & Tone Rules (Guide Refresh)

Follow [docs/guide-template.md](docs/guide-template.md) as the canonical guide template and editorial specification. Key rules:

- **Reader Persona:** Assume **very low technical familiarity**. Keep instructions clear, reassuring, and concrete — never use jargon (such as *"ham"*, *"SMTP"*, or *"RBL"*) when everyday words work.
- **Method Ordering & Assessment:** Rank `## H2` methods from strongest / most definitive spam-filter signal at the top to weaker training signals or last-resort settings at the bottom. Explain in 1–2 plain sentences under each `##` heading how the method works and how reliable it is.
- **Standardized Header Emojis:** End every `##` and `###` heading with its standardized trailing icon (`⭐` Safe Senders / Allowlist, `⚙️` Filters / Rules, `👤` Contacts / Address Book, `⛔` Blocked Senders check, `✅` Mark as Not Spam / Not Junk, `⚠️` Last-resort filter change, `📚` Similar guides, `🤔` For more help, `💻` On a computer, `📱` Mobile app / device).
- **Device Terminology:** Always write **"On a computer"** (not *"In a web browser"* or *"Desktop webmail client"*) and **"In the &lt;Provider&gt; mobile app"** (or **"On an iPhone or iPad"** / **"On an Android phone or tablet"**). Always include `### On a computer 💻` even for computer-only methods so readers scanning the Table of Contents see device support right away.
- **Visual Cues & Text-Only Steps:** Name exact UI labels in **bold**, menu locations, and icon shapes (for example, *"Click the **Settings** gear icon in the top-right corner"*). Guides are text-only with no screenshots.
- **Step Structure:** Keep numbered steps short (one action per step).

## Guide Page Format (`src/pages/<slug>.md`)

Every page uses **YAML frontmatter only** — placing Markdown below the closing `---` delimiter intentionally fails the Chobble build. Use one `compact: true` `markdown` block per `## H2` section following the canonical layout in [docs/guide-template.md](docs/guide-template.md):

```yaml
---
name: How to whitelist in Example Mail (updated for 2026)
meta_title: How to whitelist in Example Mail (updated for 2026)
meta_description: Learn how to whitelist a sender in Example Mail using Safe Senders, contacts, and Not Spam so important emails always reach your inbox.
permalink: /example-mail/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Example Mail (updated for 2026)

      Short plain-English introduction explaining why wanted messages can land in spam and how to keep them in your inbox **on a computer** or **in the mobile app**.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Safe Senders list ⭐

      Addresses on your Safe Senders list bypass the automatic spam filter.

      ### On a computer 💻

      1. Open Example Mail on your computer
      2. Click the **Settings** gear icon in the top-right corner
      3. Enter <strong data-sender-placeholder>the sender's email address</strong> and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in Spam, moving it back to your inbox teaches the filter for future messages.

      ### In the Example Mail mobile app 📱

      1. Open the **Example Mail** app on your phone or tablet
      2. Tap **Spam**, open the email, and tap **Not spam**
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [Example Mail Support](https://support.example.com/).

      **Sending emails:** Visit [Example Mail Postmaster](https://postmaster.example.com/).
  - type: snippet
    reference: guide-feedback
---
```

- **Dynamic `?sender=` Placeholders:** Wrap every individual sender email placeholder inside guide steps with `<strong data-sender-placeholder>the sender's email address</strong>` (or `<strong data-sender-placeholder>email address</strong>`). Keep domain-wildcard examples (`@example.com`) as plain code/text, and never use legacy `[urlparam]` shortcodes. [sender-param.js](src/_lib/public/ui/sender-param.js) swaps placeholders at runtime into an accessible click-to-copy badge when `?sender=` is present, while `sender-banner.html` stays read-only.
- **Images & Unused-Asset Gate:** Store provider logos in `src/images/providers/`. Guides do not use screenshots; as guides are refreshed, delete any removed screenshot files from `src/images/guides/` immediately — builds fail if any image in `src/images/` is unreferenced.

## Directory, Search Aliases & Redirects

- **Homepage Directory:** Provider cards live in [home.md](src/pages/home.md) (`image-cards` block with no `image_aspect_ratio`; logos are standardized by `.page--home ul.items`).
- **Live Filter Keywords:** Keep `PROVIDER_KEYWORDS` in [provider-filter.js](src/_lib/public/ui/provider-filter.js) in sync when adding, renaming, or retiring providers or email domains.
- **Legacy 301 Redirects:** Add 301 redirects in [\_redirects](src/assets/root/_redirects). Never use `redirect_from` frontmatter — it emits `200 OK` meta-refresh HTML pages that override edge `_redirects` and drop `?sender=` query parameters.

## Verification & Windows Workspace Notes

- After editing guides, copy, or images, run:
  - `npm run build` (validates YAML block schemas, internal `#anchor` links, Pagefind search index, and unused images)
  - `npm run check:a11y` (WCAG 2.2 AA audit over `_site/`)
- On this Windows machine: run `npm run build`, `npm run check:a11y`, `git push`, and `npx wrangler` commands with `BypassSandbox: true`; do not chain PowerShell commands with `&&`.
