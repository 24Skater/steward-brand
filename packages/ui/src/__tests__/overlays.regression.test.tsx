import * as React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Snackbar, Toast, ToastClose, ToastProvider, ToastTitle, ToastViewport, Tooltip } from "..";

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("Snackbar timing", () => {
  const props = { open: true, duration: 5000, message: "First" };

  it("closes by itself after its duration", () => {
    const onOpenChange = vi.fn();
    render(<Snackbar {...props} onOpenChange={onOpenChange} />);
    wait(4900);
    expect(onOpenChange).not.toHaveBeenCalled();
    wait(200);
    expect(onOpenChange.mock.calls).toEqual([[false]]);
  });

  it("gives a new message its own full time", () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(<Snackbar {...props} onOpenChange={onOpenChange} />);
    wait(4000);
    rerender(<Snackbar {...props} message="Second" onOpenChange={onOpenChange} />);
    wait(4000);
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.getByText("Second")).toBeInTheDocument();
    wait(1100);
    expect(onOpenChange).toHaveBeenCalledTimes(1);
  });

  it("does not let a removed message close the next one", () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(<Snackbar key="a" {...props} onOpenChange={onOpenChange} />);
    wait(4000);
    rerender(<Snackbar key="b" {...props} message="Second" onOpenChange={onOpenChange} />);
    wait(1100);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("still closes by itself after an action was used while hovering", () => {
    const onOpenChange = vi.fn();
    const snackbar = (open: boolean) => (
      <Snackbar {...props} open={open} actionLabel="Undo" onOpenChange={onOpenChange} />
    );
    const { rerender } = render(snackbar(true));
    const undo = screen.getByRole("button", { name: "Undo" });
    fireEvent.pointerMove(undo);
    fireEvent.click(undo);
    rerender(snackbar(false));
    onOpenChange.mockClear();

    rerender(snackbar(true));
    wait(5100);
    expect(onOpenChange.mock.calls).toEqual([[false]]);
  });

  it("does not restart when the message is JSX that is drawn again", () => {
    const onOpenChange = vi.fn();
    const snackbar = () => (
      <Snackbar {...props} message={<b>Saved</b>} onOpenChange={onOpenChange} />
    );
    const { rerender } = render(snackbar());
    wait(3000);
    rerender(snackbar());
    wait(2100);
    expect(onOpenChange).toHaveBeenCalledTimes(1);
  });
});

describe("Toast", () => {
  const toast = (key: string, onOpenChange: (open: boolean) => void) => (
    <ToastProvider duration={1000}>
      <Toast key={key} open onOpenChange={onOpenChange}>
        <ToastTitle>{key}</ToastTitle>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );

  it("goes quiet once it is removed", () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(toast("first", first));
    wait(500);
    rerender(toast("second", second));
    wait(700);
    expect(first).not.toHaveBeenCalled();
    expect(second).not.toHaveBeenCalled();
    wait(400);
    expect(second.mock.calls).toEqual([[false]]);
  });

  it("works in strict mode, where effects run twice", () => {
    const onOpenChange = vi.fn();
    render(<React.StrictMode>{toast("only", onOpenChange)}</React.StrictMode>);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("Tooltip", () => {
  const setup = () =>
    render(
      <Tooltip content="Edit this member">
        <button aria-describedby="hint">Edit</button>
      </Tooltip>
    );
  const button = () => screen.getByRole("button");
  const tooltip = () => screen.queryByRole("tooltip");

  it("appears after a short wait and leaves with the pointer", () => {
    setup();
    fireEvent.mouseEnter(button().parentElement!);
    wait(150);
    expect(tooltip()).not.toBeInTheDocument();
    wait(100);
    expect(tooltip()).toHaveTextContent("Edit this member");
    fireEvent.mouseLeave(button().parentElement!);
    expect(tooltip()).not.toBeInTheDocument();
  });

  it("describes its button while shown, next to what already did", () => {
    setup();
    act(() => button().focus());
    wait(250);
    expect(button()).toHaveAttribute("aria-describedby", `hint ${tooltip()!.id}`);
    act(() => button().blur());
    expect(button()).toHaveAttribute("aria-describedby", "hint");
  });

  it("does not open after the pointer left, even when a click started it twice", () => {
    setup();
    fireEvent.mouseEnter(button().parentElement!);
    act(() => button().focus());
    fireEvent.mouseLeave(button().parentElement!);
    wait(1000);
    expect(tooltip()).not.toBeInTheDocument();
  });

  it("closes on Escape without closing anything around it", () => {
    const onKeyDown = vi.fn();
    document.addEventListener("keydown", onKeyDown);
    setup();
    act(() => button().focus());
    wait(250);
    fireEvent.keyDown(button(), { key: "Escape" });
    expect(tooltip()).not.toBeInTheDocument();
    expect(onKeyDown).not.toHaveBeenCalled();
    document.removeEventListener("keydown", onKeyDown);
  });

  it("uses a text color that differs from its background", () => {
    setup();
    act(() => button().focus());
    wait(250);
    expect(tooltip()).toHaveClass("bg-foreground", "text-background");
  });

  it.each([
    ["top", "bottom-full"],
    ["right", "left-full"],
    ["bottom", "top-full"],
    ["left", "right-full"],
  ] as const)("sits on the %s", (side, expected) => {
    render(
      <Tooltip content="Help" side={side} delayDuration={0} className="max-w-40">
        <button>Edit</button>
      </Tooltip>
    );
    act(() => button().focus());
    wait(1);
    expect(tooltip()).toHaveClass(expected, "max-w-40");
  });
});
