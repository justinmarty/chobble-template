---
name: How to whitelist in Hover Mail (updated for 2026)
meta_title: How to whitelist in Hover Mail (updated for 2026)
meta_description: Learn how to whitelist a sender in Hover Mail using Allowed senders, Contacts, Blocked senders, and Not spam so important emails reach your inbox.
permalink: /hover/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Hover Mail (updated for 2026)

      **Hover Mail** (`hover.com`, powered by Tucows and OpenSRS email hosting) uses automatic spam filtering that can occasionally send wanted messages to your **Spam** folder by mistake. Adding a trusted sender to your **Allowed senders** list (also called a whitelist or safe sender list) is the strongest way to keep their emails in your inbox.

      Follow the step-by-step instructions below **on a computer** so messages from <strong data-sender-placeholder>the sender's email address</strong> arrive safely.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Allowed senders list ⭐

      Addresses on your Hover Webmail **Allowed senders** list bypass the automatic spam filter and are delivered straight to your inbox.

      ### On a computer 💻

      1. Sign in to [Hover Webmail](https://mail.hover.com/) on your computer
      2. Click **Settings** in the vertical menu on the left side of the screen
      3. Select **Spam settings**
      4. In the **Allowed senders** box, enter <strong data-sender-placeholder>the sender's email address</strong> on its own line
      5. Click **Save**

      *Tip:* To allow an entire domain at once, add an asterisk before the `@` symbol on its own line (for example, `*@example.com`).
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      In Hover Webmail, addresses saved in your **Contacts** automatically count as allowed senders—unless that same address is listed in your **Blocked senders** list.

      ### On a computer 💻

      1. Sign in to [Hover Webmail](https://mail.hover.com/) on your computer
      2. Click **Contacts** in the vertical menu on the left side of the screen
      3. Click the button to create a new contact
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      5. Click **Save**
  - type: markdown
    compact: true
    content: |
      ## Check your Blocked senders list ⛔

      In Hover Webmail, your **Blocked senders** list overrides both **Allowed senders** and **Contacts**. If a trusted email still goes to Spam or disappears, make sure the sender is not blocked by mistake.

      ### On a computer 💻

      1. Sign in to [Hover Webmail](https://mail.hover.com/) on your computer
      2. Click **Settings** in the vertical menu on the left, then select **Spam settings**
      3. Check the **Blocked senders** box for <strong data-sender-placeholder>the sender's email address</strong> or their domain (such as `*@example.com`)
      4. If you see it listed, remove that line and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not spam ✅

      Hover Webmail automatically deletes messages in the **Spam** folder after **30 days**. If a wanted email already landed in Spam, marking it as **Not spam** moves it back to your inbox and helps improve filtering.

      ### On a computer 💻

      1. Sign in to [Hover Webmail](https://mail.hover.com/) on your computer
      2. Click the **Spam** folder in the left folder list
      3. Select the email you want to keep
      4. Click **Not spam** in the toolbar at the top to move it back to your inbox
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit the [Hover Help Center](https://support.hover.com/support/home).

      **Sending emails:** Because Hover hosts custom-domain mailboxes rather than operating a consumer bulk-mail network, senders troubleshooting delivery should verify their domain DNS records (SPF, DKIM, and DMARC) or contact [Hover Support](https://support.hover.com/support/home).
  - type: snippet
    reference: guide-feedback
---
