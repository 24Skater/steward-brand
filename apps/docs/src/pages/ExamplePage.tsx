import type { ComponentType } from "react";
import { ArrowRight, Github } from "lucide-react";
import { Label, Switch, ToggleGroup } from "@steward-apps/ui";
import { examplePath, examples, type ExampleEntry } from "../exampleRegistry";
import {
  ComponentLinks,
  ExplainPanel,
  ExplainProvider,
  useExplain,
  type Note,
} from "../site/Explain";
import { href, REPO_URL } from "../site/href";
import { ScreenFrame } from "../site/ScreenFrame";
import { PageHeader, Section, Shell } from "../site/Shell";
import { setTheme, useTheme, type Theme } from "../site/theme";

export interface ScreenModule {
  default: ComponentType;
  notes: Note[];
}

interface ExamplePageProps {
  entry: ExampleEntry;
  screen: ScreenModule;
}

const linkClass =
  "inline-flex items-center gap-2 rounded-sm font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4";

export const ExamplePage = ({ entry, screen: { default: Screen, notes } }: ExamplePageProps) => {
  const explain = useExplain(notes);
  const theme = useTheme();
  const isOn = explain.active !== null;
  const slugs = [...new Set(notes.flatMap((note) => note.uses))];
  const next = examples[(examples.indexOf(entry) + 1) % examples.length]!;

  return (
    <Shell current={examplePath(entry.slug)} bare>
      <div className={`mx-auto max-w-[88rem] px-4 py-10 sm:px-6 ${isOn ? "pb-72" : ""}`}>
        <PageHeader title={entry.title}>{entry.description}</PageHeader>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-border py-3">
          <div className="flex items-center gap-3">
            <Switch
              id="explain"
              checked={isOn}
              onCheckedChange={(on) => (on ? explain.start() : explain.setActive(null))}
            />
            <Label htmlFor="explain">Explain this screen</Label>
            <span className="hidden text-sm text-muted-foreground md:inline">
              Outlines {notes.length} parts and says what each one is for.
            </span>
          </div>
          <ToggleGroup
            aria-label="Theme"
            size="sm"
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
            value={[theme]}
            onValueChange={([value]) => setTheme(value as Theme)}
          />
        </div>

        <ExplainProvider value={explain}>
          <ScreenFrame product={entry.product}>
            <Screen />
          </ScreenFrame>
        </ExplainProvider>

        <div className="mt-12">
          <Section
            title="Built with"
            intro="The main parts of this screen, all from @steward-apps/ui."
          >
            <ComponentLinks slugs={slugs} />
          </Section>
          <div className="flex flex-wrap justify-between gap-4 border-t border-border pt-6">
            <a
              className={linkClass}
              href={`${REPO_URL}/blob/main/apps/docs/src/screens/${entry.slug}.tsx`}
            >
              <Github /> See the code
            </a>
            <a className={linkClass} href={href(examplePath(next.slug))}>
              Next: {next.title} <ArrowRight />
            </a>
          </div>
        </div>
      </div>
      <ExplainPanel {...explain} />
    </Shell>
  );
};
