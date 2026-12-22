import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Checkbox,
  Chip,
  Label,
  Radio,
  RadioGroup,
  Slider,
  Stepper,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
} from "..";

describe("RadioGroup", () => {
  const options = (
    <>
      <Radio value="once">Once</Radio>
      <Radio value="monthly" description="On the first">
        Monthly
      </Radio>
    </>
  );

  it("names the group and describes each choice", () => {
    render(<RadioGroup label="How often?">{options}</RadioGroup>);
    expect(screen.getByRole("group", { name: "How often?" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /^Monthly\s*On the first$/ })).toBeInTheDocument();
  });

  it("moves between choices as one field", async () => {
    render(
      <RadioGroup label="How often?" defaultValue="once">
        {options}
      </RadioGroup>
    );
    await userEvent.tab();
    expect(screen.getByRole("radio", { name: "Once" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: /Monthly/ })).toBeChecked();
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it("keeps two groups on one page apart", async () => {
    render(
      <>
        <RadioGroup label="First" defaultValue="once">
          {options}
        </RadioGroup>
        <RadioGroup label="Second" defaultValue="once">
          {options}
        </RadioGroup>
      </>
    );
    await userEvent.click(screen.getAllByRole("radio", { name: /Monthly/ })[1]!);
    const checked = screen.getAllByRole<HTMLInputElement>("radio").map((radio) => radio.checked);
    expect(checked).toEqual([true, false, false, true]);
  });

  it("shows only what its owner says when the owner holds the value", async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup label="How often?" value="once" onValueChange={onValueChange}>
        {options}
      </RadioGroup>
    );
    await userEvent.click(screen.getByRole("radio", { name: /Monthly/ }));
    expect(onValueChange).toHaveBeenCalledWith("monthly");
    expect(screen.getByRole("radio", { name: "Once" })).toBeChecked();
  });

  it("can turn off one choice or all of them", () => {
    const { rerender } = render(
      <RadioGroup label="How often?">
        <Radio value="once" disabled>
          Once
        </Radio>
        <Radio value="monthly">Monthly</Radio>
      </RadioGroup>
    );
    expect(screen.getByRole("radio", { name: "Once" })).toBeDisabled();
    expect(screen.getByText("Once").closest("label")).toHaveClass("cursor-not-allowed");
    expect(screen.getByRole("radio", { name: "Monthly" })).toBeEnabled();
    rerender(
      <RadioGroup label="How often?" disabled>
        {options}
      </RadioGroup>
    );
    for (const radio of screen.getAllByRole("radio")) expect(radio).toBeDisabled();
  });

  it("sends its value with a form under the given name", () => {
    const { container } = render(
      <form>
        <RadioGroup label="How often?" name="frequency" defaultValue="monthly">
          {options}
        </RadioGroup>
      </form>
    );
    expect(new FormData(container.querySelector("form")!).get("frequency")).toBe("monthly");
  });

  it("can show its choices as cards, side by side", () => {
    render(
      <RadioGroup label="How often?" variant="card" orientation="horizontal" className="my-class">
        {options}
      </RadioGroup>
    );
    expect(screen.getByRole("group")).toHaveClass("my-class");
    const card = screen.getByText("Once").closest("label")!;
    expect(card).toHaveClass("rounded-md", "p-4");
    expect(card.parentElement).toHaveClass("flex-wrap", "[&>*]:flex-1");
  });

  it("runs a choice's own handler and forwards its ref", async () => {
    const ref = React.createRef<HTMLInputElement>();
    const onChange = vi.fn();
    render(
      <RadioGroup label="How often?">
        <Radio ref={ref} value="once" onChange={onChange} className="my-class">
          Once
        </Radio>
      </RadioGroup>
    );
    await userEvent.click(screen.getByText("Once"));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(ref.current).toBeChecked();
    expect(ref.current!.closest("label")).toHaveClass("my-class");
  });

  it("explains itself when a Radio has no group", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Radio value="once">Once</Radio>)).toThrow(
      "Radio must be used inside a RadioGroup"
    );
    vi.restoreAllMocks();
  });
});

