import { beforeAll, describe, expect, it } from "vitest";
import { passwordResetEmail, receiptEmail, welcomeEmail } from "../index.js";
import { parse, passwordReset, receipt, welcome } from "./fixtures.js";

/** What mail programs need, which a browser would never complain about. */
const extras = {
  logoUrl: "https://example.com/logo.png",
  organizationAddress: "123 Church Street, Springfield",
  supportEmail: "help@example.com",
};

const emails = [
  {
    name: "receipt",
    html: receiptEmail({
      ...receipt,
      ...extras,
      paymentMethod: "Visa 4242",
      note: "Thank you!",
      viewDetailsUrl: "https://example.com/r/1",
    }),
  },
  {
    name: "welcome",
    html: welcomeEmail({
      ...welcome,
      ...extras,
      features: [{ title: "Groups", description: "Find your people." }],
    }),
  },
  { name: "password reset", html: passwordResetEmail({ ...passwordReset, ...extras }) },
];

const AA_TEXT = 4.5;
const AA_LARGE_TEXT = 3;
const LARGE_PX = 24;
const LARGE_BOLD_PX = 18.66;
const GMAIL_CLIPS_AT = 102 * 1024;
const SMTP_LINE_LIMIT = 998;

/** The value of a style on the element itself or the nearest one around it. */
function inherited(element: Element, property: string): string | undefined {
  for (let node: Element | null = element; node; node = node.parentElement) {
    const value = (node as HTMLElement).style?.getPropertyValue(property);
    if (value) return value;
  }
  return undefined;
}

function luminance(color: string): number {
  const [r, g, b] = color.match(/\d+/g)!.map((channel) => {
    const value = Number(channel) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(first: string, second: string): number {
  const [high, low] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (high! + 0.05) / (low! + 0.05);
}

/** Every element that holds text of its own. */
const textElements = (document: Document) =>
  [...document.body.querySelectorAll("*")].filter((element) =>
    [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim())
  );

describe.each(emails)("the $name email", ({ html }) => {
  let document: Document;

  beforeAll(() => {
    document = parse(html);
  });

  it("has text people can read against its background", () => {
    const texts = textElements(document);
    expect(texts.length).toBeGreaterThan(5);
    const tooFaint = texts.flatMap((element) => {
      const color = inherited(element, "color");
      const background = inherited(element, "background-color") ?? "rgb(255, 255, 255)";
      if (!color) return [`no color: ${element.textContent}`];
      const size = parseFloat(inherited(element, "font-size") ?? "16");
      const isBold = Number(inherited(element, "font-weight") ?? 400) >= 700;
      const isLarge = size >= LARGE_PX || (isBold && size >= LARGE_BOLD_PX);
      const ratio = contrast(color, background);
      return ratio < (isLarge ? AA_LARGE_TEXT : AA_TEXT)
        ? [`${ratio.toFixed(2)} ${element.textContent!.trim()}`]
        : [];
    });
    expect(tooFaint).toEqual([]);
  });

  it("does not use small print below 12px", () => {
    const small = textElements(document).filter(
      (element) => parseFloat(inherited(element, "font-size") ?? "16") < 12
    );
    expect(small.map((element) => element.textContent)).toEqual([]);
  });

  it("carries its styles on its elements, because many programs drop stylesheets", () => {
    expect(document.querySelectorAll('link[rel="stylesheet"], body style')).toHaveLength(0);
    for (const element of textElements(document)) {
      expect(inherited(element, "font-family"), element.textContent!).toBeTruthy();
    }
  });

  it("only uses styles that Outlook understands", () => {
    const styles = [...document.querySelectorAll("[style]")]
      .map((element) => element.getAttribute("style"))
      .join(";");
    expect(styles).not.toMatch(/display:\s*(flex|grid)|var\(|position:\s*(absolute|fixed)|calc\(/);
  });

  it("has nothing that mail programs block", () => {
    expect(
      document.querySelectorAll("script, form, input, button, iframe, object, video, svg")
    ).toHaveLength(0);
  });

  it("has a name for every link and a size and description for every picture", () => {
    for (const link of document.querySelectorAll("a")) {
      expect(link.textContent!.trim()).not.toBe("");
      expect(link.getAttribute("href")).toMatch(/^(https:|mailto:)/);
    }
    for (const image of document.querySelectorAll("img")) {
      expect(image.getAttribute("alt")).toBeTruthy();
      expect(image.getAttribute("height")).toBeTruthy();
      expect(image.getAttribute("src")).toMatch(/^https:/);
    }
  });

  it("says which characters it uses and fits a phone", () => {
    expect(document.querySelector("meta[charset]")!.getAttribute("charset")).toMatch(/^utf-8$/i);
    expect(document.querySelector('meta[name="viewport"]')!.getAttribute("content")).toContain(
      "width=device-width"
    );
  });

  it("is small enough that Gmail shows all of it", () => {
    expect(new TextEncoder().encode(html).length).toBeLessThan(GMAIL_CLIPS_AT);
  });

  it("has no line longer than a mail server accepts", () => {
    const longest = Math.max(...html.split("\n").map((line) => line.length));
    expect(longest).toBeLessThan(SMTP_LINE_LIMIT);
  });

  it("has headings in order, starting with one", () => {
    const levels = [...document.querySelectorAll("h1, h2, h3")].map((heading) =>
      Number(heading.tagName[1])
    );
    expect(levels[0]).toBe(1);
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
  });
});

describe("a long receipt", () => {
  const items = Array.from({ length: 60 }, (_, i) => ({
    description: `Gift ${i + 1}`,
    amount: "$10.00",
  }));
  const html = receiptEmail({ ...receipt, items, total: "$600.00" });

  it("keeps every item", () => {
    const text = parse(html).body.textContent!;
    for (const { description } of items) expect(text).toContain(description);
  });

  it("still fits in Gmail", () => {
    expect(new TextEncoder().encode(html).length).toBeLessThan(GMAIL_CLIPS_AT);
  });
});

describe("names from around the world", () => {
  const names = ["José Núñez", "李小龍", "Анна Иванова", "محمد", "O’Brien & Søn 🎉"];

  it.each(names)("arrive as they were typed: %s", (recipientName) => {
    for (const html of [
      receiptEmail({ ...receipt, recipientName }),
      welcomeEmail({ ...welcome, recipientName }),
      passwordResetEmail({ ...passwordReset, recipientName }),
    ]) {
      expect(parse(html).body.textContent).toContain(`Hi ${recipientName},`);
    }
  });
});
