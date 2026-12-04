---
name: How to whitelist in DreamHost Webmail (updated for 2026)
meta_title: How to whitelist in DreamHost Webmail (updated for 2026)
meta_description: Learn how to whitelist a sender in DreamHost Webmail using the DreamHost Panel Allow list, Block list, and Spam recovery so emails reach your inbox.
permalink: /dreamhost/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in DreamHost Webmail (updated for 2026)

      DreamHost uses automatic spam filtering to check incoming messages before they reach DreamHost Webmail (Roundcube) or any mail app you connect. When that filter is too strict, wanted emails can land in your **Spam** folder—and adding a sender to your **Allow list** (also called a whitelist or safe sender list) prevents that from happening.

      DreamHost manages allowlists in your **DreamHost Panel** rather than inside Roundcube webmail. Follow the steps below **on a computer** so messages from <strong data-sender-placeholder>the sender's email address</strong> arrive in your inbox.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Allow list in the DreamHost Panel ⭐

      Adding an email address or domain to your **Always allow** list is the strongest way to whitelist a sender on DreamHost, because those messages bypass spam scoring before reaching your mailbox.

      ### On a computer 💻

      DreamHost only lets you edit Allow/Block lists from the DreamHost Panel on a computer (if someone else manages your domain or hosting account, ask them to add the sender for you).

      1. Open the [DreamHost Panel](https://panel.dreamhost.com/) on your computer and sign in
      2. Click **Mail** in the left menu, then click **Spam Filters**
      3. Click **Edit** next to your email address (or click **Edit settings for** your domain to apply the rule to every mailbox on the domain)
      4. Scroll to the **Allow/Block lists** section
      5. Enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com` to allow an entire domain)
      6. Choose **Always allow** in the **Action** dropdown menu
      7. Click **Add Address**
  - type: markdown
    compact: true
    content: |
      ## Check your Block list in the DreamHost Panel ⛔

      If emails from a trusted sender bounce back or never appear in your inbox or Spam folder, make sure their address or domain was not set to **Always block**.

      ### On a computer 💻

      1. Open the [DreamHost Panel](https://panel.dreamhost.com/) on your computer and sign in
      2. Click **Mail** in the left menu, then click **Spam Filters**
      3. Click **Edit** next to your email address (or your domain)
      4. Review your **Allow/Block lists** for <strong data-sender-placeholder>the sender's email address</strong> or their domain
      5. Remove any **Always block** entry you want to allow
  - type: markdown
    compact: true
    content: |
      ## Move a wanted email out of Spam in DreamHost Webmail ✅

      If a wanted email already landed in your **Spam** folder, moving it back to your **Inbox** rescues that message and helps train DreamHost's filter. DreamHost automatically deletes messages in **Spam** after 15 days, so check it regularly.

      ### On a computer 💻

      1. Open [DreamHost Webmail](https://webmail.dreamhost.com/) on your computer and sign in
      2. Click **Spam** in the left folder list
      3. Select the email you were expecting
      4. Drag the email to **Inbox** (or use the folder move button in the toolbar to move it to **Inbox**)

      *Tip:* If you read your DreamHost email inside Apple Mail, Outlook, or Thunderbird, check that app's junk folder too—desktop and mobile apps can run their own separate spam filters.
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit the [DreamHost Knowledge Base](https://help.dreamhost.com/hc/en-us) or [DreamHost Support](https://www.dreamhost.com/support/) for help with Spam Filters and DreamHost Webmail.

      **Sending emails:** If you send emails to DreamHost-hosted domains and need delivery help, review the [DreamHost Knowledge Base](https://help.dreamhost.com/hc/en-us) or ask the mailbox owner to check their **Spam Filters** settings.
  - type: snippet
    reference: guide-feedback
---
