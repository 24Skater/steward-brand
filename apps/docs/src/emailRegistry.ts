export interface EmailEntry {
  /** Also the file name here in src/emails and in packages/email-templates/src */
  slug: string;
  title: string;
  description: string;
  /** Templates only make the body, so this is a suggestion */
  subject: string;
}

export const emails: EmailEntry[] = [
  {
    slug: "welcome",
    title: "Welcome",
    description: "For someone who just joined. One button, and a few things to do first.",
    subject: "Welcome to Grace Community Church",
  },
  {
    slug: "receipt",
    title: "Receipt",
    description: "For a gift or a payment. Lists each part, the total and how it was paid.",
    subject: "Your receipt from Grace Community Church",
  },
  {
    slug: "password-reset",
    title: "Password reset",
    description: "For someone who can't sign in. Says how long the link works.",
    subject: "Reset your password",
  },
];
