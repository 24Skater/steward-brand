import type { PasswordResetEmailProps, ReceiptEmailProps, WelcomeEmailProps } from "../index.js";

/** Breaks out of text, out of a quoted attribute, and starts an entity. */
export const HOSTILE = `<img src=x onerror="alert('x')">&`;
export const HOSTILE_ESCAPED = "&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;";

export const receipt: ReceiptEmailProps = {
  organizationName: "Grace Community Church",
  recipientName: "Jordan Lee",
  receiptNumber: "RCP-001",
  date: "January 15, 2026",
  items: [
    { description: "General fund", amount: "$100.00" },
    { description: "Building fund", amount: "$50.00" },
  ],
  total: "$150.00",
};

export const welcome: WelcomeEmailProps = {
  organizationName: "Grace Community Church",
  recipientName: "Jordan Lee",
  ctaUrl: "https://example.com/start?a=1&b=2",
};

export const passwordReset: PasswordResetEmailProps = {
  organizationName: "Grace Community Church",
  recipientName: "Jordan Lee",
  resetUrl: "https://example.com/reset?token=abc&next=home",
};

export const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
export const textOf = (html: string) => parse(html).body.textContent!.replace(/\s+/g, " ").trim();
export const linksOf = (html: string) =>
  [...parse(html).querySelectorAll("a")].map((link) => link.getAttribute("href"));
