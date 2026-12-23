import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/** Builds the package for real: what this catches is only visible in the published files. */
describe("the published JavaScript", () => {
  const BUILD_TIMEOUT = 60_000;
  let out: string;
  let code: string;

  beforeAll(() => {
    out = mkdtempSync(join(tmpdir(), "steward-ui-"));
    const tsup = join(process.cwd(), "node_modules/tsup/dist/cli-default.js");
    execFileSync(process.execPath, [tsup, "--no-dts", "--no-clean", "--out-dir", out]);
    code = readFileSync(join(out, "index.js"), "utf-8");
  }, BUILD_TIMEOUT);

  afterAll(() => {
    rmSync(out, { recursive: true, force: true });
  });

  it("starts with the line Next.js needs to use it from a server component", () => {
    expect(code.split("\n")[0]).toMatch(/^['"]use client['"];$/);
  });

  it("leaves React and Radix to the app, so there is never a second copy", () => {
    expect(code).toMatch(/from ['"]react['"]/);
    expect(code).toMatch(/from ['"]@radix-ui\/react-dialog['"]/);
    expect(code).not.toContain("__SECRET_INTERNALS");
  });

  it("exports the same names as the source", async () => {
    const list = /export \{([^}]*)\};/.exec(code)![1]!;
    const names = list.split(",").map((name) => name.trim().split(" as ").at(-1)!);
    expect(names.filter(Boolean).sort()).toEqual(Object.keys(await import("..")).sort());
  });
});
