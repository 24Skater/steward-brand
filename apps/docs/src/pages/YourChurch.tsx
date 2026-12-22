import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Progress,
  Slider,
  Switch,
} from "@steward-apps/ui";
import { CopyButton } from "../site/Code";
import { contrast } from "../site/contrast";
import { Panels } from "../site/Panels";
import { PageHeader, Section, Shell } from "../site/Shell";

const INK = "#0B1220";
const WHITE = "#FFFFFF";

const presets = [
  { name: "Kingdom Gold", color: "#E8B847" },
  { name: "Olive", color: "#6B7A3A" },
  { name: "Cardinal", color: "#9B1C31" },
  { name: "River", color: "#1F6F8B" },
  { name: "Plum", color: "#6A3D7C" },
];

const Preview = () => (
  <Card className="w-full max-w-sm">
    <CardHeader>
      <div className="flex items-center justify-between">
        <CardTitle>Building fund</CardTitle>
        <Badge>62%</Badge>
      </div>
    </CardHeader>
    <CardContent className="space-y-5">
      <Progress value={62} aria-label="Building fund progress" />
      <Slider label="Your gift" defaultValue={50} max={200} formatValue={(v) => `$${v}`} />
      <div className="flex items-center justify-between text-sm">
        Give every month
        <Switch defaultChecked aria-label="Give every month" />
      </div>
      <Button className="w-full">Give now</Button>
    </CardContent>
  </Card>
);

export default function YourChurch() {
  const [color, setColor] = useState("#1F6F8B");
  const text = contrast(color, INK) >= contrast(color, WHITE) ? INK : WHITE;
  const ratio = contrast(color, text);
  const css = `:root,
[data-theme="light"],
[data-theme="dark"] {
  --st-primary: ${color};
  --st-primaryFg: ${text};
  --st-focusRing: ${color};
  --st-sidebar-active: ${color};
  --st-sidebar-active-fg: ${text};
}`;

  return (
    <Shell current="your-church/">
      <PageHeader title="Make it your church's">
        The kit is free for any church to use. Pick your color and every component follows.
      </PageHeader>

      <Section title="Pick a color">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-3 rounded-md border border-border bg-surface py-1.5 pl-1.5 pr-4 text-sm font-medium">
            <input
              type="color"
              value={color}
              onChange={(event) => setColor(event.target.value.toUpperCase())}
              className="size-9 cursor-pointer rounded-sm border-0 bg-transparent"
            />
            Your color
            <span className="font-mono text-muted-foreground">{color}</span>
          </label>
          {presets.map((preset) => (
            <Button key={preset.name} variant="outline" onClick={() => setColor(preset.color)}>
              <span className="size-4 rounded-full" style={{ background: preset.color }} />
              {preset.name}
            </Button>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
          Button text will be {text === INK ? "dark" : "white"}, at a contrast of {ratio.toFixed(1)}{" "}
          to 1. Readable text needs at least 4.5.
        </p>
      </Section>

      <Section title="See it">
        <div className="overflow-clip rounded-lg border border-border">
          <Panels>
            <div
              className="flex w-full justify-center"
              style={
                {
                  "--st-primary": color,
                  "--st-primaryFg": text,
                  "--st-focusRing": color,
                } as React.CSSProperties
              }
            >
              <Preview />
            </div>
          </Panels>
        </div>
      </Section>

      <Section title="Copy the CSS" intro="Load it after the Steward styles.">
        <div className="relative max-w-2xl">
          <div data-theme="dark" className="absolute right-2 top-2 text-foreground">
            <CopyButton text={css} />
          </div>
          <pre className="shiki rounded-lg text-[#d6deeb]">{css}</pre>
        </div>
      </Section>

      <Section title="What stays Steward's">
        <p className="max-w-2xl text-muted-foreground">
          The code is MIT licensed, so change anything you like. The Steward name and mark identify
          Steward's own apps. Please use your church's logo in yours.
        </p>
      </Section>
    </Shell>
  );
}
