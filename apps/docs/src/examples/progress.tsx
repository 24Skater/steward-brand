import { useEffect, useState } from "react";
import { Progress } from "@steward-apps/ui";

export function Basic() {
  return (
    <div className="w-full max-w-sm">
      <p className="mb-2 flex justify-between text-sm">
        <span className="font-medium">Building fund</span>
        <span className="text-muted-foreground">$62,000 of $100,000</span>
      </p>
      <Progress value={62} aria-label="Building fund" />
    </div>
  );
}

export function Sizes() {
  return (
    <div className="w-full max-w-sm space-y-6">
      <Progress size="sm" value={30} />
      <Progress size="md" value={55} />
      <Progress size="lg" value={80} />
    </div>
  );
}

export function LiveImport() {
  const [value, setValue] = useState(20);
  useEffect(() => {
    const timer = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 5)), 600);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="w-full max-w-sm">
      <p className="mb-2 text-sm">{value < 100 ? "Importing members…" : "Import finished."}</p>
      <Progress value={value} showValue />
    </div>
  );
}
