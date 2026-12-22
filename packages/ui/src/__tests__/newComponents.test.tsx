import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  AccordionItem,
  Autocomplete,
  BarChart,
  Button,
  ChatComposer,
  Chip,
  cn,
  Combobox,
  DonutChart,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  LineChart,
  ListItem,
  Progress,
  Radio,
  RadioGroup,
  SearchBar,
  Slider,
  Snackbar,
  SpeedDial,
  Stepper,
  ToggleGroup,
} from "..";

const people = [{ value: "Ana" }, { value: "Ben", disabled: true }, { value: "Cara" }];

function AutocompleteHarness({ onSelect }: { onSelect?: (o: { value: string }) => void }) {
  const [value, setValue] = React.useState("");
  return (
    <Autocomplete
      aria-label="Person"
      options={people}
      value={value}
      onValueChange={setValue}
      onSelect={onSelect}
    />
  );
}

describe("cn", () => {
  it("keeps a type-scale class next to a text color", () => {
    expect(cn("text-h1", "text-foreground")).toBe("text-h1 text-foreground");
    expect(cn("text-h1", "text-small")).toBe("text-small");
  });
});

describe("Autocomplete", () => {
  it("skips disabled options with the arrow keys and picks with Enter", async () => {
    const onSelect = vi.fn();
    render(<AutocompleteHarness onSelect={onSelect} />);
    const input = screen.getByRole("combobox");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(input).toHaveValue("Cara");
    expect(onSelect).toHaveBeenCalledWith({ value: "Cara" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("picks an option by click and accepts text that is not in the list", async () => {
    render(<AutocompleteHarness />);
    const input = screen.getByRole("combobox");
    await userEvent.click(input);
    await userEvent.click(screen.getByRole("option", { name: "Ana" }));
    expect(input).toHaveValue("Ana");
    await userEvent.clear(input);
    await userEvent.type(input, "Zoe");
    expect(input).toHaveValue("Zoe");
  });
});

describe("Combobox keyboard", () => {
  it("moves with arrows, picks with Enter and returns focus to the trigger", async () => {
    const onChange = vi.fn();
    render(
      <Combobox
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
        onChange={onChange}
      />
    );
    await userEvent.click(screen.getByRole("combobox"));
    screen.getByRole("searchbox").focus();
    await userEvent.keyboard("{ArrowUp}{Enter}");
    expect(onChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("combobox")).toHaveFocus();
  });
});

describe("RadioGroup", () => {
  it("selects one value and reports it", async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup label="Fund" defaultValue="general" onValueChange={onValueChange}>
        <Radio value="general">General</Radio>
        <Radio value="missions">Missions</Radio>
      </RadioGroup>
    );
    await userEvent.click(screen.getByLabelText("Missions"));
    expect(onValueChange).toHaveBeenCalledWith("missions");
    expect(screen.getByLabelText("Missions")).toBeChecked();
    expect(screen.getByLabelText("General")).not.toBeChecked();
  });
});

describe("ToggleGroup", () => {
  const options = [
    { value: "a", label: "A" },
    { value: "b", label: "B" },
  ];

  it("replaces the value by default and adds to it when multiple", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <ToggleGroup
        aria-label="View"
        options={options}
        value={["a"]}
        onValueChange={onValueChange}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: "B" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["b"]);

    rerender(
      <ToggleGroup
        aria-label="View"
        multiple
        options={options}
        value={["a"]}
        onValueChange={onValueChange}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: "B" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
    await userEvent.click(screen.getByRole("button", { name: "A" }));
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });
});

it("Slider reports numbers and formats them", () => {
  const onValueChange = vi.fn();
  render(
    <Slider
      label="Pledge"
      max={500}
      defaultValue={100}
      onValueChange={onValueChange}
      formatValue={(v) => `$${v}`}
    />
  );
  fireEvent.change(screen.getByRole("slider"), { target: { value: "250" } });
  expect(onValueChange).toHaveBeenCalledWith(250);
  expect(screen.getByText("$250")).toBeInTheDocument();
});

it("SearchBar clears and submits", async () => {
  const onValueChange = vi.fn();
  const onSearch = vi.fn();
  render(<SearchBar value="ana" onValueChange={onValueChange} onSearch={onSearch} />);
  await userEvent.type(screen.getByRole("searchbox"), "{Enter}");
  expect(onSearch).toHaveBeenCalledWith("ana");
  await userEvent.click(screen.getByRole("button", { name: "Clear search" }));
  expect(onValueChange).toHaveBeenCalledWith("");
});

it("Chip separates toggling from removing", async () => {
  const onClick = vi.fn();
  const onRemove = vi.fn();
  render(
    <Chip selected onClick={onClick} onRemove={onRemove}>
      Youth
    </Chip>
  );
  await userEvent.click(screen.getByRole("button", { name: "Remove Youth" }));
  expect(onRemove).toHaveBeenCalledOnce();
  expect(onClick).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Youth" })).toHaveAttribute("aria-pressed", "true");
});

it("Accordion groups items under one name only when exclusive", () => {
  const { container, rerender } = render(
    <Accordion exclusive>
      <AccordionItem title="A" defaultOpen />
      <AccordionItem title="B" />
    </Accordion>
  );
  const names = () => [...container.querySelectorAll("details")].map((d) => d.getAttribute("name"));
  expect(names()[0]).toBeTruthy();
  expect(names()[0]).toBe(names()[1]);
  expect(container.querySelector("details")).toHaveAttribute("open");

  rerender(
    <Accordion>
      <AccordionItem title="A" />
    </Accordion>
  );
  expect(names()).toEqual([null]);
});

it("Stepper marks the current step and only lets finished steps be clicked", async () => {
  const onStepClick = vi.fn();
  render(
    <Stepper
      steps={[{ label: "Church" }, { label: "Campus" }, { label: "Team" }]}
      current={1}
      onStepClick={onStepClick}
    />
  );
  expect(screen.getByText("Campus").closest("li")).toHaveAttribute("aria-current", "step");
  expect(screen.getAllByRole("button")).toHaveLength(1);
  await userEvent.click(screen.getByRole("button"));
  expect(onStepClick).toHaveBeenCalledWith(0);
});

it("Drawer opens, names itself and closes on Escape", async () => {
  render(
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Filters</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Filter members</DrawerTitle>
        <DrawerDescription>Narrow the list</DrawerDescription>
      </DrawerContent>
    </Drawer>
  );
  await userEvent.click(screen.getByRole("button", { name: "Filters" }));
  expect(screen.getByRole("dialog", { name: "Filter members" })).toBeInTheDocument();
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

it("SpeedDial runs the chosen action", async () => {
  const onSelect = vi.fn();
  render(<SpeedDial aria-label="Create" actions={[{ label: "Gift", icon: null, onSelect }]} />);
  await userEvent.click(screen.getByRole("button", { name: "Create" }));
  await userEvent.click(screen.getByRole("menuitem", { name: "Gift" }));
  expect(onSelect).toHaveBeenCalledOnce();
});

it("Snackbar runs its action and closes", async () => {
  const onAction = vi.fn();
  const onOpenChange = vi.fn();
  render(
    <Snackbar
      open
      onOpenChange={onOpenChange}
      message="Member archived."
      actionLabel="Undo"
      onAction={onAction}
    />
  );
  await userEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(onAction).toHaveBeenCalledOnce();
  expect(onOpenChange).toHaveBeenCalledWith(false);
});

describe("ChatComposer", () => {
  it("sends trimmed text on Enter, keeps Shift+Enter for new lines, ignores blanks", async () => {
    const onSend = vi.fn();
    render(<ChatComposer onSend={onSend} />);
    const field = screen.getByRole("textbox");
    await userEvent.type(field, "  {Enter}");
    expect(onSend).not.toHaveBeenCalled();
    await userEvent.type(field, "Hi{Shift>}{Enter}{/Shift}there{Enter}");
    expect(onSend).toHaveBeenCalledWith("Hi\nthere");
    expect(field).toHaveValue("");
  });
});

describe("Charts", () => {
  const data = [
    { label: "Jan", early: 10, late: 20 },
    { label: "Feb", early: 15, late: 25 },
  ];
  const series = [
    { key: "early", label: "9 am" },
    { key: "late", label: "11 am" },
  ];

  it.each([
    ["BarChart", BarChart],
    ["LineChart", LineChart],
  ])("%s gives every value to the keyboard and to a table", (_name, Chart) => {
    render(<Chart aria-label="Attendance" data={data} series={series} />);
    expect(screen.getByRole("img", { name: "Jan: 9 am 10, 11 am 20" })).toBeInTheDocument();
    expect(screen.getByText("View as table")).toBeInTheDocument();
  });

  it("DonutChart totals its parts and leaves out negatives", () => {
    render(
      <DonutChart
        aria-label="Funds"
        data={[
          { label: "General", value: 75 },
          { label: "Missions", value: 25 },
          { label: "Refunds", value: -10 },
        ]}
      />
    );
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("75%")).toBeInTheDocument();
    expect(screen.queryByText("Refunds")).not.toBeInTheDocument();
  });
});

it("ListItem is a link, a button or plain text depending on its props", () => {
  const { rerender } = render(<ListItem title="Ana" href="/ana" />);
  expect(screen.getByRole("link")).toBeInTheDocument();
  rerender(<ListItem title="Ana" onClick={() => {}} />);
  expect(screen.getByRole("button")).toBeInTheDocument();
  rerender(<ListItem title="Ana" />);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

describe("Progress", () => {
  it("names the progress bar itself", () => {
    render(<Progress value={62} aria-label="Building fund" />);
    expect(screen.getByRole("progressbar", { name: "Building fund" })).toBeInTheDocument();
  });
});

describe("lists inside a dialog form", () => {
  const DialogForm = ({ onSubmit }: { onSubmit?: () => void }) => {
    const [city, setCity] = React.useState("");
    return (
      <Drawer defaultOpen>
        <DrawerContent>
          <DrawerTitle>Edit</DrawerTitle>
          <DrawerDescription>Member details</DrawerDescription>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit?.();
            }}
          >
            <Combobox placeholder="Team" options={[{ value: "kids", label: "Kids" }]} />
            <Autocomplete
              aria-label="City"
              options={[{ value: "Dallas" }]}
              value={city}
              onValueChange={setCity}
            />
            <button type="submit">Save</button>
          </form>
        </DrawerContent>
      </Drawer>
    );
  };

  it("closes only the list on Escape", async () => {
    render(<DialogForm />);
    await userEvent.type(screen.getByLabelText("City"), "D");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await userEvent.click(screen.getByText("Team"));
    await userEvent.type(screen.getByRole("searchbox"), "ki{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not submit the form when Enter is pressed in the Combobox search", async () => {
    const onSubmit = vi.fn();
    render(<DialogForm onSubmit={onSubmit} />);
    await userEvent.click(screen.getByText("Team"));
    await userEvent.type(screen.getByRole("searchbox"), "ki{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("controlled values", () => {
  it("clears a RadioGroup when its value is reset", async () => {
    const group = (value?: string) => (
      <RadioGroup label="Service" value={value}>
        <Radio value="9">9 am</Radio>
        <Radio value="11">11 am</Radio>
      </RadioGroup>
    );
    const { rerender } = render(group("9"));
    await userEvent.click(screen.getByLabelText("11 am"));
    rerender(group(undefined));
    expect(screen.getByLabelText("11 am")).not.toBeChecked();
  });

  it("announces a clickable ListItem as a toggle only when it can be selected", () => {
    render(
      <ul>
        <ListItem title="Open" onClick={() => {}} />
        <ListItem title="Pick" selected={false} onClick={() => {}} />
      </ul>
    );
    expect(screen.getByRole("button", { name: "Open" })).not.toHaveAttribute("aria-pressed");
    expect(screen.getByRole("button", { name: "Pick" })).toHaveAttribute("aria-pressed", "false");
  });
});
