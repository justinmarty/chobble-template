# Whitelist.Guide — Canonical Guide Template

This document is the canonical template and editorial standard for every email provider guide in `src/pages/<slug>.md`. Follow it alongside [AGENTS.md](../AGENTS.md).

## 1. Purpose & Editorial Principles

- **Why Whitelist.Guide Exists:** Email marketers, newsletter authors, and SaaS teams send recipients to `https://whitelist.guide/` (often with `?sender=sender@domain.com`) so users get a single, reliable, up-to-date set of instructions instead of every sender maintaining its own brittle help docs.
- **Reader Persona:** Assume **very low technical familiarity**. Keep sentences short, plain, reassuring, and concrete. Avoid email-deliverability jargon (never write *"ham"*, *"SMTP"*, *"SPF/DKIM"*, or *"RBL"* in end-user steps).
- **Editorial Assessment & Strongest-First Ordering:** Provider help docs often bury or omit the most effective method. Assess each method's real effect on spam filtering and **rank methods from strongest / most definitive signal at the top to weaker training signals or last-resort settings at the bottom**. Explain *what* each method does and *how reliable* it is in 1–2 plain sentences under its `##` heading.
- **Documentation-Verified Accuracy:** Verify current UI labels, login URLs, filter precedence, and official help links against the provider's official documentation and underlying webmail software docs (such as Zimbra, Open-Xchange App Suite, or Roundcube) before publishing.

## 2. Frontmatter, SEO & AEO Specification

Every guide page uses **YAML frontmatter only** (no Markdown below the closing `---` delimiter).

- **`name`, `meta_title`, and `# H1`:** Use the exact format:
  `How to whitelist in [Provider Name] (updated for 2026)`
  Use one-word `whitelist` and sentence case (keeping proper brand names capitalized). *(Non-English exception: keep localized phrasing with the updated year, such as `Jak nastavit důvěryhodné adresy pro Seznam Email (aktualizováno pro 2026)`.)*
- **`meta_description`:** Write a complete, natural **130–160 character** summary (never ending in `...`) that names the provider, its primary safelisting actions, and key search terms (`whitelist`, `allowlist`, `safe sender`, `spam` or `junk`).
- **`permalink`:** Keep the canonical slug (for example `/example-mail/`). Never rename an existing guide permalink without adding a 301 redirect.
- **Introduction (in `split-html`):** Write **2 short paragraphs** below the `# H1`:
  1. Explain in plain English why wanted emails sometimes land in Spam/Junk and name any brand aliases or domains covered (while naturally weaving in `whitelist`, `allowlist`, or `safe sender` for search/AEO clarity).
  2. Reassure the reader that the steps below work **on a computer** and/or **in the mobile app** (whichever the provider supports), and briefly preview the strongest option.

## 3. Header Hierarchy & Standardized Emoji Palette

All `##` and `###` headings use **plain action titles** (no `Method 1:` numbering and no `**bold**` formatting inside heading markers) and end with a single standardized trailing emoji. Chobble's Table of Contents slugifier automatically strips trailing emojis from `#anchor` links, so anchor URLs stay clean.

| Level | Meaning | Trailing Icon | Example Heading |
| --- | --- | --- | --- |
| `##` | Safe Senders / Allowlist / Trusted Senders / VIP list | `⭐` | `## Add the sender to your Safe Senders list ⭐` |
| `##` | Inbox Filters / Mail Rules | `⚙️` | `## Create a filter to keep emails out of Spam ⚙️` |
| `##` | Contacts / Address Book | `👤` | `## Add the sender to Google Contacts 👤` |
| `##` | Check Blocked Senders / Rejected Lists / accidental blocks | `⛔` | `## Check your Blocked Senders list ⛔` |
| `##` | Rescue from Spam / Mark as Not Spam or Not Junk | `✅` | `## Mark an email as Not Spam ✅` |
| `##` | Lower or disable spam filtering (last resort only) | `⚠️` | `## Deliver suspected spam to your inbox (last resort) ⚠️` |
| `##` | Related guides for the same provider family or language | `📚` | `## Similar guides 📚` |
| `##` | Official user and sender support links (required) | `🤔` | `## For more help 🤔` |
| `###` | Computer / desktop instructions | `💻` | `### On a computer 💻` |
| `###` | Mobile app or mobile device instructions | `📱` | `### In the Example Mail mobile app 📱` |
| `###` | Shared computer & mobile steps (near-identical UI) | `💻📱` | `### On a computer or mobile device 💻📱` |

