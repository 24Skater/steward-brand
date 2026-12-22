import { cn } from "@steward-apps/ui";
import { semanticTokens, tokens } from "@steward-apps/tokens";
import { CopyButton } from "../site/Code";
import { AA_TEXT, contrast } from "../site/contrast";
import { PageHeader, Section, Shell } from "../site/Shell";

const { brand, neutral, neutralDark } = tokens.color;

const brandColors = [
  { name: "Kingdom Gold", hex: brand.gold, use: "The main action. One per view.", big: true },
  { name: "Steward Navy", hex: brand.navy, use: "Sidebars, heroes and dark covers.", big: true },
  { name: "Gold Dark", hex: brand.goldDark, use: "Hover on gold." },
  { name: "Gold Text", hex: brand.goldText, use: "Links and gold text on light." },
  { name: "Emerald", hex: brand.emerald, use: "StewardPOS, and large marks." },
  { name: "Amber", hex: brand.amber, use: "Needs a look." },
  { name: "Red", hex: brand.red, use: "Errors and deleting." },
  { name: "Blue", hex: brand.blue, use: "Links and focus." },
];

const roles = [
  ["bg", "Page"],
  ["surface", "Cards and panels"],
  ["surfaceMuted", "Quiet fills and hover"],
  ["border", "Lines and input edges"],
  ["fg", "Text"],
  ["mutedFg", "Second-level text"],
  ["muted", "Placeholders"],
  ["primary", "Main action"],
  ["accent", "Tooltips, sent messages"],
  ["link", "Links"],
  ["success", "Good news"],
  ["warning", "Caution"],
  ["danger", "Errors"],
] as const;

const pairs = [
  { name: "Ink on gold", text: neutral.ink, on: brand.gold },
  { name: "Gold on navy", text: brand.gold, on: brand.navy },
  { name: "Ink on parchment", text: neutral.ink, on: neutral.warmSubtle },
  { name: "Slate on white", text: neutral.slate, on: neutral.surface },
  { name: "Gold on white", text: brand.gold, on: neutral.surface },
  { name: "White on success", text: neutral.surface, on: semanticTokens.light.success },
];

const chartKeys = ["chart1", "chart2", "chart3", "chart4", "chart5"] as const;

const readable = (hex: string) =>
  contrast(hex, neutral.ink) >= contrast(hex, "#FFFFFF") ? neutral.ink : "#FFFFFF";

const Ramp = ({ title, colors }: { title: string; colors: Record<string, string> }) => (
  <div className="mb-6">
    <h3 className="mb-2 text-sm font-medium">{title}</h3>
    <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-border sm:grid-cols-4 lg:flex">
      {Object.entries(colors).map(([name, hex]) => (
        <div
          key={name}
          className="flex h-24 flex-1 flex-col justify-end p-3 text-xs"
          style={{ background: hex, color: readable(hex) }}
        >
          <span className="font-medium">{name}</span>
          <span className="font-mono">{hex}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function Color() {
  return (
    <Shell current="foundations/color/">
      <PageHeader title="Color">
        Gold on navy, on parchment. Everything else is quiet, so the gold button is never in doubt.
      </PageHeader>

      <Section title="Brand">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-10">
          {brandColors.map((color) => (
            <div
              key={color.name}
              className={cn(
                "flex flex-col justify-end rounded-lg p-4",
                color.big ? "h-56 lg:col-span-5" : "h-40 lg:col-span-2"
              )}
              style={{ background: color.hex, color: readable(color.hex) }}
            >
              <span className={cn("font-semibold", color.big && "text-h2")}>{color.name}</span>
              <span className="font-mono text-sm">{color.hex}</span>
              <span className="mt-1 text-sm">{color.use}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Roles"
        intro="Use the role, not the hex. The role changes with light, dark and product theme."
      >
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="text-muted-foreground">
              <tr>
                {["Token", "Used for", "Light", "Dark"].map((heading) => (
                  <th key={heading} className="px-4 py-3 font-medium">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border border-t border-border">
              {roles.map(([key, use]) => (
                <tr key={key}>
                  <td className="px-4 py-1.5">
                    <span className="flex items-center justify-between gap-2 whitespace-nowrap font-mono text-xs">
                      --st-{key} <CopyButton text={`var(--st-${key})`} />
                    </span>
                  </td>
                  <td className="px-4 py-1.5">{use}</td>
                  {(["light", "dark"] as const).map((mode) => (
                    <td key={mode} className="px-4 py-1.5">
                      <span className="flex items-center gap-2 font-mono text-xs">
                        <span
                          className="size-6 shrink-0 rounded-sm border border-border"
                          style={{ background: semanticTokens[mode][key] }}
                        />
                        {semanticTokens[mode][key]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Neutrals">
        <Ramp title="Light" colors={neutral} />
        <Ramp title="Dark" colors={neutralDark} />
      </Section>

      <Section
        title="Charts"
        intro="Five colors, always used in this order. They were checked for the common kinds of color blindness on both backgrounds."
      >
        <div className="overflow-hidden rounded-lg border border-border">
          {(["light", "dark"] as const).map((mode) => (
            <div
              key={mode}
              data-theme={mode}
              className="flex flex-wrap gap-4 bg-surface p-5 text-foreground"
            >
              {chartKeys.map((key, i) => (
                <div key={key} className="min-w-24 flex-1 text-xs">
                  <div
                    className="mb-2 h-12 rounded-sm"
                    style={{ background: semanticTokens[mode][key] }}
                  />
                  <span className="block font-medium">Series {i + 1}</span>
                  <span className="font-mono text-muted-foreground">
                    {semanticTokens[mode][key]}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Contrast"
        intro="Body text needs 4.5 to 1. Large, bold text and icons need 3 to 1."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pairs.map((pair) => {
            const ratio = contrast(pair.text, pair.on);
            return (
              <div key={pair.name} className="overflow-hidden rounded-lg border border-border">
                <p
                  className="flex h-28 items-center justify-center text-h2 font-semibold"
                  style={{ color: pair.text, background: pair.on }}
                >
                  Welcome
                </p>
                <div className="flex justify-between bg-surface px-4 py-3 text-sm">
                  <span>{pair.name}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {ratio.toFixed(1)}{" "}
                    {ratio >= AA_TEXT ? "Any text" : ratio >= 3 ? "Large text only" : "Never text"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </Shell>
  );
}
