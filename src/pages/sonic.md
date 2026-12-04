---
name: How to whitelist in Sonic Webmail (updated for 2026)
meta_title: How to whitelist in Sonic Webmail (updated for 2026)
meta_description: Learn how to whitelist a sender in Sonic Webmail using Member Tools Welcomelist From, Welcomelist Subject, and Graymail rescue so emails reach your inbox.
permalink: /sonic/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Sonic Webmail (updated for 2026)

      **Sonic** filters incoming mail with SpamAssassin and manages allowlists (now called **Welcomelists**, formerly **Whitelists**) inside **Sonic Member Tools** (`members.sonic.net`), separate from your **Sonic Webmail** inbox (`webmail.sonic.net`). Adding a sender to your **Welcomelist** keeps SpamAssassin from trapping their emails as spam or Graymail.

      Follow the steps below **on a computer** so emails from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox. Adding the sender to **Welcomelist From** is the strongest option.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Welcomelist (Whitelist) ⭐

      Adding an email address or domain to **Welcomelist From** *(labeled **Whitelist From** on older Member Tools screens)* tells Sonic's SpamAssassin filter to deliver their messages to your inbox.

      ### On a computer 💻

      1. Open [Sonic Member Tools](https://members.sonic.net/) on your computer and sign in
      2. Click **Email** (or **E-mail**), then click **Spam Filtering**
      3. Open **Welcomelists/Blocklists** *(labeled **Whitelists/Blacklists** on older screens)*
      4. Next to **Welcomelist From** *(or **Whitelist From**)*, enter <strong data-sender-placeholder>the sender's email address</strong> (or `*@example.com` for an entire domain)
      5. Click **Add Welcomelist Entry** *(or **Add Whitelist Entry**)*
  - type: markdown
    compact: true
    content: |
      ## Allow emails by subject line ⚙️

      If automated emails arrive from different sender addresses with the same phrase in the subject line, you can allow those messages using **Welcomelist Subject** *(or **Whitelist Subject**)* in Member Tools.

      ### On a computer 💻

      1. Open [Sonic Member Tools](https://members.sonic.net/) on your computer and sign in
      2. Click **Email** (or **E-mail**), then click **Spam Filtering**
      3. Open **Welcomelists/Blocklists** *(labeled **Whitelists/Blacklists** on older screens)*
      4. Next to **Welcomelist Subject** *(or **Whitelist Subject**)*, enter the word or phrase from the subject line
      5. Click **Add Welcomelist Entry** *(or **Add Whitelist Entry**)*
  - type: markdown
    compact: true
    content: |
      ## Rescue emails from Graymail or Spam ✅

      Sonic holds borderline spam in **Graymail** (Trapped Spam) for **7 days** before deleting it automatically. Rescuing an email with **Welcomelist and deliver** in Member Tools—or moving it out of **Graymail**, **Spam**, or **Junk** in Roundcube Webmail—delivers it to your inbox.

      ### On a computer 💻

      **In Sonic Member Tools (Graymail):**

      1. Open [Sonic Member Tools](https://members.sonic.net/) on your computer and sign in
      2. Click **Email**, then click **Graymail**
      3. Find the email you want to keep and click **Welcomelist and deliver** (to deliver the message and allow future emails from that sender) or **Deliver**

      **In Sonic Webmail (Roundcube):**

      1. Open [Sonic Webmail](https://webmail.sonic.net/) on your computer and sign in
      2. Click the **Graymail** (or **Spam** / **Junk**) folder in the left folder list
      3. Select the email you want to keep and move it to your **Inbox**
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Read Sonic's [SpamAssassin & Spam Filtering Guide](https://help.sonic.com/hc/en-us/articles/236009908-SpamAssassin) or visit the [Sonic Help Center](https://help.sonic.com/).

      **Sending emails:** Sonic does not publish a separate public postmaster portal. Senders troubleshooting delivery to `@sonic.net` addresses should verify their sending configuration and consult the [Sonic Help Center](https://help.sonic.com/).
  - type: snippet
    reference: guide-feedback
---
