import { useState } from "react";
import { Bell, Menu } from "lucide-react";
import {
  AppBar,
  Avatar,
  AvatarFallback,
  Button,
  NavigationMenu,
  SearchBar,
} from "@steward-apps/ui";

export function Basic() {
  return (
    <AppBar
      brand="Congregation"
      actions={
        <>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell />
          </Button>
          <Avatar size="sm">
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
        </>
      }
    >
      <NavigationMenu
        className="hidden md:block"
        items={[
          { label: "People", href: "#Basic", active: true },
          { label: "Giving", href: "#Basic" },
          { label: "Events", href: "#Basic" },
        ]}
      />
    </AppBar>
  );
}

/** Navy in light and dark, from the sidebar colors. */
export function BrandColor() {
  return (
    <AppBar variant="brand" brand="StewardPOS" actions={<Button size="sm">New sale</Button>}>
      <span className="truncate text-sm opacity-80">Bookstore, Downtown</span>
    </AppBar>
  );
}

export function WithSearch() {
  const [query, setQuery] = useState("");
  return (
    <AppBar
      brand="CRM"
      actions={
        <Avatar size="sm">
          <AvatarFallback>ML</AvatarFallback>
        </Avatar>
      }
    >
      <SearchBar
        className="mx-auto max-w-md"
        placeholder="Search guests…"
        value={query}
        onValueChange={setQuery}
      />
    </AppBar>
  );
}

export function OnAPhone() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-lg border border-border">
      <AppBar
        leading={
          <Button variant="ghost" size="icon" aria-label="Open menu" className="-ml-2">
            <Menu />
          </Button>
        }
        brand="Check-in"
        actions={
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell />
          </Button>
        }
      />
      <div className="h-32" />
    </div>
  );
}
