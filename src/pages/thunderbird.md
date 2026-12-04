---
name: How to whitelist in Thunderbird (updated for 2026)
meta_title: How to whitelist in Thunderbird (updated for 2026)
meta_description: Learn how to whitelist a sender in Mozilla Thunderbird using Junk Settings, your Address Book, and Not Junk so wanted emails reach your inbox.
permalink: /thunderbird/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: |
      # How to whitelist in Thunderbird (updated for 2026)

      **Mozilla Thunderbird** includes a built-in spam filter that can occasionally move wanted messages into your **Junk** (or **Spam**) folder by mistake. Telling Thunderbird to trust your **Personal Address Book** and adding a sender as a contact acts as your allowlist (often called a whitelist or safe sender setting).

      Follow the steps below **on a computer** so emails from <strong data-sender-placeholder>the sender's email address</strong> arrive in your inbox. Trusting your **Personal Address Book** under **Junk Settings** (or **Spam Settings**) is the strongest option inside Thunderbird.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2 class="toc-title">On this page</h2></nav>
  - type: callout
    variant: info
    icon: hugeicons:information-circle
    compact: true
    name: Thunderbird is an email app, not your email provider
    content: Thunderbird downloads emails from your email provider (such as Gmail, Outlook, or Yahoo). Because your email provider runs its own spam filter before Thunderbird receives your mail, follow the guide for your email provider in our [email provider directory](/) as well.
  - type: markdown
    compact: true
    content: |
      ## Trust your Address Book in Junk Settings ⭐

      Thunderbird stores junk settings separately for each email account. Turning on address-book trust ensures Thunderbird never automatically marks contacts in that address book as junk.

      ### On a computer 💻

      1. Open **Thunderbird** on your computer
      2. Click the **Menu** three-line (`≡`) button in the top-right corner and click **Account Settings** *(or click the **Settings** gear icon at the bottom of the left **Spaces Toolbar** and choose **Account Settings**)*
      3. Under the email account you want to update in the left sidebar, click **Junk Settings** *(labeled **Spam Settings** in newer versions)*
      4. Check **Enable adaptive junk mail controls for this account** *(or **Enable adaptive spam controls for this account**)*
      5. Under **Do not automatically mark mail as junk if the sender is in:** *(or **Do not automatically mark email as spam if the sender is in:**)*, check **Personal Address Book** and any other address book you trust
  - type: markdown
    compact: true
    content: |
      ## Add the sender to your Address Book 👤

      Once your **Personal Address Book** is trusted, saving a sender as a contact tells Thunderbird to keep their future messages in your inbox.

      ### On a computer 💻

      1. Open **Thunderbird** on your computer
      2. Click the **Address Book** icon on the **Spaces Toolbar** along the left side *(or press `Ctrl+Shift+B` on Windows/Linux, or `Command+Shift+B` on a Mac)*
      3. Click **New Contact** near the top left
      4. Enter the sender's name and <strong data-sender-placeholder>the sender's email address</strong> in the **Email** field
      5. Make sure the contact saves to your **Personal Address Book** and click **Save**

      *Quick shortcut:* Open an email from the sender and click the outline **Star** icon next to their email address in the message header until it turns solid *(or right-click their address and choose **Add to Address Book**)*.
  - type: markdown
    compact: true
    content: |
      ## Mark an email as Not Junk ✅

      If a wanted email already landed in your **Junk** (or **Spam**) folder, marking it as **Not Junk** / **Not Spam** moves it back to your inbox and trains Thunderbird's filter for future messages. Thunderbird may delete messages in Junk periodically, so check the folder regularly.

      ### On a computer 💻

      1. Open **Thunderbird** on your computer
      2. Click the **Junk** (or **Spam**) folder under your account in the left folder list
      3. Select the email you want to keep
      4. Click **Not Junk** (or **Not Spam**) in the banner above the message—or press `Shift+J` on your keyboard *(pressing `J` alone marks an email **as** spam, so be sure to hold `Shift`)*
  - type: markdown
    compact: true
    content: |
      ## For more help 🤔

      **Receiving emails:** Visit [Mozilla Support: Thunderbird and Junk / Spam Messages](https://support.mozilla.org/en-US/kb/thunderbird-and-junk-spam-messages), explore the [Thunderbird Support Hub](https://support.mozilla.org/en-US/products/thunderbird), or visit [Mozilla Thunderbird](https://www.thunderbird.net/en-US/).

      **Sending emails:** Thunderbird is an email app installed on your computer rather than an email service provider. Delivery rules and blocklists depend on the recipient's email provider (such as Gmail, Outlook, or Yahoo).
  - type: snippet
    reference: guide-feedback
---
