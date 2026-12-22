import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  emailButtonStyles,
  emailContainerStyles,
  emailFooterStyles,
  emailHeaderStyles,
  emailLinkStyles,
  emailTheme,
  emailWrapperStyles,
  inlineStyles,
} from "../index.js";

const tokens = JSON.parse(readFileSync("../tokens/src/tokens.dtcg.json", "utf-8"));

describe("inlineStyles", () => {
  it("turns camelCase into CSS and joins with semicolons", () => {
    expect(inlineStyles({ backgroundColor: "#fff", borderTopWidth: 0 })).toBe(
      "background-color: #fff; border-top-width: 0"
    );
  });

  it("returns nothing for no styles", () => {
    expect(inlineStyles({})).toBe("");
  });
});

describe("emailTheme", () => {
  it.each(["navy", "blue", "emerald", "amber", "red"] as const)(
    "uses the brand's %s, so emails match the apps",
    (name) => {
      expect(emailTheme.colors[name]).toBe(tokens.color.brand[name].$value);
    }
  );

  it.each(["ink", "slate", "muted", "border", "surface", "subtle"] as const)(
    "uses the brand's neutral %s",
    (name) => {
      expect(emailTheme.colors[name]).toBe(tokens.color.neutral[name].$value);
    }
  );
});

describe("shared styles", () => {
  it("gives the primary button the link blue and the secondary one slate", () => {
    expect(emailButtonStyles()).toBe(emailButtonStyles("primary"));
    expect(emailButtonStyles("primary")).toContain(`background-color: ${emailTheme.colors.blue}`);
    expect(emailButtonStyles("secondary")).toContain(
      `background-color: ${emailTheme.colors.slate}`
    );
  });

  it("can sit inside a double-quoted style attribute", () => {
    const all = [
      emailWrapperStyles,
      emailContainerStyles,
      emailHeaderStyles,
      emailFooterStyles,
      emailLinkStyles,
      emailButtonStyles(),
    ];
    for (const styles of all) expect(styles).not.toMatch(/"|undefined/);
  });

  it("keeps the message a readable width", () => {
    expect(emailContainerStyles).toContain("max-width: 600px");
  });
});
