import { useState } from "react";
import { TextLink, ToggleGroup } from "@steward-apps/ui";
import { emails, type EmailEntry } from "../emailRegistry";
import docs from "../generated/emails.json";
import snippets from "../generated/snippets.json";
import { Code } from "../site/Code";
import { EmailPreview, type EmailWidth } from "../site/EmailPreview";
import { REPO_URL } from "../site/href";
import { PropsTable } from "../site/PropsTable";
import { PageHeader, Section, Shell } from "../site/Shell";

const modules = import.meta.glob<string>("../emails/*.ts", { import: "html", eager: true });

const widthOptions = [
  { value: "computer", label: "Computer" },
  { value: "phone", label: "Phone" },
];

const facts = [
  {
    title: "Always light",
    text: "Mail programs handle dark mode in their own ways, so the emails use one light design everywhere.",
  },
  {
    title: "Text stays text",
    text: "Names and messages are shown exactly as typed. HTML in them is not run.",
  },
  {
    title: "Use a PNG or JPG logo",
    text: "Give its public web address, or attach it to the email. Gmail doesn't show SVG files.",
  },
  {
    title: "Send yourself one first",
    text: "These previews are drawn by your browser. Outlook and Gmail can differ in small ways.",
  },
];

const EmailBlock = ({ email, width }: { email: EmailEntry; width: EmailWidth }) => {
  const doc = docs.emails[email.slug as keyof typeof docs.emails];
  return (
    <Section title={email.title} intro={email.description}>
      <EmailPreview
        title={email.title}
        subject={email.subject}
        html={modules[`../emails/${email.slug}.ts`] ?? ""}
        width={width}
      />
      <details className="mt-6">
        <summary className="w-fit cursor-pointer rounded-sm py-1 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Show code and options
        </summary>
        <div className="mb-6 mt-2">
          <Code code={doc.code} html={doc.html} />
        </div>
        <PropsTable component={doc.name} props={doc.props} />
      </details>
    </Section>
  );
};

export default function Emails() {
  const [width, setWidth] = useState<EmailWidth>("computer");

  return (
    <Shell current="emails/">
      <PageHeader title="Emails">
        Ready-made emails that match the apps. Fill in the details, and send them with the mail
        service you already use.
      </PageHeader>

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
        <code className="overflow-x-auto font-mono text-sm text-muted-foreground">
          {snippets.emailInstall.code}
        </code>
        {/* On a phone, both would look the same. */}
        <ToggleGroup
          aria-label="Screen the emails are shown on"
          size="sm"
          className="hidden sm:inline-flex"
          options={widthOptions}
          value={[width]}
          onValueChange={([next]) => setWidth((next ?? "computer") as EmailWidth)}
        />
      </div>

      {emails.map((email) => (
        <EmailBlock key={email.slug} email={email} width={width} />
      ))}

      <Section title="In every email" intro="Each one also takes these.">
        <PropsTable component="Shared options" props={docs.shared} />
      </Section>

      <Section
        title="Send it"
        intro="Each template gives you the finished HTML. This example uses Resend, but any mail service works."
      >
        <div className="max-w-3xl">
          <Code {...snippets.emailSend} />
        </div>
      </Section>

      <Section title="Good to know">
        <dl className="max-w-3xl space-y-6">
          {facts.map((fact) => (
            <div key={fact.title}>
              <dt className="font-semibold">{fact.title}</dt>
              <dd className="text-muted-foreground">{fact.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-muted-foreground">
          Need a different email?{" "}
          <TextLink href={`${REPO_URL}/tree/main/packages/email-templates#customization`} external>
            Build one with the same colors and button
          </TextLink>
          .
        </p>
      </Section>
    </Shell>
  );
}
