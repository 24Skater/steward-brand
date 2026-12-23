import { describe, expect, it } from "vitest";
import * as emails from "../index.js";
import { linksOf, parse, passwordReset, receipt, textOf, welcome } from "./fixtures.js";

const { passwordResetEmail, receiptEmail, welcomeEmail } = emails;

/** Freezes an object and everything in it, so that changing it throws. */
function freeze<T extends object>(value: T): T {
  for (const child of Object.values(value)) if (child && typeof child === "object") freeze(child);
  return Object.freeze(value);
}

describe("what callers pass in", () => {
  it("is never changed, and always gives the same email", () => {
    const features = [{ title: "Groups", description: "Find your people." }];
    const props = {
      receipt: freeze(structuredClone(receipt)),
      welcome: freeze(structuredClone({ ...welcome, features })),
      passwordReset: freeze(structuredClone(passwordReset)),
    };
    expect(receiptEmail(props.receipt)).toBe(receiptEmail(props.receipt));
    expect(welcomeEmail(props.welcome)).toBe(welcomeEmail(props.welcome));
    expect(passwordResetEmail(props.passwordReset)).toBe(passwordResetEmail(props.passwordReset));
  });

  it("may be empty where it is optional, which leaves that part out", () => {
    const empty = { logoUrl: "", organizationAddress: "", supportEmail: "" };
    for (const html of [
      receiptEmail({ ...receipt, ...empty, note: "", paymentMethod: "", viewDetailsUrl: "" }),
      welcomeEmail({ ...welcome, ...empty }),
      passwordResetEmail({ ...passwordReset, ...empty }),
    ]) {
      expect(parse(html).querySelector("img")).toBeNull();
      expect(html).not.toContain("mailto:");
      expect(textOf(html)).not.toMatch(/Note:|Payment Method/);
    }
  });

  it("shows amounts exactly as given, in any currency", () => {
    const text = textOf(
      receiptEmail({
        ...receipt,
        items: [
          { description: "Missions", amount: "1.234,50 €" },
          { description: "Refund", amount: "-$20.00" },
        ],
        total: "R$ 1.214,50",
      })
    );
    expect(text).toContain("1.234,50 €");
    expect(text).toContain("-$20.00");
    expect(text).toContain("R$ 1.214,50");
  });

  it("does not turn a dollar sign into a pattern", () => {
    const tricky = "$& $1 $$ $`";
    expect(textOf(receiptEmail({ ...receipt, note: tricky }))).toContain(tricky);
    expect(textOf(welcomeEmail({ ...welcome, welcomeMessage: tricky }))).toContain(tricky);
  });

  it("keeps every character of a one-time reset link", () => {
    const resetUrl = "https://example.com/reset?token=a%2Fb+c==&next=%2Fhome#start";
    expect(linksOf(passwordResetEmail({ ...passwordReset, resetUrl }))).toEqual([
      resetUrl,
      resetUrl,
    ]);
  });
});

describe("the package", () => {
  it("offers three emails and the helpers to write another", () => {
    const functions = Object.entries(emails)
      .filter(([, value]) => typeof value === "function")
      .map(([name]) => name);
    expect(functions).toEqual(
      expect.arrayContaining([
        "emailButtonStyles",
        "inlineStyles",
        "passwordResetEmail",
        "receiptEmail",
        "welcomeEmail",
      ])
    );
  });
});
