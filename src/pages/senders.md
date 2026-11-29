---
name: Email senders
meta_title: Email senders
meta_description: Share Whitelist.Guide with your recipients and use the ?sender= URL parameter to insert your sending email address directly into our guides.
permalink: /senders/
eleventyNavigation:
  key: Email senders
  order: 2
blocks:
  - type: hero
    compact: true
    content: |
      # Email senders

      Help your recipients keep your marketing and transactional messages out of their spam folder.
  - type: markdown
    content: |
      If your organization sends marketing campaign or transaction email, use Whitelist.Guide to provide easy-to-follow instructions to your customers to help ensure your messages make it to the inbox. Our guides are kept updated as providers change the process and better methods are added when discovered.

      Use the HTML code snippet below in your email messages to provide a web link your customers can follow to read our guides.
  - type: code-block
    filename: whitelist-link.html
    language: html
    code: |
      <p>To ensure you receive our messages, <a href="https://whitelist.guide/" target="_blank" rel="noopener">add us to your email contacts or whitelist</a>.</p>
  - type: markdown
    content: |
      ## Use a custom URL to insert your sending email address into our guides

      Use our URL parameter when sending your customers to Whitelist.Guide to have your specific sending email address appear in our guides.

      ### Custom email address URL parameter

      ```text
      https://whitelist.guide/?sender=sender@domain.com
      ```

      Replace `sender@domain.com` with the email address you use to send email to your customers and it will appear in our guides!

      ### Example

      **Without custom email address replacement parameter**:

      > Step #4: In the email address field, enter **the sender's email address**

      **With custom email address replacement parameter**:

      > Step #4: In the email address field, enter **sender@domain.com**

      Live example: [See the Gmail instruction page with the email address set to "sender@domain.com"](/gmail/?sender=sender@domain.com).
---
