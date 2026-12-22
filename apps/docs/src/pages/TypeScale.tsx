import { tokens } from "@steward-apps/tokens";
import { Typography } from "@steward-apps/ui";
import { PageHeader, Section, Shell } from "../site/Shell";

const scale = [
  { variant: "display", sample: "Grace, every week", use: "Heroes and welcome screens" },
  { variant: "h1", sample: "Sunday attendance", use: "Page title" },
  { variant: "h2", sample: "First-time guests", use: "Section title" },
  { variant: "h3", sample: "The Alvarez family", use: "Card title" },
  { variant: "body", sample: "Five families joined us for the first time.", use: "Reading" },
  { variant: "small", sample: "Checked in at 9:42 by Marcus", use: "Labels, tables, controls" },
  { variant: "caption", sample: "Updated 3 minutes ago", use: "Fine print" },
] as const;

export default function TypeScale() {
  const { fontSize, lineHeight } = tokens.typography;
  return (
    <Shell current="foundations/type/">
      <PageHeader title="Type scale">
        Georgia speaks once, at the top. Inter does the work everywhere else.
      </PageHeader>

      <Section title="Two typefaces">
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="rounded-lg bg-[#0d1b2e] p-8 text-[#f5eed8]">
            <p className="font-display text-[7rem] leading-none">Aa</p>
            <p className="mt-6 font-display text-h2">Georgia, bold</p>
            <p className="mt-1 text-sm">Display size only. Never for buttons, labels or tables.</p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-8">
            <p className="text-[7rem] font-semibold leading-none">Aa</p>
            <p className="mt-6 text-h2 font-semibold">Inter</p>
            <p className="mt-1 text-sm text-muted-foreground">
              400 for reading, 500 for labels, 600 for titles and buttons.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Seven sizes">
        <div className="divide-y divide-border border-y border-border">
          {scale.map((step) => (
            <div
              key={step.variant}
              className="grid items-baseline gap-x-8 gap-y-1 py-5 md:grid-cols-[1fr_16rem]"
            >
              <Typography variant={step.variant} as="p">
                {step.sample}
              </Typography>
              <p className="text-sm text-muted-foreground">
                <span className="font-mono text-foreground">{step.variant}</span>{" "}
                {parseInt(fontSize[step.variant])}/{parseInt(lineHeight[step.variant])}
                <span className="block">{step.use}</span>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Numbers"
        intro="Use the tabular-nums class wherever digits line up, so columns stay straight."
      >
        <div className="flex gap-12 text-h2">
          <p>
            1,111.10
            <br />
            8,940.25
            <span className="block text-sm text-muted-foreground">Default</span>
          </p>
          <p className="tabular-nums">
            1,111.10
            <br />
            8,940.25
            <span className="block text-sm text-muted-foreground">Tabular</span>
          </p>
        </div>
      </Section>
    </Shell>
  );
}
