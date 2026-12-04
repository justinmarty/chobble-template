---
name: How to whitelist in Namecheap Private Email (updated for 2026)
meta_title: How to whitelist in Namecheap Private Email (updated for 2026)
meta_description: Learn how to whitelist a sender in Namecheap Private Email using the Jellyfish Acceptlist, Trusted Senders, Filter Rules, Contacts, and Not Spam.
permalink: /private-email/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Namecheap Private Email (updated for 2026)

      **Namecheap Private Email** (`privateemail.com`) runs on **Open-Xchange App Suite** and is protected by Namecheap's **Jellyfish** anti-spam filter. Sometimes wanted messages can get caught by Jellyfish and placed in your **Spam** folder by mistake.

      Follow the steps below **on a computer** to add <strong data-sender-placeholder>the sender's email address</strong> to your **Jellyfish Acceptlist** (the strongest allowlist option), set up a webmail filter rule, add the sender to Contacts, or mark emails as **Not Spam**.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Jellyfish Acceptlist or Trusted Senders ⭐

      Adding a sender or domain to Namecheap's **Jellyfish Acceptlist** tells the server-side spam filter to deliver their messages before they reach your mailbox. Depending on your webmail layout, you may also see a **Trusted Senders** box inside Private Email Webmail.

      ### On a computer 💻

      Namecheap Private Email does not have a dedicated mobile app, so allowlist settings are managed in a browser on your computer.

      **In Namecheap Jellyfish Anti-Spam (strongest option):**

      1. Sign in to your [Namecheap account](https://www.namecheap.com/) on your computer
      2. Click **Private Email** in the left sidebar and click **Manage** next to your email subscription
      3. Under **Spam Filter**, click **Manage** to open the **Jellyfish** dashboard *(allow pop-ups if your browser blocks the new window)*
      4. Open the **Blocklist and Acceptlist** (or **Acceptlist**) tab and click **Create a new rule**
      5. Choose **Email** and enter <strong data-sender-placeholder>the sender's email address</strong> (or choose **Domain** and enter `example.com`), select **All your mailboxes** or **Selected mailbox only**, and click **Create Rule**

      **In Private Email Webmail (if Trusted Senders is shown):**

      1. Open [Namecheap Private Email](https://privateemail.com/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner *(on a mobile browser, tap your profile icon first, then **Settings**)*
      3. Click **Security**
      4. Under **Mail**, find **Always trust mails from the following senders** and enter <strong data-sender-placeholder>the sender's email address</strong> (or a domain such as `example.com`, separating multiple entries with a comma)
  - type: markdown
    compact: true
    content: |
      ## Create a filter rule to keep emails in your Inbox ⚙️

      Webmail **Filter Rules** automatically route matching messages from a sender or entire domain (such as `@example.com`) into your **Inbox**. Because Namecheap's Jellyfish spam filter runs before webmail rules, pair a filter with a **Jellyfish Acceptlist** rule if messages are still sent to Spam.

      ### On a computer 💻

      1. Open [Namecheap Private Email](https://privateemail.com/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner
      3. Open **Filters** and click **Manage filters** (or click **All settings** → **Mail** → **Filter Rules**)
      4. Click **Create a new filter** and give the filter a name
      5. Set the condition to **From** → **Contains** and enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`)
      6. Set the action to **Move to** → **Inbox** and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      Saving a sender to your **Address Book** (Contacts) keeps their details stored in Private Email Webmail alongside your Jellyfish Acceptlist and filter rules.

      ### On a computer 💻

      1. Open [Namecheap Private Email](https://privateemail.com/) on your computer and sign in
      2. Click **Address Book** (or **Contacts**) in the top navigation bar
      3. Click **New** → **Add contact**
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>, then click **Save**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** folder, marking it as **Not Spam** in webmail moves it back to your inbox and teaches Jellyfish to trust future messages from that sender. Namecheap recommends marking **Not Spam** in webmail rather than in a third-party mail app so the filter learns.

      ### On a computer 💻

      1. Open [Namecheap Private Email](https://privateemail.com/) on your computer and sign in
      2. Click **Spam** in the left folder list
      3. Select the email you want to keep
      4. Click **Not Spam** in the top toolbar
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit the [Namecheap Knowledgebase](https://www.namecheap.com/support/knowledgebase/) for Private Email and Jellyfish spam-filter guides, or view [Open-Xchange App Suite Documentation](https://documentation.open-xchange.com/) for webmail features.

      **Sending emails:** Namecheap does not publish a separate public postmaster portal. Senders troubleshooting delivery to Private Email mailboxes should check their sending configuration and consult the [Namecheap Knowledgebase](https://www.namecheap.com/support/knowledgebase/).
  - type: snippet
    reference: guide-feedback
---
