/**
 * Builds the data the site shows from the real sources, so docs cannot drift:
 *   src/examples/*.tsx     -> example titles, descriptions and highlighted code
 *   packages/ui components -> props tables
 *   packages/email-templates + src/emails -> email options and code
 *   packages/* /CHANGELOG  -> the releases page
 * Fails when a component or email has no page, or a page has no examples.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { withCompilerOptions } from "react-docgen-typescript";
import { createHighlighter } from "shiki";
import ts from "typescript";
import { components } from "../src/registry";
import { emails } from "../src/emailRegistry";
import type { ComponentDoc, EmailDoc, ExampleDoc, PropDoc, Release } from "../src/types";

const docsDir = fileURLToPath(new URL("..", import.meta.url));
const repoDir = resolve(docsDir, "../..");
const outDir = join(docsDir, "src/generated");
const uiDir = join(repoDir, "packages/ui/src/components");

const read = (path: string) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const problems: string[] = [];

const highlighter = await createHighlighter({
  themes: ["night-owl"],
  langs: ["tsx", "css", "bash"],
});
const highlight = (code: string, lang: string) =>
  highlighter.codeToHtml(code, {
    lang,
    theme: "night-owl",
    // The theme's comment gray is too faint to read on navy.
    colorReplacements: { "#637777": "#8c9aab" },
  });

// ── Examples ──────────────────────────────────────────────────────────────────

const toTitle = (name: string) => {
  const words = name.replace(/(?<=[a-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/g, " ").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

function readExamples(slug: string): ExampleDoc[] {
  const path = join(docsDir, `src/examples/${slug}.tsx`);
  if (!existsSync(path)) {
    problems.push(`No examples for "${slug}". Add src/examples/${slug}.tsx`);
    return [];
  }
  const text = read(path);
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imports = source.statements.filter(ts.isImportDeclaration);

  return source.statements
    .filter(ts.isFunctionDeclaration)
    .filter((fn) => fn.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
    .map((fn) => {
      const name = fn.name?.text ?? "Example";
      const doc = ts.getJSDocCommentsAndTags(fn)[0]?.comment;
      const body = text.slice(fn.getStart(source), fn.end);
      const code = [...importsUsedBy(body, imports), "", body].join("\n").trim();
      return {
        name,
        title: toTitle(name),
        description: typeof doc === "string" ? doc.replace(/\s+/g, " ") : "",
        code,
        html: highlight(code, "tsx"),
      };
    });
}

/** Keeps only the imports a snippet needs, so it can be pasted as is. */
function importsUsedBy(body: string, imports: ts.ImportDeclaration[]): string[] {
  return imports.flatMap((declaration) => {
    const bindings = declaration.importClause?.namedBindings;
    if (!bindings || !ts.isNamedImports(bindings)) return [];
    const names = bindings.elements
      .map((element) => element.getText())
      .filter((name) => new RegExp(`\\b${name}\\b`).test(body));
    if (names.length === 0) return [];
    const from = (declaration.moduleSpecifier as ts.StringLiteral).text;
    const oneLine = `import { ${names.join(", ")} } from "${from}";`;
    return oneLine.length <= 90
      ? [oneLine]
      : [`import {\n${names.map((n) => `  ${n},`).join("\n")}\n} from "${from}";`];
  });
}

// ── Props ─────────────────────────────────────────────────────────────────────

const uiFiles = readdirSync(uiDir).map((file) => join(uiDir, file));
const parser = withCompilerOptions(
  {
    jsx: ts.JsxEmit.ReactJSX,
    esModuleInterop: true,
    strict: true,
    skipLibCheck: true,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    module: ts.ModuleKind.ESNext,
  },
  {
    shouldExtractLiteralValuesFromEnum: true,
    shouldRemoveUndefinedFromOptional: true,
    savePropValueAsString: true,
  }
);

const usefulInherited = new Set([
  "value",
  "defaultValue",
  "onValueChange",
  "checked",
  "defaultChecked",
  "onCheckedChange",
  "open",
  "onOpenChange",
  "disabled",
  "duration",
  "side",
  "align",
  "asChild",
  "onSelect",
]);

