---
name: How to whitelist in PenTeleData Webmail (updated for 2026)
meta_title: How to whitelist in PenTeleData Webmail (updated for 2026)
meta_description: Learn how to whitelist a sender in PenTeleData (PTD) Webmail using Allowed Senders, Blocked Senders, and Not Spam so emails reach your inbox.
permalink: /ptd/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in PenTeleData Webmail (updated for 2026)

      **PenTeleData (PTD) Webmail** (`@ptd.net` at `promail.ptd.net`) runs on **Zimbra** webmail and uses automatic spam filtering that can occasionally place wanted emails in your **Spam** or **Junk** folder by mistake.

      Follow the steps below **on a computer** to add <strong data-sender-placeholder>the sender's email address</strong> to your **Allowed Senders** list (also called a whitelist or allowlist), check **Blocked Senders**, or mark messages as **Not Spam** / **Not Junk**.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Allowed Senders list ⭐

      Adding an email address or domain to your **Allowed Senders** list is the strongest way to ensure PenTeleData Webmail delivers future messages to your inbox. PenTeleData notes that allowlist changes can take up to 1 hour to take effect across its mail servers.

      ### On a computer 💻

      **In the Modern Zimbra view (default on PenTeleData Webmail):**

      1. Open [PenTeleData Webmail](https://promail.ptd.net/) on your computer and sign in
      2. Click the **Gear Icon** (**Settings**) in the top-right corner and select **Settings**
      3. Click **Blocked and Allowed Senders**
      4. Under **Allowed Sender**, enter <strong data-sender-placeholder>the sender's email address</strong> (or a domain such as `example.com`)
      5. Click **Allow**, then click **Save**

      **In the Classic Zimbra view:**

      1. Open [PenTeleData Webmail](https://promail.ptd.net/) on your computer and sign in
      2. Click the **Preferences** tab at the top, then click **Mail** in the left menu
      3. Scroll down to **Spam Mail Options**
      4. Under **Allow messages from**, enter <strong data-sender-placeholder>the sender's email address</strong> (or `example.com`) and click **Add**
      5. Click **Save**
  - type: markdown
    compact: true
    content: |
      ## Check your Blocked Senders list ⛔

      If emails from a trusted sender still go to Spam or do not arrive, check that their address or domain was not added to your **Blocked Senders** list by mistake.

      ### On a computer 💻

      1. Open [PenTeleData Webmail](https://promail.ptd.net/) on your computer and sign in
      2. Click the **Gear Icon** (**Settings**) in the top-right corner, select **Settings**, and click **Blocked and Allowed Senders** *(in Classic view, go to **Preferences** → **Mail** → **Spam Mail Options** → **Block messages from**)*
      3. Look for <strong data-sender-placeholder>the sender's email address</strong> or their domain in the blocked list
      4. If you see it listed, remove it and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** (or **Junk**) folder, marking it as **Not Spam** / **Not Junk** moves it back to your inbox and teaches PenTeleData's filter to trust future messages from that sender. Messages in the Spam folder are automatically deleted after 30 days, so check it regularly.

      ### On a computer 💻

      1. Open [PenTeleData Webmail](https://promail.ptd.net/) on your computer
      2. Click the **Spam** (or **Junk**) folder in the left folder list
      3. Select the email you want to keep
      4. Click **Not Spam** (or **Not Junk**) in the toolbar—or move the email back to your **Inbox**
  - type: markdown
    compact: true
    content: |
      ## Similar guides 📚

      PenTeleData Webmail uses the Zimbra webmail platform. You can also check our general Zimbra guide:

      - [How to whitelist in Zimbra Webmail](/zimbra/)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [PenTeleData Support](https://www.ptd.net/support) or check [PenTeleData Email Announcements](https://www.ptd.net/news/email-announcements) for mailbox and spam-filter help.

      **Sending emails:** PenTeleData does not publish a separate public postmaster portal. Senders troubleshooting delivery to `@ptd.net` addresses should verify their sending configuration and contact [PenTeleData Support](https://www.ptd.net/support).
  - type: snippet
    reference: guide-feedback
---
