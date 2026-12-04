---
name: How to whitelist in Proton Mail (updated for 2026)
meta_title: How to whitelist in Proton Mail (updated for 2026)
meta_description: Learn how to whitelist a sender in Proton Mail using Allow Lists, custom filters, Contacts, Block lists, and Move to inbox on computer or mobile.
permalink: /protonmail/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Proton Mail (updated for 2026)

      **Proton Mail** (including `@proton.me`, `@protonmail.com`, and `@pm.me` addresses) automatically screens incoming messages for spam and can occasionally place wanted emails in your **Spam** folder by mistake. Adding a trusted sender to your **Allow List** (also called a whitelist or safe sender list) is the strongest way to keep their emails in your inbox.

      Follow the steps below **on a computer** or **in the Proton Mail mobile app** so messages from <strong data-sender-placeholder>the sender's email address</strong> reach your inbox.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Allow List ⭐

      Email addresses and domains on your **Allow List** bypass Proton Mail's automatic spam filter so future messages go straight to your inbox.

      ### On a computer 💻

      1. Open [Proton Mail](https://mail.proton.me/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner, then click **All settings**
      3. Click **Filters** in the left sidebar
      4. Under **Spam, block, and allow lists**, click **Add address or domain** and choose **Allow**
      5. Choose **Email** and enter <strong data-sender-placeholder>the sender's email address</strong> (or choose **Domain** and enter `example.com`)
      6. Click **Add address** (or **Add domain**) to save

      ### In the Proton Mail mobile app 📱

      1. Open the **Proton Mail** app on your phone or tablet
      2. Tap the **Menu** three-line icon (`☰`) in the top-left corner, then tap **Settings**
      3. Tap **Spam and filters**
      4. Tap **Add address or domain** and choose **Allow**
      5. Enter <strong data-sender-placeholder>the sender's email address</strong> (or domain) and save
  - type: markdown
    compact: true
    content: |
      ## Create a custom filter ⚙️

      Custom filters let you automatically move matching messages to your **Inbox** or organize emails from an entire domain (such as `@example.com`). Advanced users can also create **Sieve** filters (for example, matching your personal contacts with `:addrbook:personal`).

      ### On a computer 💻

      Proton Mail only lets you create custom and Sieve filters on a computer (not in the Proton Mail mobile app), though saved filters apply automatically across all your devices.

      1. Open [Proton Mail](https://mail.proton.me/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner, then click **All settings**
      3. Click **Filters** in the left sidebar
      4. Under **Custom filters**, click **Add filter** (or click **Add sieve filter** for advanced rules such as `:addrbook:personal`)
      5. Enter a filter name, set the condition so **If the sender** matches <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com`), and set the action to **Move to** → **Inbox**
      6. Click **Save**
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Contacts 👤

      Saving a sender to **Contacts** helps Proton Mail identify who emailed you, **but unlike some email providers, saving a contact does not bypass the spam filter on its own**—use the **Allow List** or a custom filter above as well.

      ### On a computer 💻

      1. Open [Proton Mail](https://mail.proton.me/) on your computer and sign in
      2. Click the **Contacts** person icon in the right-hand side panel
      3. Click **Add contact**
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>, then click **Save**
  - type: markdown
    compact: true
    content: |
      ## Check your Block and Spam lists ⛔

      If emails from a trusted sender never arrive or keep going to **Spam**, check that their address or domain was not placed on your **Block** or **Spam** list by mistake.

      ### On a computer 💻

      1. Open [Proton Mail](https://mail.proton.me/) on your computer and sign in
      2. Click the **Settings** gear icon in the top-right corner, then click **All settings**
      3. Click **Filters** in the left sidebar and scroll to **Spam, block, and allow lists**
      4. Look for <strong data-sender-placeholder>the sender's email address</strong> or their domain marked as **Block** or **Spam**
      5. Click the **More** three-dot menu next to the entry to delete it or switch it to **Allow**
  - type: markdown
    compact: true
    content: |
      ## Move an email out of Spam ✅

      If a wanted email already landed in **Spam**, moving it back to your inbox rescues that message and helps train Proton Mail's spam filter for future emails.

      ### On a computer 💻

      1. Open [Proton Mail](https://mail.proton.me/) on your computer
      2. Click **Spam** in the left folder list
      3. Select or open the email you want to keep
      4. Click **Move to inbox (not spam)** (or **Move to inbox**) in the top toolbar

      ### In the Proton Mail mobile app 📱

      1. Open the **Proton Mail** app on your phone or tablet
      2. Tap the **Menu** three-line icon (`☰`) in the top-left corner, then tap **Spam**
      3. Open the email you want to keep
      4. Tap **Move to inbox** (or tap the **More** three-dot icon and choose **Not spam** or **Move to** → **Inbox**)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Read Proton's guides on [Spam filtering and allow lists](https://proton.me/support/spam-filtering) and [Advanced Sieve filters](https://proton.me/support/sieve-advanced-custom-filters), or visit [Proton Support](https://proton.me/support).

      **Sending emails:** If you send emails to Proton Mail users and need delivery help, visit [Proton Support](https://proton.me/support) or contact `postmaster@proton.me`.
  - type: snippet
    reference: guide-feedback
---
