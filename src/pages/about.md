---
name: About Whitelist Guide
meta_title: About Whitelist Guide — Validated Safe Sender Guides
meta_description: Learn how Whitelist Guide simplifies, validates, and ranks safe sender and allowlist steps across 39+ email providers for readers and newsletters.
permalink: /about/
eleventyNavigation:
  key: ℹ️ About
  order: 3
blocks:
  - type: include
    file: sender-banner.html
  - type: hero
    compact: true
    content: |
      # About Whitelist Guide

      A free, plain-English reference for keeping the emails you actually want out of your Spam folder—verified against how real email filters work.
  - type: features
    compact: true
    reveal: false
    intro_content: |
      ## Why our guides beat official support docs

      Provider help articles are frequently outdated, buried in technical jargon, or list weak settings alongside real allowlists without explaining the difference. Every guide on Whitelist Guide is built around three rules:
    items:
      - icon: "✅"
        name: Validated against real spam filters
        description: We verify filter precedence on every platform—and tell readers honestly when custom inbox rules run *after* spam checks (as in Yahoo Mail, AT&T, and AOL) so they do not rely on a setting that cannot rescue spam on its own.
      - icon: "⭐"
        name: Prioritized by most effective & easiest
        description: Methods are ranked from the strongest, fastest spam-filter override at the top down to secondary trust signals and last-resort options at the bottom.
      - icon: "📱"
        name: Simplified for every reader & device
        description: Steps use plain, jargon-free English, bold exact button labels and screen locations, and clearly separate computer steps from iPhone, iPad, and Android app instructions.
  - type: markdown
    compact: true
    content: |
      ## Covering 39+ email services—including hard-to-find ISPs

      Whether you use a major webmail provider like Gmail, Outlook, Yahoo, iCloud, Proton Mail, or Tuta, or an internet-provider mailbox such as `@sbcglobal.net`, `@bellsouth.net`, `@cox.net`, `@suddenlink.net`, `@rr.com`, `@netzero.net`, or `@blueyonder.co.uk`, Whitelist Guide keeps track of platform migrations and legacy domains so you always land on the right instructions.

      Notice a menu change or missing provider? Readers help keep the directory sharp through the one-click **Report outdated guide** button at the bottom of every guide and the [Other Email Providers](/other/) request form.
  - type: split-callout
    compact: true
    subtitle: Built for newsletters, apps & organizations
    content: |
      ## Send emails your audience cannot afford to miss?

      If you publish a newsletter, run a SaaS app or online store, or send community updates, maintaining safelisting docs for dozens of changing email providers is a losing battle.

      Link your subscribers or customers to Whitelist Guide with our free `?sender=` URL parameter. Your exact sending email address is inserted directly into every step—with a one-tap **Copy** button—making it effortless for readers to add you as a safe sender and boosting inbox placement.
    button:
      text: Get your custom whitelist link →
      href: /senders/
      variant: primary
    figure_icon: "📨"
    figure_name: Personalized for your address
    figure_subtitle: One free URL inserts your sending address and a click-to-copy badge into all 39+ email provider guides.
    figure_variant: primary
---
