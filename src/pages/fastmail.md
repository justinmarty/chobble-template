---
name: How to whitelist in Fastmail (updated for 2026)
meta_title: How to whitelist in Fastmail (updated for 2026)
meta_description: Learn how to whitelist a sender in Fastmail using Contacts, Blocked senders, Not spam, and Mail rules so important emails always reach your inbox.
permalink: /fastmail/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Fastmail (updated for 2026)

      Fastmail (covering `@fastmail.com` and `@fastmail.fm` addresses, plus custom domains hosted on Fastmail) filters incoming messages before they reach your inbox. Adding a trusted sender to your **Contacts** acts as Fastmail's allowlist (often called a whitelist or safe sender list) so their messages are never flagged as spam.

      Follow the steps below **on a computer** or **in the Fastmail mobile app** so messages from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox. Saving the sender to **Contacts** is the strongest option.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Fastmail Contacts 👤

      Fastmail guarantees that emails from addresses in your **Contacts** bypass spam scoring and are never sent to **Spam**. You can also whitelist an entire domain (such as `*@example.com`) by adding it as an email address on a contact card.

      ### On a computer 💻

      1. Open [Fastmail](https://app.fastmail.com/) on your computer and sign in
      2. Click the **Mail** menu in the top-left corner and select **Contacts**
      3. Click **New contact**
      4. Enter a name (for example, the sender's name or *"Whitelist"*) and <strong data-sender-placeholder>the sender's email address</strong> (or `*@example.com` for an entire domain)
      5. Click **Save**

      ### In the Fastmail mobile app 📱

      1. Open the **Fastmail** app on your phone or tablet
      2. Open an email from the sender and tap **Show details** (or tap the sender's address)
      3. Tap **Add to contacts**
      4. Tap **Save**
  - type: markdown
    compact: true
    content: |
      ## Check your Blocked senders list ⛔

      Fastmail checks **Blocked senders** before Contacts, Spam Protection, and Rules. Any email from a blocked address or domain goes straight to **Trash**, and blocking an address automatically removes it from Contacts.

      ### On a computer 💻

      1. Open [Fastmail](https://app.fastmail.com/) on your computer
      2. Click the **Settings** gear icon (or open the top-left menu and click **Settings**)
      3. Click **Filters & Rules**
      4. Under **Blocked senders**, click **View and edit**
      5. Check for <strong data-sender-placeholder>the sender's email address</strong> or their domain and remove any entry you want to allow

      ### In the Fastmail mobile app 📱

      1. Open the **Fastmail** app on your phone or tablet
      2. Tap the **Menu** button in the top-left corner, then tap **Settings**
      3. Tap **Filters & Rules**
      4. Under **Blocked senders**, tap **View and edit**
      5. Look for <strong data-sender-placeholder>the sender's email address</strong> or their domain and remove any entry you want to allow
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not spam ✅

      If a wanted email already landed in your **Spam** folder, clicking **Not spam** rescues that message, moves it to your **Inbox**, and trains Fastmail's personal spam filter for future emails.

      ### On a computer 💻

      1. Open [Fastmail](https://app.fastmail.com/) on your computer
      2. Click **Spam** in the left folder list
      3. Select or open the email you want to keep
      4. Click **Not spam** in the toolbar at the top

      ### In the Fastmail mobile app 📱

      1. Open the **Fastmail** app on your phone or tablet
      2. Open the folder menu and tap **Spam**
      3. Open the email you want to keep
      4. Tap **Not spam** in the toolbar
  - type: markdown
    compact: true
    content: |
      ## Create a rule to organize trusted emails ⚙️

      Mail **Rules** let you automatically file, label, or pin messages from a sender or domain. **Important:** Fastmail checks Spam Protection before Rules run, so always add the sender to **Contacts** first if their emails are going to **Spam**.

      ### On a computer 💻

      1. Open [Fastmail](https://app.fastmail.com/) on your computer
      2. Open **Settings** and click **Filters & Rules**
      3. Click **Create rule**
      4. Set the **From** condition to <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`)
      5. Choose **Move to** and select **Inbox** (or choose **Pin** to keep it visible), then click **Save**
  - type: markdown
    compact: true
    content: |
      ## Adjust your Spam protection level (last resort) ⚠️

      If too many wanted emails are flagged as spam, check that your account is on **Standard** rather than **Aggressive** spam protection. On **Aggressive**, Fastmail permanently deletes messages with very high spam scores instead of putting them in **Spam**.

      ### On a computer 💻

      1. Open [Fastmail](https://app.fastmail.com/) on your computer
      2. Open **Settings** and click **Filters & Rules**
      3. Find **Spam protection** and click **Advanced settings**
      4. Select **Standard** (or adjust your **Custom** threshold) and click **Save**
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit the [Fastmail Help Center](https://www.fastmail.help/hc/en-us) or read Fastmail's guide on [how to stop spam and manage filters](https://www.fastmail.com/how-to/stop-spam/).

      **Sending emails:** If you send emails to Fastmail recipients and need delivery guidance, visit [Fastmail Support](https://www.fastmail.com/support/) or search bounce and sender troubleshooting in the [Fastmail Help Center](https://www.fastmail.help/hc/en-us).
  - type: snippet
    reference: guide-feedback
---
