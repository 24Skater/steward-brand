import { useState } from "react";
import { ArrowRight, Download, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@steward-apps/ui";

/** From loudest to quietest. Most screens need one primary and a few outline buttons. */
export function Variants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Save</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="link">Learn more</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}

/** Small in tables, medium by default, large on public pages and phones. */
export function Sizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}

/** Icons size themselves. Put them first, or last when they point somewhere. */
export function WithIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <Plus /> Add member
      </Button>
      <Button variant="outline">
        <Download /> Export
      </Button>
      <Button variant="ghost">
        Next step <ArrowRight />
      </Button>
    </div>
  );
}

/** Square buttons for toolbars and table rows. */
export function IconOnly() {
  return (
    <div className="flex gap-2">
      <Button size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button size="icon" variant="outline" aria-label="Edit">
        <Pencil />
      </Button>
      <Button size="icon" variant="ghost" aria-label="Delete">
        <Trash2 />
      </Button>
    </div>
  );
}

/** Press it. The button can't be pressed again until the work is done. */
export function Loading() {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 2000);
  };
  return (
    <Button loading={saving} onClick={save}>
      {saving ? "Recording gift" : "Record gift"}
    </Button>
  );
}

/** When you can, also say near the button what is missing. */
export function Disabled() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button disabled>Save</Button>
      <Button disabled variant="outline">
        Cancel
      </Button>
    </div>
  );
}

/** Renders a real link that looks like a button. */
export function AsALink() {
  return (
    <Button asChild variant="outline">
      <a href="#AsALink">View giving history</a>
    </Button>
  );
}
