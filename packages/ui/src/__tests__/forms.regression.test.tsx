import * as React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Checkbox,
  Combobox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormField,
  Input,
  Progress,
  SearchBar,
  Select,
  SelectTrigger,
  SelectValue,
  Slider,
  Textarea,
} from "..";

describe("FormField", () => {
  it("names its field and reads the help text out with it", () => {
    render(
      <FormField label="Email" htmlFor="email" helpText="We never share it.">
        <Input id="email" />
      </FormField>
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("We never share it.");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input).not.toHaveAttribute("aria-required");
  });

  it("swaps the help for the error, and marks the field invalid", () => {
    render(
      <FormField label="Email" htmlFor="email" helpText="We never share it." error="Add an email.">
        <Input id="email" />
      </FormField>
    );
    expect(screen.queryByText("We never share it.")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Add an email.");
    const input = screen.getByRole("textbox");
    expect(input).toHaveAccessibleDescription("Add an email.");
    expect(input).toBeInvalid();
  });

  it("says a required field is required", () => {
    render(
      <FormField label="Email" htmlFor="email" required>
        <Input id="email" />
      </FormField>
    );
    expect(screen.getByRole("textbox")).toBeRequired();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("keeps what the field already says about itself", () => {
    render(
      <>
        <p id="format">Use name@church.org.</p>
        <FormField label="Email" htmlFor="email" error="Add an email." required>
          <Input id="email" aria-describedby="format" aria-invalid={false} aria-required={false} />
        </FormField>
      </>
    );
    const input = screen.getByRole("textbox");
    expect(input).toHaveAccessibleDescription("Use name@church.org. Add an email.");
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(input).toHaveAttribute("aria-required", "false");
  });

  it("keeps a field's own error when it has none itself", () => {
    render(
      <FormField label="Email" htmlFor="email">
        <Input id="email" error />
      </FormField>
    );
    expect(screen.getByRole("textbox")).toBeInvalid();
  });

  it("only touches the child it points to", () => {
    render(
      <FormField label="Amount" htmlFor="amount" helpText="In dollars.">
        $
        <Input id="amount" />
        <button>Clear</button>
      </FormField>
    );
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription("In dollars.");
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-describedby");
  });

  it("gives each message its own id when there is no htmlFor", () => {
    render(
      <>
        <FormField label="First" error="Add a first name.">
          <Input />
        </FormField>
        <FormField label="Last" error="Add a last name.">
          <Input />
        </FormField>
      </>
    );
    const ids = screen.getAllByRole("alert").map((message) => message.id);
    expect(new Set(ids).size).toBe(2);
    expect(ids.join()).not.toContain("undefined");
  });

  it("does not lose focus or text when the error appears while typing", async () => {
    const Field = () => {
      const [value, setValue] = React.useState("");
      return (
        <FormField label="Name" htmlFor="name" error={value.length > 2 ? "Too long." : undefined}>
          <Input id="name" value={value} onChange={(event) => setValue(event.target.value)} />
        </FormField>
      );
    };
    render(<Field />);
    await userEvent.type(screen.getByRole("textbox"), "Anna");
    expect(screen.getByRole("textbox")).toHaveValue("Anna");
    expect(screen.getByRole("textbox")).toHaveFocus();
  });
});

describe("error state", () => {
  it.each([
    ["Input", (error: boolean) => <Input error={error} />, "textbox"],
    ["Textarea", (error: boolean) => <Textarea error={error} />, "textbox"],
    [
      "SelectTrigger",
      (error: boolean) => (
        <Select>
          <SelectTrigger error={error}>
            <SelectValue placeholder="Pick" />
          </SelectTrigger>
        </Select>
      ),
      "combobox",
    ],
  ])("is announced by %s, not only drawn", (_name, draw, role) => {
    const { rerender } = render(draw(true));
    expect(screen.getByRole(role)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole(role)).toHaveClass("border-danger");
    rerender(draw(false));
    expect(screen.getByRole(role)).not.toHaveAttribute("aria-invalid");
    expect(screen.getByRole(role)).not.toHaveClass("border-danger");
  });
});

describe("Checkbox", () => {
  it("tells partly selected apart from selected", () => {
    render(<Checkbox checked="indeterminate" aria-label="Select all" />);
    const box = screen.getByRole("checkbox");
    expect(box).toBePartiallyChecked();
    expect(box.querySelector(".lucide-minus")).toHaveClass(
      "hidden",
      "group-data-[state=indeterminate]/mark:block"
    );
    expect(box.querySelector(".lucide-check")).toHaveClass(
      "group-data-[state=indeterminate]/mark:hidden"
    );
  });

  it("turns on and off", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Agree" onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).toBeChecked();
    await userEvent.keyboard(" ");
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
  });
});

describe("Avatar", () => {
  const avatar = (src?: string, onError?: () => void) => (
    <Avatar size="lg" data-testid="avatar">
      <AvatarImage src={src} alt="Ana Diaz" onError={onError} />
      <AvatarFallback>AD</AvatarFallback>
    </Avatar>
  );

  it("lays the picture over the initials", () => {
    render(avatar("/ana.jpg"));
    expect(screen.getByAltText("Ana Diaz")).toHaveClass("absolute", "inset-0");
    expect(screen.getByTestId("avatar")).toHaveClass("relative", "h-14");
  });

  it("shows only the initials when there is no picture", () => {
    render(avatar());
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("AD")).toBeInTheDocument();
  });

  it("goes back to the initials when the picture fails, and tries a new one", () => {
    const onError = vi.fn();
    const { rerender } = render(avatar("/gone.jpg", onError));
    fireEvent.error(screen.getByAltText("Ana Diaz"));
    expect(onError).toHaveBeenCalledTimes(1);
    expect(screen.queryByAltText("Ana Diaz")).not.toBeInTheDocument();
    rerender(avatar("/new.jpg", onError));
    expect(screen.getByAltText("Ana Diaz")).toHaveAttribute("src", "/new.jpg");
  });

  it("notices a picture that failed before React started", () => {
    const complete = vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(true);
    render(avatar("/gone.jpg"));
    expect(screen.queryByAltText("Ana Diaz")).not.toBeInTheDocument();
    complete.mockRestore();
  });

  it("forwards its ref to the picture", () => {
    const ref = React.createRef<HTMLImageElement>();
    render(<AvatarImage ref={ref} src="/ana.jpg" alt="Ana" />);
    expect(ref.current).toBe(screen.getByAltText("Ana"));
  });
});

describe("Combobox", () => {
  const options = [
    { value: "kids", label: "Kids ministry" },
    { value: "music", label: "Music" },
  ];
  const trigger = () => screen.getByRole("combobox");

  it("ignores spaces around the search", async () => {
    render(<Combobox options={options} />);
    await userEvent.click(trigger());
    await userEvent.type(screen.getByRole("searchbox"), "  music ");
    expect(screen.getAllByRole("option")).toHaveLength(1);
  });

  it("starts with every option again after closing from its button", async () => {
    render(<Combobox options={options} />);
    await userEvent.click(trigger());
    await userEvent.type(screen.getByRole("searchbox"), "music");
    await userEvent.click(trigger());
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    await userEvent.click(trigger());
    expect(screen.getAllByRole("option")).toHaveLength(2);
  });

  it("lets the mouse pick an option inside a dialog, which takes focus when clicked", async () => {
    const onChange = vi.fn();
    render(
      <Dialog open>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Add a person</DialogTitle>
          <Combobox options={options} onChange={onChange} />
        </DialogContent>
      </Dialog>
    );
    await userEvent.click(trigger());
    await waitFor(() => expect(screen.getByRole("searchbox")).toHaveFocus());
    await userEvent.click(screen.getByRole("option", { name: "Music" }));
    expect(onChange).toHaveBeenCalledWith("music");
  });

  it("closes when the keyboard moves on to the next field", async () => {
    render(
      <>
        <Combobox options={options} />
        <button>Next</button>
      </>
    );
    await userEvent.click(trigger());
    screen.getByRole("searchbox").focus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});

describe("Progress", () => {
  const bar = () => screen.getByRole("progressbar");

  it.each([
    [{ value: 30 }, "30%", 30],
    [{ value: 3, max: 4 }, "75%", 3],
    [{ value: 150 }, "100%", 100],
    [{ value: -5 }, "0%", 0],
    [{ value: 0, max: 0 }, "0%", 0],
    [{}, "0%", 0],
  ])("shows %o as %s", (props, percent, now) => {
    render(<Progress showValue {...props} />);
    expect(screen.getByText(percent)).toBeInTheDocument();
    expect(bar().firstElementChild).toHaveStyle({ width: percent });
    expect(bar()).toHaveAttribute("aria-valuenow", String(now));
  });

  it("takes its name from a label when there is one", () => {
    const { rerender } = render(<Progress />);
    expect(bar()).toHaveAccessibleName("Progress");
    rerender(<Progress aria-label="Building fund" size="lg" />);
    expect(bar()).toHaveAccessibleName("Building fund");
    expect(bar()).toHaveClass("h-3");
    rerender(
      <>
        <p id="fund">Roof fund</p>
        <Progress aria-labelledby="fund" size="sm" />
      </>
    );
    expect(bar()).toHaveAccessibleName("Roof fund");
  });
});

describe("SearchBar and Slider", () => {
  it("lets a label name the search field", () => {
    render(
      <>
        <label htmlFor="search">Search members</label>
        <SearchBar id="search" value="" onValueChange={() => {}} />
      </>
    );
    expect(screen.getByRole("searchbox")).toHaveAccessibleName("Search members");
  });

  it("keeps the filled part of the track when a style is added", () => {
    render(<Slider aria-label="Volume" value={40} style={{ opacity: 0.8 }} />);
    const slider = screen.getByRole("slider");
    expect(slider.style.opacity).toBe("0.8");
    expect(slider.style.background).toContain("40%");
  });
});
