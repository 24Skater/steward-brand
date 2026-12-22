import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./DropdownMenu";

export interface NavigationLink {
  label: string;
  href: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface NavigationItem {
  label: string;
  /** Destination. Leave out when `items` is set. */
  href?: string;
  active?: boolean;
  /** Turns the entry into a menu of links */
  items?: NavigationLink[];
}

export interface NavigationMenuProps {
  items: NavigationItem[];
  orientation?: "horizontal" | "vertical";
  /** Names the landmark for screen readers */
  "aria-label"?: string;
  className?: string;
}

const itemClasses =
  "relative inline-flex h-9 items-center gap-1 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-surface-muted data-[state=open]:text-foreground";

const activeClasses =
  "text-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary";

/**
 * Site or app navigation, with optional menus of links
 *
 * @example
 * ```tsx
 * <NavigationMenu
 *   items={[
 *     { label: "Home", href: "/", active: true },
 *     { label: "Ministries", items: [{ label: "Kids", href: "/kids" }] },
 *   ]}
 * />
 * ```
 */
const NavigationMenu = ({
  items,
  orientation = "horizontal",
  className,
  "aria-label": ariaLabel = "Main",
}: NavigationMenuProps) => (
  <nav aria-label={ariaLabel} className={className}>
    <ul className={cn("flex gap-1", orientation === "vertical" ? "flex-col" : "items-center")}>
      {items.map((item) => (
        <li key={item.label}>
          {item.items?.length ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  itemClasses,
                  "group",
                  item.active && activeClasses,
                  orientation === "vertical" && "w-full justify-between"
                )}
              >
                {item.label}
                <ChevronDown
                  aria-hidden="true"
                  className="size-3.5 transition-transform group-data-[state=open]:rotate-180"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72 p-2">
                {item.items.map((link) => (
                  <DropdownMenuItem key={link.href} asChild className="items-start gap-3 p-3">
                    <a href={link.href}>
                      {link.icon && (
                        <span className="mt-0.5 shrink-0 text-muted-foreground [&_svg]:size-5">
                          {link.icon}
                        </span>
                      )}
                      <span>
                        <span className="block font-medium">{link.label}</span>
                        {link.description && (
                          <span className="block text-xs text-muted-foreground">
                            {link.description}
                          </span>
                        )}
                      </span>
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <a
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                itemClasses,
                item.active && activeClasses,
                orientation === "vertical" && "w-full"
              )}
            >
              {item.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  </nav>
);
NavigationMenu.displayName = "NavigationMenu";

export { NavigationMenu };
