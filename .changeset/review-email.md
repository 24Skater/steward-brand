---
"@steward-apps/email-templates": patch
---

Security fix: `welcomeEmail` and `passwordResetEmail` now escape every value and only link to web and mail addresses (logos can also be `cid:` or `data:image/`), as `receiptEmail` already did. Before, a name containing HTML could add its own links to a real email. If you pass HTML in `welcomeMessage`, it now shows as plain text. Reset links that last 100 minutes no longer say "1.6666666666666667 hours".
