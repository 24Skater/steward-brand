---
"@steward-apps/ui": patch
---

Fix problems found while documenting every component:

- Combobox works with the arrow keys, Enter and Escape, and returns focus to its button.
- Progress puts `aria-label` on the progress bar itself, and has a name when none is given.
- The Progress track and Skeleton are visible on the page background. They were the same color as it.
- Checkbox is square again and its edge is easier to see. The small radius had made it a circle, like a radio button.
- Alert text and Sidebar section titles have enough contrast to read.
- Pagination buttons show a hover color.
- `cn` no longer drops a type-scale class such as `text-h1` next to a text color.
- The Tailwind preset includes the `popover` and `input` colors that components already used, plus `chart-1` to `chart-5` and `font-display`.