// These come from cva, which has nowhere to put a doc comment.
const variantDescriptions: Record<string, string> = {
  variant: "The look. Each one is shown above.",
  size: "How big it is",
};

// Radix parts share prop names, and the parser hands one part's docs to another.
const propOverrides: Record<string, Partial<PropDoc>> = {
  "TabsTrigger.value": { required: true, description: "Which TabsContent this opens" },
  "Toast.duration": { description: "Milliseconds before it closes by itself" },
};

/**
 * The parser also mixes defaults between components in one file, so read both
 * facts from the source: `Component.prop` -> default, `Interface.prop` -> required.
 */
const ownDefaults = new Map<string, string>();
const ownRequired = new Map<string, boolean>();
for (const file of uiFiles) {
  const source = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true);
  const addDefaults = (component: string, node: ts.Node): void => {
    if (!ts.isArrowFunction(node) && !ts.isFunctionDeclaration(node)) {
      ts.forEachChild(node, (child) => addDefaults(component, child));
      return;
    }
    const pattern = node.parameters[0]?.name;
    if (!pattern || !ts.isObjectBindingPattern(pattern)) return;
    for (const element of pattern.elements) {
      const value = element.initializer;
      if (!value) continue;
      const prop = (element.propertyName ?? element.name).getText().replace(/"/g, "");
      ownDefaults.set(
        `${component}.${prop}`,
        ts.isStringLiteral(value) ? value.text : value.getText()
      );
    }
  };
  for (const statement of source.statements) {
    if (ts.isInterfaceDeclaration(statement)) {
      for (const member of statement.members) {
        const prop = member.name?.getText().replace(/"/g, "");
        ownRequired.set(`${statement.name.text}.${prop}`, !member.questionToken);
      }
    } else if (ts.isFunctionDeclaration(statement) && statement.name) {
      addDefaults(statement.name.text, statement);
    } else if (ts.isVariableStatement(statement)) {
      for (const { name, initializer } of statement.declarationList.declarations)
        if (initializer) addDefaults(name.getText(), initializer);
    }
  }
}

const propsByComponent = new Map<string, PropDoc[]>();
for (const doc of parser.parse(uiFiles)) {
  const props = Object.values(doc.props)
    // Keep our own and Radix's main props. Plain HTML attributes would bury them.
    .filter((prop) => {
      const from = prop.parent?.fileName ?? prop.declarations?.[0]?.fileName ?? "";
      if (/class-variance-authority/.test(from) || !/node_modules/.test(from)) return true;
      return /radix-ui/.test(from) && usefulInherited.has(prop.name);
    })
    .filter((prop) => prop.name !== "className" && prop.name !== "ref" && prop.name !== "key")
    .map((prop): PropDoc => {
      const values = prop.type.value as { value: string }[] | undefined;
      const isUnion = prop.type.name === "enum" && Array.isArray(values);
      const type = isUnion
        ? values
            .map((v) => v.value)
            .filter((v) => v !== "null" && v !== "undefined")
            .join(" | ")
        : prop.type.name.replace(/ \| (null|undefined)\b/g, "");
      return {
        name: prop.name,
        type:
          type === "false | true"
            ? "boolean"
            : prop.type.raw && isUnion && /=>/.test(prop.type.raw)
              ? prop.type.raw
              : type,
        required: ownRequired.get(`${prop.parent?.name}.${prop.name}`) ?? prop.required,
        defaultValue: ownDefaults.get(`${doc.displayName}.${prop.name}`),
        description:
          prop.description.replace(/\s+/g, " ") || (variantDescriptions[prop.name] ?? ""),
        ...propOverrides[`${doc.displayName}.${prop.name}`],
      };
    })
    .sort((a, b) => Number(b.required) - Number(a.required));
  if (!propsByComponent.has(doc.displayName)) propsByComponent.set(doc.displayName, props);
}

// ── Write component data ──────────────────────────────────────────────────────

rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, "components"), { recursive: true });

