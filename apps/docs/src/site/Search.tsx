import { useEffect, useId, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import {
  cn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  SearchBar,
} from "@steward-apps/ui";
import { allPages, type PageEntry } from "../registry";
import { href } from "./href";

const MAX_RESULTS = 8;

/** Title matches first, then keywords, then descriptions. Every word must match somewhere. */
export function searchPages(query: string, pages: PageEntry[] = allPages): PageEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return pages;

  const score = (page: PageEntry) => {
    const title = page.title.toLowerCase();
    const keywords = page.keywords?.toLowerCase() ?? "";
    const description = page.description.toLowerCase();
    let total = 0;
    for (const word of words) {
      if (title.startsWith(word)) total += 8;
      else if (title.includes(word)) total += 5;
      else if (keywords.includes(word)) total += 3;
      else if (description.includes(word)) total += 1;
      else return 0;
    }
    return total;
  };

  return pages
    .map((page) => ({ page, score: score(page) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.page);
}

export const Search = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const results = searchPages(query).slice(0, MAX_RESULTS);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setOpen((value) => !value);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing || results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((active + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((active - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      const page = results[active];
      if (page) window.location.assign(href(page.path));
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <SearchIcon className="size-4" />
        <span className="sr-only sm:not-sr-only sm:pr-6">Search the kit</span>
        <kbd className="hidden font-mono text-[11px] sm:block">Ctrl K</kbd>
      </DialogTrigger>
      <DialogContent className="site top-[12vh] translate-y-0 gap-0 p-0 text-foreground [&>button:last-child]:hidden">
        <DialogTitle className="sr-only">Search the brand kit</DialogTitle>
        <DialogDescription className="sr-only">
          Type to find a component, foundation or guide.
        </DialogDescription>
        <SearchBar
          size="lg"
          className="rounded-none border-0 border-b bg-transparent focus-within:ring-0 sm:rounded-t-lg"
          placeholder="Search components, colors, guides…"
          value={query}
          onValueChange={(value) => {
            setQuery(value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
        />
        <ul
          id={listId}
          role="listbox"
          aria-label="Results"
          className="max-h-[60vh] overflow-y-auto"
        >
          {results.map((page, index) => (
            <li
              key={page.path}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              onPointerMove={() => setActive(index)}
              onClick={() => window.location.assign(href(page.path))}
              className={cn(
                "cursor-pointer border-l-2 border-transparent px-4 py-3",
                index === active && "border-primary bg-surface-muted"
              )}
            >
              <span className="block text-sm font-medium">{page.title}</span>
              <span className="block text-sm text-muted-foreground">{page.description}</span>
            </li>
          ))}
        </ul>
        {results.length === 0 && (
          <p role="status" className="p-6 text-sm text-muted-foreground">
            Nothing matches “{query}”. Try another word, such as “form” or “color”.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
};
