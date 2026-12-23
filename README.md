<div align="center">

<br>

<img src="assets/readme-hero.svg" alt="Steward Brand — the design tokens, React components and ministry icons shared by every Steward application" width="100%">

<br><br>

<a href="https://github.com/24Skater/steward-brand/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/24Skater/steward-brand/ci.yml?style=flat-square&label=CI&labelColor=0D1B2E&color=E8B847" alt="CI"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-E8B847?style=flat-square&labelColor=0D1B2E" alt="MIT licence"></a>
<a href="https://24skater.github.io/steward-brand/"><img src="https://img.shields.io/badge/brand%20kit-live-6B7A8D?style=flat-square&labelColor=0D1B2E" alt="Live brand kit site"></a>

<br><br>

[![tokens](https://img.shields.io/npm/v/@steward-apps/tokens?style=flat-square&label=%40steward-apps%2Ftokens&labelColor=0D1B2E&color=6B7A8D)](https://www.npmjs.com/package/@steward-apps/tokens)
[![ui](https://img.shields.io/npm/v/@steward-apps/ui?style=flat-square&label=%40steward-apps%2Fui&labelColor=0D1B2E&color=6B7A8D)](https://www.npmjs.com/package/@steward-apps/ui)
[![icons](https://img.shields.io/npm/v/@steward-apps/icons?style=flat-square&label=%40steward-apps%2Ficons&labelColor=0D1B2E&color=6B7A8D)](https://www.npmjs.com/package/@steward-apps/icons)
[![email-templates](https://img.shields.io/npm/v/@steward-apps/email-templates?style=flat-square&label=%40steward-apps%2Femail-templates&labelColor=0D1B2E&color=6B7A8D)](https://www.npmjs.com/package/@steward-apps/email-templates)

<br><br>

**[Quick start](#quick-start)** &nbsp;·&nbsp;
**[What's in the box](#whats-in-the-box)** &nbsp;·&nbsp;
**[Product themes](#product-themes)** &nbsp;·&nbsp;
**[Brand guide](#brand-guide)** &nbsp;·&nbsp;
**[Brand kit site](https://24skater.github.io/steward-brand/)**

<br>

</div>

---

## Contents

- [Design System in Action](#design-system-in-action)
- [What's in the Box](#whats-in-the-box)
- [Token Pipeline](#token-pipeline)
- [Product Themes](#product-themes)
- [Quick Start](#quick-start)
- [Using Tokens](#using-tokens)
- [Using Components](#using-components)
- [Email Templates](#email-templates)
- [Brand Guide](#brand-guide)
- [Development](#development)
- [Contributing](#contributing)

**Deep dives:** [Brand Identity](docs/brand-identity.md) · [Token Architecture](docs/token-architecture.md) · [Product Themes](docs/product-themes.md) · [README Standard](docs/readme-standard.md)

---

## Design System in Action

The **[brand kit site](https://24skater.github.io/steward-brand/)** has a page for every component, with live examples in light and dark, options, code and search. Its [examples](https://24skater.github.io/steward-brand/examples/) are whole app screens with a switch that explains each part, and its [emails](https://24skater.github.io/steward-brand/emails/) are shown as they arrive. It also covers the foundations, product themes, [release history](https://24skater.github.io/steward-brand/releases/) and [how to use the kit for your own church](https://24skater.github.io/steward-brand/your-church/).

The Congregation example, in light and dark:

<table>
<tr>
<td width="50%">
<img src="assets/screenshots/congregation-light-1280x720.png" alt="Congregation dashboard in light mode" />
</td>
<td width="50%">
<img src="assets/screenshots/congregation-dark-1280x720.png" alt="Congregation dashboard in dark mode" />
</td>
</tr>
<tr>
<td align="center"><sub>Light mode</sub></td>
<td align="center"><sub>Dark mode</sub></td>
</tr>
</table>

The auth layout ships as a composable React component — drop it in and both themes work out of the box:

<table>
<tr>
<td width="50%">
<img src="assets/screenshots/sign-in-light-1280x720.png" alt="Sign-in page in light mode" />
</td>
<td width="50%">
<img src="assets/screenshots/sign-in-dark-1280x720.png" alt="Sign-in page in dark mode" />
</td>
</tr>
<tr>
<td align="center"><sub>Light mode</sub></td>
<td align="center"><sub>Dark mode</sub></td>
</tr>
</table>

---

## What's in the Box

Six packages — one shared design language across every Steward product:

| Package                                                     | npm                                                                                                                                                              | Contents                                                   | Key exports                                                     |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------- |
| [`@steward-apps/tokens`](packages/tokens)                   | [![npm](https://img.shields.io/npm/v/@steward-apps/tokens?style=flat-square&color=0D1B2E)](https://www.npmjs.com/package/@steward-apps/tokens)                   | DTCG design tokens compiled to CSS variables, JS, and JSON | `tokens.css`, `tokens.js`, `themes/*.css`                       |
| [`@steward-apps/ui`](packages/ui)                           | [![npm](https://img.shields.io/npm/v/@steward-apps/ui?style=flat-square&color=0D1B2E)](https://www.npmjs.com/package/@steward-apps/ui)                           | 60+ React components built on Radix UI + Tailwind v4       | `Button`, `Sidebar`, `Pagination`, `Combobox`, `AppSwitcher`, … |
| [`@steward-apps/icons`](packages/icons)                     | [![npm](https://img.shields.io/npm/v/@steward-apps/icons?style=flat-square&color=0D1B2E)](https://www.npmjs.com/package/@steward-apps/icons)                     | Ministry-specific SVG icon set                             | `GivingIcon`, `AttendanceIcon`, `PrayerIcon`, …                 |
| [`@steward-apps/email-templates`](packages/email-templates) | [![npm](https://img.shields.io/npm/v/@steward-apps/email-templates?style=flat-square&color=0D1B2E)](https://www.npmjs.com/package/@steward-apps/email-templates) | Inline-style HTML email templates                          | `welcomeEmail`, `receiptEmail`, `passwordResetEmail`            |
| [`@steward-apps/eslint-config`](packages/eslint-config)     | [![npm](https://img.shields.io/npm/v/@steward-apps/eslint-config?style=flat-square&color=0D1B2E)](https://www.npmjs.com/package/@steward-apps/eslint-config)     | Shared ESLint configuration                                | `base`, `react`                                                 |
| [`@steward-apps/tsconfig`](packages/tsconfig)               | [![npm](https://img.shields.io/npm/v/@steward-apps/tsconfig?style=flat-square&color=0D1B2E)](https://www.npmjs.com/package/@steward-apps/tsconfig)               | Shared TypeScript configurations                           | `base.json`, `library.json`, `react.json`                       |

---

## Token Pipeline

Tokens are written once in [DTCG format](https://design-tokens.github.io/community-group/format/) and compiled to every output format the platform needs:

```mermaid
graph LR
    A["src/tokens.dtcg.json<br/>color · space · radius · shadow"] --> B["build-tokens.ts"]
    C["src/themes/products/*.json<br/>one file per product"] --> B
    B --> D["dist/tokens.css<br/>:root CSS variables"]
    B --> E["dist/tokens.js<br/>JS / TS map"]
    B --> F["dist/themes/*.css<br/>per-product overrides"]
    D --> G["Your App"]
    F --> G
```

The CSS output covers both light and dark mode automatically — no JavaScript required:

```css
/* Base layer: dist/tokens.css */
:root {
  --st-primary: #e8b847; /* Kingdom Gold */
  --st-fg: #0d1b2e; /* Navy foreground */
  --st-bg: #faf7f2; /* Parchment background */
  --st-surface: #ffffff; /* Card / panel surface */
  --st-border: #ddd0a8;
  --st-muted: #6b7a8d;
}

.dark {
  --st-fg: #f5eed8;
  --st-bg: #060f1a;
  --st-surface: #0d1b2e;
  --st-border: #1a2f4a;
  --st-muted: #8a7a5c;
}
```

New theme files dropped into `packages/tokens/src/themes/products/` are auto-discovered at build time — no script changes needed.

---

## Product Themes

One token foundation, six product surfaces. Each theme scopes a handful of CSS variable overrides — everything else inherits from the base layer:

<table>
<tr>
<td width="50%">
<img src="assets/screenshots/congregation-light-1280x720.png" alt="Congregation theme" />
<p align="center"><strong>ChMS</strong> &nbsp;—&nbsp; <sub>Warm navy · parchment · Kingdom Gold</sub></p>
</td>
<td width="50%">
<img src="assets/screenshots/accounting-light-1280x720.png" alt="Accounting theme" />
<p align="center"><strong>Accounting</strong> &nbsp;—&nbsp; <sub>Cool slate · Kingdom Gold</sub></p>
</td>
</tr>
<tr>
<td width="50%">
<img src="assets/screenshots/crm-light-1280x720.png" alt="CRM theme" />
<p align="center"><strong>CRM</strong> &nbsp;—&nbsp; <sub>Warm stone · Kingdom Gold</sub></p>
</td>
<td width="50%">
<img src="assets/screenshots/pos-light-1280x720.png" alt="Point of sale theme" />
<p align="center"><strong>Point of Sale</strong> &nbsp;—&nbsp; <sub>High-contrast · transaction-focused</sub></p>
</td>
</tr>
</table>

<table>
<tr>
<td width="50%">
<img src="assets/screenshots/website-light-1280x720.png" alt="Website theme" />
<p align="center"><strong>Website</strong> &nbsp;—&nbsp; <sub>Full brand parchment</sub></p>
</td>
<td width="50%">
<img src="assets/screenshots/vbs-light-1280x720.png" alt="VBS theme" />
<p align="center"><strong>VBS</strong> &nbsp;—&nbsp; <sub>Warm and bright · for summer volunteers</sub></p>
</td>
</tr>
</table>

Apply a theme with one import and one attribute:

```html
<link rel="stylesheet" href="@steward-apps/tokens/themes/chms" />
<body data-product="chms">
  <!-- all --st-* variables now reflect the ChMS palette -->
</body>
```

| Theme file              | Product                  | Palette                               |
| ----------------------- | ------------------------ | ------------------------------------- |
| `themes/chms.css`       | Church Management        | Navy sidebar, parchment, Kingdom Gold |
| `themes/accounting.css` | Finance / Ledger         | Cool slate, blue accent               |
| `themes/crm.css`        | Contacts / Relationships | Warm stone, emerald accent            |
| `themes/register.css`   | Point of Sale            | High-contrast transaction UI          |
| `themes/vbs.css`        | Youth / VBS              | Vibrant, playful                      |
| `themes/website.css`    | Public marketing site    | Full parchment brand                  |

---

## Quick Start

**Requirements:** Node.js 20+ · pnpm 9+

```bash
git clone https://github.com/24Skater/steward-brand.git
cd steward-brand
pnpm install && pnpm build
```

To install individual packages in your app:

```bash
pnpm add @steward-apps/tokens @steward-apps/ui
```

<details>
<summary>Installing individual packages</summary>

```bash
# Tokens only (CSS variables, no React dependency)
pnpm add @steward-apps/tokens

# UI components (requires React 18+ and Tailwind v4)
pnpm add @steward-apps/ui

# Ministry icons
pnpm add @steward-apps/icons

# Email templates (framework-agnostic HTML strings)
pnpm add @steward-apps/email-templates
```

</details>

---

## Using Tokens

```css
/* 1. Base token layer — light and dark mode variables */
@import "@steward-apps/tokens/dist/tokens.css";

/* 2. Optional: load a product theme */
@import "@steward-apps/tokens/themes/chms";
```

```tsx
/* Tokens are plain CSS variables — use them anywhere */
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "var(--st-surface)",
        border: "1px solid var(--st-border)",
        borderRadius: "8px",
        padding: "1.5rem",
      }}
    >
      <p style={{ color: "var(--st-muted)", fontSize: "0.875rem" }}>{label}</p>
      <p style={{ color: "var(--st-fg)", fontSize: "1.5rem", fontWeight: 600 }}>{value}</p>
    </div>
  );
}
```

Or import the typed JavaScript map:

```ts
import { tokens } from "@steward-apps/tokens";

tokens.color.brand.gold; // "#E8B847"
tokens.color.brand.navy; // "#0D1B2E"
tokens.spacing["6"]; // "24px"
```

Configure Tailwind to reference the same variables:

```js
// tailwind.config.js
import stewardPreset from "@steward-apps/ui/tailwind.preset";

export default {
  presets: [stewardPreset],
};
```

Then load it from your stylesheet:

```css
/* app.css */
@import "@steward-apps/ui/styles";

/* Tailwind v4: load the preset, and scan the library for class names */
@config "../tailwind.config.js";
@source "../node_modules/@steward-apps/ui/dist";
```

---

## Using Components

```bash
pnpm add @steward-apps/ui
```

```tsx
import "@steward-apps/ui/styles";
import { Button, Input, Card, CardContent, Pagination, Combobox } from "@steward-apps/ui";
import { useState } from "react";

export function MemberSearch() {
  const [page, setPage] = useState(1);
  const [ministry, setMinistry] = useState("");

  return (
    <Card>
      <CardContent className="space-y-4">
        <Combobox
          options={ministries}
          value={ministry}
          onChange={setMinistry}
          placeholder="Filter by ministry…"
        />
        <Input type="search" placeholder="Search members…" />
        <Button>Search</Button>
        <Pagination totalPages={12} currentPage={page} onPageChange={setPage} />
      </CardContent>
    </Card>
  );
}
```

### Sidebar

The sidebar system reads from `--st-sidebar-*` CSS variables so it adopts each product theme automatically:

```tsx
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarSection,
  SidebarSectionTitle,
  SidebarLink,
  SidebarSeparator,
} from "@steward-apps/ui";
import { Users, DollarSign, Calendar, Settings } from "lucide-react";

export function AppSidebar({ path }: { path: string }) {
  return (
    <Sidebar>
      <SidebarHeader>
        <img src="/mark.svg" alt="Steward" width={28} />
        <span className="font-semibold">Steward · ChMS</span>
      </SidebarHeader>

      <SidebarContent>
        <SidebarSection>
          <SidebarSectionTitle>Ministry</SidebarSectionTitle>
          <SidebarLink href="/members" icon={<Users />} active={path === "/members"}>
            Members
          </SidebarLink>
          <SidebarLink href="/giving" icon={<DollarSign />} active={path === "/giving"}>
            Giving
          </SidebarLink>
          <SidebarLink href="/events" icon={<Calendar />} active={path === "/events"}>
            Events
          </SidebarLink>
        </SidebarSection>

        <SidebarSeparator />

        <SidebarSection>
          <SidebarLink href="/settings" icon={<Settings />} active={path === "/settings"}>
            Settings
          </SidebarLink>
        </SidebarSection>
      </SidebarContent>

      <SidebarFooter>
        <span className="text-sm">Pastor James</span>
      </SidebarFooter>
    </Sidebar>
  );
}
```

<details>
<summary>Core component reference</summary>

Every component, with examples: [https://24skater.github.io/steward-brand/components/](https://24skater.github.io/steward-brand/components/)

**Layout**

| Component                                                               | Description                |
| ----------------------------------------------------------------------- | -------------------------- |
| `AuthLayout` `AuthForm` `AuthPanel` `AuthDivider`                       | Login / sign-up page shell |
| `Sidebar` `SidebarHeader` `SidebarContent` `SidebarFooter`              | App navigation sidebar     |
| `SidebarSection` `SidebarSectionTitle` `SidebarLink` `SidebarSeparator` | Sidebar internals          |

**Forms**

| Component                                             | Description                                        |
| ----------------------------------------------------- | -------------------------------------------------- |
| `Button`                                              | Primary, outline, ghost, destructive variants      |
| `Input` `Textarea` `Label` `FormField` `FormFieldRow` | Text inputs and field wrappers                     |
| `Select`                                              | Native-enhanced select via Radix UI                |
| `Checkbox` `Switch`                                   | Toggle controls                                    |
| `CurrencyInput`                                       | Locale-aware currency field with format-on-blur    |
| `Combobox`                                            | Searchable select — no external popover dependency |

**Feedback & Overlay**

| Component                               | Description                            |
| --------------------------------------- | -------------------------------------- |
| `Alert` `AlertTitle` `AlertDescription` | Inline status banners                  |
| `Badge`                                 | Colored status labels                  |
| `Toast` `ToastProvider` `ToastViewport` | Notification toasts                    |
| `Spinner`                               | Accessible loading indicator (xs – xl) |
| `Skeleton` `Progress`                   | Loading states                         |
| `Dialog` `ConfirmDialog`                | Modal dialogs                          |
| `Tooltip`                               | Hover / focus tooltips                 |

**Data Display**

| Component                                                               | Description                    |
| ----------------------------------------------------------------------- | ------------------------------ |
| `Table` `TableHeader` `TableBody` `TableRow` `TableCell` `TableCaption` | Data table                     |
| `Pagination`                                                            | Ellipsis-aware page navigation |

**Navigation**

| Component                                     | Description                                |
| --------------------------------------------- | ------------------------------------------ |
| `Tabs` `TabsList` `TabsTrigger` `TabsContent` | Horizontal tab panels                      |
| `DropdownMenu`                                | Accessible dropdown via Radix UI           |
| `Breadcrumb`                                  | Path trail with aria-current               |
| `AppSwitcher`                                 | Move between the Steward apps a church has |

**Containers**

| Component                                      | Description                        |
| ---------------------------------------------- | ---------------------------------- |
| `Card` `CardHeader` `CardContent` `CardFooter` | Surface containers                 |
| `Avatar` `AvatarImage` `AvatarFallback`        | User avatar with fallback initials |

</details>

---

## Email Templates

See them on the [brand kit site](https://24skater.github.io/steward-brand/emails/).

Framework-agnostic — every template returns a plain HTML string you pass directly to any email provider:

```bash
pnpm add @steward-apps/email-templates
```

```ts
import { welcomeEmail, receiptEmail, passwordResetEmail } from "@steward-apps/email-templates";

// New member onboarding
const welcome = welcomeEmail({
  organizationName: "Grace Community Church",
  recipientName: "Sarah",
  ctaUrl: "https://app.steward.com/onboarding",
});

// Giving receipt
const receipt = receiptEmail({
  organizationName: "Grace Community Church",
  recipientName: "John",
  receiptNumber: "RCP-4521",
  date: "June 15, 2026",
  items: [{ description: "General fund", amount: "$150.00" }],
  total: "$150.00",
});

// Password reset
const reset = passwordResetEmail({
  organizationName: "Grace Community Church",
  recipientName: "Sarah",
  resetUrl: "https://app.steward.com/reset?token=abc123",
  expiresInMinutes: 60,
  supportEmail: "help@gracechurch.com",
});

// Every value is escaped, so names and messages are shown as plain text.

// Pass to any provider — Resend, Postmark, SendGrid, Nodemailer, etc.
await resend.emails.send({ to, subject, html: welcome });
```

| Template       | Function               | Required props                                                                      |
| -------------- | ---------------------- | ----------------------------------------------------------------------------------- |
| Welcome        | `welcomeEmail()`       | `organizationName` · `recipientName` · `ctaUrl`                                     |
| Giving Receipt | `receiptEmail()`       | `organizationName` · `recipientName` · `receiptNumber` · `date` · `items` · `total` |
| Password Reset | `passwordResetEmail()` | `organizationName` · `recipientName` · `resetUrl`                                   |

---

## Brand Guide

### Color Palette

|                                              Swatch                                               | Token          | Value     | Use                                 |
| :-----------------------------------------------------------------------------------------------: | -------------- | --------- | ----------------------------------- |
| ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20%20%20%20%20-0D1B2E?style=for-the-badge) | `--st-fg`      | `#0D1B2E` | Foreground · Navy                   |
| ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20%20%20%20%20-E8B847?style=for-the-badge) | `--st-primary` | `#E8B847` | Kingdom Gold · actions · highlights |
| ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20%20%20%20%20-FAF7F2?style=for-the-badge) | `--st-bg`      | `#FAF7F2` | Parchment · page background         |
| ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20%20%20%20%20-FFFFFF?style=for-the-badge) | `--st-surface` | `#FFFFFF` | Card · panel surface                |
| ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20%20%20%20%20-DDD0A8?style=for-the-badge) | `--st-border`  | `#DDD0A8` | Borders                             |
| ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20%20%20%20%20-6B7A8D?style=for-the-badge) | `--st-muted`   | `#6B7A8D` | Secondary text                      |

Dark mode inverts the surface and background tokens on `.dark` automatically — no per-component overrides needed.

### Typography

**Inter** across all products. `Inter, system-ui, -apple-system, sans-serif`

| Scale   | Size | Weight | Where it's used        |
| ------- | ---- | ------ | ---------------------- |
| Display | 36px | 700    | Hero headlines         |
| H1      | 30px | 600    | Page titles            |
| H2      | 24px | 600    | Section headers        |
| H3      | 20px | 500    | Card titles            |
| Body    | 16px | 400    | Primary content        |
| Small   | 14px | 400    | Secondary text, labels |
| Caption | 12px | 400    | Metadata, timestamps   |

### Logo System

<table>
<tr>
<td align="center" width="25%">
<br>
<img alt="Steward Mark" src="assets/logo/steward-mark.svg" width="56">
<br><br>
<strong>Mark</strong><br>
<sub>Favicons · app icons</sub>
<br><br>
</td>
<td align="center" width="25%">
<br>
<img alt="Steward Wordmark" src="assets/logo/steward-wordmark.svg" width="110">
<br><br>
<strong>Wordmark</strong><br>
<sub>Space-constrained headers</sub>
<br><br>
</td>
<td align="center" width="25%">
<br>
<img alt="Steward Lockup Horizontal" src="assets/logo/steward-lockup-horizontal.svg" width="150">
<br><br>
<strong>Horizontal lockup</strong><br>
<sub>Marketing · headers</sub>
<br><br>
</td>
<td align="center" width="25%">
<br>
<img alt="Steward Stacked Lockup" src="assets/logo/steward-lockup-stacked.svg" width="80">
<br><br>
<strong>Stacked lockup</strong><br>
<sub>Square / social formats</sub>
<br><br>
</td>
</tr>
</table>

**Logo rules:** maintain clear space equal to the mark height on all sides · minimum wordmark width 120px · never stretch, rotate, recolor, or add effects.

### Product Naming

In app headers, use the dot-separator format: `Steward · Congregation`

| Product           | Name                 | Not                                   |
| ----------------- | -------------------- | ------------------------------------- |
| Church Management | Steward Congregation | ChMS is fine as a subtitle            |
| Point of Sale     | StewardPOS           | ~~Steward Register~~, ~~Steward POS~~ |
| Food Orders       | Steward Table        | —                                     |
| Youth Programming | Steward VBS          | —                                     |
| Finance / Ledger  | Steward Accounting   | —                                     |
| Contacts          | Steward CRM          | —                                     |
| Marketing Site    | Steward Website      | —                                     |

**"Register" was rejected for the point of sale** because it collides with VBS
registration. The theme file is still named `themes/products/register.json`:
that is a rename with real blast radius across four repositories, not a naming
decision, and it stays until someone does the migration properly.

Full rules, including how a README presents all of this, in
[readme-standard.md](docs/readme-standard.md).

### Voice & Tone

Speak like a helpful teammate — not enterprise software.

| Write this                  | Not this                                                     |
| --------------------------- | ------------------------------------------------------------ |
| "Saved."                    | "Your changes have been successfully saved to the database." |
| "Member updated."           | "Member record modification complete."                       |
| "Add an email to continue." | "Error: Required field 'email' is empty."                    |
| "Payment recorded."         | "Transaction #4521 has been processed."                      |

Calm. Clear. Helpful. The product fades into the background so ministry can shine.

### Favicon & App Icons

Pre-built SVG favicons live in `assets/favicon/`. Copy them to your `public/` directory:

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon-32.svg" sizes="32x32" />
<link rel="apple-touch-icon" href="/apple-touch-icon.svg" />
<link rel="manifest" href="/site.webmanifest" />
```

---

## Development

### Monorepo Commands

```bash
pnpm build            # Build all packages
pnpm dev              # Watch all packages
pnpm dev:docs         # Run the brand kit site locally
pnpm typecheck        # Type-check all packages
pnpm lint             # Lint all packages
pnpm format           # Format with Prettier
```

### Testing

```bash
# Unit tests — Vitest + Testing Library
pnpm test

# With coverage report (threshold: 95%)
pnpm test:coverage

# Interactive test UI
pnpm --filter @steward-apps/ui test:ui

# Product themes in light and dark, in a real browser (needs pnpm build:tokens)
pnpm test:themes
```

| Suite                | Framework                | Coverage                                 |
| -------------------- | ------------------------ | ---------------------------------------- |
| Component unit tests | Vitest + Testing Library | 80+ tests in `packages/ui/src/__tests__` |
| Product themes       | Playwright               | Light and dark in `tests/e2e`            |

### Adding a Component

```bash
# 1. Create the component
touch packages/ui/src/components/MyComponent.tsx

# 2. Export it from the package index
# → packages/ui/src/index.ts

# 3. Add unit tests
touch packages/ui/src/__tests__/MyComponent.test.tsx

# 4. Give it a page on the brand kit site (the docs build fails without one)
# → describe it in apps/docs/src/registry.ts
touch apps/docs/src/examples/my-component.tsx

# 5. Verify
pnpm build
pnpm test
```

### Adding a Product Theme

```bash
# 1. Create the theme JSON
touch packages/tokens/src/themes/products/my-product.json

# 2. Build — theme is auto-discovered, no script changes needed
pnpm --filter @steward-apps/tokens build

# → packages/tokens/dist/themes/my-product.css
```

---

## The Steward family

Steward is five applications on one design system — this one. Each application
runs standalone and self-hosted; what they share is everything in this
repository.

| Application                                                 | What it does                                 |
| ----------------------------------------------------------- | -------------------------------------------- |
| **[Congregation](https://github.com/24Skater/StewardChMS)** | Members, giving, worship planning, reporting |
| **[StewardPOS](https://github.com/24Skater/stewardpos)**    | Point of sale, inventory, returns            |
| **[Table](https://github.com/24Skater/steward-table)**      | Food orders, kitchen display, delivery       |
| **[VBS](https://github.com/24Skater/StewardVBS)**           | Registration, check-in, reporting            |
| **[Display](https://github.com/24Skater/steward-display)**  | Lobby screens, announcements, TV pairing     |

A change to a token here reaches all five. That is the point, and it is also the
reason a token rename is never a small change — see
[token-architecture.md](docs/token-architecture.md).

The six repositories' READMEs are held to one look by
[readme-standard.md](docs/readme-standard.md); the banners are generated by
[`scripts/readme-hero.mjs`](scripts/readme-hero.mjs) rather than drawn by hand.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before contributing.

```bash
git clone https://github.com/24Skater/steward-brand.git
cd steward-brand
pnpm install
pnpm build
pnpm test
```

For major changes — new components, theme architecture, token naming — open an issue first so the approach can be aligned before the work begins.

---

<div align="center">

<br>

<picture>
  <img alt="Steward" src="assets/logo/steward-mark.svg" width="36">
</picture>

<br>
<br>

[MIT License](./LICENSE) &nbsp;·&nbsp; Built with care for the local church.

<br>
<br>

</div>
