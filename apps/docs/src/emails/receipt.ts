import { receiptEmail } from "@steward-apps/email-templates";

export const html = receiptEmail({
  organizationName: "Grace Community Church",
  recipientName: "Daniel",
  receiptNumber: "RCP-4521",
  date: "June 14, 2026",
  items: [
    { description: "General fund", amount: "$150.00" },
    { description: "Missions", amount: "$50.00" },
  ],
  total: "$200.00",
  paymentMethod: "Visa ending in 4242",
  note: "No goods or services were given in return for this gift.",
  viewDetailsUrl: "https://example.com/giving/RCP-4521",
  organizationAddress: "120 Chapel Street, Springfield",
  supportEmail: "office@example.com",
});
