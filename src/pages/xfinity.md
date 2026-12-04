---
name: How to whitelist in Xfinity (Comcast) Email (updated for 2026)
meta_title: How to whitelist in Xfinity (Comcast) Email (updated for 2026)
meta_description: Learn how to whitelist a sender in Xfinity (Comcast) Email using Yahoo Mail, Xfinity Connect Filter Rules, and Not Spam so emails reach your inbox.
permalink: /xfinity/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Xfinity (Comcast) Email (updated for 2026)

      Comcast is upgrading `@comcast.net` email accounts to **Yahoo Mail** in phases during 2025–2026, while accounts not yet moved continue using **Xfinity Connect** (`connect.xfinity.com`). Both systems filter incoming spam automatically, and legacy Xfinity Connect **Filter Rules** do not transfer automatically when an account upgrades to Yahoo Mail.

      Follow the steps below **on a computer** so emails from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox. Because Xfinity Connect does not offer a normal safe senders list, marking messages as **Not Spam** and setting up **Filter Rules** are the main options before your account moves to Yahoo Mail.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: callout
    variant: info
    icon: hugeicons:information-circle
    compact: true
    name: Already upgraded your @comcast.net email to Yahoo Mail?
    content: If your `@comcast.net` account has already transitioned to Yahoo Mail, legacy Xfinity Connect rules no longer apply. Follow our [Yahoo Mail guide](/yahoo/) to whitelist senders using **Contacts** and **Not Spam**.
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** folder in Xfinity Connect, marking it as **Not Spam** moves it back to your inbox and teaches the filter to trust future messages from that sender. Xfinity automatically deletes emails in **Spam** after 7 days, so check it regularly.

      ### On a computer 💻

      1. Open [Xfinity Connect](https://connect.xfinity.com/) on your computer and sign in with your Xfinity ID and password
      2. Click the **Email** envelope icon in the top navigation bar
      3. Click **Spam** in the left folder list
      4. Select the email you want to keep
      5. Click **Not Spam** in the toolbar at the top
  - type: markdown
    compact: true
    content: |
      ## Create a filter rule in Xfinity Connect ⚙️

      Custom **Filter Rules** automatically move messages from a specific email address or domain (such as `example.com`) into your **Inbox**. **Important:** Xfinity Connect checks incoming messages for spam *before* your Filter Rules run, so a rule cannot pull an email out of **Spam** on its own—mark messages as **Not Spam** too.

      ### On a computer 💻

      1. Open [Xfinity Connect](https://connect.xfinity.com/) on your computer and sign in
      2. Click the **Gear** icon in the top-right corner and select **Email Settings**
      3. Click **Mail** in the left menu, then click **Filter Rules**
      4. Click **Add new rule**
      5. Enter a name for your filter in the **Rule name** field
      6. Under **Conditions**, click **Add condition** and choose **sender/from**
      7. Choose **Is exactly** for a single address, or **Contains** for a domain such as `example.com`
      8. Enter <strong data-sender-placeholder>the sender's email address</strong> (or `example.com`) in the text field
      9. Under **Actions**, click **Add action** and choose **Move to folder**
      10. Select **Inbox** and click **Save**
  - type: markdown
    compact: true
    content: |
      ## Avoid the Email Safe List lockdown setting ⚠️

      Unlike most providers, Xfinity Connect's **Email Safe List** is **not** a normal safe senders list. Turning on **Use email safe list** locks down your inbox so Xfinity **rejects every email** from anyone not on that list—those messages will not even appear in your **Spam** folder.

      ### On a computer 💻

      1. Open [Xfinity Connect](https://connect.xfinity.com/) on your computer and sign in
      2. Click the **Gear** icon in the top-right corner and select **Email Settings**
      3. Click **Mail** in the left menu, then click **Advanced Settings**
      4. Under **Use email safe list** (or **Email Safe List**), make sure the box stays **unchecked** unless you intentionally want an allow-only inbox
  - type: markdown
    compact: true
    content: |
      ## Turn off spam filtering (last resort) ⚠️

      Only if nothing else works—and you are comfortable sorting through spam manually—you can turn off spam filtering in Xfinity Connect. This sends all messages, including unwanted spam, straight to your inbox.

      ### On a computer 💻

      1. Open [Xfinity Connect](https://connect.xfinity.com/) on your computer and sign in
      2. Click the **Gear** icon in the top-right corner and select **Email Settings**
      3. Click **Mail** in the left menu, then click **Advanced Settings**
      4. Select **Override Security Filters**
      5. Uncheck **Enable Spam filtering** *(or uncheck **Automatically move spam and potentially harmful messages to the Spam folder**)* and save your changes
  - type: markdown
    compact: true
    content: |
      ## Similar guides 📚

      If your `@comcast.net` email has already moved to Yahoo Mail, follow our Yahoo Mail guide instead:

      - [How to whitelist in Yahoo Mail](/yahoo/)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit Xfinity Support for guides on [upgrading `@comcast.net` email to Yahoo Mail](https://www.xfinity.com/support/articles/yahoo-email-migration-overview), [Xfinity spam filters and email blocking](https://www.xfinity.com/support/articles/spam-filters-and-email-blocking-new-experience), and [Xfinity Connect Email FAQs](https://www.xfinity.com/support/articles/xfinity-connect-email-faqs).

      **Sending emails:** If you send emails to Xfinity or Comcast users and need delivery guidance, visit the [Comcast / Xfinity Postmaster](https://spa.xfinity.com/help/postmaster) page.
  - type: snippet
    reference: guide-feedback
---
