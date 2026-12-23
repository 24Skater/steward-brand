import * as React from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  NavigationMenu,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  SpeedDial,
} from "..";

beforeAll(() => {
  // jsdom cannot scroll; Radix Select scrolls to the chosen option on opening.
  Element.prototype.scrollIntoView = () => {};
});

describe("DropdownMenu", () => {
  const openMenu = async (children: React.ReactNode) => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>More</DropdownMenuTrigger>
        <DropdownMenuContent className="my-class">{children}</DropdownMenuContent>
      </DropdownMenu>
    );
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
  };

  it("runs an item from the keyboard, closes and returns focus", async () => {
    const onSelect = vi.fn();
    await openMenu(
      <>
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem onSelect={onSelect}>
          Archive
          <DropdownMenuShortcut className="my-shortcut">⌘E</DropdownMenuShortcut>
        </DropdownMenuItem>
      </>
    );
    expect(screen.getByRole("menu")).toHaveClass("my-class");
    expect(screen.getByText("⌘E")).toHaveClass("ml-auto", "my-shortcut");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("button", { name: "More" })).toHaveFocus());
  });

  it("jumps to an item by its first letter and skips one that is off", async () => {
    await openMenu(
      <>
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem disabled>Archive</DropdownMenuItem>
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </>
    );
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
    await userEvent.keyboard("e");
    expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
    expect(screen.getByRole("menuitem", { name: "Archive" })).toHaveAttribute(
      "aria-disabled",
      "true"
    );
  });

  it("closes on Escape without running anything", async () => {
    const onSelect = vi.fn();
    await openMenu(<DropdownMenuItem onSelect={onSelect}>Edit</DropdownMenuItem>);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("marks what is on in a list of checks", async () => {
    const onCheckedChange = vi.fn();
    await openMenu(
      <>
        <DropdownMenuCheckboxItem checked>Email</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={false} onCheckedChange={onCheckedChange}>
          Phone
        </DropdownMenuCheckboxItem>
      </>
    );
    const email = screen.getByRole("menuitemcheckbox", { name: "Email" });
    const phone = screen.getByRole("menuitemcheckbox", { name: "Phone" });
    expect(email).toBeChecked();
    expect(email.querySelector("svg")).toBeInTheDocument();
    expect(phone).not.toBeChecked();
    expect(phone.querySelector("svg")).not.toBeInTheDocument();
    await userEvent.click(phone);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("allows one choice in a radio group", async () => {
    const onValueChange = vi.fn();
    await openMenu(
      <DropdownMenuRadioGroup value="name" onValueChange={onValueChange}>
        <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    );
    const [name, date] = screen.getAllByRole("menuitemradio");
    expect(name).toBeChecked();
    expect(name!.querySelector("svg")).toBeInTheDocument();
    expect(date).not.toBeChecked();
    await userEvent.click(date!);
    expect(onValueChange).toHaveBeenCalledWith("date");
  });

  it("opens a menu inside a menu with the arrow keys", async () => {
    const onSelect = vi.fn();
    await openMenu(
      <DropdownMenuSub>
        <DropdownMenuSubTrigger inset>Move to</DropdownMenuSubTrigger>
        <DropdownMenuPortal>
          <DropdownMenuSubContent className="my-sub">
            <DropdownMenuItem onSelect={onSelect}>Kids</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub>
    );
    const trigger = screen.getByRole("menuitem", { name: "Move to" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveClass("pl-8");
    await userEvent.keyboard("{ArrowRight}");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const sub = screen.getByRole("menu", { name: "Move to" });
    expect(sub).toHaveClass("my-sub");
    await userEvent.click(within(sub).getByRole("menuitem", { name: "Kids" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("groups items under a label and lines them up", async () => {
    await openMenu(
      <DropdownMenuGroup>
        <DropdownMenuLabel inset className="my-label">
          People
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="my-line" />
        <DropdownMenuItem inset>Add</DropdownMenuItem>
      </DropdownMenuGroup>
    );
    expect(screen.getByRole("group")).toBeInTheDocument();
    expect(screen.getByText("People")).toHaveClass("pl-8", "my-label");
    expect(screen.getByRole("separator")).toHaveClass("my-line");
    expect(screen.getByRole("menuitem")).toHaveClass("pl-8");
  });
});

describe("Select", () => {
  const setup = (props: React.ComponentProps<typeof Select> = {}) =>
    render(
      <Select {...props}>
        <SelectTrigger aria-label="Ministry">
          <SelectValue placeholder="Pick one" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel className="my-label">Sunday</SelectLabel>
            <SelectItem value="kids">Kids</SelectItem>
            <SelectItem value="music">Music</SelectItem>
          </SelectGroup>
          <SelectSeparator className="my-line" />
          <SelectItem value="other" disabled>
            Other
          </SelectItem>
        </SelectContent>
      </Select>
    );
  const trigger = () => screen.getByRole("combobox", { name: "Ministry" });

  it("shows its hint until something is picked", async () => {
    const onValueChange = vi.fn();
    setup({ onValueChange });
    expect(trigger()).toHaveTextContent("Pick one");
    trigger().focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.click(screen.getByRole("option", { name: "Music" }));
    expect(onValueChange).toHaveBeenCalledWith("music");
    expect(trigger()).toHaveTextContent("Music");
  });

  it("opens on the current choice and marks it", async () => {
    setup({ defaultValue: "music" });
    trigger().focus();
    await userEvent.keyboard("{ArrowDown}");
    const music = screen.getByRole("option", { name: "Music" });
    expect(music).toHaveAttribute("data-state", "checked");
    expect(music.querySelector("svg")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Kids" }).querySelector("svg")).toBeNull();
    await waitFor(() => expect(music).toHaveFocus());
  });

  it("names its groups and refuses an option that is off", async () => {
    const onValueChange = vi.fn();
    setup({ onValueChange, defaultOpen: true });
    expect(screen.getByRole("group", { name: "Sunday" })).toBeInTheDocument();
    expect(screen.getByText("Sunday")).toHaveClass("my-label");
    expect(document.querySelector(".my-line")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("option", { name: "Other" })).toHaveAttribute("aria-disabled", "true");
  });

  it("closes on Escape and keeps its value", async () => {
    const onValueChange = vi.fn();
    setup({ onValueChange, defaultValue: "kids", defaultOpen: true });
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(trigger()).toHaveTextContent("Kids");
  });

  it("cannot be opened while disabled", async () => {
    setup({ disabled: true });
    expect(trigger()).toBeDisabled();
    await userEvent.tab();
    expect(trigger()).not.toHaveFocus();
  });

  it("sends its value with a form", () => {
    const { container } = render(
      <form>
        <Select name="ministry" defaultValue="kids">
          <SelectTrigger aria-label="Ministry">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="kids">Kids</SelectItem>
          </SelectContent>
        </Select>
      </form>
    );
    expect(new FormData(container.querySelector("form")!).get("ministry")).toBe("kids");
  });

  it("can line up with its trigger instead of dropping below it", () => {
    render(
      <Select defaultOpen>
        <SelectTrigger aria-label="Ministry">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="item-aligned" className="my-class">
          <SelectItem value="kids">Kids</SelectItem>
        </SelectContent>
      </Select>
    );
    expect(screen.getByRole("listbox")).toHaveClass("my-class");
    expect(screen.getByRole("listbox")).not.toHaveClass("data-[side=bottom]:translate-y-1");
  });
});

describe("NavigationMenu", () => {
  const items = [
    { label: "Home", href: "/", active: true },
    {
      label: "Ministries",
      active: true,
      items: [
        {
          label: "Kids",
          href: "/kids",
          description: "Ages 3 to 11",
          icon: <svg data-testid="kids-icon" />,
        },
        { label: "Music", href: "/music" },
      ],
    },
    { label: "Give", href: "/give" },
  ];

  it("says which page is open", () => {
    render(<NavigationMenu items={items} className="my-class" />);
    expect(screen.getByRole("navigation", { name: "Main" })).toHaveClass("my-class");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Give" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("button", { name: "Ministries" })).toHaveClass("text-foreground");
  });

  it("keeps the links of a menu real links", async () => {
    render(<NavigationMenu items={items} />);
    await userEvent.click(screen.getByRole("button", { name: "Ministries" }));
    const [kids, music] = screen.getAllByRole("menuitem");
    expect(kids).toHaveAttribute("href", "/kids");
    expect(kids).toHaveTextContent("Ages 3 to 11");
    expect(within(kids!).getByTestId("kids-icon")).toBeInTheDocument();
    expect(music).toHaveAttribute("href", "/music");
    expect(music!.querySelector("svg")).toBeNull();
  });

  it("can stand upright, for a side panel", () => {
    render(<NavigationMenu items={items} orientation="vertical" aria-label="Side" />);
    expect(screen.getByRole("navigation", { name: "Side" })).toBeInTheDocument();
    expect(screen.getByRole("list")).toHaveClass("flex-col");
    expect(screen.getByRole("link", { name: "Home" })).toHaveClass("w-full");
    expect(screen.getByRole("button")).toHaveClass("w-full", "justify-between");
  });
});

describe("SpeedDial", () => {
  const actions = [
    { label: "Gift", icon: <svg />, onSelect: vi.fn() },
    { label: "Person", icon: <svg />, onSelect: vi.fn() },
  ];

  it("works from the keyboard and closes after an action", async () => {
    render(<SpeedDial aria-label="Create" actions={actions} className="my-class" />);
    const button = screen.getByRole("button", { name: "Create" });
    expect(button).toHaveClass("my-class");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}{ArrowDown}{Enter}");
    expect(actions[1]!.onSelect).toHaveBeenCalledTimes(1);
    expect(actions[0]!.onSelect).not.toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it.each([
    ["top", "flex-col"],
    ["bottom", "flex-col"],
    ["left", "flex-row"],
    ["right", "flex-row"],
  ] as const)("fans out in the direction of %s", async (side, expected) => {
    render(<SpeedDial aria-label="Create" actions={actions} side={side} icon={<i>+</i>} />);
    expect(screen.getByRole("button")).toHaveTextContent("+");
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("menu")).toHaveClass(expected);
  });
});