### Ordering & Platform Rules

- **Filter-Precedence Honesty:** Only place `⚙️` Filters ahead of `👤` Contacts or `✅` Not Spam when the provider's filters actually override spam filtering (for example, Gmail's **Never send it to Spam** filter). Where filters run *after* the spam filter (for example, Yahoo Mail and AOL Mail), place Filters lower and state that limitation clearly.
- **Always Include `### On a computer 💻`:** Even when a method is computer-only (or the provider has no mobile app), always include a `### On a computer 💻` sub-heading so readers scanning the **On this page** Table of Contents immediately see where the steps work. If the provider offers a mobile app that lacks that setting, add one short note right under `### On a computer 💻` explaining that the setting is only available on a computer.
- **When to Split vs. Combine `###` Sub-Sections:** Split into `### On a computer 💻` and `### In the <Provider> mobile app 📱` (or `### On an iPhone or iPad 📱` / `### On an Android phone or tablet 📱`) whenever the screens or taps differ. Combine into `### On a computer or mobile device 💻📱` only when the UI flow is essentially identical, calling out minor button differences inline.
- **Appendices:**
  - Include `## Similar guides 📚` only when multiple guides cover the same provider family, white-label host, or language pair (such as `/outlook/`, `/outlook-ios/`, `/outlook2007/`, or `/seznam/` and `/seznam-en/`).
  - End every guide with `## For more help 🤔` containing `**Receiving emails:**` (official user help link) and `**Sending emails:**` (official postmaster or bulk-sender documentation link when the provider publishes one).

## 4. Device Terminology, Visual Cues & No-Screenshots Policy

- **Standard Device Phrasing:** Always write **"On a computer"** (never *"In a web browser"* or *"Desktop webmail client"*) and **"In the &lt;Provider&gt; mobile app"** (or **"On an iPhone or iPad"** / **"On an Android phone or tablet"**).
- **Exact Visual Cues:** Name exact button/menu labels in **bold**, describe icon shapes, and state screen locations (for example, *"Click the **Settings** gear icon in the top-right corner"*).
- **One Action per Numbered Step:** Keep numbered lists crisp and scannable—one action per step.
- **No Guide Screenshots:** Guides are text-only and rely on bold UI labels, icon shapes, and screen locations rather than screenshots, so UI text updates never leave stale images behind. Keep provider logos in `src/images/providers/`, and delete any unused files from `src/images/guides/` immediately so `npm run build` passes its unused-asset gate.

## 5. Dynamic `?sender=` Placeholders

When visitors arrive with `?sender=name@example.com`, [sender-param.js](../src/_lib/public/ui/sender-param.js) replaces every placeholder element with an interactive, click-to-copy badge while keeping the top `sender-banner.html` read-only.

- **Required Markup:** Wrap every individual sender-email placeholder inside guide instructions with:
  `<strong data-sender-placeholder>the sender's email address</strong>` (or `<strong data-sender-placeholder>email address</strong>`).
- **Domain Wildcard Examples:** When an instruction demonstrates an entire-domain syntax such as `@example.com` or `*@example.com`, keep that syntax as inline code (`` `@example.com` ``) or plain example text rather than wrapping it with `data-sender-placeholder`, because `?sender=` usually contains a full email address.
- **No Legacy Shortcodes:** Never leave WordPress `[urlparam ...]` shortcodes in any guide.

## 6. White-Labeled Software, Offloaded ISPs & Migrated Providers

Many internet service providers (ISPs) and smaller brands do not run their own email interface. Instead, they either **white-label** a shared webmail product (like Zimbra, Open-Xchange App Suite, or Zoho) or **offload** email completely to a major host (like Yahoo Mail or Gmail). End users rarely know the underlying software name—they search for their ISP name or email domain.

Use **Pattern A** for directory-level ISP aliases and future ISP additions, and **Pattern B** for existing standalone ISP pages in `src/pages/`:

### Pattern A: Directory Alias Card → Canonical Platform Guide

