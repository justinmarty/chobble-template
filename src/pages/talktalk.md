---
name: How to whitelist in TalkTalk Mail (updated for 2026)
meta_title: How to whitelist in TalkTalk Mail (updated for 2026)
meta_description: Learn how to whitelist a sender in TalkTalk Mail using Contacts, Filter Rules, your Blacklist check, and Not Spam so important emails reach your inbox.
permalink: /talktalk/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in TalkTalk Mail (updated for 2026)

      **TalkTalk Mail** (including `@talktalk.net`, `@tiscali.co.uk`, and `@lineone.net` accounts on Open-Xchange App Suite) uses automatic spam filtering that can occasionally send wanted messages to your **Spam** folder by mistake. Unlike some providers, TalkTalk Mail's webmail interface does **not** include a standalone Safe Senders or allowlist box.

      Instead, follow the steps below **on a computer** to add <strong data-sender-placeholder>the sender's email address</strong> to your **Contacts**, create or review **Filter Rules**, check your **Blacklist**, and mark trapped messages as **Not spam**.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      Because TalkTalk Mail does not have a standalone Safe Senders list, saving a sender in your **Contacts** (Address Book) is the easiest way to record them as a trusted contact alongside your filter rules.

      ### On a computer 💻

      1. Open [TalkTalk Mail](https://apps.talktalk.co.uk/appsuite/) on your computer and sign in
      2. Click **Contacts** (or **Address Book**) in the top navigation bar
      3. Click **New** → **Add contact** (or **Add new contact**)
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      5. Click **Save**
  - type: markdown
    compact: true
    content: |
      ## Create or review Filter Rules ⚙️

      Webmail **Filter Rules** automatically route messages from a specific sender or domain (such as `@example.com`) to your **Inbox**—and reviewing existing rules ensures you did not accidentally create a rule that blocks or moves them. **Important:** TalkTalk's server-side spam checks run before webmail filter rules, so pair Filter Rules with **Contacts** and **Not spam** if messages still land in Spam.

      ### On a computer 💻

      1. Open [TalkTalk Mail](https://apps.talktalk.co.uk/appsuite/) on your computer and sign in
      2. Click the **Settings** gear icon (or main menu) in the top-right corner and select **All settings** (or **Settings**)
      3. Expand **Mail** in the left menu and click **Filter Rules**
      4. Review your existing rules and click **Disable** next to any rule that might block or move the sender's messages
      5. Click **Add new rule** (and give the rule a name if prompted)
      6. Under **Add condition**, select **From** → **Contains** and enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`)
      7. Under **Add action**, select **Move to folder** → **Inbox**
      8. Click **Save and apply rule now** (or **Save**)
  - type: markdown
    compact: true
    content: |
      ## Check your Blacklist (Blocked Senders) ⛔

      If emails from a trusted sender never reach your inbox or keep going straight to Spam, check that their address or domain was not added to your **Blacklist** (Blocked Senders) by mistake.

      ### On a computer 💻

      1. Open [TalkTalk Mail](https://apps.talktalk.co.uk/appsuite/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner and select **All settings** (or **Settings**)
      3. Expand **Mail** in the left menu and click **Blacklist** (or **Blocked Senders**)
      4. Look for <strong data-sender-placeholder>the sender's email address</strong> or their domain and remove it if listed, then save your changes
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** folder, marking it as **Not spam** moves it back to your inbox and teaches TalkTalk's spam filter to trust future messages from that sender. TalkTalk automatically deletes messages left in **Spam** after 30 days, so check it regularly.

      ### On a computer 💻

      1. Open [TalkTalk Mail](https://apps.talktalk.co.uk/appsuite/) on your computer and sign in
      2. Click **Spam** in the left folder list
      3. Select or open the email you want to keep
      4. Click **Not spam** in the top toolbar (or in the message action menu) to move it back to your **Inbox**
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit the [TalkTalk Help Centre](https://help-centre.talktalk.co.uk/) for help articles, account support, and live chat assistance.

      **Sending emails:** TalkTalk does not publish a separate public postmaster portal. Senders troubleshooting delivery to TalkTalk Mail users should verify their sending configuration and consult the [TalkTalk Help Centre](https://help-centre.talktalk.co.uk/).
  - type: snippet
    reference: guide-feedback
---
