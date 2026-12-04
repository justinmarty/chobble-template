---
name: How to whitelist in Shaw Webmail (updated for 2026)
meta_title: How to whitelist in Shaw Webmail (updated for 2026)
meta_description: Learn how to whitelist a sender in Shaw Webmail (Rogers together with Shaw) using Trusted Addresses, Filters, and Not Junk so emails reach your inbox.
permalink: /shaw/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Shaw Webmail (updated for 2026)

      Shaw email accounts (`@shaw.ca`, now managed under **Rogers together with Shaw**) continue to sign in at **Shaw Webmail** (`webmail.shaw.ca`, powered by Zimbra) rather than Rogers' Yahoo Mail portal. Automatic spam filtering can occasionally send wanted messages to your **Junk** folder by mistake, so adding trusted senders to your allowlist (also called a whitelist or safe sender setting) helps keep them in your inbox.

      Follow the steps below **on a computer** so emails from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox. Adding **Trusted Addresses** (when available in your account view) and creating an **Incoming Message Filter** are the best ways to keep wanted messages in your inbox.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to Trusted Addresses ⭐

      Adding an email address or domain to **Trusted Addresses** tells Shaw Webmail to trust messages from that source. Availability of the **Trusted Addresses** tab can vary depending on your account view—if you do not see it under **Preferences**, create an **Incoming Message Filter** below.

      ### On a computer 💻

      1. Open [Shaw Webmail](https://webmail.shaw.ca/) on your computer and sign in with your `@shaw.ca` email address and password
      2. Click **Preferences** in the top toolbar
      3. Click **Trusted Addresses** in the left menu *(if visible in your account)*
      4. Under **Trusted Addresses / Domains**, enter <strong data-sender-placeholder>the sender's email address</strong> (or a domain such as `example.com`)
      5. Click **Add**, then click **Save**
  - type: markdown
    compact: true
    content: |
      ## Create an incoming message filter ⚙️

      **Incoming Message Filters** automatically route emails from a specific address or entire domain (such as `@example.com`) to your **Inbox** and are actively supported across Shaw Webmail accounts.

      ### On a computer 💻

      1. Open [Shaw Webmail](https://webmail.shaw.ca/) on your computer and sign in
      2. Click **Preferences** in the top toolbar, then click **Filters** in the left menu
      3. Select **Incoming Message Filters** and click **Create Filter**
      4. Enter a name for the filter and select **Any** in the first condition dropdown
      5. Set the condition to **From** → **matches exactly** (or **contains** for `@example.com`) and enter <strong data-sender-placeholder>the sender's email address</strong>
      6. Under **Perform the following actions**, choose **Keep in Inbox** (or **Move into Folder** → **Inbox**) and click **OK**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Junk ✅

      If a wanted email already landed in your **Junk** folder, marking it as **Not Junk** moves it back to your inbox so you do not miss it.

      ### On a computer 💻

      1. Open [Shaw Webmail](https://webmail.shaw.ca/) on your computer and sign in
      2. Click the **Junk** folder in the left folder list
      3. Select the email you want to keep
      4. Click **Not Junk** in the top toolbar—or move the email back to your **Inbox**
  - type: markdown
    compact: true
    content: |
      ## About Shaw Webmail spam filter settings ⚠️

      Under Rogers' current Shaw Email policy, modifying spam filter sensitivity settings in Shaw Webmail (such as setting suspected spam to remain in your inbox) is **no longer supported**. All accounts use the default setting (*"Label message as SPAM and send to Junk"*).

      ### On a computer 💻

      1. You cannot change overall spam filter sensitivity in Shaw Webmail yourself
      2. If your account kept a legacy setting that leaves labeled spam in your inbox and you want to restore standard **Junk** filtering, contact [Rogers Support for Shaw Email](https://www.rogers.com/support/internet/shaw-email) for a permanent reset
  - type: markdown
    compact: true
    content: |
      ## Similar guides 📚

      Shaw Webmail runs on the Zimbra webmail platform. You can also check our general Zimbra guide:

      - [How to whitelist in Zimbra Webmail](/zimbra/)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [Rogers Support for Shaw Email](https://www.rogers.com/support/internet/shaw-email) for help with Shaw Webmail sign-in, filters, and spam settings.

      **Sending emails:** Rogers and Shaw do not publish a separate public postmaster portal. Senders troubleshooting delivery to `@shaw.ca` addresses should verify their sending configuration and consult [Rogers Support for Shaw Email](https://www.rogers.com/support/internet/shaw-email).
  - type: snippet
    reference: guide-feedback
---
