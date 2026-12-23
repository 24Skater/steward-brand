# @steward-apps/tokens

## 1.6.0

### Minor Changes

- eb302a5: Make faint text readable in every product theme (WCAG AA, 4.5:1).

  - Links in the Congregation, CRM, point of sale, VBS and Website themes use the new `goldText` (`#7A5A10`). The old gold was 2.3 to 2.6:1.
  - Sidebar section titles are brighter in the Congregation, Accounting, CRM and point of sale themes.
  - Muted text is slightly darker in all but the Display theme, whose link blue is slightly darker instead.

- 277f2a9: Focus rings are easy to see on light pages in every product theme, using the new `goldRing` color. The VBS theme puts navy text on its orange accent instead of white, which was too faint to read.

## 1.5.0

### Minor Changes

- bb0455b: Add five chart colors, `--st-chart1` to `--st-chart5`, chosen for light and dark and checked for color blindness.

  Fix the JavaScript entry point. `@steward-apps/tokens` shipped TypeScript syntax in `tokens.js`, so importing it failed.

- bb0455b: Make dark mode work with product themes. Before, a product's light colors stayed on in dark mode. Now every app shares the navy dark surfaces and keeps its own sidebar, and CRM, Display, Table and VBS have a brighter accent for dark mode. **Apps that already offer dark mode with a product theme will look different.**

  Make the status colors readable:

  - Success in light mode is `#15803D`. White text on it now passes 4.5 to 1.
  - Danger in dark mode is `#F87171` with dark text on it. It passes as text and as a button.

  Steward Navy is `#0D1B2E` everywhere, as the brand guide says. `color.brand.navy` was `#1B2A41`.

## 1.4.0

### Minor Changes

- ac8a97b: Add the Display product theme (`@steward-apps/tokens/themes/display`, `data-product="display"`): warm parchment admin, violet accent, and darker borders and muted text than ChMS so drop zones and secondary copy clear WCAG on a signage editor.

## 1.2.0

### Minor Changes

- 7b13312: Export the accounting, crm and website product themes. All three were built to
  `dist/themes/*.css` but missing from the package `exports` map, so no app could
  import them.

## 1.1.0

### Minor Changes

- 1a30196: Add new UI components, product themes, and email template

  **@steward-apps/ui**: Add Sidebar (with SidebarHeader, SidebarContent, SidebarFooter, SidebarSection, SidebarSectionTitle, SidebarLink, SidebarSeparator), Pagination, Breadcrumb, Spinner, Combobox, CurrencyInput, and AuthLayout components

  **@steward-apps/tokens**: Add product themes for Accounting, CRM, Website, and Register

  **@steward-apps/email-templates**: Add passwordResetEmail template with expiry notice and security callout

## 1.0.0

### Major Changes

- Initial stable release of the Steward design system.

  - Kingdom Gold `#E8B847` as brand primary with WCAG AA-compliant dark ink on gold
  - Warm navy dark mode palette replacing pure black
  - Per-product semantic theme layer: `chms`, `table`, `vbs`
  - Georgia display font (`--st-font-display`) at heading-xl scale
  - `ConfirmDialog` component for irreversible actions (Radix AlertDialog)
  - 10 church ministry icons in `@steward-apps/icons`
  - Tailwind v4 compatible
  - XSS-safe email templates
