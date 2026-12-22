import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");
const read = (path: string) => readFileSync(join(root, path), "utf-8");
const readJson = (path: string) => JSON.parse(read(path));

const source = readJson("src/tokens.dtcg.json");
const light: Record<string, string> = readJson("src/themes/light.json").semantic;
const dark: Record<string, string> = readJson("src/themes/dark.json").semantic;
const products = readdirSync(join(root, "src/themes/products")).map((file) =>
  file.replace(".json", "")
);

/** The declarations of the first rule whose selector contains the given text. */
function declarationsOf(css: string, selector: string): Record<string, string> {
  const start = css.indexOf("{", css.indexOf(selector));
  const body = css.slice(start + 1, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/(--[\w-]+):\s*([^;]*);/g)].map((match) => [match[1]!, match[2]!.trim()])
  );
}

/** Follows references such as {color.brand.gold} to the value they stand for. */
function valueOf(reference: string): string {
  const path = /^\{(.+)\}$/.exec(reference)?.[1];
  if (!path) return reference;
  const token = path.split(".").reduce((node, key) => node[key], source);
  return valueOf(token.$value);
}

/** Tokens that only product themes have. The first is an old name of primaryFg. */
const PRODUCT_ONLY = /^(fg-on-primary|(primary|surface)-hover|sidebar-[\w-]+)$/;

const names = (scale: object) => Object.keys(scale).filter((key) => !key.startsWith("$"));

beforeAll(() => {
  const tsx = createRequire(import.meta.url).resolve("tsx/cli");
  execFileSync(process.execPath, [tsx, join(root, "build/build-tokens.ts")]);
}, 60_000);

