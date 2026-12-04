---
name: How to whitelist in Your Co-op (The Phone Co-op) Webmail (updated for 2026)
meta_title: How to whitelist in Your Co-op (The Phone Co-op) Webmail (updated for 2026)
meta_description: Learn how to whitelist a sender in Your Co-op and The Phone Co-op Webmail using Trusted Senders, mail.coop settings, Filters, Contacts, and Not Spam.
permalink: /phone-co-op/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Your Co-op (The Phone Co-op) Webmail (updated for 2026)

      **Your Co-op Broadband** and **The Phone Co-op** email accounts (including `@myphone.coop`, `@phonecoop.coop`, `@cooptel.net`, `@3-c.coop`, `@good.co.uk`, and `@poptel.org`) have been moving to **mail.coop** (`webmail.mail.coop` and `mail.mail.coop`), while some legacy mailboxes still use **Open-Xchange App Suite** (`webmail.myphone.coop`). Both platforms use automatic spam filters that can occasionally send wanted emails to your Spam or Junk folder by mistake.

      Follow the steps below **on a computer** to whitelist <strong data-sender-placeholder>the sender's email address</strong> using your allowlist, filter rules, contacts, or Not Spam controls.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to Trusted Senders or mail.coop allowlist ⭐

      Adding a trusted sender or domain to your allowlist (also called **Trusted Senders**) tells the spam filter to deliver their messages to your inbox. Only add addresses or domains you genuinely trust, because trusted entries bypass normal spam checks.

      ### On a computer 💻

      **If your account has moved to mail.coop:**

      1. Open [mail.coop Account Management](https://mail.mail.coop/) on your computer and sign in with your email address and password
      2. Open your mailbox spam filter or allowlist settings and add <strong data-sender-placeholder>the sender's email address</strong> (or a domain such as `example.com`)
      3. Save your changes

      **If your account uses legacy Phone Co-op Webmail (Open-Xchange App Suite):**

      1. Open [Phone Co-op Webmail](https://webmail.myphone.coop/appsuite/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner *(on a mobile browser, tap your profile icon first, then **Settings**)*
      3. Click **Security** (or click **All settings** → **Mail** → **Access Lists** on newer builds)
      4. Under **Mail**, find **Always trust mails from the following senders** and enter <strong data-sender-placeholder>the sender's email address</strong> (or a domain such as `example.com`, separating multiple entries with a comma)
  - type: markdown
    compact: true
    content: |
      ## Create a filter rule to keep emails in your Inbox ⚙️

      Creating a mail filter automatically routes emails from a specific sender or entire domain (such as `@example.com`) into your **Inbox** so they stay easy to find.

      ### On a computer 💻

      **On mail.coop Webmail (SOGo):**

      1. Open [mail.coop Webmail](https://webmail.mail.coop/) on your computer and sign in
      2. Click the **Preferences** gear icon
      3. Select **Mail**, then open **Filters**
      4. Create a new filter matching **From** with <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`) and set it to keep or move matching emails to **Inbox**
      5. Save the filter

      **On legacy Phone Co-op Webmail (Open-Xchange App Suite):**

      1. Open [Phone Co-op Webmail](https://webmail.myphone.coop/appsuite/) on your computer
      2. Click the **Settings** gear icon in the top-right corner and select **All settings** (or **Settings**)
      3. Click **Mail**, then click **Filter Rules**
      4. Click **Add new rule**, match **From** against <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`), and choose **Move to folder** → **Inbox**
      5. Click **Save**
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      Saving a sender in your webmail address book records their details alongside your allowlist and filter settings.

      ### On a computer 💻

      1. Open [mail.coop Webmail](https://webmail.mail.coop/) (or [Phone Co-op Webmail](https://webmail.myphone.coop/appsuite/)) on your computer and sign in
      2. Open **Contacts** (or **Address Book**) in the navigation bar
      3. Create a new contact with the sender's name and <strong data-sender-placeholder>the sender's email address</strong>, then save
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** or **Junk** folder, marking it as **Not Junk** or **Not spam** moves it back to your inbox and helps train the filter for future messages.

      ### On a computer 💻

      **On mail.coop Webmail (SOGo):**

      1. Open [mail.coop Webmail](https://webmail.mail.coop/) on your computer
      2. Click the **Junk** (or **Spam**) folder in the left folder list
      3. Select the email you want to keep and click **Not Junk** in the toolbar (or move it back to **Inbox**)

      **On legacy Phone Co-op Webmail (Open-Xchange App Suite):**

      1. Open [Phone Co-op Webmail](https://webmail.myphone.coop/appsuite/) on your computer
      2. Click the **Spam** folder in the left folder list
      3. Select the email you want to keep and click **Not spam** in the toolbar
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [mail.coop](https://mail.coop/) for cooperative email platform details, [Your Co-op Broadband Support](https://broadband.yourcoop.coop/help-resources/contact-us/) for Phone Co-op mailbox help, or [Open-Xchange App Suite Documentation](https://documentation.open-xchange.com/) for legacy webmail features.

      **Sending emails:** Your Co-op and mail.coop do not publish a separate public postmaster portal. Senders troubleshooting delivery should check their sending configuration and contact [Your Co-op Broadband Support](https://broadband.yourcoop.coop/help-resources/contact-us/) if needed.
  - type: snippet
    reference: guide-feedback
---
