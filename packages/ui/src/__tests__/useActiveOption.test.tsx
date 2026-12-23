import * as React from "react";
import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useActiveOption, useCloseOnEscape } from "../useActiveOption";

interface Item {
  value: string;
  disabled?: boolean;
}

const setup = (items: Item[]) => {
  const onSelect = vi.fn();
  const hook = renderHook((props: { items: Item[] }) => useActiveOption(props.items, onSelect), {
    initialProps: { items },
  });
  const press = (key: string, isComposing = false) => {
    const preventDefault = vi.fn();
    act(() =>
      hook.result.current.onKeyDown({
        key,
        preventDefault,
        nativeEvent: { isComposing },
      } as unknown as React.KeyboardEvent)
    );
    return preventDefault;
  };
  return { ...hook, onSelect, press, active: () => hook.result.current.active };
};

const abc = [{ value: "a" }, { value: "b" }, { value: "c" }];

describe("useActiveOption", () => {
  it("starts with nothing active and wraps in both directions", () => {
    const { active, press } = setup(abc);
    expect(active()).toBe(-1);
    press("ArrowDown");
    expect(active()).toBe(0);
    press("ArrowUp");
    expect(active()).toBe(2);
    press("ArrowDown");
    expect(active()).toBe(0);
  });

  it("starts from the end when the first key is up", () => {
    const { active, press } = setup(abc);
    press("ArrowUp");
    expect(active()).toBe(2);
  });

  it("does not hang or move when every item is off, or there is none", () => {
    for (const items of [[], [{ value: "a", disabled: true }]]) {
      const { active, press, onSelect } = setup(items);
      press("ArrowDown");
      press("Enter");
      expect(active()).toBe(-1);
      expect(onSelect).not.toHaveBeenCalled();
    }
  });

  it("follows its item when the list around it changes", () => {
    const { active, press, rerender, result } = setup(abc);
    press("ArrowDown");
    press("ArrowDown");
    rerender({ items: abc.slice(1) });
    expect(active()).toBe(0);
    expect(result.current.activeId).toBe(result.current.optionId(0));
    rerender({ items: [{ value: "z" }] });
    expect(active()).toBe(-1);
    expect(result.current.activeId).toBeUndefined();
  });

  it("only takes over Enter when it has something to pick", () => {
    const { press, onSelect } = setup(abc);
    expect(press("Enter")).not.toHaveBeenCalled();
    press("ArrowDown");
    expect(press("Enter", true)).not.toHaveBeenCalled();
    expect(press("Enter")).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls).toEqual([[{ value: "a" }]]);
  });

  it("scrolls the active item into view", () => {
    const scrollIntoView = vi.fn();
    const { press, result } = setup(abc);
    const option = document.createElement("li");
    option.id = result.current.optionId(0);
    option.scrollIntoView = scrollIntoView;
    document.body.append(option);
    press("ArrowDown");
    expect(scrollIntoView).toHaveBeenCalledWith({ block: "nearest" });
    option.remove();
  });
});

describe("useCloseOnEscape", () => {
  const onOuterKeyDown = vi.fn();
  const Popup = ({ open, close }: { open: boolean; close: () => void }) => {
    useCloseOnEscape(open, close);
    return (
      <div onKeyDown={onOuterKeyDown}>
        <input />
      </div>
    );
  };

  afterEach(() => {
    onOuterKeyDown.mockClear();
  });

  it("keeps the key from what is around it, but only while open", () => {
    const close = vi.fn();
    const { rerender } = render(<Popup open close={close} />);
    const input = screen.getByRole("textbox");
    fireEvent.keyDown(input, { key: "Escape" });
    expect(close).toHaveBeenCalledTimes(1);
    expect(onOuterKeyDown).not.toHaveBeenCalled();

    rerender(<Popup open={false} close={close} />);
    fireEvent.keyDown(input, { key: "Escape" });
    expect(close).toHaveBeenCalledTimes(1);
    expect(onOuterKeyDown).toHaveBeenCalledTimes(1);
  });

  it("ignores other keys, and Escape that only cancels a letter being composed", () => {
    const close = vi.fn();
    render(<Popup open close={close} />);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "a" });
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape", isComposing: true });
    expect(close).not.toHaveBeenCalled();
  });

  it("stops listening once removed", () => {
    const close = vi.fn();
    render(<Popup open close={close} />).unmount();
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(close).not.toHaveBeenCalled();
  });
});
