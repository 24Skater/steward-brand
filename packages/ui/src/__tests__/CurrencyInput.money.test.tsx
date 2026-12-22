import * as React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CurrencyInput, type CurrencyInputProps } from "..";

/** Types into the field and returns every amount it reported. */
async function enter(text: string, props: CurrencyInputProps = {}) {
  const onChange = vi.fn();
  render(<CurrencyInput aria-label="Amount" onChange={onChange} {...props} />);
  const input = screen.getByRole("textbox");
  await userEvent.click(input);
  await userEvent.clear(input);
  if (text) await userEvent.type(input, text);
  await userEvent.tab();
  return onChange.mock.calls.map(([amount]) => amount);
}

describe("CurrencyInput amounts", () => {
  it.each([
    ["12.50", 12.5],
    ["1,234.50", 1234.5],
    ["$1,000", 1000],
    [".5", 0.5],
    ["-20", 20],
    ["2-0", 20],
    ["", 0],
    ["abc", 0],
    [".", 0],
    ["-", 0],
  ])("reads %j as %d", async (text, amount) => {
    expect(await enter(text, { value: 5 })).toEqual([amount]);
  });

  it("takes negative amounts only where the field allows them", async () => {
    expect(await enter("-20", { min: -100 })).toEqual([-20]);
    cleanup();
    expect(await enter("-20", { value: -5 })).toEqual([-20]);
  });

  it.each([
    ["de-DE", "12,50", 12.5],
    ["de-DE", "1.234,50", 1234.5],
    ["fr-FR", "1 234,5", 1234.5],
    ["en-GB", "1,234.5", 1234.5],
    // A dot from a number pad or a pasted price is a decimal point, unless it groups thousands.
    ["de-DE", "12.50", 12.5],
    ["de-DE", "12.5", 12.5],
    ["de-DE", "1.234", 1234],
    ["de-DE", "1.234.567", 1234567],
    ["fr-FR", "12.500", 12.5],
    // Digits and minus signs that are not on an English keyboard.
    ["ar-EG", "\u0661\u0662\u066b\u0665", 12.5],
    ["fa-IR", "\u06f5\u06f0", 50],
  ])("reads %s amounts the way they are written there: %s", async (locale, text, amount) => {
    expect(await enter(text, { locale })).toEqual([amount]);
  });

  it("takes the minus sign its own formatting writes", async () => {
    expect(await enter("\u221250", { locale: "sv-SE", min: -100 })).toEqual([-50]);
  });

  it("empties itself when Enter saves the amount and the form starts over", async () => {
    const onSubmit = vi.fn();
    const Form = () => {
      const [amount, setAmount] = React.useState(0);
      return (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(amount);
            setAmount(0);
          }}
        >
          <CurrencyInput value={amount} onChange={setAmount} />
          <button>Save</button>
        </form>
      );
    };
    render(<Form />);
    const input = screen.getByRole("textbox");
    await userEvent.type(input, "25{Enter}");
    expect(onSubmit).toHaveBeenCalledWith(25);
    expect(input).toHaveFocus();
    expect(input).toHaveValue("");
  });

  it("leaves half-typed text alone when the value changes meanwhile", async () => {
    const { rerender } = render(<CurrencyInput value={1} />);
    const input = screen.getByRole("textbox");
    await userEvent.type(input, "2.");
    rerender(<CurrencyInput value={9} />);
    expect(input).toHaveValue("12.");
  });

  it("shows the amount to edit with the decimal mark of the locale", async () => {
    render(<CurrencyInput locale="de-DE" value={1234.5} />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveValue("1.234,50");
    await userEvent.click(input);
    expect(input).toHaveValue("1234,5");
  });

  it("does not report anything when someone only passes through", async () => {
    const onChange = vi.fn();
    render(<CurrencyInput value={-50} onChange={onChange} />);
    await userEvent.tab();
    expect(screen.getByRole("textbox")).toHaveFocus();
    await userEvent.tab();
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox")).toHaveValue("-50.00");
  });

  it("gives a form the typed amount when Enter submits it", async () => {
    const onSubmit = vi.fn();
    const Form = () => {
      const [amount, setAmount] = React.useState(0);
      return (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(amount);
          }}
        >
          <CurrencyInput value={amount} onChange={setAmount} />
          <button>Save</button>
        </form>
      );
    };
    render(<Form />);
    await userEvent.type(screen.getByRole("textbox"), "50{Enter}");
    expect(onSubmit).toHaveBeenCalledWith(50);
  });

  it("reports an amount once when Enter is followed by leaving the field", async () => {
    const onChange = vi.fn();
    render(<CurrencyInput onChange={onChange} />);
    await userEvent.type(screen.getByRole("textbox"), "50{Enter}");
    await userEvent.tab();
    expect(onChange.mock.calls).toEqual([[50]]);
  });

  it("starts empty when the amount is zero, so nobody types after the 0", async () => {
    render(<CurrencyInput value={0} />);
    await userEvent.click(screen.getByRole("textbox"));
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("follows a new value while it is not being edited", () => {
    const { rerender } = render(<CurrencyInput value={1} />);
    rerender(<CurrencyInput value={2} />);
    expect(screen.getByRole("textbox")).toHaveValue("2.00");
  });

  it("still calls the caller's own handlers", () => {
    const handlers = { onFocus: vi.fn(), onBlur: vi.fn(), onKeyDown: vi.fn() };
    render(<CurrencyInput {...handlers} />);
    const input = screen.getByRole("textbox");
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: "1" });
    fireEvent.blur(input);
    for (const handler of Object.values(handlers)) expect(handler).toHaveBeenCalledTimes(1);
  });

  it("forwards its ref, name and id to the field", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<CurrencyInput ref={ref} name="gift" id="gift" />);
    expect(ref.current).toBe(screen.getByRole("textbox"));
    expect(ref.current).toHaveAttribute("name", "gift");
    expect(ref.current).toHaveAttribute("id", "gift");
    expect(ref.current).toHaveAttribute("inputmode", "decimal");
  });
});
