import { Church } from "lucide-react";
import { Marquee } from "@steward-apps/ui";

/** Hover to pause. */
export function Basic() {
  return (
    <Marquee className="w-full">
      {["Kids", "Youth", "Young adults", "Worship", "Care", "Missions", "Seniors", "Prayer"].map(
        (name) => (
          <span key={name} className="flex items-center gap-3 font-display text-h2">
            <Church aria-hidden="true" className="size-5 text-muted" />
            {name}
          </span>
        )
      )}
    </Marquee>
  );
}
