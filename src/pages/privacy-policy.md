---
name: Privacy Policy
meta_title: Privacy Policy - Whitelist Guide
meta_description: Privacy policy for Whitelist Guide covering sender customization, anonymous feedback, Google AdSense cookies, and Google Analytics 4.
permalink: /privacy-policy/
blocks:
  - type: hero
    compact: true
    content: |
      # Privacy Policy

      Effective for **Whitelist Guide** (`https://whitelist.guide`).
  - type: markdown
    compact: true
    content: |
      ## Overview

      Whitelist Guide (`https://whitelist.guide`) is a free static reference providing plain-English email safelisting instructions. We do not offer user accounts, logins, or comment forms, and we do not sell personal information.

      ## URL Customization (`?sender=`)

      When you follow a customized link containing a `?sender=` parameter, your browser reads that email address or domain locally to insert copy-ready examples inside the guides and preserve `?sender=` across internal guide links. We strip `sender` and any email-like query parameters from pageview URLs before sending data to Google Analytics, and we do not log `?sender=` values in our application database.

      ## Outdated Guide Reports & Provider Requests

      When you tap **Report outdated guide** on a guide page or submit an email service name on [Other Email Providers](/other/), our Cloudflare Worker stores only aggregate anonymous counters in Cloudflare D1 (the guide slug or requested provider name, total count, and timestamp) so we can prioritize guide updates. Please do not enter personal email addresses or private information into the missing-provider request box.

      ## Google AdSense & Advertising Cookies

      We use Google AdSense to display advertisements on public guide pages (ads are suppressed on error and utility pages).

      - Third-party vendors, including Google, use cookies or similar identifiers to serve ads based on your prior visits to this website or other websites.
      - Google's use of advertising cookies enables it and its partners to serve ads based on your visit to Whitelist Guide and/or other sites on the Internet.
      - You can learn more at [How Google uses information from sites or apps that use our services](https://policies.google.com/technologies/partner-sites) and opt out of personalized advertising at [Google Ads Settings](https://adssettings.google.com/) (or via [YourAdChoices](https://optout.aboutads.info/)).
      - For visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland, ad and analytics storage default to denied via Google Consent Mode v2 until you make a choice in the site's consent prompt.

      ## Google Analytics 4

      We use Google Analytics 4 (`G-LXGJBXMXME`) to understand aggregate page traffic and whether core features (such as copying a sender address, reporting an outdated guide, or requesting a provider) work reliably. Analytics pageview URLs are scrubbed in the browser to remove `?sender=` email addresses, and custom events never transmit personal email addresses. You can opt out across sites with the [Google Analytics Opt-out Browser Add-on](https://tools.google.com/dlpage/gaoptout).

      ## Hosting & Security Logs

      Whitelist Guide is delivered over Cloudflare Workers and Cloudflare's global edge network, which processes transient network metadata (such as IP addresses and HTTP request headers) to route requests, enforce HTTPS, and defend against abuse.
---
