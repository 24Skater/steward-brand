import { useState } from "react";
import { List, ListItem, SearchBar } from "@steward-apps/ui";

export function Basic() {
  const [query, setQuery] = useState("");
  return (
    <SearchBar
      className="max-w-sm"
      placeholder="Search members…"
      value={query}
      onValueChange={setQuery}
    />
  );
}

/** Show results while people type. */
export function LiveResults() {
  const people = ["Ana Alvarez", "Ben Okafor", "Marcus Lee", "Priya Nair", "Sarah Chen"];
  const [query, setQuery] = useState("a");
  const matches = people.filter((name) => name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="w-full max-w-sm space-y-3">
      <SearchBar placeholder="Search people…" value={query} onValueChange={setQuery} />
      <List bordered divided>
        {matches.map((name) => (
          <ListItem key={name} title={name} />
        ))}
        {matches.length === 0 && <ListItem title="Nobody by that name yet" />}
      </List>
    </div>
  );
}

/** Pass the shortcut you listen for. The bar only shows it. */
export function ShortcutHint() {
  const [query, setQuery] = useState("");
  return (
    <SearchBar
      className="max-w-sm"
      placeholder="Search everything…"
      shortcut="Ctrl K"
      value={query}
      onValueChange={setQuery}
    />
  );
}

export function SizesAndLoading() {
  const [query, setQuery] = useState("chen");
  return (
    <div className="w-full max-w-sm space-y-3">
      <SearchBar size="sm" value={query} onValueChange={setQuery} />
      <SearchBar size="md" loading value={query} onValueChange={setQuery} />
      <SearchBar size="lg" value={query} onValueChange={setQuery} />
    </div>
  );
}
