# @steward-apps/ui

## 1.6.0

### Minor Changes

- 277f2a9: Fixes from a full review of the library.

  **Money**

  - `CurrencyInput` reads amounts the way its `locale` writes them: "12,50" in German is 12.5, not 1250. A dot still works as the decimal mark there ("12.50"), except where it groups thousands ("1.234").
  - `CurrencyInput` only reports an amount someone typed. Tabbing through no longer turns -50 into 50.
  - `CurrencyInput` reports the amount on Enter, so submitting a form no longer sends the old one.

  **Next.js**

  - Components can be imported from server components.

  **Behavior**

  - `Snackbar` and `Toast`: an old message's timer no longer closes the next one, and each new `Snackbar` message gets its full time.
  - `ConfirmDialog`: Escape calls `onCancel`, and `onOpenChange` runs once per close.
  - `Button`: with `asChild`, `loading` and `disabled` keep the link's look and block its clicks.
  - `Tooltip` text is readable in light mode, is read by screen readers, closes on Escape and no longer sticks open.
  - `Avatar` shows its fallback when the picture is missing or fails to load.
  - `Checkbox` shows a dash, not a check, when `checked="indeterminate"`.
  - `Dialog`, `ConfirmDialog` and `DropdownMenu` scroll when they are taller than the screen.
  - `AppSwitcher` works with the arrow keys. **Its button's name now starts with the current app**, such as "Table, Switch application". Update tests that look for the exact old name.
  - `FormField` ties its help and error text to the field inside it. `Input`, `Textarea` and `SelectTrigger` set `aria-invalid` from `error`.
  - `AlertTitle` is a paragraph, not an `h5`, so it no longer breaks the page's heading order.
  - `Combobox` ignores spaces around the search, starts fresh each time and closes when you tab away.
  - `StatCard` rounds `change` and hides it when it is not a number. `Sparkline` skips values that are not numbers.
  - Smaller fixes to `Accordion`, `AuthPanel`, `ListItem`, `NavigationMenu`, `Pagination`, `Progress`, `SearchBar`, `Slider` and `ToastClose`.

  **Package**

  - `@steward-apps/tokens` is now installed for you.
  - The Tailwind preset no longer throws when imported on its own.

### Patch Changes

- Updated dependencies [eb302a5]
- Updated dependencies [277f2a9]
  - @steward-apps/tokens@1.6.0

## 1.5.0

### Minor Changes

- f4a5b3a: Add the components a full brand kit needs, each with a page on the new brand kit site:

  - **Inputs:** Autocomplete, ButtonGroup, RadioGroup, SearchBar, Slider, SpeedDial, ToggleGroup
  - **Navigation:** AppBar, Drawer, NavigationMenu, Stepper
  - **Data display:** Chat, Chip, Divider, List, TextLink, Typography
  - **Feedback:** Backdrop, Snackbar
  - **Surfaces and layout:** Accordion, Box, Carousel, Container, Grid, Stack
  - **Charts:** BarChart, DonutChart, LineChart, Sparkline, StatCard
  - **Brand moments:** Marquee, NumberTicker, Pattern, SpotlightCard

### Patch Changes

- f4a5b3a: Fix problems found while documenting every component:

  - Combobox works with the arrow keys, Enter and Escape, and returns focus to its button.
  - Progress puts `aria-label` on the progress bar itself, and has a name when none is given.
  - The Progress track and Skeleton are visible on the page background. They were the same color as it.
  - Checkbox is square again and its edge is easier to see. The small radius had made it a circle, like a radio button.
  - Alert text and Sidebar section titles have enough contrast to read.
  - Pagination buttons show a hover color.
  - `cn` no longer drops a type-scale class such as `text-h1` next to a text color.
  - The Tailwind preset includes the `popover` and `input` colors that components already used, plus `chart-1` to `chart-5` and `font-display`.

## 1.3.0

### Minor Changes

- e46b209: Add `AppSwitcher` — moving between the Steward applications a church has.

  It knows no product catalogue: the caller passes the applications, their hosts
  and what access the church has to each. A component in the shared design system
  that listed Steward's own products would put the hosted business's SKUs inside
  a package anybody can install, and would be a lie on a self-hosted install that
  runs one application and has never heard of the others.

  Applications a church cannot reach are shown greyed out with the reason rather
  than hidden, because an application that silently disappears reads as data
  loss. Read-only applications stay openable, which is the state in which getting
  in to export matters most. With one application and no console configured it
  renders nothing at all.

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
