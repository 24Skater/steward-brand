---
"@steward-apps/ui": minor
---

Fixes from a full review of the library.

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
