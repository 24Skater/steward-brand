/** Writes every page as real HTML, so the site reads and links without JavaScript. */
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const docsDir = fileURLToPath(new URL("..", import.meta.url));
const repoDir = join(docsDir, "../..");
const distDir = join(docsDir, "dist");

const { render, paths } = (await import(
  pathToFileURL(join(docsDir, "dist-ssr/entry-server.js")).href
)) as typeof import("../src/entry-server");

const template = readFileSync(join(distDir, "index.html"), "utf8");

const write = async (path: string, file: string) => {
  const { head, app } = await render(path);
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

// The earlier brand guide is linked from the README and npm, so its URLs keep working.
cpSync(join(repoDir, "examples"), join(distDir, "examples"), { recursive: true });
cpSync(join(repoDir, "assets"), join(distDir, "assets"), { recursive: true });

console.log(`Prerendered ${paths.length + 1} pages.`);
