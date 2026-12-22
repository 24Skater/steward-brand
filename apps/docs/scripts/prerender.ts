/** Writes every page as real HTML, so the site reads and links without JavaScript. */
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type * as EntryServer from "../src/entry-server";

const docsDir = fileURLToPath(new URL("..", import.meta.url));
const repoDir = join(docsDir, "../..");
const distDir = join(docsDir, "dist");

const { render, paths } = (await import(
  pathToFileURL(join(docsDir, "dist-ssr/entry-server.js")).href
)) as typeof EntryServer;

const template = readFileSync(join(distDir, "index.html"), "utf8");

const write = async (path: string, file: string) => {
  const { head, app } = await render(path);
  if (path !== "404" && head.includes("<title>Page not found"))
    throw new Error(`"${path}" is listed but has no page. Add its loader to src/app.tsx`);
  const target = join(distDir, file);
  mkdirSync(dirname(target), { recursive: true });
  // Replacer functions, because "$&" in page text would otherwise be expanded.
  writeFileSync(
    target,
    template.replace("<!--head-->", () => head).replace("<!--app-->", () => app)
  );
};

for (const path of paths) await write(path, `${path}index.html`);
await write("404", "404.html");

// The first examples were single files, and other sites link to them.
const movedExamples = {
  chms: "congregation",
  pos: "pos",
  accounting: "accounting",
  crm: "crm",
  website: "website",
  auth: "sign-in",
};
for (const [from, to] of Object.entries(movedExamples)) {
  writeFileSync(
    join(distDir, `examples/${from}.html`),
    `<!doctype html><meta charset="utf-8"><title>Moved</title><meta http-equiv="refresh" content="0; url=${to}/"><link rel="canonical" href="${to}/"><a href="${to}/">This example moved</a>`
  );
}

cpSync(join(repoDir, "assets"), join(distDir, "assets"), { recursive: true });

console.log(`Prerendered ${paths.length + 1} pages.`);
