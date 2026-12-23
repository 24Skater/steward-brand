import { passwordResetEmail } from "@steward-apps/email-templates";

export const html = passwordResetEmail({
  organizationName: "Grace Community Church",
  recipientName: "Maria",
  resetUrl: "https://example.com/reset?token=abc123",
  expiresInMinutes: 30,
  organizationAddress: "120 Chapel Street, Springfield",
  supportEmail: "office@example.com",
});
