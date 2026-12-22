export interface ExampleEntry {
  /** Also the file name in src/screens */
  slug: string;
  title: string;
  description: string;
  keywords: string;
  /** The theme in packages/tokens the screen wears */
  product?: string;
  /** One of the apps in the Steward family */
  isApp?: boolean;
}

export const examples: ExampleEntry[] = [
  {
    slug: "congregation",
    title: "Congregation",
    description: "A pastor's Monday: attendance, giving and the people to call.",
    keywords: "chms dashboard members attendance giving admin",
    product: "chms",
    isApp: true,
  },
  {
    slug: "pos",
    title: "StewardPOS",
    description: "The bookstore register. Add items, choose how to pay and finish the sale.",
    keywords: "point of sale register cart checkout bookstore",
    product: "register",
    isApp: true,
  },
  {
    slug: "table",
    title: "Table",
    description: "The kitchen's view of a fundraiser dinner. Move each order along.",
    keywords: "food orders kitchen board tickets",
    product: "table",
    isApp: true,
  },
  {
    slug: "vbs",
    title: "VBS",
    description: "Morning check-in for Vacation Bible School. Find a child and mark them here.",
    keywords: "vacation bible school check-in students attendance kids",
    product: "vbs",
    isApp: true,
  },
  {
    slug: "display",
    title: "Display",
    description: "The editor for a lobby TV. Change the screen and watch the preview follow.",
    keywords: "signage tv screens widgets lobby editor",
    product: "display",
    isApp: true,
  },
  {
    slug: "accounting",
    title: "Accounting",
    description: "Income, spending and budgets for the finance team.",
    keywords: "finance ledger transactions budget funds",
    product: "accounting",
  },
  {
    slug: "crm",
    title: "Guest follow-up",
    description: "First-time guests, who is calling them and what happened last.",
    keywords: "crm guests visitors contacts notes",
    product: "crm",
  },
  {
    slug: "website",
    title: "Church website",
    description: "A public home page with service times, events and answers for a first visit.",
    keywords: "marketing landing public home page events",
    product: "website",
  },
  {
    slug: "sign-in",
    title: "Sign in",
    description: "A sign-in page any church app can use.",
    keywords: "auth login password",
  },
];

export const examplePath = (slug: string) => `examples/${slug}/`;