for (const entry of components) {
  const doc: ComponentDoc = {
    examples: readExamples(entry.slug),
    props: entry.exports.map((component) => {
      const props = propsByComponent.get(component);
      if (!props)
        problems.push(`"${entry.slug}" lists ${component}, which packages/ui does not have`);
      return { component, props: props ?? [] };
    }),
  };
  if (doc.examples.length === 0) problems.push(`"${entry.slug}" has no exported examples`);
  writeFileSync(join(outDir, `components/${entry.slug}.json`), JSON.stringify(doc));
}

const documented = new Set(components.flatMap((c) => c.exports));
for (const file of uiFiles) {
  const names = [...read(file).matchAll(/^const (\w+) = |^export function (\w+)/gm)].map(
    (m) => m[1] ?? m[2] ?? ""
  );
  if (!names.some((name) => documented.has(name))) {
    problems.push(`${basename(file)} has no page. Add it to src/registry.ts`);
  }
}

const examplesDir = join(docsDir, "src/examples");
for (const file of readdirSync(examplesDir)) {
  if (!components.some((c) => `${c.slug}.tsx` === file))
    problems.push(`${file} is not in the registry`);
}

// ── Emails ────────────────────────────────────────────────────────────────────

const emailsDir = join(repoDir, "packages/email-templates/src");

/** Reads a template's function name and options from its source. */
function readEmail(slug: string): EmailDoc {
  const path = join(emailsDir, `${slug}.ts`);
  const source = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, true);
  const code = read(join(docsDir, `src/emails/${slug}.ts`)).trim();
  const defaults = new Map<string, string>();
  const findDefaults = (node: ts.Node): void => {
    if (ts.isBindingElement(node) && node.initializer) {
      defaults.set(node.name.getText(), node.initializer.getText().replace(/^["`]|["`]$/g, ""));
    }
    ts.forEachChild(node, findDefaults);
  };
  findDefaults(source);

  const options = source.statements.find(ts.isInterfaceDeclaration);
  return {
    name: source.statements.find(ts.isFunctionDeclaration)?.name?.text ?? slug,
    code,
    html: highlight(code, "tsx"),
    props: [...(options?.members ?? [])].filter(ts.isPropertySignature).map((member) => {
      const name = member.name.getText();
      const comment = ts.getJSDocCommentsAndTags(member)[0]?.comment;
      return {
        name,
        type: member.type?.getText().replace(/\s+/g, " ") ?? "",
        required: !member.questionToken,
        defaultValue: defaults.get(name),
        description: typeof comment === "string" ? comment : "",
      };
    }),
  };
}

const emailDocs = emails.map(({ slug }) => ({ slug, doc: readEmail(slug) }));
const isShared = ({ name }: PropDoc) =>
  emailDocs.every(({ doc }) => doc.props.some((prop) => prop.name === name));

writeFileSync(
  join(outDir, "emails.json"),
  JSON.stringify({
    shared: emailDocs[0]?.doc.props.filter(isShared) ?? [],
    emails: Object.fromEntries(
      emailDocs.map(({ slug, doc }) => [
        slug,
        { ...doc, props: doc.props.filter((prop) => !isShared(prop)) },
      ])
    ),
  })
);

for (const [, name] of read(join(emailsDir, "index.ts")).matchAll(/\b([a-z]\w*Email)\b/g)) {
  if (!emailDocs.some(({ doc }) => doc.name === name))
    problems.push(`${name} is not on the Emails page. Add it to src/emailRegistry.ts`);
}

// ── Snippets used by the guides ───────────────────────────────────────────────

const snippets: Record<string, [string, string]> = {
  install: ["bash", "pnpm add @steward-apps/ui @steward-apps/tokens"],
  styles: [
    "css",
    `/* app.css */
@import "@steward-apps/ui/styles";

/* Tailwind v4: load the preset, and scan the library for class names */
@config "../tailwind.config.js";
@source "../node_modules/@steward-apps/ui/dist";`,
  ],
  config: [
    "tsx",
    `// tailwind.config.js
import stewardPreset from "@steward-apps/ui/tailwind.preset";

export default {
  presets: [stewardPreset],
};`,
  ],
  usage: [
    "tsx",
    `import { Button, Card, CardContent, CardHeader, CardTitle } from "@steward-apps/ui";

export function WelcomeCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sunday, 10 am</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Plan a visit</Button>
      </CardContent>
    </Card>
  );
}`,
  ],
  dark: [
    "tsx",
    `// "light" or "dark", on <html> or on any part of the page\ndocument.documentElement.dataset.theme = "dark";`,
  ],
  theme: [
    "css",
    `/* One product theme, chosen with <html data-product="chms"> */
@import "@steward-apps/tokens/themes/chms";`,
  ],
  emailInstall: ["bash", "pnpm add @steward-apps/email-templates"],
  emailSend: [
    "tsx",
    `await resend.emails.send({
  from: "Grace Community Church <hello@example.com>",
  to: "maria@example.com",
  subject: "Welcome to Grace Community Church",
  html, // from the template
});`,
  ],
};
writeFileSync(
  join(outDir, "snippets.json"),
  JSON.stringify(
    Object.fromEntries(
      Object.entries(snippets).map(([key, [lang, code]]) => [
        key,
        { code, html: highlight(code, lang) },
      ])
    )
  )
);

// ── Releases ──────────────────────────────────────────────────────────────────

const levels = { Major: "major", Minor: "minor", Patch: "patch" } as const;

function readTagDates(): Map<string, string> {
  try {
    const output = execFileSync(
      "git",
      ["for-each-ref", "--format=%(refname:short) %(creatordate:short)", "refs/tags"],
      { cwd: repoDir, encoding: "utf8" }
    );
    return new Map(
      output
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => {
          const split = line.lastIndexOf(" ");
          return [line.slice(0, split), line.slice(split + 1)] as [string, string];
        })
    );
  } catch (error) {
    console.warn("Could not read git tags, so releases will have no dates.", error);
    return new Map();
  }
}

