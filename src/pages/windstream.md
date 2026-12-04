---
name: How to whitelist in Kinetic by Windstream Webmail (updated for 2026)
meta_title: How to whitelist in Kinetic by Windstream Webmail (updated for 2026)
meta_description: Learn how to whitelist a sender in Kinetic by Windstream Webmail using Allowed Senders, Filters, and Not Spam so emails reach your inbox.
permalink: /windstream/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Kinetic by Windstream Webmail (updated for 2026)

      **Kinetic by Windstream Webmail** (`@windstream.net`, powered by **Zimbra**) uses automatic spam filtering that can occasionally move wanted messages to your **Spam** folder by mistake. Adding a trusted sender to your **Allow messages from** list (also called a whitelist or allowlist) is the strongest way to keep their emails in your inbox.

      Follow the steps below **on a computer** so messages from <strong data-sender-placeholder>the sender's email address</strong> arrive safely in your inbox.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Allowed Senders list ⭐

      Adding an email address or domain to **Allow messages from** under **Spam Mail Options** tells Windstream Webmail's spam filter to deliver future messages from that sender to your inbox.

      ### On a computer 💻

      1. Open [Windstream Webmail](https://webmail.windstream.net/) on your computer and sign in with your `@windstream.net` email address and password
      2. Click **Preferences** in the top menu bar
      3. Click **Mail** in the left menu
      4. Scroll down to **Spam Mail Options**
      5. Under **Allow messages from**, enter <strong data-sender-placeholder>the sender's email address</strong> (or a domain such as `example.com`) and click **Add**
      6. Click **Save** in the top-left corner

      *Note about Trusted Addresses:* Under **Preferences** → **Trusted Addresses**, you can add an email address or `*@example.com`, but that setting mainly controls whether images inside emails load automatically—it does not replace **Allow messages from** under **Spam Mail Options**.
  - type: markdown
    compact: true
    content: |
      ## Create an incoming message filter ⚙️

      **Incoming Message Filters** automatically route emails from a specific address or an entire domain (such as `@example.com`) straight to your **Inbox**.

      ### On a computer 💻

      1. Open [Windstream Webmail](https://webmail.windstream.net/) on your computer and sign in
      2. Click **Preferences** in the top menu bar, then click **Filters** in the left menu
      3. Select **Incoming Message Filters** and click **Create Filter** (or **New Filter**)
      4. Enter a name for the filter and set the **From** condition to **matches exactly** (or **contains** for `@example.com`)
      5. Enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`)
      6. Under **Perform the following actions**, choose **Keep in Inbox** (or **Move into Folder** → **Inbox**) and click **OK**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** folder, marking it as **Not Spam** moves it back to your inbox and helps train Windstream's filter for future messages.

      ### On a computer 💻

      1. Open [Windstream Webmail](https://webmail.windstream.net/) on your computer and sign in
      2. Click the **Spam** (or **Junk**) folder in the left folder list
      3. Select or open the email you want to keep
      4. Click **Not Spam** (or **Not Junk**) in the toolbar at the top
  - type: markdown
    compact: true
    content: |
      ## Similar guides 📚

      Kinetic by Windstream Webmail runs on the Zimbra webmail platform. You can also check our general Zimbra guide:

      - [How to whitelist in Zimbra Webmail](/zimbra/)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [Kinetic by Windstream Support](https://www.gokinetic.com/support) for help with email sign-in, filters, and account settings.

      **Sending emails:** Kinetic by Windstream does not publish a separate public postmaster portal. Senders troubleshooting delivery to `@windstream.net` addresses should verify their sending setup and contact [Kinetic by Windstream Support](https://www.gokinetic.com/support).
  - type: snippet
    reference: guide-feedback
---
