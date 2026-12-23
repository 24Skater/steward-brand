# @steward-apps/email-templates

## 0.2.2

### Patch Changes

- 277f2a9: Security fix: `welcomeEmail` and `passwordResetEmail` now escape every value and only link to web and mail addresses (logos can also be `cid:` or `data:image/`), as `receiptEmail` already did. Before, a name containing HTML could add its own links to a real email. If you pass HTML in `welcomeMessage`, it now shows as plain text. Reset links that last 100 minutes no longer say "1.6666666666666667 hours".

## 0.2.1

### Patch Changes

- bb0455b: Use the brand guide's Steward Navy, `#0D1B2E`.

## 0.2.0

### Minor Changes

- 1a30196: Add new UI components, product themes, and email template

  **@steward-apps/ui**: Add Sidebar (with SidebarHeader, SidebarContent, SidebarFooter, SidebarSection, SidebarSectionTitle, SidebarLink, SidebarSeparator), Pagination, Breadcrumb, Spinner, Combobox, CurrencyInput, and AuthLayout components

  **@steward-apps/tokens**: Add product themes for Accounting, CRM, Website, and Register

  **@steward-apps/email-templates**: Add passwordResetEmail template with expiry notice and security callout
