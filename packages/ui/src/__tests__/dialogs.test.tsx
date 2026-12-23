import * as React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  AppSwitcher,
  Backdrop,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Snackbar,
  Toast,
  ToastAction,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "..";

const dialogs = [
  {
    name: "Dialog",
    ui: (onOpenChange?: (open: boolean) => void) => (
      <Dialog onOpenChange={onOpenChange}>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent className="my-content">
          <DialogHeader className="my-header">
            <DialogTitle className="my-title">Add a person</DialogTitle>
            <DialogDescription className="my-description">They get an email.</DialogDescription>
          </DialogHeader>
          <input aria-label="Name" />
          <DialogFooter className="my-footer">
            <DialogClose>Cancel</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  {
    name: "Drawer",
    ui: (onOpenChange?: (open: boolean) => void) => (
      <Drawer onOpenChange={onOpenChange}>
        <DrawerTrigger>Open</DrawerTrigger>
        <DrawerContent className="my-content">
          <DrawerHeader className="my-header">
            <DrawerTitle className="my-title">Add a person</DrawerTitle>
            <DrawerDescription className="my-description">They get an email.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <input aria-label="Name" />
          </DrawerBody>
          <DrawerFooter className="my-footer">
            <DrawerClose>Cancel</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
  },
];

describe.each(dialogs)("$name", ({ ui }) => {
  const open = async (onOpenChange?: (open: boolean) => void) => {
    const view = render(ui(onOpenChange));
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    return view;
  };

  it("takes its name and description from what is inside", async () => {
    await open();
    const dialog = screen.getByRole("dialog", { name: "Add a person" });
    expect(dialog).toHaveAccessibleDescription("They get an email.");
    expect(dialog).toHaveClass("my-content");
    for (const part of ["header", "title", "description", "footer"]) {
      expect(dialog.querySelector(`.my-${part}`)).toBeInTheDocument();
    }
  });

  it("keeps the keyboard inside while it is open", async () => {
    await open();
    const dialog = screen.getByRole("dialog");
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    for (let i = 0; i < 5; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it.each(["Cancel", "Close"])("closes with %s and gives focus back", async (name) => {
    const onOpenChange = vi.fn();
    await open(onOpenChange);
    await userEvent.click(screen.getByRole("button", { name }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
    await waitFor(() => expect(screen.getByRole("button", { name: "Open" })).toHaveFocus());
  });

  it("closes on Escape", async () => {
    await open();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("hides the page behind it from screen readers", async () => {
    await open();
    expect(screen.queryByRole("button", { name: "Open" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open", hidden: true })).toBeInTheDocument();
  });
});

describe("Drawer sides", () => {
  it.each([
    ["left", "left-0", "border-r"],
    ["right", "right-0", "border-l"],
    ["top", "top-0", "border-b"],
    ["bottom", "bottom-0", "border-t"],
  ] as const)("comes in from the %s", (side, edge, border) => {
    render(
      <Drawer open>
        <DrawerContent side={side} aria-describedby={undefined}>
          <DrawerTitle>Filters</DrawerTitle>
        </DrawerContent>
      </Drawer>
    );
    expect(screen.getByRole("dialog")).toHaveClass(edge, border, "animate-drawer");
  });
});

describe("Backdrop", () => {
  it("is only there while open", () => {
    const { container, rerender } = render(<Backdrop open={false}>Saving</Backdrop>);
    expect(container).toBeEmptyDOMElement();
    rerender(<Backdrop open>Saving</Backdrop>);
    expect(container.firstElementChild).toHaveClass("fixed");
    expect(container.firstElementChild).not.toHaveClass("backdrop-blur-sm");
  });

  it("can cover one card instead of the page, and blur it", async () => {
    const onClick = vi.fn();
    render(
      <Backdrop open contained blur className="my-class" onClick={onClick}>
        Saving
      </Backdrop>
    );
    const backdrop = screen.getByText("Saving");
    expect(backdrop).toHaveClass("absolute", "backdrop-blur-sm", "my-class");
    expect(backdrop).not.toHaveClass("fixed");
    await userEvent.click(backdrop);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("Toast", () => {
  const show = (props: React.ComponentProps<typeof Toast> = {}, onClick = vi.fn()) =>
    render(
      <ToastProvider>
        <Toast open data-testid="toast" {...props}>
          <ToastTitle className="my-title">Saved</ToastTitle>
          <ToastDescription className="my-description">Ana can sign in.</ToastDescription>
          <ToastAction altText="Undo saving" className="my-action" onClick={onClick}>
            Undo
          </ToastAction>
        </Toast>
        <ToastViewport className="my-viewport" />
      </ToastProvider>
    );

  it.each([
    [undefined, "bg-surface"],
    ["success", "bg-success"],
    ["warning", "bg-warning"],
    ["destructive", "bg-danger"],
  ] as const)("has a look for %s", (variant, expected) => {
    show({ variant });
    expect(screen.getByTestId("toast").className).toContain(expected);
  });

  it("runs its action and closes", async () => {
    const onOpenChange = vi.fn();
    const onClick = vi.fn();
    show({ onOpenChange }, onClick);
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("passes class names on to its parts", () => {
    show({ className: "my-toast" });
    expect(screen.getByTestId("toast")).toHaveClass("my-toast");
    expect(screen.getByText("Saved")).toHaveClass("my-title");
    expect(screen.getByText("Ana can sign in.")).toHaveClass("my-description");
    expect(screen.getByRole("button")).toHaveClass("my-action");
    expect(screen.getByRole("list")).toHaveClass("my-viewport");
  });
});

describe("Snackbar", () => {
  it.each([
    ["left", "sm:left-0"],
    ["center", "sm:left-1/2"],
    ["right", "sm:right-0"],
  ] as const)("sits on the %s", (position, expected) => {
    render(<Snackbar open onOpenChange={() => {}} message="Saved" position={position} />);
    expect(screen.getByRole("list")).toHaveClass(expected, "bottom-0", "top-auto");
  });

  it("has no button unless there is something to do", () => {
    const { rerender } = render(<Snackbar open onOpenChange={() => {}} message="Saved" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    rerender(<Snackbar open={false} onOpenChange={() => {}} message="Saved" />);
    expect(screen.queryByText("Saved")).not.toBeInTheDocument();
  });
});

describe("AppSwitcher menu", () => {
  const apps = [
    { key: "table", name: "Table", href: "#table", description: "Kitchen orders" },
    { key: "chms", name: "Congregation", href: "#chms", icon: <svg data-testid="chms" /> },
  ];

  it("shows what each app is for", async () => {
    render(<AppSwitcher apps={apps} currentAppKey="table" align="end" className="my-class" />);
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("menu").parentElement).toHaveClass("my-class");
    expect(screen.getByRole("menu")).toHaveClass("right-0");
    expect(screen.getByText("Kitchen orders")).toBeInTheDocument();
    expect(screen.getByTestId("chms")).toBeInTheDocument();
  });

  it("closes when an app is chosen", async () => {
    render(<AppSwitcher apps={apps} currentAppKey="table" />);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.click(screen.getByRole("menuitem", { name: "Congregation" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes when the settings link is chosen", async () => {
    render(
      <AppSwitcher apps={apps} currentAppKey="table" manageHref="#all" manageLabel="All apps" />
    );
    await userEvent.click(screen.getByRole("button"));
    await userEvent.click(screen.getByRole("menuitem", { name: "All apps" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
