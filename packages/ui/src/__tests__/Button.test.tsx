import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button, ButtonGroup, buttonVariants } from "..";

describe("Button", () => {
  it("is a main action by default, at medium size", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveClass("bg-primary", "h-10");
  });

  it.each([
    ["secondary", "bg-secondary"],
    ["destructive", "bg-danger"],
    ["outline", "border-border"],
    ["ghost", "hover:bg-surface-muted"],
    ["link", "text-link"],
  ] as const)("has a %s variant", (variant, expected) => {
    render(<Button variant={variant}>Save</Button>);
    expect(screen.getByRole("button")).toHaveClass(expected);
    expect(screen.getByRole("button")).not.toHaveClass("bg-primary");
  });

  it.each([
    ["sm", "h-8"],
    ["lg", "h-12"],
    ["icon", "w-10"],
  ] as const)("has a %s size", (size, expected) => {
    render(<Button size={size}>Save</Button>);
    expect(screen.getByRole("button")).toHaveClass(expected);
  });

  it("lets className win over its own classes", () => {
    render(<Button className="h-20">Save</Button>);
    expect(screen.getByRole("button")).toHaveClass("h-20");
    expect(screen.getByRole("button")).not.toHaveClass("h-10");
  });

  it("calls onClick, forwards its ref and passes other props on", async () => {
    const onClick = vi.fn();
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} type="submit" name="save" onClick={onClick}>
        Save
      </Button>
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(ref.current).toHaveAttribute("type", "submit");
    expect(ref.current).toHaveAttribute("name", "save");
  });

  it("does nothing while disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>
    );
    await userEvent.click(screen.getByRole("button"), { pointerEventsCheck: 0 });
    expect(onClick).not.toHaveBeenCalled();
  });

  it("keeps its name, shows a spinner and cannot be pressed twice while loading", async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toBeDisabled();
    expect(button.querySelector("svg.animate-spin")).toBeInTheDocument();
    await userEvent.click(button, { pointerEventsCheck: 0 });
    expect(onClick).not.toHaveBeenCalled();
  });

  it("exposes its classes for things that are not buttons", () => {
    expect(buttonVariants({ variant: "outline", size: "sm" })).toContain("border-border");
  });
});

describe("Button as a link", () => {
  it("styles the link itself instead of wrapping it", () => {
    render(
      <Button asChild>
        <a href="/give">Give</a>
      </Button>
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Give" });
    expect(link).toHaveClass("bg-primary");
    expect(link).toHaveAttribute("href", "/give");
    expect(link).not.toHaveAttribute("aria-disabled");
  });

  it.each([{ loading: true }, { disabled: true }])(
    "keeps its look and cannot be followed when %o",
    async (props) => {
      const onClick = vi.fn();
      const onChildClick = vi.fn();
      const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
      render(
        <Button asChild onClick={onClick} {...props}>
          <a href="#give" onClick={onChildClick}>
            Give
          </a>
        </Button>
      );
      const link = screen.getByRole("link", { name: "Give" });
      expect(link).toHaveClass("bg-primary", "pointer-events-none", "opacity-50");
      expect(link).toHaveAttribute("aria-disabled", "true");

      link.focus();
      await userEvent.keyboard("{Enter}");
      expect(onClick).not.toHaveBeenCalled();
      expect(onChildClick).not.toHaveBeenCalled();
      expect(window.location.hash).toBe("");
      expect(consoleError).not.toHaveBeenCalled();
      consoleError.mockRestore();
    }
  );
});

describe("ButtonGroup", () => {
  it("is a named group that joins its buttons side by side", () => {
    render(
      <ButtonGroup aria-label="Text style" className="mt-2">
        <Button>Bold</Button>
        <Button>Italic</Button>
      </ButtonGroup>
    );
    const group = screen.getByRole("group", { name: "Text style" });
    expect(group).toHaveClass("inline-flex", "mt-2");
    expect(group).not.toHaveClass("flex-col");
    expect(group.children).toHaveLength(2);
  });

  it("can stack them", () => {
    render(
      <ButtonGroup aria-label="Zoom" orientation="vertical">
        <Button>In</Button>
      </ButtonGroup>
    );
    expect(screen.getByRole("group")).toHaveClass("flex-col");
  });
});
