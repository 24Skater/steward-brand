import { HandHeart } from "lucide-react";
import { SpotlightCard } from "@steward-apps/ui";

/** Move the pointer over it. */
export function Basic() {
  return (
    <SpotlightCard className="w-full max-w-xs p-6">
      <HandHeart aria-hidden="true" className="size-7" />
      <h3 className="mt-6 text-h3 font-semibold">Serve with us</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        One Sunday a month, with a team that will know your name.
      </p>
    </SpotlightCard>
  );
}
