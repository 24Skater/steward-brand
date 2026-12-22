import { useState, type ComponentType } from "react";
import { Check, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
} from "@steward-apps/ui";
import { componentPath, components, type ComponentEntry } from "../registry";
import { Code } from "../site/Code";
import { href, REPO_URL } from "../site/href";
import { inline } from "../site/inline";
import { Panels, type PanelView } from "../site/Panels";
import { PageHeader, Section, Shell } from "../site/Shell";
import type { ComponentDoc, ExampleDoc } from "../types";

const viewOptions = [
  { value: "both", label: "Both" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

interface ExampleProps {
  doc: ExampleDoc;
  Example: ComponentType;
  view: PanelView;
  wide?: boolean;
}

const ExampleBlock = ({ doc, Example, view, wide }: ExampleProps) => (
  <section id={doc.name} className="mb-14">
    <h2 className="text-h3 font-semibold">
      <a href={`#${doc.name}`} className="rounded-sm hover:underline">
        {doc.title}
      </a>
    </h2>
    {doc.description && <p className="mt-1 max-w-2xl text-muted-foreground">{doc.description}</p>}
    <div className="mt-4 overflow-clip rounded-lg border border-border">
      <Panels view={view} wide={wide}>
        <Example />
      </Panels>
    </div>
    <details className="mt-2">
      <summary className="w-fit cursor-pointer rounded-sm py-1 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        Show code
      </summary>
      <div className="mt-2">
        <Code code={doc.code} html={doc.html} />
      </div>
    </details>
  </section>
);

const PropsTable = ({ component, props }: ComponentDoc["props"][number]) => (
  <div className="mb-8">
    <h3 className="mb-2 font-mono text-sm font-semibold">{component}</h3>
    {props.length === 0 ? (
      <p className="text-sm text-muted-foreground">
        No props of its own. It passes everything on to the element or Radix part it wraps.
      </p>
    ) : (
      <div className="rounded-lg border border-border bg-surface">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Prop</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Default</TableHead>
              <TableHead>What it does</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {props.map((prop) => (
              <TableRow key={prop.name}>
                <TableCell className="whitespace-nowrap align-top font-mono text-xs font-medium">
                  {prop.name}
                  {prop.required && <span className="text-muted-foreground"> (required)</span>}
                </TableCell>
                <TableCell className="max-w-72 break-words align-top font-mono text-xs text-muted-foreground">
                  {prop.type}
                </TableCell>
                <TableCell className="align-top font-mono text-xs text-muted-foreground">
                  {prop.defaultValue ?? ""}
                </TableCell>
                <TableCell className="min-w-48 align-top text-sm">
                  {inline(prop.description)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )}
  </div>
);

export interface ComponentPageProps {
  entry: ComponentEntry;
  examples: Record<string, ComponentType>;
  doc: ComponentDoc;
}

export const ComponentPage = ({ entry, examples, doc }: ComponentPageProps) => {
  const [view, setView] = useState<PanelView>("both");
  const index = components.indexOf(entry);
  const neighbors = [components[index - 1], components[index + 1]] as const;

  return (
    <Shell current={componentPath(entry.slug)}>
      <PageHeader title={entry.title}>{entry.description}</PageHeader>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
        <code className="overflow-x-auto font-mono text-sm text-muted-foreground">
          import {`{ ${entry.exports[0]} }`} from "@steward-apps/ui"
        </code>
        <ToggleGroup
          aria-label="Theme shown in examples"
          size="sm"
          options={viewOptions}
          value={[view]}
          onValueChange={([next]) => setView((next ?? "both") as PanelView)}
        />
      </div>

      {doc.examples.map((example) => {
        const Example = examples[example.name];
        return (
          Example && (
            <ExampleBlock
              key={example.name}
              doc={example}
              Example={Example}
              view={view}
              wide={entry.wide}
            />
          )
        );
      })}

      <Section title="When to use it">
        <dl className="max-w-3xl divide-y divide-border border-y border-border text-sm">
          <div className="flex gap-3 py-4">
            <dt className="flex w-28 shrink-0 items-center gap-2 self-start font-medium">
              <Check className="size-4" /> Do
            </dt>
            <dd>{entry.use}</dd>
          </div>
          <div className="flex gap-3 py-4">
            <dt className="flex w-28 shrink-0 items-center gap-2 self-start font-medium">
              <X className="size-4" /> Don't
            </dt>
            <dd>{entry.avoid}</dd>
          </div>
          <div className="flex gap-3 py-4">
            <dt className="w-28 shrink-0 font-medium">Accessibility</dt>
            <dd>{entry.a11y}</dd>
          </div>
        </dl>
      </Section>

      <Section title="Options">
        {doc.props.map((item) => (
          <PropsTable key={item.component} {...item} />
        ))}
      </Section>

      <nav
        aria-label="More components"
        className="flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-sm"
      >
        {neighbors.map((neighbor, i) =>
          neighbor ? (
            <a
              key={neighbor.slug}
              href={href(componentPath(neighbor.slug))}
              className="rounded-sm font-medium hover:underline"
            >
              {i === 0 ? `← ${neighbor.title}` : `${neighbor.title} →`}
            </a>
          ) : (
            <span key={i} />
          )
        )}
        <a
          className="w-full rounded-sm text-muted-foreground hover:underline"
          href={`${REPO_URL}/blob/main/apps/docs/src/examples/${entry.slug}.tsx`}
        >
          Edit these examples on GitHub
        </a>
      </nav>
    </Shell>
  );
};
