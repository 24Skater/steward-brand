/** Names for the themes in packages/tokens. The files decide which themes exist. */
export const productNames: Record<string, { name: string; use: string }> = {
  chms: { name: "Congregation", use: "People, groups and attendance" },
  accounting: { name: "Accounting", use: "Funds, ledgers and reports" },
  crm: { name: "CRM", use: "Guests and follow-up" },
  register: { name: "StewardPOS", use: "Point of sale" },
  display: { name: "Display", use: "Signs and screens" },
  table: { name: "Table", use: "Food orders and the kitchen" },
  vbs: { name: "VBS", use: "Vacation Bible School" },
  website: { name: "Website", use: "Public pages" },
};

const files = import.meta.glob("../../../../packages/tokens/src/themes/products/*.json");

export const productThemes = Object.keys(files)
  .map((path) => path.replace(/^.*\/(.+)\.json$/, "$1"))
  .map((key) => ({ key, ...(productNames[key] ?? { name: key, use: "" }) }));
