import { useEffect, type ReactNode } from "react";
import { Github, Menu, Moon, Sun } from "lucide-react";
import {
  Button,
  cn,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@steward-apps/ui";
import { componentPath, foundationPages, groups, guidePages } from "../registry";
import { href, REPO_URL } from "./href";
import { Mark } from "./Mark";
import { Search } from "./Search";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  document.body.dataset.theme = theme;
  try {
    localStorage.setItem("steward-theme", theme);
  } catch {
    // Storage can be blocked. The choice then lasts for this page only.
  }
}

/**
 * Menus and dialogs render into <body>, outside the panel that opened them.
 * Giving <body> that panel's theme makes a dark example open a dark menu.
 */
function usePortalTheme() {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    const sync = (event: Event) => {
      const panel = (event.target as Element).closest<HTMLElement>("[data-panel]");
      const siteTheme = document.documentElement.dataset.theme;
      document.body.dataset.theme = panel?.dataset.theme ?? siteTheme;
    };
    root.addEventListener("pointerdown", sync, true);
    root.addEventListener("focusin", sync);
    return () => {
      root.removeEventListener("pointerdown", sync, true);
      root.removeEventListener("focusin", sync);
    };
  }, []);
}

const topLinks = [
  { label: "Foundations", path: "foundations/color/", section: "foundations/" },
  { label: "Components", path: "components/", section: "components/" },
  { label: "Releases", path: "releases/", section: "releases/" },
];

const NavLink = ({ path, label, current }: { path: string; label: string; current: string }) => (
  <a
    href={href(path)}
    aria-current={path === current ? "page" : undefined}
    className="block border-l-2 border-transparent py-1 pl-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:border-primary aria-[current=page]:font-medium aria-[current=page]:text-foreground"
  >
    {label}
  </a>
);

const SideNav = ({ current }: { current: string }) => {
  const sections = [
    { title: "Guides", links: guidePages },
    { title: "Foundations", links: foundationPages },
    ...groups.map((group) => ({
      title: group.title,
      links: group.items.map((item) => ({ path: componentPath(item.slug), title: item.title })),
    })),
  ];
  return (
    <nav aria-label="Brand kit" className="space-y-6">
      {sections.map((section) => (
        <div key={section.title}>
          <p className="mb-1.5 pl-3 text-xs font-semibold text-foreground">{section.title}</p>
          {section.links.map((link) => (
            <NavLink key={link.path} path={link.path} label={link.title} current={current} />
          ))}
        </div>
      ))}
    </nav>
  );
};

const Header = ({ current }: { current: string }) => (
  <header className="sticky top-0 z-40 border-b border-border bg-background">
    <div className="mx-auto flex h-16 max-w-[88rem] items-center gap-3 px-4 sm:px-6">
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu" className="-ml-2 lg:hidden">
            <Menu />
          </Button>
        </DrawerTrigger>
        <DrawerContent side="left" className="site">
          <DrawerHeader>
            <DrawerTitle>Steward brand kit</DrawerTitle>
            <DrawerDescription className="sr-only">All pages</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <div className="mb-6">
              {topLinks.map((link) => (
                <NavLink key={link.path} path={link.path} label={link.label} current={current} />
              ))}
            </div>
            <SideNav current={current} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <a
        href={href()}
        className="flex items-center gap-2.5 rounded-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Mark className="h-7 text-primary" />
        <span className="hidden min-[420px]:inline">
          Steward <span className="font-normal text-muted-foreground">brand kit</span>
        </span>
      </a>

      <nav aria-label="Site" className="ml-6 hidden gap-6 lg:flex">
        {topLinks.map((link) => (
          <a
            key={link.path}
            href={href(link.path)}
            aria-current={current.startsWith(link.section) ? "true" : undefined}
            className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current]:font-medium aria-[current]:text-foreground"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-1">
        <Search />
        <Button
          variant="ghost"
          size="icon"
          aria-label="Switch between light and dark"
          onClick={toggleTheme}
        >
          <Moon className="only-light" />
          <Sun className="only-dark" />
        </Button>
        <Button asChild variant="ghost" size="icon">
          <a href={REPO_URL} aria-label="Source on GitHub">
            <Github />
          </a>
        </Button>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="border-t border-border">
    <div className="mx-auto flex max-w-[88rem] flex-wrap items-center gap-x-8 gap-y-3 px-4 py-8 text-sm text-muted-foreground sm:px-6">
      <span className="mr-auto flex items-center gap-2">
        <Mark className="h-5 text-primary" />
        Open source under the MIT license
      </span>
      <a className="hover:text-foreground" href={href("releases/")}>
        Releases
      </a>
      <a className="hover:text-foreground" href={href("examples/")}>
        App mockups
      </a>
      <a className="hover:text-foreground" href={`${REPO_URL}/issues`}>
        Report a problem
      </a>
    </div>
  </footer>
);

export interface ShellProps {
  current: string;
  /** Leave out the side navigation, for the landing page */
  bare?: boolean;
  children: ReactNode;
}

export const Shell = ({ current, bare = false, children }: ShellProps) => {
  usePortalTheme();
  return (
    <div className="site min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header current={current} />
      {bare ? (
        <main id="main">{children}</main>
      ) : (
        <div className="mx-auto flex max-w-[88rem] px-4 sm:px-6">
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-56 shrink-0 overflow-y-auto border-r border-border py-8 pr-4 lg:block">
            <SideNav current={current} />
          </aside>
          <main id="main" className={cn("min-w-0 flex-1 py-10 lg:pl-12")}>
            {children}
          </main>
        </div>
      )}
      <Footer />
    </div>
  );
};

export const PageHeader = ({ title, children }: { title: string; children: ReactNode }) => (
  <header className="mb-10 max-w-2xl">
    <h1 className="section-title font-bold">{title}</h1>
    <p className="mt-3 text-lg leading-7 text-muted-foreground">{children}</p>
  </header>
);

export const Section = ({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) => (
  <section className="mb-14">
    <h2 className="text-h2 font-semibold">{title}</h2>
    {intro && <p className="mt-1 max-w-2xl text-muted-foreground">{intro}</p>}
    <div className="mt-5">{children}</div>
  </section>
);
