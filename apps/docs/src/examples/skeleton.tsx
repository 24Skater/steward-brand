import { useState } from "react";
import { Avatar, AvatarFallback, Button, Skeleton } from "@steward-apps/ui";

export function PersonRow() {
  return (
    <div className="flex w-full max-w-xs items-center gap-4" aria-busy="true">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function CardShape() {
  return (
    <div className="w-full max-w-xs space-y-4 rounded-lg border border-border bg-surface p-5">
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-9 w-24" />
    </div>
  );
}

export function TableRows() {
  return (
    <div className="w-full max-w-md divide-y divide-border">
      {[1, 2, 3, 4].map((row) => (
        <div key={row} className="grid grid-cols-[2fr_1fr_1fr] gap-4 py-3">
          <Skeleton className="h-4" />
          <Skeleton className="h-4" />
          <Skeleton className="h-4" />
        </div>
      ))}
    </div>
  );
}

/** Same size before and after, so nothing moves. */
export function SwapsWithContent() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex w-64 items-center gap-4" aria-busy={!loaded}>
        {loaded ? (
          <>
            <Avatar size="lg">
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">Sarah Chen</p>
              <p className="text-sm text-muted-foreground">Kids ministry</p>
            </div>
          </>
        ) : (
          <>
            <Skeleton className="size-14 rounded-full" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-20" />
            </div>
          </>
        )}
      </div>
      <Button variant="outline" size="sm" onClick={() => setLoaded(!loaded)}>
        {loaded ? "Reset" : "Finish loading"}
      </Button>
    </div>
  );
}
