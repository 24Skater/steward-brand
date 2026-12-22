import { Container } from "@steward-apps/ui";

export function Basic() {
  return (
    <div className="w-full border-x border-dashed border-border py-4">
      <Container size="sm">
        <p className="text-sm leading-6">
          A container keeps its content centered and stops it getting wider than is easy to read.
          Below that width it fills the screen, with a small gutter on each side.
        </p>
      </Container>
    </div>
  );
}

/** Shown at one tenth of the real width. */
export function Sizes() {
  const sizes = [
    { name: "sm", width: 672 },
    { name: "md", width: 896 },
    { name: "lg", width: 1152 },
    { name: "xl", width: 1280 },
  ];
  return (
    <div className="flex w-full flex-col items-center gap-2 text-xs">
      {sizes.map((size) => (
        <div
          key={size.name}
          style={{ width: size.width / 10 + 80 }}
          className="rounded-sm bg-surface-muted py-2 text-center ring-1 ring-border"
        >
          {size.name}, {size.width}px
        </div>
      ))}
    </div>
  );
}