Use this pattern for existing directory aliases (such as Frontier → `/yahoo/`, Telus → `/gmail/`, Hotmail and MSN → `/outlook/`, Spectrum → `/charter/`, and generic white-label ISP referrals → `/zoho/` or `/zimbra/`) and when adding new ISPs that run standard host or white-label software:

1. **Homepage Card & Search Keywords:** List the familiar ISP name in [home.md](../src/pages/home.md) linking directly to the canonical underlying platform guide, and add all associated `@isp-domain` aliases to `PROVIDER_KEYWORDS` in [provider-filter.js](../src/_lib/public/ui/provider-filter.js).
2. **Orientation Notice on the Canonical Guide:** Reassure non-technical readers right away so they know they are in the right place:
   - **Obvious or closely related brands** (for example, Hotmail/Live/MSN on `/outlook/`, or Spectrum on `/charter/`): Name those brands and `@domains` in the first sentence of the introduction.
   - **Non-obvious host or white-label jump** (for example, Telus → `/gmail/`, Frontier → `/yahoo/`, or white-label ISPs → `/zoho/` and `/zimbra/`): Add a `callout` block (`type: callout`, `variant: info`, `icon: hugeicons:information-circle`, `compact: true`, `name: "Selected a different email provider?"`) immediately after `split-html` explaining that their ISP uses this email platform and that the steps below apply directly to their inbox.
3. **Sign-In Step Phrasing:**
   - **Offloaded to a major host (such as Gmail or Yahoo):** Tell readers to sign in at the host (`mail.google.com`, `mail.yahoo.com`) or through their usual ISP webmail login page (which redirects there) using their full `@isp.net` address.
   - **White-labeled software (such as Zimbra or Zoho white-label):** In Step 1, write *"Sign in at your email provider's webmail login page on your computer"* instead of hardcoding one vendor's login URL.

### Pattern B: Standalone ISP SEO Guides (Existing `/slug/` Pages)

Keep all 39 existing guide URLs in `src/pages/` live for search traffic. When an existing standalone ISP guide has migrated/offloaded its email (such as `/att/` and `/cox/` to Yahoo Mail, `/godaddy/` to Microsoft 365, `/iinet/` to The Messaging Company, or `/xfinity/` during its Yahoo Mail transition) or runs a shared webmail engine (`/ptd/` and `/windstream/` on Zimbra; `/phone-co-op/`, `/private-email/`, `/talktalk/`, and `/virgin-media/` on Open-Xchange App Suite):

- Explain the underlying platform or transition clearly in the introduction so readers are not surprised.
- Provide complete, tailored step-by-step instructions directly on that `/slug/` page.
- Link any canonical sibling guide (such as `/yahoo/`, `/outlook/`, or `/zimbra/`) under `## Similar guides 📚`.

### Directory, Keywords & Redirects

- **Homepage Directory & Search Filter:** Keep `PROVIDER_KEYWORDS` in [provider-filter.js](../src/_lib/public/ui/provider-filter.js) and the provider cards in [home.md](../src/pages/home.md) in sync with any migrated domains or brand aliases.
- **Redirects:** Add legacy URL redirects in [\_redirects](../src/assets/root/_redirects) (`301`). Never use `redirect_from` frontmatter.

## 7. Canonical Chobble YAML Page Template

Use one `compact: true` `markdown` block per `## H2` section so the `"Old Mac"` theme renders clean alternating sections. When a canonical platform guide serves directory-aliased ISPs or white-label providers (Pattern A), place an optional `callout` block (`variant: info`, `icon: hugeicons:information-circle`, `compact: true`, `name: "Selected a different email provider?"`) immediately after the `split-html` block. See [gmail.md](../src/pages/gmail.md) for a live reference page.

