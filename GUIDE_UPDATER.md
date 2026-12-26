---
title: Whitelist.Guide — Guide Updater & New Guide Authoring Playbook
description: End-to-end agent instructions for auditing, refreshing, and creating email provider whitelisting guides, syncing directory search keywords, verifying links/accessibility, and deploying to Cloudflare Workers.
toc:
  - id: table-of-contents
    title: Table of Contents
  - id: 1-when-to-use-this-playbook
    title: 1. When to Use This Playbook
  - id: 2-pre-flight-intake--prioritization
    title: 2. Pre-Flight Intake & Prioritization
  - id: 3-research--verification-rules
    title: 3. Research & Verification Rules
  - id: 4-white-labeled-offloaded--migrated-providers
    title: 4. White-Labeled, Offloaded & Migrated Providers
  - id: 5-updating-existing-guides-single-or-batch
    title: 5. Updating Existing Guides (Single or Batch)
  - id: 6-creating-a-new-guide-or-directory-alias
    title: 6. Creating a New Guide or Directory Alias
  - id: 7-authoring-standards--yaml-frontmatter-toc-template
    title: 7. Authoring Standards & YAML Frontmatter TOC Template
  - id: 8-verification-gate--known-windows-quirks
    title: 8. Verification Gate & Known Windows Quirks
  - id: 9-deployment--live-smoke-checks
    title: 9. Deployment & Live Smoke Checks
---

# Whitelist.Guide — Guide Updater & New Guide Authoring Playbook

This document is the operational instruction set for AI agents and maintainers running the **guide updater process** on existing pages or **creating a new email provider guide** in `src/pages/<slug>.md`. Follow it alongside [AGENTS.md](AGENTS.md), [docs/guide-template.md](docs/guide-template.md), and [CLAUDE.md](CLAUDE.md).

## Table of Contents

