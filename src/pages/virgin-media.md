---
name: How to whitelist in Virgin Media Mail (updated for 2026)
meta_title: How to whitelist in Virgin Media Mail (updated for 2026)
meta_description: Learn how to whitelist a sender in Virgin Media Mail, Blueyonder, and NTLWorld using Contacts, Not Spam, Filter Rules, and Blocklist checks.
permalink: /virgin-media/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Virgin Media Mail (updated for 2026)

      **Virgin Media Mail** (including `@virginmedia.com`, `@blueyonder.co.uk`, `@ntlworld.com`, and `@virgin.net` email addresses) automatically checks incoming messages for spam and can occasionally send wanted emails to your **Spam** folder by mistake. Virgin Media Webmail does not have a standalone Safe Senders box, so adding a sender to **Contacts**, marking misfiled messages as **Not Spam**, and setting up **Filter Rules** work together as your allowlist (often called a whitelist).

      Virgin Media retired its standalone Virgin Media Mail mobile app, so follow the webmail steps below **on a computer** (or in your phone or tablet's web browser) so emails from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      Because Virgin Media Mail does not offer a separate Safe Senders box, saving a trusted sender in your webmail **Contacts** is the best first step to mark them as someone you know alongside your filter rules.

      ### On a computer 💻

      1. Open [Virgin Media Mail](https://mail.virginmedia.com/) on your computer and sign in *(or sign in through [My Virgin Media](https://www.virginmedia.com/) and open **Webmail**)*
      2. Click **Contacts** (or **Address Book**) in the top navigation bar
      3. Click **New** → **Add contact** (or **Add new contact**)
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      5. Click **Save**

      *Quick shortcut:* Open an email from the sender in webmail, click the sender's email address at the top of the message, and select **Add to contacts**.
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** folder, marking it as **Not Spam** moves it back to your **Inbox** and teaches Virgin Media's spam filter to trust future messages from that sender.

      ### On a computer 💻

      1. Open [Virgin Media Mail](https://mail.virginmedia.com/) on your computer and sign in
      2. Click **Spam** in the left folder list
      3. Select or open the email you want to keep
      4. Click **Not Spam** (or **Not junk**) in the top toolbar to move the message back to your **Inbox**

      ### On a phone or tablet 📱

      Virgin Media does not offer a dedicated mobile email app, so mark messages as **Not Spam** in a mobile browser whenever possible so Virgin Media's server filter learns.

      1. Open [Virgin Media Mail](https://mail.virginmedia.com/) in your phone or tablet's browser and sign in *(or open your Virgin Media mailbox in your device's mail app)*
      2. Open the **Spam** folder
      3. Open the message you want to keep and tap **Not Spam** (or move it back to **Inbox**)
  - type: markdown
    compact: true
    content: |
      ## Create or review Filter Rules ⚙️

      Webmail **Filter Rules** automatically route messages from a specific sender or an entire domain (such as `@example.com`) into your **Inbox**, and reviewing existing rules ensures no rule is accidentally moving or deleting their messages. **Important:** Virgin Media's server-level spam screening runs before webmail filter rules, so pair **Filter Rules** with **Contacts** and **Not Spam** above if messages still go to Spam.

      ### On a computer 💻

      Filter Rules can only be created or edited in webmail on a computer.

      1. Open [Virgin Media Mail](https://mail.virginmedia.com/) on your computer and sign in
      2. Click the **Settings** cogwheel icon in the top-right corner and select **Settings** (or **All settings**)
      3. Expand **Email** (or **Mail**) in the left menu and click **Filter Rules**
      4. Review your existing rules and disable any rule that could block or move emails from <strong data-sender-placeholder>the sender's email address</strong>
      5. Click **Add new rule** and enter a name for the rule
      6. Click **Add Condition**, choose **Sender / From** → **Contains**, and enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`)
      7. Click **Add Action**, select **Keep** (or **Move to folder** → **Inbox**), and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Check your Blocklist ⛔

      If emails from a trusted sender never arrive in your inbox or keep going straight to **Spam**, check your **Blocklist** to make sure their address or domain was not blocked by mistake.

      ### On a computer 💻

      1. Open [Virgin Media Mail](https://mail.virginmedia.com/) on your computer and sign in
      2. Click the **Settings** cogwheel icon in the top-right corner and select **Settings**
      3. Expand **Email** (or **E-mail**) in the left menu and click **Blocklist**
      4. Look for <strong data-sender-placeholder>the sender's email address</strong> or their domain in the list
      5. If you see it listed, select the entry and click **Remove Selected**
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit Virgin Media's guide on how to [manage your email account](https://www.virginmedia.com/help/broadband/manage-email-account) or browse [Virgin Media Help & Support](https://www.virginmedia.com/help).

      **Sending emails:** Virgin Media does not operate a separate public postmaster portal. Senders troubleshooting delivery to `@virginmedia.com`, `@blueyonder.co.uk`, `@ntlworld.com`, or `@virgin.net` mailboxes should verify their sending setup and check [Virgin Media Help & Support](https://www.virginmedia.com/help) or the [Virgin Media Community](https://community.virginmedia.com/).
  - type: snippet
    reference: guide-feedback
---