```yaml
---
name: How to whitelist in Example Mail (updated for 2026)
meta_title: How to whitelist in Example Mail (updated for 2026)
meta_description: Learn how to whitelist a sender in Example Mail using Safe Senders, inbox filters, contacts, and Not Spam so important emails reach your inbox.
permalink: /example-mail/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Example Mail (updated for 2026)

      Example Mail automatically filters unwanted messages, which can occasionally send important emails to your Spam folder by mistake. Adding a trusted sender to your **Safe Senders** list (also called a whitelist or allowlist) is the strongest way to keep their messages in your inbox.

      Follow the step-by-step instructions below **on a computer** or **in the mobile app** to make sure messages from <strong data-sender-placeholder>the sender's email address</strong> arrive safely.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Safe Senders list ⭐

      Addresses on your Safe Senders list bypass Example Mail's automatic spam filter so future messages go straight to your inbox.

      ### On a computer 💻

      Example Mail only lets you edit Safe Senders on a computer (not in the mobile app).

      1. Open [Example Mail](https://mail.example.com/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner
      3. Select **Mail**, then **Safe senders**
      4. Enter <strong data-sender-placeholder>the sender's email address</strong> and click **Add**
      5. Click **Save**
  - type: markdown
    compact: true
    content: |
      ## Create a filter to keep emails out of Spam ⚙️

      Inbox filters automatically route matching emails to your inbox. Use a filter when you want to allow an entire sending domain (such as `@example.com`) instead of a single address.

      ### On a computer 💻

      1. Open [Example Mail](https://mail.example.com/) on your computer
      2. Click the **Settings** gear icon in the top-right corner and select **Filters**
      3. Click **Add new filter**
      4. Enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`) in the **From** field
      5. Choose **Never send to Spam** (or **Move to Inbox**) and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      Saving a sender to your address book gives Example Mail an extra trust signal that helps keep future messages out of Spam.

      ### On a computer 💻

      1. Open [Example Mail](https://mail.example.com/) on your computer
      2. Click the **Contacts** person icon in the left sidebar
      3. Click **New contact**
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      5. Click **Save**

      ### In the Example Mail mobile app 📱

      1. Open the **Example Mail** app on your phone or tablet
      2. Open an email from the sender and tap their name at the top
      3. Tap **Add to contacts** and tap **Save**
  - type: markdown
    compact: true
    content: |
      ## Check your Blocked Senders list ⛔

      If emails from a trusted sender are missing completely, check that their address was not blocked by mistake.

      ### On a computer 💻

      1. Open [Example Mail](https://mail.example.com/) on your computer
      2. Click the **Settings** gear icon in the top-right corner
      3. Select **Mail**, then **Blocked senders**
      4. If you see <strong data-sender-placeholder>the sender's email address</strong>, click the **Remove** trash can icon next to it and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a message you wanted has already landed in Spam, moving it back to your inbox rescues that email and trains Example Mail's filter for future messages.

      ### On a computer 💻

      1. Open [Example Mail](https://mail.example.com/) on your computer
      2. Click **Spam** in the left folder list
      3. Select the message you were looking for
      4. Click **Not spam** in the toolbar at the top

      ### In the Example Mail mobile app 📱

      1. Open the **Example Mail** app on your phone or tablet
      2. Tap the **Menu** three-line icon at the top left and tap **Spam**
      3. Open the message you want to keep
      4. Tap the **More options** three-dot icon and tap **Not spam**
  - type: markdown
    compact: true
    content: |
      ## Similar guides 📚

      Using a related Example Mail service? Check these guides as well:

      - [How to whitelist in Example Mail Classic](/example-mail-classic/)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** If you need more help receiving messages in Example Mail, visit [Example Mail Support](https://support.example.com/).

      **Sending emails:** If you send emails to Example Mail users and need delivery guidance, visit [Example Mail Postmaster](https://postmaster.example.com/).
  - type: snippet
    reference: guide-feedback
---
```

## 8. Authoring & Verification Checklist

Before finishing a guide or batch:

1. Confirm all UI paths, login URLs, and support/postmaster links against current official documentation.
2. Check that every `##` and `###` heading uses plain wording and the matching standardized trailing emoji (`⭐`, `⚙️`, `👤`, `⛔`, `✅`, `⚠️`, `📚`, `🤔`, `💻`, `📱`).
3. Verify `<strong data-sender-placeholder>...</strong>` wraps every individual sender email placeholder (and zero `[urlparam]` shortcodes remain).
4. Delete any removed screenshot files from `src/images/guides/` immediately.
5. Update `PROVIDER_KEYWORDS` in [provider-filter.js](../src/_lib/public/ui/provider-filter.js) if domains or aliases changed.
6. Run `npm run build` and `npm run check:a11y` (on Windows, run each separately with `BypassSandbox: true`).
