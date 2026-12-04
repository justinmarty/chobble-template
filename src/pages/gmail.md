---
name: How to whitelist in Gmail (updated for 2026)
meta_title: How to whitelist in Gmail (updated for 2026)
meta_description: Learn how to whitelist a sender in Gmail using Never Send to Spam filters, Google Contacts, Blocked Addresses, and Not Spam so emails reach your inbox.
permalink: /gmail/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Gmail (updated for 2026)

      Gmail (including `@gmail.com`, `@googlemail.com`, and Google Workspace accounts) uses automatic spam filters that sometimes catch wanted messages by mistake. Creating a **Never send it to Spam** filter or adding a sender to **Google Contacts** acts as your Gmail allowlist (often called a whitelist or safe sender setting).

      Follow the steps below **on a computer** or **on your phone or tablet** so messages from <strong data-sender-placeholder>the sender's email address</strong> land in your inbox. Creating a Gmail filter is the strongest option.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: callout
    variant: info
    icon: hugeicons:information-circle
    compact: true
    name: Selected TELUS Webmail?
    content: TELUS Webmail (`@telus.net`) is powered by Gmail. Sign in at [Gmail](https://mail.google.com/) (or through your usual TELUS webmail page) with your full `@telus.net` email address and follow the exact steps below.
  - type: markdown
    compact: true
    content: |
      ## Create a filter to keep emails out of Spam ⚙️

      Creating a Gmail **Filter** with **Never send it to Spam** checked is the strongest way to whitelist a sender or an entire domain (such as `@example.com`), because it tells Gmail to override its automatic spam filter for matching messages.

      ### On a computer 💻

      Gmail only lets you create or edit filters on a computer (not in the Gmail mobile app).

      1. Open [Gmail](https://mail.google.com/) on your computer and sign in
      2. In the **Search mail** box at the top, click the **Show search options** slider icon on the right side
      3. In the **From** field, enter <strong data-sender-placeholder>the sender's email address</strong> (or `@example.com` for an entire domain)
      4. Click **Create filter** at the bottom of the search box
      5. Check the box for **Never send it to Spam**
      6. Click **Create filter**
  - type: markdown
    compact: true
    content: |
      ## Add the sender to Google Contacts 👤

      Saving a sender to **Google Contacts** tells Gmail you know and trust them. While it is not as absolute as a **Never send it to Spam** filter, it works on every device and gives Gmail a strong trust signal.

      ### On a computer 💻

      1. Open [Google Contacts](https://contacts.google.com/) on your computer
      2. Click **Create contact** in the top-left corner, then click **Create a contact**
      3. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      4. Click **Save**

      ### On an Android phone or tablet 📱

      1. Open the **Contacts** app on your Android phone or tablet
      2. Tap the **Add** plus (`+`) button in the bottom-right corner
      3. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      4. Make sure the contact saves to the correct Gmail account by tapping the account dropdown arrow near the top if shown
      5. Tap **Save**

      ### On an iPhone or iPad 📱

      1. Open [Google Contacts](https://contacts.google.com/) in your mobile browser (or open the **Contacts** app on your iPhone or iPad if your Google account contacts sync is turned on under **Settings** → **Apps** → **Contacts** → **Contacts Accounts**)
      2. Tap **Create contact** (or the plus `+` icon)
      3. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong>
      4. Tap **Save** (or **Done**)
  - type: markdown
    compact: true
    content: |
      ## Check your Blocked addresses list ⛔

      If emails from a trusted sender keep going straight to **Spam** even after you add them to Contacts, check that you did not block them by mistake.

      ### On a computer 💻

      Blocked-address settings are managed in Gmail on a computer.

      1. Open [Gmail](https://mail.google.com/) on your computer
      2. Click the **Settings** gear icon in the top-right corner, then click **See all settings**
      3. Click the **Filters and Blocked Addresses** tab at the top
      4. Scroll to **The following email addresses are blocked** and look for <strong data-sender-placeholder>the sender's email address</strong>
      5. If you see it listed, click **unblock** next to it and confirm **Unblock**
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Spam ✅

      If a wanted email already landed in your **Spam** folder, marking it as **Not spam** moves it back to your inbox and teaches Gmail to trust future messages from that sender. Gmail automatically deletes messages in **Spam** after 30 days, so check it regularly.

      ### On a computer 💻

      1. Open [Gmail](https://mail.google.com/) on your computer
      2. Click **Spam** in the left folder list (click **More** first if **Spam** is hidden)
      3. Open the email you were looking for
      4. Click **Not spam** at the top of the message (or in the toolbar)

      *Tip:* If emails arrive in your **Promotions** or **Updates** tab instead of **Primary**, drag one email onto the **Primary** tab on a computer and click **Yes** when Gmail asks if you want to do this for future messages.

      ### In the Gmail mobile app 📱

      1. Open the **Gmail** app on your phone or tablet
      2. Tap the **Menu** three-line icon in the top-left corner, then tap **Spam**
      3. Tap the email you want to keep
      4. Tap **Report not spam** in the banner at the top of the message (or tap the **More** three-dot icon and choose **Report not spam**)
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [Gmail Help](https://support.google.com/mail/) for more guidance on spam filters, contacts, and missing messages.

      **Sending emails:** If you send emails to Gmail or Google Workspace users and need delivery guidance, visit [Gmail Postmaster Tools](https://postmaster.google.com/) and read Google's [Email Sender Guidelines](https://support.google.com/a/answer/81126).
  - type: snippet
    reference: guide-feedback
---
