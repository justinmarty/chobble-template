---
name: For Newsletters, Apps & Businesses
meta_title: Whitelist Links for Newsletters & Apps - Whitelist Guide
meta_description: Help subscribers and customers keep your emails out of spam with free, plain-English whitelist guides customized for your sending email address.
permalink: /senders/
eleventyNavigation:
  key: 📨 Email senders
  order: 2
blocks:
  - type: hero
    compact: true
    content: |
      # Help Your Readers & Customers Keep Your Emails in the Inbox

      Free, plain-English safelisting guides for newsletters, apps, online stores, and organizations—automatically customized with your sending email address.
  - type: features
    compact: true
    reveal: false
    intro_content: |
      ## Why link to Whitelist Guide instead of official provider docs?

      Whether you send a daily newsletter, password-reset links, order receipts, or member updates, asking people to "whitelist our email" only works if they can actually follow the steps.
    items:
      - icon: "✨"
        name: Simplified, validated & ranked
        description: Not a copy of provider help pages. We test how each spam filter really works, strip out technical jargon, and put the strongest, easiest method first.
      - icon: "🎯"
        name: Customized with your address
        description: Add `?sender=` to your link and your exact sending address appears right inside every step with a one-tap **Copy** button—driving higher completion and inbox delivery.
      - icon: "🔄"
        name: 39+ providers, zero maintenance
        description: Email menus, mobile apps, and ISP platforms change constantly. Share one link and we keep Gmail, Outlook, Yahoo, iCloud, Proton, Tuta, Comcast, AT&T, and 30+ more up to date.
  - type: markdown
    compact: true
    content: |
      ## 1. Create your personalized whitelist link

      Add `?sender=` followed by the email address you send from (or an entire domain such as `@yourdomain.com`) to the end of any Whitelist Guide URL:

      ```text
      https://whitelist.guide/?sender=hello@yourdomain.com
      ```

      If your signup form or email platform already detects a recipient's mailbox provider, you can also link straight to that guide—for example, `https://whitelist.guide/gmail/?sender=hello@yourdomain.com`.

      ### How your address appears inside every guide

      **Without `?sender=`:**

      > Step #4: Enter **the sender's email address**

      **With `?sender=hello@yourdomain.com`:**

      > Step #4: Enter **`hello@yourdomain.com`** *(with a one-tap **Copy** button, plus a banner at the top of the page confirming the guide is customized for your address)*

      [Preview the live Gmail guide customized for `hello@yourdomain.com` →](/gmail/?sender=hello@yourdomain.com)
  - type: code-block
    compact: true
    reveal: false
    intro_content: |
      ## 2. Drop a ready-made HTML snippet into your emails or signup page

      Paste this raw HTML snippet into your welcome email, newsletter footer, or "Check your inbox" confirmation page (replace `hello@yourdomain.com` with your sending address):
    filename: welcome-email-snippet.html
    language: html
    code: |
      <p>Want to make sure our emails always reach your inbox? <a href="https://whitelist.guide/?sender=hello@yourdomain.com" target="_blank" rel="noopener">Follow this quick 30-second guide to add us as a safe sender</a>.</p>
---
