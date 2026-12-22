import * as React from "react";
import { cn } from "../utils";

export interface AppBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Menu or back button, before the brand */
  leading?: React.ReactNode;
  /** Logo or page title */
  brand: React.ReactNode;
  /** Account menu, notifications and other actions, at the far end */
  actions?: React.ReactNode;
  /** `brand` uses the navy sidebar colors */
  variant?: "surface" | "brand";
  /** Keep the bar in view while the page scrolls */
  sticky?: boolean;
}

/**
 * Bar across the top of an app. Children sit between the brand and actions.
 *
 * @example
 * ```tsx
 * <AppBar brand="Congregation" actions={<Button size="sm">Add member</Button>}>
 *   <NavigationMenu items={items} />
 * </AppBar>
 * ```
 */
const AppBar = ({
  leading,
  brand,
  actions,
  variant = "surface",
  sticky = false,
  className,
  children,
  ...props
}: AppBarProps) => (
  <header
    className={cn(
      "flex min-h-14 w-full items-center gap-4 border-b px-4",
      variant === "brand"
        ? "border-[var(--st-sidebar-border,#1A2F4A)] bg-[var(--st-sidebar-bg,#0D1B2E)] text-[var(--st-sidebar-fg,#F5EED8)]"
        : "border-border bg-surface text-foreground",
      sticky && "sticky top-0 z-40",
      className
    )}
    {...props}
  >
    {leading}
    <div className="flex shrink-0 items-center gap-2 font-semibold">{brand}</div>
    <div className="flex min-w-0 flex-1 items-center">{children}</div>
    {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
  </header>
);
AppBar.displayName = "AppBar";

export { AppBar };
