import { welcomeEmail } from "@steward-apps/email-templates";

export const html = welcomeEmail({
  organizationName: "Grace Community Church",
  recipientName: "Maria",
  welcomeMessage:
    "We're so glad you're here. Your account is ready, and these are good places to start.",
  ctaText: "Open your account",
  ctaUrl: "https://example.com/account",
  features: [
    { title: "Find a group", description: "See who meets near you, and when." },
    { title: "Serve on Sunday", description: "Pick a team and the weeks that suit you." },
  ],
  organizationAddress: "120 Chapel Street, Springfield",
  supportEmail: "office@example.com",
});
