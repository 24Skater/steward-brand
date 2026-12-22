import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button, cn } from "@steward-apps/ui";
import { componentPath, components } from "../registry";
import { href } from "./href";

export interface Note {
  /** Matches the id of a <Feature> on the screen */
  id: string;
  title: string;
  text: string;
  /** Slugs of the component pages to link to */
  uses: string[];
}

interface ExplainState {
  notes: Note[];
  /** Index of the open note, or null while the switch is off */
  active: number | null;
  setActive: (active: number | null) => void;
}

const ExplainContext = createContext<ExplainState | null>(null);

export const ExplainProvider = ExplainContext.Provider;

/** Keeps the switch in the URL, so a link can open a screen already explained. */
export function useExplain(notes: Note[]): ExplainState & { start: () => void } {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("explain")) {
      setActive(visibleNote(notes, 0, 1));
    }
  }, [notes]);

  const select = (next: number | null) => {
    setActive(next);
    window.history.replaceState(null, "", next === null ? window.location.pathname : "?explain");
    // The button that was pressed is about to disappear, and focus with it.
    if (next === null) document.getElementById("explain")?.focus({ preventScroll: true });
  };
  return { notes, active, setActive: select, start: () => select(visibleNote(notes, 0, 1)) };
}

const featureElement = (id: string) =>
  document.querySelector<HTMLElement>(`[data-feature="${id}"]`);

/** The nearest note whose part is on screen. Small windows hide some parts. */
function visibleNote(notes: Note[], from: number, step: 1 | -1): number | null {
  for (let index = from; notes[index]; index += step) {
    if (featureElement(notes[index]!.id)?.offsetParent) return index;
  }
  return null;
}

interface FeatureProps {
  id: string;
  /** Put the number inside, for parts that touch the edge of the screen */
  edge?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Marks part of a screen so the Explain switch can outline it.
 * The outline is a sibling of the children, so don't use space-y on this element.
 */
export const Feature = ({ id, edge = false, className, children }: FeatureProps) => {
  const state = useContext(ExplainContext);
  const index = state?.notes.findIndex((note) => note.id === id) ?? 0;
  const note = state?.notes[index];
  if (state && !note) throw new Error(`No note for the feature "${id}"`);
  const isActive = state?.active === index;

  return (
    <div data-feature={id} className={cn("relative scroll-mt-28", className)}>
      {children}
      {state && note && state.active !== null && (
        <>
          <span aria-hidden="true" className="feature-ring" data-active={isActive || undefined} />
          <button
            type="button"
            aria-label={`${index + 1}. Explain ${note.title}`}
            aria-pressed={isActive}
            onClick={() => state.setActive(index)}
            className={cn("feature-mark", edge ? "right-2 top-2" : "-left-3.5 -top-3.5")}
          >
            {index + 1}
          </button>
        </>
      )}
    </div>
  );
};

const componentTitle = (slug: string) => {
  const entry = components.find((component) => component.slug === slug);
  if (!entry) throw new Error(`No component page for "${slug}"`);
  return entry.title;
};

export const ComponentLinks = ({ slugs }: { slugs: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {slugs.map((slug) => (
      <li key={slug}>
        <a
          href={href(componentPath(slug))}
          className="inline-flex rounded-full border border-border px-3 py-1 text-sm transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {componentTitle(slug)}
        </a>
      </li>
    ))}
  </ul>
);

/** The explanation of the outlined part, pinned to the bottom of the window. */
export const ExplainPanel = ({ notes, active, setActive }: ExplainState) => {
  const isOn = active !== null;

  useEffect(() => {
    if (!isOn) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      // A menu on the screen closes first.
      if (document.querySelector('[data-panel] [aria-haspopup][aria-expanded="true"]')) return;
      setActive(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOn, setActive]);

  const note = active === null ? undefined : notes[active];
  // Screen readers only announce changes to a region that was already there.
  const announcement = (
    <p aria-live="polite" className="sr-only">
      {note && `${note.title}. ${note.text}`}
    </p>
  );
  if (active === null || !note) return announcement;

  const previous = visibleNote(notes, active - 1, -1);
  const next = visibleNote(notes, active + 1, 1);
  const go = (index: number | null) => {
    setActive(index);
    if (index !== null) featureElement(notes[index]!.id)?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      {announcement}
      <section
        aria-label="Explanation"
        data-theme="dark"
        className="site-night fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-xl border border-border bg-surface p-4 text-foreground shadow-xl sm:p-5"
      >
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold">
              <span className="mr-2 text-primary">
                {active + 1} of {notes.length}
              </span>
              {note.title}
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{note.text}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Stop explaining"
            className="-mr-2 -mt-2"
            onClick={() => setActive(null)}
          >
            <X />
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <ComponentLinks slugs={note.uses} />
          <div className="ml-auto flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={previous === null}
              onClick={() => go(previous)}
            >
              <ArrowLeft /> Back
            </Button>
            <Button size="sm" onClick={() => go(next)}>
              {next === null ? "Done" : "Next"} <ArrowRight />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
