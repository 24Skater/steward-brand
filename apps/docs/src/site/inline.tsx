import type { ReactNode } from "react";

/** Renders the small part of Markdown that changelogs and prop comments use: bold and code. */
export function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.startsWith("`")) {
      return (
        <code key={i} className="rounded-sm bg-surface-muted px-1 font-mono text-[0.85em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
