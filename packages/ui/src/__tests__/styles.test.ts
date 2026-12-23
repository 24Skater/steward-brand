import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { compile } from "tailwindcss";
import { beforeAll, describe, expect, it } from "vitest";
import preset from "../../tailwind/tailwind.preset.js";

const require = createRequire(`${process.cwd()}/package.json`);
const tokensSource = "../tokens/src";
const readTheme = (path: string): Record<string, string> =>
  JSON.parse(readFileSync(`${tokensSource}/themes/${path}`, "utf-8")).semantic;

const sources = readdirSync("src/components").map((file) => ({
  file,
  code: readFileSync(`src/components/${file}`, "utf-8"),
}));
const presetText = JSON.stringify(preset);

/** Names Tailwind makes no rule for: they only mark an element for another class. */
const isMarker = (name: string) => /^(group|peer)(\/|$)/.test(name);

/**
 * Opening and closing animations from tailwindcss-animate. Apps that add that plugin
 * get them (see MIGRATION.md); without it these classes do nothing.
 */
const isOptionalAnimation = (name: string) =>
  /(^|:)(animate-(in|out)|(fade|zoom|slide)-(in|out)(-|$))/.test(name);

/** Everything in quotes that is written like a class list. */
function classesIn(code: string): string[] {
  const inAttributes = [...code.matchAll(/className="([^"]+)"/g)].map((match) => match[1]!);
  const inCalls = [...code.matchAll(/(?:cn|cva)\(([\s\S]*?)\)\s*[;}>,]/g)].flatMap((match) =>
    [...match[1]!.matchAll(/^\s*"([^"]+)",?$/gm)].map((text) => text[1]!)
  );
  return [...new Set([...inAttributes, ...inCalls].flatMap((list) => list.split(/\s+/)))].filter(
    (name) => name && !isMarker(name) && !isOptionalAnimation(name)
  );
}

describe("class names", () => {
  let hasRule: (name: string) => boolean;

  beforeAll(async () => {
    const own = readFileSync("src/styles/globals.css", "utf-8");
    const css = `@import "tailwindcss" source(none);\n@config "preset";`;
    const compiler = await compile(css, {
      base: ".",
      loadStylesheet: async () => {
        const path = require.resolve("tailwindcss/index.css");
        return { path, base: ".", content: readFileSync(path, "utf-8") };
      },
      loadModule: async () => ({ path: "preset", base: ".", module: preset }),
    });
    // Tailwind adds each class once, so remember the ones an earlier file already asked for.
    const known = new Set<string>();
    let output = compiler.build([]);
    hasRule = (name) => {
      const next = compiler.build([name]);
      if (next !== output || own.includes(`.${name} {`)) known.add(name);
      output = next;
      return known.has(name);
    };
  });

  it("knows a class that does not exist from one that does", () => {
    expect(hasRule("bg-surface-muted")).toBe(true);
    expect(hasRule("bg-surface-muted")).toBe(true);
    expect(hasRule("bg-surfce")).toBe(false);
  });

  it.each(sources)("all exist in $file", ({ code }) => {
    expect(
      classesIn(code)
        .filter((name) => !hasRule(name))
        .join(" ")
    ).toBe("");
  });

  it("are found in the first place", () => {
    expect(sources.flatMap(({ code }) => classesIn(code)).length).toBeGreaterThan(500);
  });
});

describe("theme variables", () => {
  const light = readTheme("light.json");
  const base = JSON.parse(readFileSync(`${tokensSource}/tokens.dtcg.json`, "utf-8"));
  const scales = {
    "font-size": base.typography.fontSize,
    "line-height": base.typography.lineHeight,
    "font-weight": base.typography.fontWeight,
    font: base.typography.fontFamily,
    spacing: base.spacing,
    radius: base.radius,
    shadow: base.shadow,
    "color-brand": base.color.brand,
    "color-neutral": base.color.neutral,
  };
  const defined = new Set([
    ...Object.keys(light).map((key) => `--st-${key}`),
    ...Object.entries(scales).flatMap(([name, scale]) =>
      Object.keys(scale).map((key) => `--st-${name}-${key}`)
    ),
  ]);

  /** Variables read without anything to fall back on. */
  const needed = (code: string) => [
    ...new Set([...code.matchAll(/var\((--st-[\w-]+)\)/g)].map((match) => match[1]!)),
  ];

  it.each([
    ...sources,
    { file: "tailwind.preset.js", code: presetText },
    { file: "globals.css", code: readFileSync("src/styles/globals.css", "utf-8") },
  ])("used by $file are defined by the tokens", ({ code }) => {
    expect(needed(code).filter((name) => !defined.has(name))).toEqual([]);
  });

  it("have a dark value for everything that has a light one", () => {
    expect(Object.keys(readTheme("dark.json")).sort()).toEqual(Object.keys(light).sort());
  });
});

describe("the package", () => {
  const manifest = JSON.parse(readFileSync("package.json", "utf-8"));

  it("ships every file it exports that is not built", () => {
    const paths = Object.values<string | Record<string, string>>(manifest.exports)
      .flatMap((entry) => (typeof entry === "string" ? entry : Object.values(entry)))
      .filter((path) => !path.startsWith("./dist/"));
    expect(paths.length).toBeGreaterThan(0);
    for (const path of paths) expect(existsSync(path), path).toBe(true);
  });

  it("installs whatever its styles and components import", () => {
    const styles = readFileSync("src/styles/globals.css", "utf-8");
    const imports = [
      ...sources.flatMap(({ code }) => [...code.matchAll(/from "([^."][^"]*)"/g)]),
      ...styles.matchAll(/@import "([^"]+)"/g),
    ].map((match) => match[1]!.match(/^(@[^/]+\/)?[^/]+/)![0]);
    const installed = { ...manifest.dependencies, ...manifest.peerDependencies };
    expect([...new Set(imports)].filter((name) => !installed[name])).toEqual([]);
  });

  it("exports every component", async () => {
    const index = await import("..");
    const missing = sources.flatMap(({ code }) =>
      [...code.matchAll(/^(\w+)\.displayName = /gm)]
        .map((match) => match[1]!)
        .filter((name) => !(name in index))
    );
    expect(missing).toEqual([]);
  });
});
