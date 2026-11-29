---
name: How to whitelist in Sonic Webmail
meta_title: How to whitelist in Sonic Webmail
meta_description: If you're using webmail from Sonic and email messages are
  ending up in your Spam folder that you don't want there, you can add email
  addresses to your...
permalink: /sonic/
blocks:
  - type: include
    file: sender-banner.html
  - type: split-html
    compact: true
    content: >-
      # How to whitelist in Sonic Webmail


      If you're using webmail from [Sonic](https://members.sonic.net/) and email
      messages are ending up in your Spam folder that you don't want there, you
      can add email addresses to your trusted senders list (also known as a
      white list or safe sender list) to keep that from happening. Messages sent
      from your senders on your whitelist will not be sent to your Spam folder.
    figure_html: <nav class="table-of-contents" data-toc-levels="2,3"><h2
      class="toc-title">On this page</h2></nav>
  - type: markdown
    compact: true
    content: |-
      ## Add an email address to the whitelist

      Sonic uses spam filtering services from [SpamAssassin](https://help.sonic.com/hc/en-us/articles/236009908-SpamAssassin). To keep desired messages out of your spam folder, you can whitelist specific email addresses. To access your whitelist entries:

      1. Sign into your [Sonic mailbox](https://members.sonic.net/)
      2. Select **Email**
      3. Select **Spam Filtering**
      4. Under **Whitelists/Blacklists**, next to **Whitelist From** enter the email address of desired sender
      5. Select the **Add Whitelist Entry** button

      ![Sonic-Whitelist-Email](/images/guides/sonic-1-sonic-whitelist-email.png)

      With the email address added to your whitelist, new email received from that sender will be delivered to your inbox!
  - type: markdown
    compact: true
    content: |-
      ## Whitelist a subject

      You can also prevent email messages with certain keywords in the subject line from being sent to spam. This is useful if you expect to receive automated messages with similar subject lines, but from different senders.

      1. Sign into your [Sonic mailbox](https://members.sonic.net/)
      2. Select **Email**
      3. Select **Spam Filtering**
      4. Under **Whitelists/Blacklists**, next to **Whitelist Subject** the word(s) or phrase in the subject line of email messages you want to whitelist

      ![Sonic-Whitelist-Subject](/images/guides/sonic-2-sonic-whitelist-subject.png)
  - type: snippet
    reference: guide-feedback
---
