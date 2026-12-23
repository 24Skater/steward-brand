import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "..");
const readJson = (path: string) => JSON.parse(readFileSync(join(root, "src", path), "utf-8"));

interface Token {
  $value: unknown;
  $type?: string;
}

const source = readJson("tokens.dtcg.json");
const light: Record<string, string> = readJson("themes/light.json").semantic;
const dark: Record<string, string> = readJson("themes/dark.json").semantic;

/** Every token with the path that refers to it. */
function tokensIn(node: object, path = ""): [string, Token][] {
  return Object.entries(node).flatMap(([key, child]): [string, Token][] => {
    if (key.startsWith("$") || typeof child !== "object") return [];
    const childPath = path ? `${path}.${key}` : key;
    return "$value" in child ? [[childPath, child]] : tokensIn(child, childPath);
  });
}

const all = tokensIn(source);
const sizesOf = (scale: Record<string, Token>) =>
  Object.entries(scale)
    .filter(([key]) => !key.startsWith("$"))
    .map(([key, token]) => [key, parseFloat(String(token.$value))] as const);

describe("the token source", () => {
  it("has a value for every token", () => {
    expect(all.length).toBeGreaterThan(40);
    for (const [path, token] of all) expect(token.$value, path).not.toBeUndefined();
  });

  it("writes every color in full, so the build and the tests can read it", () => {
    for (const [path, token] of all.filter(([name]) => name.startsWith("color."))) {
      expect(token.$value, path).toMatch(/^#[0-9A-F]{6}$/i);
    }
  });

  it("has the same neutral steps for dark mode as for light mode", () => {
    const steps = Object.keys(source.color["neutral-dark"]);
    expect(Object.keys(source.color.neutral)).toEqual(expect.arrayContaining(steps));
  });

  it("makes each heading at least as big as the next", () => {
    const sizes = Object.fromEntries(sizesOf(source.typography.fontSize));
    const order = ["display", "h1", "h2", "h3", "body", "small", "caption"].map(
      (step) => sizes[step]!
    );
    expect(order).toEqual([...order].sort((a, b) => b - a));
    expect(new Set(order).size).toBe(order.length);
  });

  it("gives every text size a line height of its own that fits it", () => {
    const heights = Object.fromEntries(sizesOf(source.typography.lineHeight));
    for (const [step, size] of sizesOf(source.typography.fontSize)) {
      const height = heights[step];
      expect(height, step).toBeDefined();
      // Heights are either pixels or a multiple of the size.
      expect(height! > 4 ? height! / size : height!, step).toBeGreaterThanOrEqual(1);
    }
  });

  it("grows its spacing and corners step by step", () => {
    for (const scale of [source.spacing, source.radius]) {
      const sizes = sizesOf(scale).map(([, size]) => size);
      expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
    }
  });
});

describe("chart colors", () => {
  const AA_GRAPHIC = 3;

  function valueOf(reference: string): string {
    const path = /^\{(.+)\}$/.exec(reference)?.[1];
    return path ? valueOf(path.split(".").reduce((n, key) => n[key], source).$value) : reference;
  }

  function luminance(color: string): number {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const value = parseInt(color.slice(i, i + 2), 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
  }

  const contrast = (first: string, second: string) => {
    const [low, high] = [luminance(valueOf(first)), luminance(valueOf(second))].sort(
      (a, b) => a - b
    );
    return (high! + 0.05) / (low! + 0.05);
  };

  it.each([
    ["light", light],
    ["dark", dark],
  ])("stand out from the cards they are drawn on in %s mode", (_mode, theme) => {
    const charts = Object.keys(theme).filter((key) => /^chart\d$/.test(key));
    expect(charts).toHaveLength(5);
    for (const key of charts) {
      expect(contrast(theme[key]!, theme.surface!), key).toBeGreaterThanOrEqual(AA_GRAPHIC);
    }
  });

  it("are five different colors in each mode", () => {
    for (const theme of [light, dark]) {
      const colors = Object.keys(theme)
        .filter((key) => /^chart\d$/.test(key))
        .map((key) => valueOf(theme[key]!));
      expect(new Set(colors).size).toBe(5);
    }
  });
});

describe("a mistake in the source", () => {
  let copy: string;

  beforeEach(() => {
    copy = mkdtempSync(join(tmpdir(), "steward-tokens-"));
    cpSync(join(root, "src"), join(copy, "src"), { recursive: true });
    cpSync(join(root, "build/build-tokens.ts"), join(copy, "build/build-tokens.ts"));
    writeFileSync(join(copy, "package.json"), '{ "type": "module" }');
  });

  afterEach(() => {
    rmSync(copy, { recursive: true, force: true });
  });

  const build = () => {
    const tsx = createRequire(import.meta.url).resolve("tsx/cli");
    return execFileSync(process.execPath, [tsx, join(copy, "build/build-tokens.ts")], {
      encoding: "utf-8",
      stdio: "pipe",
    });
  };
  const edit = (path: string, change: (text: string) => string) => {
    const file = join(copy, "src", path);
    writeFileSync(file, change(readFileSync(file, "utf-8")));
  };

  it("does not come from the copy itself", () => {
    expect(build()).toContain("Token build complete");
    expect(readdirSync(join(copy, "dist"))).toEqual(
      expect.arrayContaining(["themes", "tokens.css", "tokens.d.ts", "tokens.js", "tokens.json"])
    );
  }, 30_000);

  it.each(["themes/light.json", "themes/products/vbs.json"])(
    "stops the build and names the missing color in %s",
    (path) => {
      edit(path, (text) => text.replace(/\{color\.brand\.\w+\}/, "{color.brand.purple}"));
      expect(build).toThrow(/color\.brand\.purple/);
    },
    30_000
  );
});
