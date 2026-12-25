---
name: How to whitelist in Zimbra Webmail (updated for 2026)
meta_title: How to whitelist in Zimbra Webmail (updated for 2026)
meta_description: Learn how to whitelist a sender in Zimbra Webmail using Allowed Senders, Filters, Contacts, and Not Junk so important emails reach your inbox.
permalink: /zimbra/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Zimbra Webmail (updated for 2026)

      **Zimbra Webmail** uses automatic spam filtering that can occasionally send wanted messages to your **Junk** or **Spam** folder by mistake. Adding a trusted sender to your **Allowed Senders** list (also called **Allow messages from**, a whitelist, or an allowlist) is the strongest way to keep their emails in your inbox.

      Depending on your email provider, you may see either the **Modern** or **Classic** Zimbra view. Follow the steps below **on a computer** so messages from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: callout
    variant: info
    icon: hugeicons:information-circle
    compact: true
    name: Selected a different email provider?
    content: Many internet service providers, universities, and web hosts—including **DSL Extreme** (`dslextreme.com`), **Peak Internet** (`peak.org`), **TruVista** (`truvista.net`), and **Hartwell Telephone Company / HTC** (`hartcom.net`)—use **Zimbra** webmail under their own brand name. Sign in at your email provider's webmail login page on your computer and follow the steps below.
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Allowed Senders list ⭐

      Adding an email address or domain to **Allowed Senders** (Modern view) or **Allow messages from** (Classic view) tells Zimbra's spam filter to deliver future messages from that sender to your inbox.

      ### On a computer 💻

      **In the Modern Zimbra view:**

      1. Sign in at your email provider's webmail login page on your computer
      2. Click the **Settings** gear icon in the top-right corner and select **Settings**
      3. Click **Blocked and Allowed Senders**
      4. Under **Allowed Senders and Domains** (or **Allowed Sender**), enter <strong data-sender-placeholder>the sender's email address</strong> (or a domain such as `example.com`)
      5. Click **Allow**, then click **Save**

      **In the Classic Zimbra view:**

      1. Sign in at your email provider's webmail login page on your computer
      2. Click the **Preferences** tab at the top, then click **Mail** in the left menu
      3. Scroll down to **Spam Mail Options**
      4. Under **Allow messages from**, enter <strong data-sender-placeholder>the sender's email address</strong> (or `example.com`) and click **Add**
      5. Click **Save** in the top-left corner

      *Note about Trusted Addresses:* In Classic Zimbra, **Preferences** → **Trusted Addresses** mainly controls whether images inside emails load automatically—it does not replace **Allow messages from** under **Spam Mail Options**.
  - type: markdown
    compact: true
    content: |
      ## Create an incoming message filter ⚙️

      **Filters** automatically route incoming emails from a specific address or an entire domain (such as `example.com`) straight into your **Inbox**.

      ### On a computer 💻

      1. Sign in at your email provider's webmail login page on your computer
      2. In **Modern** view, click the **Settings** gear icon → **Filters** → **Add** *(in **Classic** view, click **Preferences** → **Filters** → **Incoming Message Filters** → **New Filter** and keep **Active** checked)*
      3. Enter a name for the filter, set the **From** condition to **contains** (or **matches exactly** for a single address), and enter <strong data-sender-placeholder>the sender's email address</strong> (or `example.com`)
      4. Under actions, choose **Keep in Inbox** (or **Move into Folder** → **Inbox**)
      5. Click **Save** (or **OK**)
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      Saving a sender to your **Contacts** gives Zimbra an extra trust signal and helps keep their emails easy to find.

      ### On a computer 💻

      1. Sign in at your email provider's webmail login page on your computer
      2. Click the **Contacts** tab or icon in the navigation bar
      3. Click **Add a Contact** (or **New Contact**)
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      5. Click **Save**
  - type: markdown
    compact: true
    content: |
      ## Check your Blocked Senders list ⛔

      If emails from a trusted sender still go to **Junk** or do not arrive, check that their address or domain was not blocked by mistake.

      ### On a computer 💻

      1. Sign in at your email provider's webmail login page on your computer
      2. In **Modern** view, click the **Settings** gear icon → **Settings** → **Blocked and Allowed Senders** *(in **Classic** view, go to **Preferences** → **Mail** → **Spam Mail Options** → **Block messages from**)*
      3. Look for <strong data-sender-placeholder>the sender's email address</strong> or their domain in the blocked list
      4. If you see it listed, remove it and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Junk ✅

      If a wanted email already landed in your **Junk** (or **Spam**) folder, marking it as **Not Junk** / **Not Spam** moves it back to your inbox and helps train your provider's spam filter.

      ### On a computer 💻

      1. Sign in at your email provider's webmail login page on your computer
      2. Click the **Junk** (or **Spam**) folder in the left folder list
      3. Select the email you want to keep
      4. Click **Not Junk** (or **Not Spam**) in the toolbar at the top—or move the email back to your **Inbox**
  - type: markdown
    compact: true
    content: |
      ## Similar guides 📚

      Looking for instructions tailored to an internet service provider that runs Zimbra Webmail? Check these guides as well:

      - [How to whitelist in PenTeleData Webmail](/ptd/)
      - [How to whitelist in Kinetic by Windstream Webmail](/windstream/)
      - [How to whitelist in Shaw Webmail](/shaw/)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit the [Zimbra Web Client User Guide](https://zimbra.github.io/zimbra-9/user-guide.html) or check your email provider's support page.

      **Sending emails:** Because Zimbra is hosted separately by each email provider or organization, senders troubleshooting delivery should contact the recipient's mail administrator or ISP support.
  - type: snippet
    reference: guide-feedback
---
