import { Pattern } from "@steward-apps/ui";

export function AllSix() {
  const names = ["mark", "arches", "quatrefoil", "weave", "grid", "dots"] as const;
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
      {names.map((name) => (
        <figure key={name} className="text-center text-sm">
          <div className="relative mb-2 h-32 overflow-hidden rounded-md border border-border bg-surface">
            <Pattern name={name} className="text-primary" />
          </div>
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Low strength, faded out before it reaches the words. */
export function BehindText() {
  return (
    <div className="relative w-full overflow-hidden rounded-lg bg-[#0d1b2e] p-8 text-[#f5eed8]">
      <Pattern name="arches" fade="left" className="text-primary opacity-50" />
      <p className="relative font-display text-h1 font-bold">Easter at Grace</p>
      <p className="relative mt-1 text-sm">Sunday, April 20 at 7, 9 and 11 am</p>
    </div>
  );
}

export function Scales() {
  return (
    <div className="grid w-full grid-cols-3 gap-3">
      {[0.5, 1, 2].map((scale) => (
        <div
          key={scale}
          className="relative h-28 overflow-hidden rounded-md border border-border bg-surface"
        >
          <Pattern name="quatrefoil" scale={scale} className="text-primary" />
        </div>
      ))}
    </div>
  );
}
