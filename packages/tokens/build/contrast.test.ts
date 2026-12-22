import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";

type Theme = Record<string, string>;
type Rgba = [number, number, number, number];

const AA_TEXT = 4.5;
const AA_CONTROL = 3;
const src = join(import.meta.dirname, "../src");
const read = (path: string) => JSON.parse(readFileSync(join(src, path), "utf-8"));

const tokens = read("tokens.dtcg.json");
const light: Theme = read("themes/light.json").semantic;
const dark: Theme = read("themes/dark.json").semantic;

const products = readdirSync(join(src, "themes/products")).flatMap((file) => {
  const product = read(`themes/products/${file}`);
  const name = file.replace(".json", "");
  const merged: Theme = { ...light, ...product.semantic };
  return [
    { name: `${name} light`, theme: merged },
    // The same order the build uses: dark mode wins, then the product's own dark values.
    { name: `${name} dark`, theme: { ...merged, ...dark, ...product.dark } as Theme },
  ];
});

const themes = [{ name: "light", theme: light }, { name: "dark", theme: dark }, ...products];

const textPairs = [
  ...["fg", "muted", "mutedFg", "link"].flatMap((text) =>
    ["bg", "surface", "surfaceMuted"].map((on) => [text, on] as const)
  ),
  ["fg-on-primary", "primary-hover"],
  ["sidebar-fg", "sidebar-bg"],
  ["sidebar-muted", "sidebar-bg"],
  ["sidebar-active-fg", "sidebar-active"],
  ...["primary", "secondary", "accent", "success", "warning", "danger"].map(
    (fill) => [`${fill}Fg`, fill] as const
  ),
] as const;

function resolve(value: string): string {
  const path = /^\{(.+)\}$/.exec(value)?.[1];
  if (!path) return value;
  const token = path.split(".").reduce((node, key) => node[key], tokens);
  return resolve(token.$value);
}

function parse(value: string): Rgba {
  const color = resolve(value);
  if (color.startsWith("#")) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
    return [r!, g!, b!, 1];
  }
  const [r, g, b, a = 1] = color.match(/[\d.]+/g)!.map(Number);
  return [r!, g!, b!, a];
}

function luminance(channels: number[]): number {
  const [r, g, b] = channels.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(text: string, on: string): number {
  const back = parse(on).slice(0, 3);
  const [r, g, b, alpha] = parse(text);
  const front = [r, g, b].map((channel, i) => channel * alpha + back[i]! * (1 - alpha));
  const [high, low] = [luminance(front), luminance(back)].sort((x, y) => y - x);
  return (high! + 0.05) / (low! + 0.05);
}

describe("contrast", () => {
  it("agrees with known WCAG ratios", () => {
    expect(contrast("#000000", "#FFFFFF")).toBeCloseTo(21, 1);
    expect(contrast("#777777", "#FFFFFF")).toBeCloseTo(4.48, 2);
    expect(contrast("rgba(0, 0, 0, 0)", "#FFFFFF")).toBeCloseTo(1, 5);
  });
});

describe.each(themes)("$name theme", ({ theme }) => {
  const tooFaint = (pairs: readonly (readonly [string, string])[], minimum: number) =>
    pairs
      .filter(([front, on]) => theme[front] && theme[on])
      .map(([front, on]) => ({ front, on, ratio: contrast(theme[front]!, theme[on]!) }))
      .filter(({ ratio }) => ratio < minimum);

  it("keeps text readable on its backgrounds", () => {
    expect(tooFaint(textPairs, AA_TEXT)).toEqual([]);
  });

  it("keeps the keyboard focus ring visible", () => {
    const pairs = ["bg", "surface", "surfaceMuted"].map((on) => ["focusRing", on] as const);
    expect(tooFaint(pairs, AA_CONTROL)).toEqual([]);
  });
});