/** Splits "- hash: text" list items, with their indented lines. */
function readItems(block: string): string[] {
  return block
    .split(/^- /m)
    .slice(1)
    .map((item) =>
      item
        .replace(/^[0-9a-f]{7,}: /, "")
        .replace(/^ {2}/gm, "")
        .trim()
    );
}

function readReleases(): Release[] {
  const dates = readTagDates();
  const packagesDir = join(repoDir, "packages");
  const released = readdirSync(packagesDir).flatMap((dir): Release[] => {
    const path = join(packagesDir, dir, "CHANGELOG.md");
    if (!existsSync(path)) return [];
    const text = read(path);
    const name = text.match(/^# (.+)$/m)?.[1] ?? dir;
    return text
      .split(/^## /m)
      .slice(1)
      .map((section): Release => {
        const version = section.split("\n", 1)[0]?.trim() ?? "";
        const changes = section
          .split(/^### /m)
          .slice(1)
          .flatMap((block) => {
            const level = levels[block.split(" ", 1)[0] as keyof typeof levels] ?? "patch";
            return readItems(block).map((text) => ({ level, text }));
          });
        return { package: name, version, date: dates.get(`${name}@${version}`), changes };
      });
  });
  // Undated entries go last. Within a day, keep packages in order.
  released.sort(
    (a, b) =>
      (b.date ?? "").localeCompare(a.date ?? "") ||
      a.package.localeCompare(b.package) ||
      (b.version ?? "").localeCompare(a.version ?? "", undefined, { numeric: true })
  );
  return [...readPending(), ...released];
}

/** Changesets waiting for the next release, one entry per package. */
function readPending(): Release[] {
  const dir = join(repoDir, ".changeset");
  const pending = new Map<string, Release>();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md") || file === "README.md") continue;
    const [, front = "", ...rest] = read(join(dir, file)).split(/^---$/m);
    for (const [, name = "", level] of front.matchAll(/"(.+?)": (major|minor|patch)/g)) {
      const release = pending.get(name) ?? { package: name, changes: [] };
      release.changes.push({ level: level as "major", text: rest.join("---").trim() });
      pending.set(name, release);
    }
  }
  return [...pending.values()];
}

writeFileSync(join(outDir, "releases.json"), JSON.stringify(readReleases()));

if (problems.length > 0) {
  throw new Error(`Docs are out of step with the library:\n- ${problems.join("\n- ")}`);
}
console.log(`Generated ${components.length} component pages.`);