describe("tokens.css", () => {
  let lightCss: Record<string, string>;
  let darkCss: Record<string, string>;

  beforeAll(() => {
    const css = read("dist/tokens.css");
    lightCss = declarationsOf(css, ':root, [data-theme="light"]');
    darkCss = declarationsOf(css, '.dark, [data-theme="dark"]');
  });

  it("gives every semantic token its color in both modes", () => {
    for (const [key, reference] of Object.entries(light)) {
      expect(lightCss[`--st-${key}`], key).toBe(valueOf(reference));
    }
    for (const [key, reference] of Object.entries(dark)) {
      expect(darkCss[`--st-${key}`], key).toBe(valueOf(reference));
    }
  });

  it("has the short names some apps still use, with the same values", () => {
    expect(lightCss["--surface-muted"]).toBe(lightCss["--st-surfaceMuted"]);
    expect(lightCss["--primary-fg"]).toBe(lightCss["--st-primaryFg"]);
    expect(darkCss["--bg"]).toBe(darkCss["--st-bg"]);
  });

  it("has every step of every scale", () => {
    const { fontSize, lineHeight, fontWeight } = source.typography;
    for (const [prefix, scale] of Object.entries({
      "font-size": fontSize,
      "line-height": lineHeight,
      "font-weight": fontWeight,
      spacing: source.spacing,
      radius: source.radius,
    })) {
      for (const step of names(scale)) {
        expect(lightCss[`--st-${prefix}-${step}`], `${prefix} ${step}`).toBe(
          String(scale[step].$value)
        );
      }
    }
  });

  it("writes shadows and fonts the way CSS reads them", () => {
    for (const step of names(source.shadow)) {
      expect(lightCss[`--st-shadow-${step}`]).toMatch(/^(\S+ ){4}(#|rgba?\()/);
    }
    for (const family of ["sans", "mono", "display"]) {
      expect(lightCss[`--st-font-${family}`]).toMatch(/, (sans-serif|monospace|serif)$/);
    }
  });

  it("leaves no reference or missing value behind", () => {
    const values = [...Object.values(lightCss), ...Object.values(darkCss)];
    expect(values.filter((value) => /[{}]|undefined|\[object/.test(value))).toEqual([]);
  });

  it("turns exactly one switch on in each mode", () => {
    expect([lightCss["--st-if-light"], lightCss["--st-if-dark"]]).toEqual(["initial", ""]);
    expect([darkCss["--st-if-light"], darkCss["--st-if-dark"]]).toEqual(["", "initial"]);
  });
});

describe.each(products)("the %s theme", (product) => {
  const theme = readJson(`src/themes/products/${product}.json`);
  let css: Record<string, string>;

  beforeAll(() => {
    css = declarationsOf(read(`dist/themes/${product}.css`), `[data-product="${product}"]`);
  });

  it("can be switched on with an attribute or a class", () => {
    expect(read(`dist/themes/${product}.css`)).toContain(
      `[data-product="${product}"], .steward-${product} {`
    );
  });

  it("only names tokens that exist, and only refers to colors that exist", () => {
    for (const mode of [theme.semantic, theme.dark ?? {}]) {
      for (const [key, reference] of Object.entries<string>(mode)) {
        expect(key in light || PRODUCT_ONLY.test(key), key).toBe(true);
        expect(valueOf(reference), key).toMatch(/^(#|rgba?\()/);
      }
    }
  });

  it("carries the right color for each mode", () => {
    for (const [key, reference] of Object.entries<string>(theme.semantic)) {
      const day = valueOf(reference);
      const night = valueOf(theme.dark?.[key] ?? dark[key] ?? reference);
      const expected =
        day === night ? day : `var(--st-if-light, ${day}) var(--st-if-dark, ${night})`;
      expect(css[`--st-${key}`], key).toBe(expected);
    }
  });

  it("does not forget a dark color because it has no light one", () => {
    const lost = Object.keys(theme.dark ?? {}).filter((key) => !(key in theme.semantic));
    expect(lost).toEqual([]);
  });

  it("is exported by the package", () => {
    expect(readJson("package.json").exports[`./themes/${product}`]).toBe(
      `./dist/themes/${product}.css`
    );
  });
});

describe("the JavaScript, types and JSON", () => {
  let js: Record<"tokens" | "semanticTokens", ReturnType<typeof readJson>>;
  let json: ReturnType<typeof readJson>;

  beforeAll(async () => {
    js = await import(/* @vite-ignore */ pathToFileURL(join(dist, "tokens.js")).href);
    json = readJson("dist/tokens.json");
  });

  it("agree with each other", () => {
    expect(js.semanticTokens).toEqual(json.semantic);
    expect(js.tokens.color).toEqual(json.color);
    expect(js.tokens.spacing).toEqual(json.spacing);
    expect(js.tokens.radius).toEqual(json.radius);
    expect(js.tokens.typography.fontSize).toEqual(json.typography.fontSize);
    expect(js.tokens.typography.lineHeight).toEqual(json.typography.lineHeight);
    expect(js.tokens.typography.fontWeight).toEqual(json.typography.fontWeight);
  });

  it("agree with the source", () => {
    expect(js.tokens.color.brand.navy).toBe(source.color.brand.navy.$value);
    expect(Object.keys(js.semanticTokens.light)).toEqual(Object.keys(light));
    expect(Object.keys(js.semanticTokens.dark)).toEqual(Object.keys(dark));
    expect(js.semanticTokens.light.primary).toBe(valueOf(light.primary!));
  });

  it("describe every value in the types", () => {
    const types = read("dist/tokens.d.ts");
    for (const [key, { $value }] of Object.entries(
      source.color.brand as Record<string, { $value: string }>
    )) {
      expect(types).toContain(`readonly ${key}: "${$value}";`);
    }
    for (const key of Object.keys(light)) {
      expect(types).toMatch(new RegExp(`readonly "?${key}"?: string;`));
    }
  });
});

describe("the package", () => {
  const manifest = readJson("package.json");

  it("has built every file it exports", () => {
    const paths = Object.values<string | Record<string, string>>(manifest.exports).flatMap(
      (entry) => (typeof entry === "string" ? entry : Object.values(entry))
    );
    for (const path of [...paths, manifest.main, manifest.types]) {
      expect(existsSync(join(root, path)), path).toBe(true);
    }
  });

  it("has no theme left over that no longer has a source", () => {
    const built = readdirSync(join(dist, "themes")).map((file) => file.replace(".css", ""));
    expect(built.sort()).toEqual([...products].sort());
  });

  it("describes every app's theme in the guide", () => {
    const guide = readFileSync(join(root, "../../docs/product-themes.md"), "utf-8");
    for (const product of products) expect(guide, product).toContain(`\`${product}\``);
  });

  it("marks every generated file, so nobody edits it by hand", () => {
    const files = ["tokens.css", "tokens.js", "tokens.d.ts"].concat(
      products.map((product) => `themes/${product}.css`)
    );
    for (const file of files) {
      expect(read(`dist/${file}`), file).toMatch(/Auto-generated - do not edit directly/);
    }
  });
});
