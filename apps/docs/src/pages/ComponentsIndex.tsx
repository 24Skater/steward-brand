import { useState } from "react";
import { SearchBar } from "@steward-apps/ui";
import { componentPath, componentsPage, groups } from "../registry";
import { href } from "../site/href";
import { searchPages } from "../site/Search";
import { PageHeader, Shell } from "../site/Shell";

export default function ComponentsIndex() {
  const [query, setQuery] = useState("");
  const matches = new Set(searchPages(query).map((page) => page.path));
  const visible = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => matches.has(componentPath(item.slug))),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <Shell current={componentsPage.path}>
      <PageHeader title="Components">{componentsPage.description}</PageHeader>
      <SearchBar
        className="mb-10 max-w-md"
        size="lg"
        placeholder="Filter components…"
        value={query}
        onValueChange={setQuery}
      />
      {visible.length === 0 && (
        <p role="status" className="text-muted-foreground">
          No component matches “{query}”.
        </p>
      )}
      {visible.map((group) => (
        <section key={group.title} className="mb-12 grid gap-4 md:grid-cols-[10rem_1fr]">
          <h2 className="text-h3 font-semibold md:pt-3">{group.title}</h2>
          <ul className="divide-y divide-border border-y border-border">
            {group.items.map((item) => (
              <li key={item.slug}>
                <a
                  href={href(componentPath(item.slug))}
                  className="group grid gap-x-6 px-2 py-3 transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:grid-cols-[11rem_1fr]"
                >
                  <span className="font-medium">{item.title}</span>
                  <span className="text-muted-foreground">{item.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Shell>
  );
}
