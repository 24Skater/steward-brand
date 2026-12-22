import type { ScreenModule } from "./ExamplePage";
import { examplePath, examples, type ExampleEntry } from "../exampleRegistry";
import { href } from "../site/href";
import { ScreenFrame } from "../site/ScreenFrame";
import { PageHeader, Section, Shell } from "../site/Shell";

const screens = import.meta.glob<ScreenModule>("../screens/*.tsx", { eager: true });

// React 18 has no inert prop, but passes the attribute through.
const inert = { inert: "" } as object;

const ExampleCard = ({ entry }: { entry: ExampleEntry }) => {
  const Screen = screens[`../screens/${entry.slug}.tsx`]!.default;
  return (
    <div className="group relative min-w-0">
      {/* The real screen at 30%, so the picture can't go out of date. */}
      <div aria-hidden="true" {...inert}>
        <ScreenFrame
          product={entry.product}
          className="aspect-[1.9] shadow-sm transition-shadow group-hover:shadow-lg [&>div]:min-h-full [&>div]:w-[333.34%] [&>div]:origin-top-left [&>div]:scale-[0.3]"
        >
          <Screen />
        </ScreenFrame>
      </div>
      <h3 className="mt-4 text-h3 font-semibold">
        <a
          href={href(examplePath(entry.slug))}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
        >
          {entry.title}
        </a>
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{entry.description}</p>
    </div>
  );
};

const Gallery = ({ entries }: { entries: ExampleEntry[] }) => (
  <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    {entries.map((entry) => (
      <ExampleCard key={entry.slug} entry={entry} />
    ))}
  </div>
);

export default function ExamplesIndex() {
  return (
    <Shell current="examples/" bare>
      <div className="mx-auto max-w-[88rem] px-4 py-10 sm:px-6">
        <PageHeader title="Examples">
          Whole screens built from the components, on each app's own theme. Open one and turn on
          Explain to see what every part is and why it's there.
        </PageHeader>
        <Section title="The Steward apps">
          <Gallery entries={examples.filter((entry) => entry.isApp)} />
        </Section>
        <Section title="More screens for your church">
          <Gallery entries={examples.filter((entry) => !entry.isApp)} />
        </Section>
      </div>
    </Shell>
  );
}