describe("ToggleGroup", () => {
  const options = [
    { value: "list", label: "List", icon: <svg data-testid="icon" /> },
    { value: "grid", label: <svg />, "aria-label": "Grid" },
    { value: "map", label: "Map", disabled: true },
  ];

  it("takes a choice away again when several are allowed", async () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        multiple
        aria-label="View"
        options={options}
        value={["list", "grid"]}
        onValueChange={onValueChange}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: "List" }));
    expect(onValueChange).toHaveBeenCalledWith(["grid"]);
  });

  it("never ends up with nothing chosen when one is required", async () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        aria-label="View"
        options={options}
        value={["list"]}
        onValueChange={onValueChange}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: "List" }));
    expect(onValueChange).toHaveBeenCalledWith(["list"]);
  });

  it("names icon buttons and leaves out what is off", async () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        aria-label="View"
        size="sm"
        className="my-class"
        options={options}
        value={["grid"]}
        onValueChange={onValueChange}
      />
    );
    expect(screen.getByRole("group", { name: "View" })).toHaveClass("my-class");
    expect(screen.getByRole("button", { name: "Grid" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "List" })).toContainElement(
      screen.getByTestId("icon")
    );
    expect(screen.getByRole("button", { name: "Grid" })).toHaveClass("h-7");
    await userEvent.click(screen.getByRole("button", { name: "Map" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});

describe("Slider", () => {
  const slider = () => screen.getByRole<HTMLInputElement>("slider");

  it.each([
    [{ value: 25 }, "25%"],
    [{ value: 15, min: 10, max: 20 }, "50%"],
    [{ min: 10, max: 20 }, "0%"],
    [{ value: 5, min: 5, max: 5 }, "0%"],
  ])("fills its track for %o", (props, percent) => {
    render(<Slider aria-label="Pledge" {...props} onValueChange={() => {}} />);
    expect(slider().style.background).toContain(`var(--st-primary) ${percent}`);
  });

  it("holds its own value, and reads it out the way it is shown", () => {
    const onChange = vi.fn();
    render(
      <Slider
        label="Pledge"
        defaultValue={20}
        formatValue={(value) => `$${value} a month`}
        onChange={onChange}
      />
    );
    fireEvent.change(slider(), { target: { value: "35" } });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent("$35 a month");
    expect(slider()).toHaveAttribute("aria-valuetext", "$35 a month");
    expect(screen.getByLabelText("Pledge")).toBe(slider());
  });

  it("stays put when its owner does not take the new value", () => {
    render(<Slider aria-label="Pledge" value={20} />);
    fireEvent.change(slider(), { target: { value: "35" } });
    expect(slider()).toHaveValue("20");
  });

  it("keeps an id it is given and hides its marks from screen readers", () => {
    render(<Slider id="pledge" label="Pledge" marks={["$0", "$0", "$100"]} />);
    expect(slider()).toHaveAttribute("id", "pledge");
    expect(screen.getAllByText("$0")).toHaveLength(2);
    expect(screen.getByText("$100").parentElement).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Stepper", () => {
  const steps = [
    { label: "You", description: "Name and email" },
    { label: "Gift" },
    { label: "Done" },
  ];

  it("says which steps are finished and which one is open", () => {
    render(<Stepper steps={steps} current={1} className="my-class" />);
    expect(screen.getByRole("list")).toHaveClass("my-class");
    const [you, gift, done] = screen.getAllByRole("listitem");
    expect(you).toHaveTextContent("Completed: YouName and email");
    expect(gift).toHaveAttribute("aria-current", "step");
    expect(gift).toHaveTextContent("2Gift");
    expect(done).not.toHaveAttribute("aria-current");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("colors the line only as far as the steps are finished", () => {
    render(<Stepper steps={steps} current={1} />);
    const lines = screen
      .getAllByRole("listitem")
      .map((step) => step.querySelector<HTMLElement>(":scope > [aria-hidden]")?.className);
    expect(lines[0]).toContain("bg-primary");
    expect(lines[1]).toContain("bg-border");
    expect(lines[2]).toBeUndefined();
  });

  it("can run down the page, with buttons back", async () => {
    const onStepClick = vi.fn();
    render(<Stepper steps={steps} current={3} orientation="vertical" onStepClick={onStepClick} />);
    expect(screen.getByRole("list")).toHaveClass("flex-col");
    await userEvent.click(screen.getByRole("button", { name: /Gift/ }));
    expect(onStepClick).toHaveBeenCalledWith(1);
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });
});

describe("Tabs", () => {
  it("shows one panel at a time and moves with the arrow keys", async () => {
    render(
      <Tabs defaultValue="people">
        <TabsList aria-label="Records" className="my-list">
          <TabsTrigger value="people" className="my-tab">
            People
          </TabsTrigger>
          <TabsTrigger value="gifts">Gifts</TabsTrigger>
          <TabsTrigger value="notes" disabled>
            Notes
          </TabsTrigger>
        </TabsList>
        <TabsContent value="people" className="my-panel">
          Ana
        </TabsContent>
        <TabsContent value="gifts">$50</TabsContent>
      </Tabs>
    );
    expect(screen.getByRole("tablist", { name: "Records" })).toHaveClass("my-list");
    expect(screen.getByRole("tab", { name: "People" })).toHaveClass("my-tab");
    expect(screen.getByRole("tabpanel", { name: "People" })).toHaveClass("my-panel");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Gifts" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Gifts" })).toHaveTextContent("$50");
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "People" })).toHaveFocus();
  });
});

