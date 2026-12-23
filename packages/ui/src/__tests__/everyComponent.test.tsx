import { readdirSync } from "node:fs";
import * as React from "react";
import { act, render } from "@testing-library/react";
import axe from "axe-core";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as ui from "..";
import { samples } from "./samples";

const all = Object.entries(samples);

// jsdom has no layout, so contrast and page-level rules mean nothing here. The
// tokens package checks contrast for every theme.
const rules = { "color-contrast": { enabled: false }, region: { enabled: false } };

/** Files whose sample goes by another name because it shows them together. */
const shownIn: Record<string, string> = {
  Charts: "BarChart",
  Effects: "Marquee",
  Input: "FormField",
  Label: "Checkbox",
  TextLink: "AuthLayout",
};

it("has a sample for every component file, so nothing skips the checks below", () => {
  const files = readdirSync("src/components").map((file) => file.replace(".tsx", ""));
  expect(files.filter((file) => !samples[shownIn[file] ?? file])).toEqual([]);
});

describe.each(all)("%s", (_name, sample) => {
  beforeEach(() => {
    vi.spyOn(console, "error");
    vi.spyOn(console, "warn");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("has no accessibility problems axe can find", async () => {
    render(sample);
    const { violations } = await act(() => axe.run(document.body, { rules }));
    expect(
      violations.map(({ id, nodes }) => ({ id, html: nodes.map((node) => node.html) }))
    ).toEqual([]);
  });

  it("draws without a warning from React or Radix, strict mode included", () => {
    render(<React.StrictMode>{sample}</React.StrictMode>);
    expect(console.error).not.toHaveBeenCalled();
    expect(console.warn).not.toHaveBeenCalled();
  });

  it("can be drawn on a server", () => {
    expect(() => renderToString(sample)).not.toThrow();
    const errors = vi.mocked(console.error).mock.calls.map(([message]) => String(message));
    // React 18 warns about Radix's own layout effects here, and only here.
    expect(errors.filter((message) => !message.includes("useLayoutEffect"))).toEqual([]);
  });

  it("starts in the browser from what the server drew", () => {
    const container = document.createElement("div");
    document.body.append(container);
    vi.mocked(console.error).mockImplementation(() => {});
    container.innerHTML = renderToString(sample);
    vi.mocked(console.error).mockClear();
    const { unmount } = render(sample, { container, hydrate: true });
    expect(console.error).not.toHaveBeenCalled();
    unmount();
    container.remove();
  });
});

/** Components that hand their props straight to one element. */
const passThrough = [
  ["Alert", ui.Alert],
  ["AlertTitle", ui.AlertTitle],
  ["AlertDescription", ui.AlertDescription],
  ["Avatar", ui.Avatar],
  ["AvatarFallback", ui.AvatarFallback],
  ["Badge", ui.Badge],
  ["Button", ui.Button],
  ["Card", ui.Card],
  ["CardContent", ui.CardContent],
  ["CardDescription", ui.CardDescription],
  ["CardFooter", ui.CardFooter],
  ["CardHeader", ui.CardHeader],
  ["CardTitle", ui.CardTitle],
  ["Checkbox", ui.Checkbox],
  ["Input", ui.Input],
  ["Label", ui.Label],
  ["Progress", ui.Progress],
  ["Skeleton", ui.Skeleton],
  ["Switch", ui.Switch],
  ["Textarea", ui.Textarea],
  ["TextLink", ui.TextLink],
] as unknown as [string, React.ForwardRefExoticComponent<Record<string, unknown>>][];

describe.each(passThrough)("%s", (name, Component) => {
  it("forwards its ref, class name and other props to its element", () => {
    const ref = React.createRef<HTMLElement>();
    render(<Component ref={ref} className="my-class" data-testid="it" id="it" />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current).toHaveClass("my-class");
    expect(ref.current).toHaveAttribute("data-testid", "it");
    expect(ref.current).toHaveAttribute("id", "it");
    // Its own look stays: my-class is added to it.
    expect(ref.current!.classList.length).toBeGreaterThan(1);
  });

  it("shows a name in React tools", () => {
    expect(Component.displayName).toBe(name);
  });
});

const tableParts = [
  ["TableHeader", ui.TableHeader, "table"],
  ["TableBody", ui.TableBody, "table"],
  ["TableFooter", ui.TableFooter, "table"],
  ["TableCaption", ui.TableCaption, "table"],
  ["TableRow", ui.TableRow, "tbody"],
  ["TableHead", ui.TableHead, "tr"],
  ["TableCell", ui.TableCell, "tr"],
] as unknown as [string, React.ForwardRefExoticComponent<Record<string, unknown>>, string][];

it.each(tableParts)("%s forwards its ref and class name", (_name, Component, parent) => {
  const ref = React.createRef<HTMLElement>();
  const container = document.createElement(parent);
  render(<Component ref={ref} className="my-class" />, { container });
  expect(container.firstElementChild).toBe(ref.current);
  expect(ref.current).toHaveClass("my-class");
});
