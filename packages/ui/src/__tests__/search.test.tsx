import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Autocomplete, ChatComposer, Combobox, SearchBar, type AutocompleteProps } from "..";

const cities = [
  { value: "Austin", description: "Texas" },
  { value: "Boston", description: "Massachusetts" },
  { value: "Dallas", description: "Texas", disabled: true },
];

describe("Autocomplete", () => {
  const City = (props: Partial<AutocompleteProps>) => {
    const [value, setValue] = React.useState("");
    return (
      <Autocomplete
        aria-label="City"
        options={cities}
        value={value}
        onValueChange={setValue}
        {...props}
      />
    );
  };
  const input = () => screen.getByRole("combobox", { name: "City" });
  const shown = () => screen.queryAllByRole("option").map((option) => option.textContent);

  it("suggests by name and by description", async () => {
    render(<City />);
    await userEvent.type(input(), "tex");
    expect(shown()).toEqual(["AustinTexas", "DallasTexas"]);
    await userEvent.clear(input());
    await userEvent.type(input(), " BOS ");
    expect(shown()).toEqual(["BostonMassachusetts"]);
  });

  it("shows no list when nothing matches", async () => {
    render(<City />);
    await userEvent.type(input(), "zzz");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(input()).toHaveAttribute("aria-expanded", "false");
    expect(input()).not.toHaveAttribute("aria-controls");
  });

  it("leaves the matching to a server when told to", async () => {
    render(<City filter={false} limit={2} />);
    await userEvent.type(input(), "zzz");
    expect(shown()).toEqual(["AustinTexas", "BostonMassachusetts"]);
  });

  it("tells screen readers which suggestion is active", async () => {
    render(<City />);
    await userEvent.click(input());
    expect(input()).toHaveAttribute("aria-controls", screen.getByRole("listbox").id);
    expect(input()).not.toHaveAttribute("aria-activedescendant");
    await userEvent.keyboard("{ArrowDown}");
    const active = screen.getByRole("option", { selected: true });
    expect(active).toHaveTextContent("Austin");
    expect(input()).toHaveAttribute("aria-activedescendant", active.id);
    await userEvent.type(input(), "b");
    expect(input()).not.toHaveAttribute("aria-activedescendant");
  });

  it("wraps from the first suggestion to the last one that is on", async () => {
    render(<City />);
    await userEvent.click(input());
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("option", { selected: true })).toHaveTextContent("Boston");
  });

  it("does not pick a suggestion that is off", async () => {
    const onSelect = vi.fn();
    render(<City onSelect={onSelect} />);
    await userEvent.click(input());
    await userEvent.click(screen.getByRole("option", { name: /Dallas/ }));
    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("closes on Escape and when left, and opens again with the arrow", async () => {
    render(<City />);
    await userEvent.click(input());
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await userEvent.tab();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("leaves Enter to the form while no suggestion is active", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <City />
      </form>
    );
    await userEvent.type(input(), "a{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(input()).toHaveValue("Austin");
  });

  it("does not react to keys that finish a letter in another script", async () => {
    render(<City />);
    await userEvent.click(input());
    fireEvent.keyDown(input(), { key: "ArrowDown", isComposing: true });
    expect(screen.queryByRole("option", { selected: true })).not.toBeInTheDocument();
  });

  it("still runs the caller's own handlers", async () => {
    const handlers = {
      onFocus: vi.fn(),
      onBlur: vi.fn(),
      onKeyDown: vi.fn(),
      onChange: vi.fn(),
    };
    render(<City {...handlers} className="my-class" />);
    expect(input().parentElement).toHaveClass("my-class");
    await userEvent.type(input(), "a");
    await userEvent.tab();
    expect(handlers.onFocus).toHaveBeenCalledTimes(1);
    expect(handlers.onChange).toHaveBeenCalledTimes(1);
    expect(handlers.onBlur).toHaveBeenCalledTimes(1);
    expect(handlers.onKeyDown).toHaveBeenCalled();
  });
});

describe("Combobox", () => {
  const options = [
    { value: "kids", label: "Kids" },
    { value: "music", label: "Music" },
    { value: "closed", label: "Closed group", disabled: true },
  ];
  const trigger = () => screen.getByRole("combobox");

  it("shows the choice, and lets go of it when it is picked again", async () => {
    const onChange = vi.fn();
    render(<Combobox options={options} value="kids" onChange={onChange} />);
    expect(trigger()).toHaveTextContent("Kids");
    await userEvent.click(trigger());
    expect(screen.getByRole("option", { selected: true })).toHaveTextContent("Kids");
    await userEvent.click(screen.getByRole("option", { name: "Kids" }));
    expect(onChange).toHaveBeenCalledWith("");
  });

  it("says when nothing matches, in the caller's words", async () => {
    render(
      <Combobox
        options={options}
        placeholder="Pick a group"
        searchPlaceholder="Search groups"
        emptyMessage="No such group."
      />
    );
    expect(trigger()).toHaveTextContent("Pick a group");
    await userEvent.click(trigger());
    await userEvent.type(screen.getByPlaceholderText("Search groups"), "zzz");
    expect(screen.getByRole("status")).toHaveTextContent("No such group.");
    expect(screen.getByRole("listbox", { name: "Pick a group" })).toBeInTheDocument();
  });

  it("stays open when an option that is off is clicked", async () => {
    const onChange = vi.fn();
    render(<Combobox options={options} onChange={onChange} />);
    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole("option", { name: "Closed group" }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("closes when someone clicks elsewhere, not inside it", async () => {
    render(
      <>
        <Combobox options={options} />
        <p>Elsewhere</p>
      </>
    );
    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole("searchbox"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await userEvent.click(screen.getByText("Elsewhere"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("cannot be opened while disabled", async () => {
    render(<Combobox options={options} disabled />);
    await userEvent.click(trigger());
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});

describe("SearchBar", () => {
  const Search = (props: Partial<React.ComponentProps<typeof SearchBar>>) => {
    const [value, setValue] = React.useState("");
    return <SearchBar aria-label="People" value={value} onValueChange={setValue} {...props} />;
  };
  const input = () => screen.getByRole("searchbox", { name: "People" });

  it("swaps its shortcut for a clear button while there is text", async () => {
    render(<Search shortcut="/" />);
    expect(screen.getByText("/")).toBeInTheDocument();
    await userEvent.type(input(), "ana");
    expect(screen.queryByText("/")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(input()).toHaveValue("");
    expect(input()).toHaveFocus();
  });

  it("searches on Enter, but not while a letter is still being composed", () => {
    const onSearch = vi.fn();
    const onKeyDown = vi.fn();
    render(<Search value="ana" onSearch={onSearch} onKeyDown={onKeyDown} />);
    fireEvent.keyDown(input(), { key: "Enter", isComposing: true });
    fireEvent.keyDown(input(), { key: "a" });
    expect(onSearch).not.toHaveBeenCalled();
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(onSearch).toHaveBeenCalledWith("ana");
    expect(onKeyDown).toHaveBeenCalledTimes(3);
  });

  it("says that it is searching", () => {
    render(<Search loading />);
    expect(screen.getByRole("status", { name: "Searching…" })).toBeInTheDocument();
  });

  it.each([
    ["sm", "h-8"],
    ["md", "h-10"],
    ["lg", "h-12"],
  ] as const)("has a size %s", (size, expected) => {
    render(<Search size={size} className="my-class" />);
    expect(input().parentElement).toHaveClass(expected, "my-class");
  });

  it("turns off its clear button along with the field", () => {
    const onChange = vi.fn();
    render(<Search value="ana" disabled onChange={onChange} />);
    expect(input()).toBeDisabled();
    expect(screen.getByRole("button", { name: "Clear search" })).toBeDisabled();
  });
});

describe("ChatComposer", () => {
  const field = () => screen.getByRole("textbox", { name: "Write a message…" });
  const send = () => screen.getByRole("button", { name: "Send" });

  it("sends with its button and starts over", async () => {
    const onSend = vi.fn();
    render(<ChatComposer onSend={onSend} className="my-class" />);
    expect(send()).toBeDisabled();
    await userEvent.type(field(), "  See you Sunday ");
    await userEvent.click(send());
    expect(onSend.mock.calls).toEqual([["See you Sunday"]]);
    expect(field()).toHaveValue("");
    expect(send()).toBeDisabled();
    expect(field().closest("form")).toHaveClass("my-class");
  });

  it("does not send while a letter is still being composed", async () => {
    const onSend = vi.fn();
    render(<ChatComposer onSend={onSend} />);
    await userEvent.type(field(), "にほん");
    fireEvent.keyDown(field(), { key: "Enter", isComposing: true });
    expect(onSend).not.toHaveBeenCalled();
  });

  it("can be turned off, with a reason", () => {
    render(<ChatComposer onSend={() => {}} disabled placeholder="This chat is closed" />);
    expect(screen.getByRole("textbox", { name: "This chat is closed" })).toBeDisabled();
    expect(send()).toBeDisabled();
  });
});