- [1. When to Use This Playbook](#1-when-to-use-this-playbook)
- [2. Pre-Flight Intake & Prioritization](#2-pre-flight-intake--prioritization)
- [3. Research & Verification Rules](#3-research--verification-rules)
- [4. White-Labeled, Offloaded & Migrated Providers](#4-white-labeled-offloaded--migrated-providers)
- [5. Updating Existing Guides (Single or Batch)](#5-updating-existing-guides-single-or-batch)
- [6. Creating a New Guide or Directory Alias](#6-creating-a-new-guide-or-directory-alias)
- [7. Authoring Standards & YAML Frontmatter TOC Template](#7-authoring-standards--yaml-frontmatter-toc-template)
- [8. Verification Gate & Known Windows Quirks](#8-verification-gate--known-windows-quirks)
- [9. Deployment & Live Smoke Checks](#9-deployment--live-smoke-checks)

---

## 1. When to Use This Playbook

Use this playbook whenever you are asked to:

- Audit and refresh one or more existing provider guides in `src/pages/<slug>.md` (for example, annual updates, UI changes, or visitor-reported outdated guides).
- Add a new email provider guide or white-label/offloaded ISP alias to the directory.
- Sync homepage directory cards ([src/pages/home.md](src/pages/home.md)), search keywords ([src/_lib/public/ui/provider-filter.js](src/_lib/public/ui/provider-filter.js)), or legacy redirects ([src/assets/root/\_redirects](src/assets/root/_redirects)).

---

## 2. Pre-Flight Intake & Prioritization

1. **Read the canonical specs first:**
   - [AGENTS.md](AGENTS.md) — workspace rules, device phrasing, emoji palette, and Windows command rules.
   - [docs/guide-template.md](docs/guide-template.md) — canonical tone, Pattern A / Pattern B orientation rules, and Chobble YAML layout.
   - Reference live guides in `src/pages/`: [gmail.md](src/pages/gmail.md), [outlook.md](src/pages/outlook.md), [yahoo.md](src/pages/yahoo.md), and [godaddy.md](src/pages/godaddy.md).
2. **Check D1 user reports & requests (if prioritizing updates or additions):**
   ```powershell
   npx wrangler d1 execute whitelist-guide-db --remote --command "SELECT * FROM guide_reports ORDER BY report_count DESC, last_reported_at DESC;"
   npx wrangler d1 execute whitelist-guide-db --remote --command "SELECT * FROM provider_requests ORDER BY request_count DESC, last_requested_at DESC;"
   ```
3. **Triage `provider_requests` & report findings before editing:**
   When reviewing a batch of requested providers/domains:
   - **Check existing coverage:** Search `src/pages/*.md` and `PROVIDER_KEYWORDS` in [src/_lib/public/ui/provider-filter.js](src/_lib/public/ui/provider-filter.js) for the provider name and domain.
   - **Identify hosting vs. whitelabeling:** Run live DNS `MX` and `PTR` lookups (`Resolve-DnsName -Name <domain> -Type MX`, then `-Type A` and `-Type PTR` on the mail exchange host) and inspect webmail login pages (`https://webmail.<domain>` or provider portals) to see whether the domain self-hosts or whitelabels/offloads to an existing platform (for example, `*.mx.av-mx.com` → `mx.nrtc.syn-alias.com` for NRTC/Synacor Zimbra, or Gmail/Yahoo/Microsoft 365/Open-Xchange).
   - **Classify each item:**
     1. **Covered by an existing canonical guide:** Update that guide's intro/callout to name the ISP/brand and add its domains/aliases to `PROVIDER_KEYWORDS`.
     2. **True gap:** Create a new standalone guide, official logo, homepage card, and `PROVIDER_KEYWORDS` entry.
     3. **Third-party email client app** (not an email host, such as Edison Mail): Flag as a client-only app and confirm whether to skip or author a client guide.
     4. **Single custom domain** (one company/personal domain on shared/VPS hosting): Flag as out of scope and recommend skipping.
   - **Report findings first:** Present the classification table and evidence to the user and get confirmation before making file edits.
4. **Establish strict scope boundaries:**
   - Do **not** modify site layouts (`src/_includes/`), CSS (`src/css/`), build/test scripts (`scripts/`), or `wrangler.jsonc` unless explicitly requested.
   - Keep `src/images/providers/` intact; guides are **text-only** and must not reference `src/images/guides/`.

---

## 3. Research & Verification Rules

Never rely on memory or reuse legacy wording, UI labels, or URLs from old guide files without re-verifying them.

1. **Verify against official documentation:**
   - Search official provider help centers, postmaster portals, and underlying webmail software docs (for example, **Zimbra**, **Open-Xchange App Suite**, **Roundcube**, **SOGo**, or **SpamAssassin**) for current menu labels, icon shapes, mobile app vs. webmail availability, and filter precedence.
   - Only use third-party blogs as supporting detail when the core UI path is confirmed by official documentation.
2. **Verify filter precedence honestly:**
   - Check whether the provider's **Filters / Rules** run *before* or *after* spam filtering.
   - Only place `⚙️` Filters ahead of `👤` Contacts or `✅` Not Spam when filters genuinely override spam (such as Gmail's **Never send it to Spam**). Where filters run *after* spam (such as Yahoo Mail, AOL Mail, Outlook Rules, and Xfinity Connect), rank Safe Senders / Contacts / Not Spam higher and explain the limitation plainly.
   - Call out dangerous settings explicitly (such as Xfinity's strict allow-only **Email Safe List** mode, or deprecated self-service controls such as Rogers/Shaw spam sensitivity).
3. **Verify every external URL live:**
   - Search grounding redirects can point to stale or moved pages. Always test every login, support, and postmaster `https://` URL directly with HTTP `GET` (`redirect: "follow"`).
   - Zero `404` or dead links are allowed. Note that some hosts reject `HEAD` requests (for example returning `400` or `417`), and Cloudflare/Zendesk bot challenges (`403`) are acceptable **only** when the domain and article are confirmed live via official site/search.
   - Watch for legacy copy-paste bugs (such as wrong-provider support or postmaster links).

---

## 4. White-Labeled, Offloaded & Migrated Providers

End users often do not know the software behind their ISP email; they search by their ISP name or domain. Handle these cases with **Pattern A** or **Pattern B**:

- **Pattern A — Directory Alias Card → Canonical Platform Guide** (for new ISP additions and directory aliases like Telus → `/gmail/`, AT&T/SBCGlobal/BellSouth → `/yahoo/`, Hotmail/MSN → `/outlook/`, or white-label ISPs → `/zimbra/` or `/zoho/`):
  1. List the familiar ISP name in [src/pages/home.md](src/pages/home.md) pointing to the canonical guide permalink.
  2. Add all associated brand names and `@isp-domain` aliases to `PROVIDER_KEYWORDS` in [src/_lib/public/ui/provider-filter.js](src/_lib/public/ui/provider-filter.js).
  3. On the canonical guide, orient non-technical readers immediately:
     - Closely related brands (such as Hotmail/Live/MSN on `/outlook/`): name them in the first sentence of the intro.
     - Non-obvious host or white-label jumps: place a `callout` block (`variant: info`, `icon: hugeicons:information-circle`, `compact: true`) right after `split-html` explaining that their ISP runs on this platform.
  4. Use host or generic login phrasing (*"Sign in at your email provider's webmail login page on your computer"*) instead of hardcoding one vendor's login URL.
- **Pattern B — Standalone ISP SEO Guide** (for existing `/slug/` pages like `/ptd/`, `/windstream/`, `/xfinity/`, `/godaddy/`, `/iinet/`):
  1. Keep the existing `permalink` live for search traffic.
  2. Explain the underlying webmail engine or migration clearly in the intro, provide complete tailored steps directly on the page, and link the canonical platform guide under `## Similar guides 📚`.

---

## 5. Updating Existing Guides (Single or Batch)

1. **Batching & ownership:** For multi-guide refreshes, work in batches of ~6 guides at a time. When delegating to parallel workers or subagents, assign **exclusive file ownership** per worker so two agents never edit the same `.md` or `provider-filter.js` file concurrently.
2. **Refresh each guide:**
   - Update `name`, `meta_title`, and `# H1` to `How to whitelist in [Provider Name] (updated for <YEAR>)` (keeping localized phrasing for non-English guides such as [seznam.md](src/pages/seznam.md)).
   - Rewrite `meta_description` to **130–160 characters** (complete sentence, no `...`).
   - Apply strongest-first `## H2` ordering, 1–2 plain-English reliability sentences per method, standardized trailing emojis, `### On a computer 💻` subheadings, `<strong data-sender-placeholder>the sender's email address</strong>`, and `## For more help 🤔` with verified `**Receiving emails:**` and `**Sending emails:**` links.
   - Remove any legacy `[urlparam]` shortcodes, jargon (*"ham"*, *"SMTP"*, *"SPF/DKIM"*, *"RBL"*), `**bold**` inside headings, `Method N:` prefixes, and screenshot references.
3. **Delete obsolete screenshots immediately:** Remove any replaced screenshot files from `src/images/guides/` as soon as their referencing guide is updated (`npm run build` fails on unreferenced images in `src/images/`).
4. **Sync directory keywords:** Update `PROVIDER_KEYWORDS` in [src/_lib/public/ui/provider-filter.js](src/_lib/public/ui/provider-filter.js) if domains, ISP aliases, or card targets changed.
5. **Independent editorial & URL review:** Have a separate reviewer check every updated guide line-by-line against [docs/guide-template.md](docs/guide-template.md) and [AGENTS.md](AGENTS.md), plus live HTTP `GET` checks on every external URL.

---

## 6. Creating a New Guide or Directory Alias

First decide whether the provider needs a **new standalone guide** or **Pattern A directory alias**:

- If the provider uses standard Gmail, Yahoo, Microsoft 365, Zimbra, or Zoho without meaningful ISP-specific UI differences, prefer **Pattern A**: add a card in [src/pages/home.md](src/pages/home.md) linking to the canonical guide, update `PROVIDER_KEYWORDS` in [src/_lib/public/ui/provider-filter.js](src/_lib/public/ui/provider-filter.js), and update the canonical guide's `callout` / intro to mention the new ISP.
- If the provider has its own webmail UI, custom spam portal (like Sonic Member Tools or Namecheap Jellyfish), or dedicated SEO need, create a **new standalone guide**:
  1. **Choose a clean slug:** `src/pages/<slug>.md` with `permalink: /<slug>/`.
  2. **Add an official provider logo:** Fetch an official, recognizable logo (such as the provider's official PNG `icon` / `apple-touch-icon` from their webmail or homepage, or an official brand mark) and save it in `src/images/providers/<slug>.<ext>`, then visually inspect it. **Never use AI-generated or artificial logos.** Eleventy optimizes the image automatically when referenced by [src/pages/home.md](src/pages/home.md).
  3. **Author `src/pages/<slug>.md`:** Use the YAML Frontmatter TOC Template in [Section 7](#7-authoring-standards--yaml-frontmatter-toc-template) with verified 2026 UI steps, `<strong data-sender-placeholder>`, and `## For more help 🤔`.
  4. **Add the homepage card:** Insert the new entry alphabetically in the `image-cards` block of [src/pages/home.md](src/pages/home.md) (no `image_aspect_ratio`).
  5. **Add search keywords:** Add `"<slug>"` → `"domain.com alias..."` to `PROVIDER_KEYWORDS` in [src/_lib/public/ui/provider-filter.js](src/_lib/public/ui/provider-filter.js) (keys must match `href` slugs in `home.md`).
  6. **Redirects (if replacing an older URL):** Add a `301` rule in [src/assets/root/\_redirects](src/assets/root/_redirects). Never use `redirect_from` frontmatter.

---

## 7. Authoring Standards & YAML Frontmatter TOC Template

Every guide page in `src/pages/<slug>.md` **must use YAML frontmatter only** (placing any Markdown below the closing `---` intentionally fails the Chobble build) and include the Table of Contents `figure_html` inside the `split-html` block:

```yaml
---
name: How to whitelist in Example Mail (updated for 2026)
meta_title: How to whitelist in Example Mail (updated for 2026)
meta_description: Learn how to whitelist a sender in Example Mail using Safe Senders, Contacts, and Not Spam so important emails always reach your inbox.
permalink: /example-mail/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Example Mail (updated for 2026)

      Example Mail (`@example.com`) automatically screens incoming messages for spam, which can occasionally move wanted emails to your **Spam** folder. Adding a sender to your **Safe Senders** list (also called a whitelist or allowlist) helps keep their messages in your inbox.

      Follow the steps below **on a computer** or **in the Example Mail mobile app** so messages from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox. Adding the sender to **Safe Senders** is the strongest option.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: callout # Optional: include only for Pattern A non-obvious ISP/white-label orientation
    variant: info
    icon: hugeicons:information-circle
    compact: true
    name: Selected a different email provider?
    content: Example ISP Mail is powered by Example Mail. Sign in at [Example Mail](https://mail.example.com/) (or through your usual ISP webmail page) with your full email address and follow the steps below.
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Safe Senders list ⭐

      Addresses and domains on your **Safe Senders** list bypass Example Mail's automatic spam filter so future messages arrive in your inbox.

      ### On a computer 💻

      1. Open [Example Mail](https://mail.example.com/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner
      3. Select **Mail** → **Safe Senders**
      4. Enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com` for an entire domain) and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in **Spam**, marking it as **Not spam** moves it back to your inbox and teaches the filter to trust future messages.

      ### On a computer 💻

      1. Open [Example Mail](https://mail.example.com/) on your computer
      2. Click **Spam** in the left folder list
      3. Select the email you want to keep and click **Not spam** in the top toolbar

      ### In the Example Mail mobile app 📱

      1. Open the **Example Mail** app on your phone or tablet
      2. Tap the **Menu** three-line icon and tap **Spam**
      3. Open the email and tap **Not spam**
  - type: markdown
    compact: true
    content: |
      ## Similar guides 📚

      Using a related Example Mail service? Check these guides as well:

      - [How to whitelist in Example Mail Mobile](/example-mail-mobile/)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [Example Mail Support](https://support.example.com/) for help with spam filtering and missing messages.

      **Sending emails:** If you send emails to Example Mail users and need delivery guidance, visit [Example Mail Postmaster](https://postmaster.example.com/).
  - type: snippet
    reference: guide-feedback
---
```

### Standardized Emoji Reference

| Heading Level | Meaning | Trailing Icon |
| --- | --- | --- |
| `##` | Safe Senders / Allowlist / Trusted Senders | `⭐` |
| `##` | Inbox Filters / Mail Rules | `⚙️` |
| `##` | Contacts / Address Book | `👤` |
| `##` | Check Blocked Senders / Rejected Lists | `⛔` |
| `##` | Rescue from Spam / Mark as Not Spam | `✅` |
| `##` | Last-resort filter change | `⚠️` |
| `##` | Related guides | `📚` |
| `##` | Official support & postmaster links (required) | `🤔` |
| `###` | Computer steps (always include even if computer-only) | `💻` |
| `###` | Mobile app / device steps | `📱` |
| `###` | Shared identical computer & mobile steps | `💻📱` |

---

## 8. Verification Gate & Known Windows Quirks

Run these checks before finishing any guide update or new guide:

1. **Asset & directory sanity:**
   - Confirm `src/images/guides/` is empty (`0` files) and `src/images/providers/` has no unreferenced logos.
   - Confirm every `PROVIDER_KEYWORDS` key in [src/_lib/public/ui/provider-filter.js](src/_lib/public/ui/provider-filter.js) matches a card `href` in [src/pages/home.md](src/pages/home.md).
2. **Scoped Biome & schema/template tests:**
   ```powershell
   node scripts/biome.js check --error-on-warnings src/_lib/public/ui/provider-filter.js
   node scripts/biome.js lint --error-on-warnings .
   node node_modules/vitest/vitest.mjs run test/unit/frontend/whitelist-guide.test.js test/unit/utils/block-schema.test.js test/unit/eleventy/blocks.test.js
   ```
   - *Windows note:* Do not treat pre-existing CRLF formatting warnings on untouched repo files (`biome check .`) or Windows `EPERM` symlink failures in `test/integration` as regressions from guide edits. If you run unused-image unit tests, check `test/` afterward and remove any leftover `test/temp-*` folders.
3. **Full site build & accessibility audit (separate commands on Windows):**
   - Run with `BypassSandbox: true` and **never** chain PowerShell commands with `&&`:
   ```powershell
   npm run build
   ```
   ```powershell
   npm run check:a11y
   ```
   - `npm run build` validates YAML block schemas, unused images, Pagefind indexing, and internal `#anchor` links. `npm run check:a11y` must pass with **0 WCAG 2.2 AA violations** across all built pages.
4. **Live external URL check:**
   - Run a Node `fetch` (`GET`, `redirect: "follow"`) check over all external `https://` URLs in touched guides to confirm zero `404`s or dead domains.

---

## 9. Deployment & Live Smoke Checks

1. **Deploy to Cloudflare Workers (`npm run cf:deploy`):**
   - When deploying approved changes to production, stage and commit the touched files, push to `origin/main`, and run `npm run cf:deploy` (on Windows, run `git commit`, `git push`, and `npm run cf:deploy` with `BypassSandbox: true` as standalone commands). Never alter DNS or custom domain routes without explicit approval.
   - `npm run cf:deploy` runs `npm run build` with `ENABLE_EXTERNAL_SCRIPTS=1` and deploys via `npx wrangler deploy`.
2. **Verify live routes:**
   - Probe every updated or created `/slug/` URL on `https://whitelist.guide` (or staging `https://whitelist-guide.jmarty18.workers.dev`) with a cache-busting query parameter (`?cb=<timestamp>`) so you verify the newly uploaded Worker assets rather than a cached edge response.
   - Confirm HTTP `200`, the expected `(updated for <YEAR>)` `<title>`, working `?sender=test@example.com` placeholder rendering, and homepage search filtering.
