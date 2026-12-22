import { tokens } from "@steward-apps/tokens";
import { PageHeader, Section, Shell } from "../site/Shell";

const radii = [
  { name: "sm", use: "Tabs, menu items" },
  { name: "md", use: "Buttons, inputs" },
  { name: "lg", use: "Cards, dialogs" },
  { name: "full", use: "Badges, avatars" },
] as const;

const shadows = [
  { name: "sm", use: "Cards at rest" },
  { name: "md", use: "Menus" },
  { name: "lg", use: "Dialogs and drawers" },
];

export default function Shape() {
  return (
    <Shell current="foundations/shape/">
      <PageHeader title="Space and shape">
        Steps of four pixels, four corner sizes and three shadows.
      </PageHeader>

      <Section title="Space" intro="Small steps inside a component, large steps between sections.">
        <div className="space-y-2">
          {Object.entries(tokens.spacing)
            .filter(([, size]) => size !== "0px")
            .map(([name, size]) => (
              <div key={name} className="flex items-center gap-4 text-sm">
                <span className="w-32 shrink-0 font-mono text-xs">--st-spacing-{name}</span>
                <span className="w-12 shrink-0 tabular-nums text-muted-foreground">{size}</span>
                <span className="h-4 rounded-[2px] bg-primary" style={{ width: size }} />
              </div>
            ))}
        </div>
      </Section>

      <Section
        title="Corners"
        intro="The bigger the thing, the rounder the corner. Something inside a rounded box uses a smaller size than the box."
      >
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {radii.map((radius) => (
            <div key={radius.name} className="text-sm">
              <div
                className="mb-3 h-28 border border-border bg-surface"
                style={{ borderRadius: `var(--st-radius-${radius.name})` }}
              />
              <span className="block font-mono text-xs">
                --st-radius-{radius.name}
                {radius.name !== "full" && ` (${tokens.radius[radius.name]})`}
              </span>
              <span className="text-muted-foreground">{radius.use}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Shadow" intro="Shadow means “above the page”. A border does the rest.">
        <div className="grid gap-6 sm:grid-cols-3">
          {shadows.map((shadow) => (
            <div key={shadow.name} className="text-sm">
              <div
                className="mb-4 h-28 rounded-lg bg-surface"
                style={{ boxShadow: `var(--st-shadow-${shadow.name})` }}
              />
              <span className="block font-mono text-xs">--st-shadow-{shadow.name}</span>
              <span className="text-muted-foreground">{shadow.use}</span>
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
