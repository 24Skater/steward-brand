import type { ReactNode } from "react";
import { Bell, Menu, type LucideIcon } from "lucide-react";
import {
  AppBar,
  AppSwitcher,
  Avatar,
  AvatarFallback,
  Button,
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarLink,
  SidebarSection,
  SidebarSectionTitle,
} from "@steward-apps/ui";
import { examplePath, examples } from "../exampleRegistry";
import { Feature, type Note } from "./Explain";
import { href } from "./href";
import { Mark } from "./Mark";

export interface NavSection {
  title?: string;
  links: [label: string, icon: LucideIcon][];
}

interface AppShellProps {
  /** Slug of the example, to mark the open app in the switcher */
  app: string;
  nav: NavSection[];
  /** Label of the open page */
  page: string;
  /** Initials in the corner */
  user: string;
  children: ReactNode;
}

/** The notes for the parts every app shares. */
export const shellNotes: Note[] = [
  {
    id: "nav",
    title: "Sidebar",
    text: "It stays navy in light and dark mode, so people always know they're in a Steward app. Gold marks the page they're on. On a phone it becomes a drawer behind the menu button.",
    uses: ["sidebar", "drawer"],
  },
  {
    id: "apps",
    title: "App switcher",
    text: "Moves between a church's Steward apps. Open it and pick another one to see that example.",
    uses: ["app-bar", "app-switcher"],
  },
];

const Navigation = ({ app, nav, page }: Pick<AppShellProps, "app" | "nav" | "page">) => (
  <>
    <SidebarHeader className="gap-2.5 font-semibold">
      <Mark className="h-6 text-primary" />
      {examples.find((entry) => entry.slug === app)?.title}
    </SidebarHeader>
    <SidebarContent>
      {nav.map((section, index) => (
        <SidebarSection key={index}>
          {section.title && <SidebarSectionTitle>{section.title}</SidebarSectionTitle>}
          {section.links.map(([label, Icon]) => (
            <SidebarLink key={label} active={label === page} icon={<Icon />}>
              {label}
            </SidebarLink>
          ))}
        </SidebarSection>
      ))}
    </SidebarContent>
  </>
);

export const AppShell = ({ app, nav, page, user, children }: AppShellProps) => (
  <div className="flex min-h-[48rem]">
    <Feature id="nav" edge className="hidden shrink-0 lg:block">
      <Sidebar>
        <Navigation app={app} nav={nav} page={page} />
      </Sidebar>
    </Feature>
    <div className="min-w-0 flex-1">
      <AppBar
        className="min-h-16"
        leading={
          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
                <Menu />
              </Button>
            </DrawerTrigger>
            <DrawerContent side="left" className="w-60" aria-describedby={undefined}>
              <DrawerTitle className="sr-only">Menu</DrawerTitle>
              <Sidebar>
                <Navigation app={app} nav={nav} page={page} />
              </Sidebar>
            </DrawerContent>
          </Drawer>
        }
        brand={
          <Feature id="apps">
            <AppSwitcher
              currentAppKey={app}
              apps={examples
                .filter((entry) => entry.isApp || entry.slug === app)
                .map((entry) => ({
                  key: entry.slug,
                  name: entry.title,
                  href: href(examplePath(entry.slug)),
                }))}
            />
          </Feature>
        }
        actions={
          <>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="hidden sm:inline-flex"
            >
              <Bell />
            </Button>
            <Avatar size="sm">
              <AvatarFallback>{user}</AvatarFallback>
            </Avatar>
          </>
        }
      />
      <div className="space-y-6 p-4 sm:p-6">{children}</div>
    </div>
  </div>
);

export const ScreenHeader = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h2 className="text-h1 font-bold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
    {children}
  </div>
);

export const money = (value: number, decimals = 0) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

export const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("");
