import { test, expect } from "@playwright/test";
import path from "path";

// Needs `pnpm build:tokens` first.
const dist = path.resolve("packages/tokens/dist");

const probes = [
  { name: "light", html: '<i data-theme="light" data-product="display"></i>', bg: "#FAF7F2" },
  { name: "dark", html: '<i data-theme="dark" data-product="display"></i>', bg: "#1A2740" },
  { name: "dark class", html: '<i class="dark" data-product="display"></i>', bg: "#1A2740" },
  {
    name: "light panel in a dark page",
    html: '<b data-theme="dark"><b data-theme="light"><i data-product="display"></i></b></b>',
    bg: "#FAF7F2",
  },
  {
    name: "dark panel in a light page",
    html: '<b data-theme="light"><b data-theme="dark"><i data-product="display"></i></b></b>',
    bg: "#1A2740",
  },
];

for (const { name, html, bg } of probes) {
  test(`product theme follows the nearest mode: ${name}`, async ({ page }) => {
    await page.setContent(html);
    await page.addStyleTag({ path: path.join(dist, "tokens.css") });
    await page.addStyleTag({ path: path.join(dist, "themes/display.css") });
    const read = (token: string) =>
      page.locator("i").evaluate((el, t) => getComputedStyle(el).getPropertyValue(t).trim(), token);

    expect(await read("--st-bg")).toBe(bg);
    // The sidebar belongs to the product in both modes.
    expect(await read("--st-sidebar-bg")).toBe("#0D1B2E");
  });
}