describe.each([
  ["Switch", Switch, "switch"],
  ["Checkbox", Checkbox, "checkbox"],
] as const)("%s", (_name, Control, role) => {
  it("turns on from its label and with the space bar", async () => {
    render(
      <>
        <Control id="monthly" />
        <Label htmlFor="monthly">Give every month</Label>
      </>
    );
    const control = screen.getByRole(role, { name: "Give every month" });
    await userEvent.click(screen.getByText("Give every month"));
    expect(control).toBeChecked();
    control.focus();
    await userEvent.keyboard(" ");
    expect(control).not.toBeChecked();
  });

  it("does nothing while disabled", async () => {
    const onCheckedChange = vi.fn();
    render(<Control aria-label="Monthly" disabled onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole(role));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("sends its value with a form only while it is on", async () => {
    const { container } = render(
      <form>
        <Control aria-label="Monthly" name="monthly" value="yes" />
      </form>
    );
    const sent = () => new FormData(container.querySelector("form")!).get("monthly");
    expect(sent()).toBeNull();
    await userEvent.click(screen.getByRole(role));
    expect(sent()).toBe("yes");
  });
});

describe("Chip", () => {
  it("is plain text unless it does something", () => {
    const { container } = render(
      <Chip icon={<svg data-testid="icon" />} size="sm" className="my-class">
        Kids
      </Chip>
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass("h-6", "my-class");
  });

  it("says whether it is on", () => {
    const { container, rerender } = render(
      <Chip onClick={() => {}} selected={false}>
        Kids
      </Chip>
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
    expect(container.firstElementChild).toHaveClass("hover:bg-surface-muted");
    rerender(
      <Chip onClick={() => {}} selected>
        Kids
      </Chip>
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
    expect(container.firstElementChild).toHaveClass("bg-primary");
  });

  it.each([
    ["Kids", undefined, "Remove Kids"],
    [<b key="b">Kids</b>, undefined, "Remove"],
    [<b key="b">Kids</b>, "Remove the Kids filter", "Remove the Kids filter"],
  ])("names its remove button", (children, removeLabel, name) => {
    render(
      <Chip onRemove={() => {}} removeLabel={removeLabel}>
        {children}
      </Chip>
    );
    expect(screen.getByRole("button")).toHaveAccessibleName(name);
  });

  it("turns off both of its buttons", async () => {
    const onClick = vi.fn();
    render(
      <Chip disabled onClick={onClick} onRemove={onClick}>
        Kids
      </Chip>
    );
    for (const button of screen.getAllByRole("button")) expect(button).toBeDisabled();
  });
});
