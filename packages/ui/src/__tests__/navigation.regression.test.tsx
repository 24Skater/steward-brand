import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  AccordionItem,
  Alert,
  AlertDescription,
  AlertTitle,
  AppSwitcher,
  AuthPanel,
  Dialog,
  DialogContent,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  List,
  ListItem,
  NavigationMenu,
  Pagination,
  Sparkline,
  StatCard,
} from "..";

describe("AppSwitcher with a keyboard", () => {
  const apps = [
    { key: "table", name: "Table", href: "#table" },
    { key: "chms", name: "Congregation", href: "#chms" },
    { key: "vbs", name: "VBS", href: "#vbs", access: "ended" as const },
  ];
  const items = () => screen.getAllByRole("menuitem");

  const open = async () => {
    render(
      <>
        <AppSwitcher apps={apps} currentAppKey="table" manageHref="#manage" />
        <button>Next</button>
      </>
    );
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
  };

  it("starts its name with the text people can see", async () => {
    await open();
    expect(screen.getByRole("button", { name: "Table, Switch application" })).toHaveTextContent(
      "Table"
    );
  });

  it("moves to the first app on opening, then with the arrows, round the ends", async () => {
    await open();
    expect(items()[0]).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(items()[1]).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    expect(items()[3]).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(items()[0]).toHaveFocus();
  });

  it("jumps to the ends with Home and End", async () => {
    await open();
    await userEvent.keyboard("{End}");
    expect(items()[3]).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(items()[0]).toHaveFocus();
  });

  it("can reach an app that is locked, so its reason is read out", async () => {
    await open();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(items()[2]).toHaveFocus();
    expect(items()[2]).toHaveTextContent("Subscription ended");
  });

  it("closes when Tab leaves it", async () => {
    await open();
    await userEvent.tab();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("leaves other keys to the page", async () => {
    await open();
    expect(fireEvent.keyDown(items()[0]!, { key: "a" })).toBe(true);
    expect(fireEvent.keyDown(items()[0]!, { key: "ArrowDown" })).toBe(false);
  });
});

describe("lists of links", () => {
  it("runs onClick on a row that is also a link", async () => {
    const onClick = vi.fn();
    render(
      <List>
        <ListItem title="Ana Diaz" href="#ana" onClick={onClick} />
      </List>
    );
    await userEvent.click(screen.getByRole("link", { name: "Ana Diaz" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("draws a link when the list of menu items is empty", () => {
    render(<NavigationMenu items={[{ label: "Groups", href: "/groups", items: [] }]} />);
    expect(screen.getByRole("link", { name: "Groups" })).toHaveAttribute("href", "/groups");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("goes back to a page that exists when the current one no longer does", async () => {
    const onPageChange = vi.fn();
    render(<Pagination currentPage={10} totalPages={3} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Go to previous page" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });
});

describe("page structure", () => {
  it("titles an alert without adding a heading to the page", () => {
    const ref = React.createRef<HTMLParagraphElement>();
    render(
      <Alert variant="success">
        <AlertTitle ref={ref}>Saved</AlertTitle>
        <AlertDescription>Your changes are live.</AlertDescription>
      </Alert>
    );
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(ref.current?.tagName).toBe("P");
    expect(screen.getByRole("alert")).toHaveTextContent("Saved");
  });

  it("describes the sign-in dots as one picture, not as tabs", () => {
    render(<AuthPanel visual={<i />} dots={3} activeDot={1} />);
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Slide 2 of 3" }).children).toHaveLength(3);
  });

  it("turns only the opened item's own arrow", () => {
    render(
      <Accordion>
        <AccordionItem title="Outer" defaultOpen>
          <AccordionItem title="Inner">Text</AccordionItem>
        </AccordionItem>
      </Accordion>
    );
    const arrow = screen.getByText("Inner").querySelector("svg")!;
    expect(arrow).toHaveClass("[details[open]>summary>&]:rotate-180");
    expect(arrow.matches("details[open] > summary > svg")).toBe(false);
    expect(
      screen.getByText("Outer").querySelector("svg")!.matches("details[open] > summary > svg")
    ).toBe(true);
  });

  it("lets a dialog taller than the screen scroll", () => {
    render(
      <Dialog open>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Long form</DialogTitle>
        </DialogContent>
      </Dialog>
    );
    expect(screen.getByRole("dialog")).toHaveClass("max-h-dvh", "overflow-y-auto");
  });

  it("lets a menu taller than the screen scroll", async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>More</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Archive</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("menu")).toHaveClass(
      "overflow-y-auto",
      "max-h-[var(--radix-dropdown-menu-content-available-height)]"
    );
  });
});

describe("numbers that are not numbers", () => {
  it.each([
    [100 / 12, "Up 8.3%"],
    [-4.26, "Down 4.3%"],
    [0, "No change, 0%"],
    [0.04, "No change, 0%"],
  ])("rounds a change of %d", (change, text) => {
    const { container } = render(<StatCard label="Giving" value="$10" change={change} />);
    expect(container.textContent!.replace(/[↑↓→]\s/, "")).toContain(text);
  });

  it.each([NaN, Infinity, undefined])("shows no change for %s", (change) => {
    const { container } = render(
      <StatCard label="Giving" value="$10" change={change} changeLabel="since May" />
    );
    expect(container).not.toHaveTextContent(/%|since May/);
  });

  it("draws a sparkline around values that are missing", () => {
    render(<Sparkline aria-label="Giving" values={[1, NaN, 3]} />);
    const line = screen.getByRole("img").querySelector("polyline")!;
    expect(line.getAttribute("points")).toBe("0,28 100,4");
  });
});
