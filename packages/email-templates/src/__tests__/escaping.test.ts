import { describe, expect, it } from "vitest";
import { passwordResetEmail, receiptEmail, welcomeEmail } from "../index.js";
import { escapeHtml, safeImageUrl, safeUrl } from "../shared/escape.js";
import {
  HOSTILE,
  HOSTILE_ESCAPED,
  linksOf,
  parse,
  passwordReset,
  receipt,
  welcome,
} from "./fixtures.js";

describe("escapeHtml", () => {
  it("escapes every character that can end text or a quoted attribute", () => {
    expect(escapeHtml(HOSTILE)).toBe(HOSTILE_ESCAPED);
  });

  it("escapes an ampersand once", () => {
    expect(escapeHtml("Food & Drink")).toBe("Food &amp; Drink");
    expect(escapeHtml("&lt;")).toBe("&amp;lt;");
  });

  it("leaves ordinary text and accents alone", () => {
    expect(escapeHtml("José Núñez, 7 pm")).toBe("José Núñez, 7 pm");
    expect(escapeHtml("")).toBe("");
  });
});

describe("safeUrl", () => {
  it.each(["https://example.com", "http://example.com", "HTTPS://EXAMPLE.COM", "mailto:a@b.org"])(
    "keeps %s",
    (url) => {
      expect(safeUrl(url)).toBe(url);
    }
  );

  it.each([
    "javascript:alert(1)",
    " javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    "java\nscript:alert(1)",
    "data:text/html,<script>1</script>",
    "vbscript:x",
    "/relative",
    "",
  ])("replaces %j", (url) => {
    expect(safeUrl(url)).toBe("#");
  });

  it("escapes what it keeps", () => {
    expect(safeUrl('https://example.com/?a=1&b="2"')).toBe(
      "https://example.com/?a=1&amp;b=&quot;2&quot;"
    );
  });
});

describe("safeImageUrl", () => {
  it.each(["https://example.com/a.png", "cid:logo", "data:image/png;base64,iVBORw0KGgo="])(
    "keeps %s",
    (url) => {
      expect(safeImageUrl(url)).toBe(url);
    }
  );

  it.each(["javascript:alert(1)", "data:text/html,<b>1</b>"])("replaces %s", (url) => {
    expect(safeImageUrl(url)).toBe("#");
  });

  it("escapes what it keeps", () => {
    expect(safeImageUrl('cid:"><script>')).toBe("cid:&quot;&gt;&lt;script&gt;");
  });
});

const shared = {
  organizationName: HOSTILE,
  recipientName: HOSTILE,
  organizationAddress: HOSTILE,
  supportEmail: HOSTILE,
  logoUrl: "https://example.com/logo.png",
};

const templates = [
  {
    name: "receipt",
    html: receiptEmail({
      ...receipt,
      ...shared,
      receiptNumber: HOSTILE,
      date: HOSTILE,
      total: HOSTILE,
      paymentMethod: HOSTILE,
      note: HOSTILE,
      items: [{ description: HOSTILE, amount: HOSTILE }],
    }),
  },
  {
    name: "welcome",
    html: welcomeEmail({
      ...welcome,
      ...shared,
      welcomeMessage: HOSTILE,
      ctaText: HOSTILE,
      features: [{ title: HOSTILE, description: HOSTILE }],
    }),
  },
  {
    name: "welcome with its default message",
    html: welcomeEmail({ ...welcome, ...shared }),
  },
  { name: "password reset", html: passwordResetEmail({ ...passwordReset, ...shared }) },
];

describe.each(templates)("$name email with hostile values", ({ html }) => {
  it("shows them as text and never as markup", () => {
    expect(html).not.toContain("<img src=x");
    expect(html).toContain(HOSTILE_ESCAPED);
    expect(parse(html).querySelectorAll("[onerror], script")).toHaveLength(0);
  });

  it("has only its own logo image, described by the church's name", () => {
    const images = parse(html).querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]!.getAttribute("alt")).toBe(HOSTILE);
  });

  it("keeps the support address inside its mailto link", () => {
    expect(linksOf(html)).toContain(`mailto:${HOSTILE}`);
  });
});

describe("links that are not web addresses", () => {
  const bad = "javascript:alert(1)";

  it.each([
    ["receipt", receiptEmail({ ...receipt, viewDetailsUrl: bad, logoUrl: bad })],
    ["welcome", welcomeEmail({ ...welcome, ctaUrl: bad, logoUrl: bad })],
    ["password reset", passwordResetEmail({ ...passwordReset, resetUrl: bad, logoUrl: bad })],
  ])("are removed from the %s email", (_name, html) => {
    const document = parse(html);
    expect(document.querySelectorAll('[href^="javascript:"], [src^="javascript:"]')).toHaveLength(
      0
    );
    expect(document.querySelector("img")!.getAttribute("src")).toBe("#");
    expect(linksOf(html)).toContain("#");
  });
});
