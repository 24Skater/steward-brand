import { describe, expect, it } from "vitest";
import { passwordResetEmail, receiptEmail, welcomeEmail } from "../index.js";
import { linksOf, parse, passwordReset, receipt, textOf, welcome } from "./fixtures.js";

const optional = {
  logoUrl: "https://example.com/logo.png",
  organizationAddress: "123 Church Street",
  supportEmail: "help@example.com",
};

describe.each([
  { name: "receipt", render: (extra: object) => receiptEmail({ ...receipt, ...extra }) },
  { name: "welcome", render: (extra: object) => welcomeEmail({ ...welcome, ...extra }) },
  {
    name: "password reset",
    render: (extra: object) => passwordResetEmail({ ...passwordReset, ...extra }),
  },
])("$name email", ({ render }) => {
  it("is one complete HTML document with a language, title and heading", () => {
    const html = render({});
    expect(html.startsWith("<!DOCTYPE html>")).toBe(true);
    expect(html.endsWith("</html>")).toBe(true);

    const document = parse(html);
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toContain("Grace Community Church");
    expect(document.querySelectorAll("h1")).toHaveLength(1);
  });

  it("greets the recipient", () => {
    expect(textOf(render({}))).toContain("Hi Jordan Lee,");
  });

  it("never prints a missing value", () => {
    expect(render({})).not.toMatch(/undefined|null|NaN|\[object/);
  });

  it("marks its layout tables so screen readers skip them", () => {
    const tables = [...parse(render(optional)).querySelectorAll("table")];
    expect(tables.length).toBeGreaterThan(1);
    expect(tables.every((table) => table.getAttribute("role") === "presentation")).toBe(true);
  });

  it("leaves out the logo, address and support line when they are not given", () => {
    const html = render({});
    expect(parse(html).querySelector("img")).toBeNull();
    expect(html).not.toContain("mailto:");
    expect(textOf(html)).not.toContain("123 Church Street");
  });

  it("shows the logo, address and support line when they are given", () => {
    const html = render(optional);
    const logo = parse(html).querySelector("img")!;
    expect(logo.getAttribute("src")).toBe(optional.logoUrl);
    expect(logo.getAttribute("alt")).toBe("Grace Community Church");
    expect(textOf(html)).toContain("123 Church Street");
    expect(linksOf(html)).toContain("mailto:help@example.com");
  });
});

describe("receipt email", () => {
  it("lists every item with its amount, in order, and the total", () => {
    const rows = [...parse(receiptEmail(receipt)).querySelectorAll("tbody tr")]
      .map((row) => [...row.children].map((cell) => cell.textContent!.trim()))
      .filter((cells) => cells.length === 2);

    expect(rows).toEqual(
      expect.arrayContaining([
        ["General fund", "$100.00"],
        ["Building fund", "$50.00"],
      ])
    );
    expect(textOf(receiptEmail(receipt))).toMatch(/General fund.*Building fund.*Total \$150\.00/);
  });

  it("shows the receipt number and date", () => {
    const text = textOf(receiptEmail(receipt));
    expect(text).toContain("Receipt # RCP-001");
    expect(text).toContain("Date January 15, 2026");
  });

  it("still shows a total when there are no items", () => {
    expect(textOf(receiptEmail({ ...receipt, items: [] }))).toContain("Total $150.00");
  });

  it("adds the payment method, note and details link only when given", () => {
    const plain = receiptEmail(receipt);
    expect(textOf(plain)).not.toMatch(/Payment Method|Note:|View Details/);

    const full = receiptEmail({
      ...receipt,
      paymentMethod: "Visa 4242",
      note: "Thank you!",
      viewDetailsUrl: "https://example.com/r/1",
    });
    expect(textOf(full)).toContain("Payment Method Visa 4242");
    expect(textOf(full)).toContain("Note: Thank you!");
    expect(linksOf(full)).toEqual(["https://example.com/r/1"]);
  });
});

describe("welcome email", () => {
  it("has a default message and button text", () => {
    const text = textOf(welcomeEmail(welcome));
    expect(text).toContain("We're excited to have you join Grace Community Church!");
    expect(text).toContain("Get Started");
  });

  it("uses the given message and button text", () => {
    const text = textOf(
      welcomeEmail({
        ...welcome,
        welcomeMessage: "Glad you're here.",
        ctaText: "Open your account",
      })
    );
    expect(text).toContain("Glad you're here.");
    expect(text).toContain("Open your account");
    expect(text).not.toMatch(/We're excited|Get Started/);
  });

  it("links the button to the exact address, query string included", () => {
    expect(linksOf(welcomeEmail(welcome))).toEqual([welcome.ctaUrl]);
  });

  it("lists features under a heading, and drops the heading when there are none", () => {
    const features = [
      { title: "Giving history", description: "See every gift." },
      { title: "Groups", description: "Find your people." },
    ];
    const html = welcomeEmail({ ...welcome, features });
    const titles = [...parse(html).querySelectorAll("h3")].map((h) => h.textContent!.trim());
    expect(titles).toEqual(["Giving history", "Groups"]);
    expect(textOf(html)).toContain("Here's what you can do:");

    expect(textOf(welcomeEmail({ ...welcome, features: [] }))).not.toContain(
      "Here's what you can do:"
    );
  });
});

describe("password reset email", () => {
  it("offers the same address as a button and as text to copy", () => {
    const html = passwordResetEmail(passwordReset);
    expect(linksOf(html)).toEqual([passwordReset.resetUrl, passwordReset.resetUrl]);
    expect(textOf(html)).toContain(passwordReset.resetUrl);
  });

  it("reassures people who did not ask for it", () => {
    expect(textOf(passwordResetEmail(passwordReset))).toContain("you can safely ignore this email");
  });

  it.each([
    [undefined, "1 hour"],
    [1, "1 minute"],
    [30, "30 minutes"],
    [60, "1 hour"],
    [90, "90 minutes"],
    [100, "100 minutes"],
    [120, "2 hours"],
    [1440, "24 hours"],
  ])("says how long the link lasts: %s minutes is %s", (expiresInMinutes, expected) => {
    expect(textOf(passwordResetEmail({ ...passwordReset, expiresInMinutes }))).toContain(
      `This link will expire in ${expected}.`
    );
  });
});
