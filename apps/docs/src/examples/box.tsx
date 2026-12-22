import { Box } from "@steward-apps/ui";

export function Surfaces() {
  return (
    <div className="w-full max-w-xs space-y-3 text-sm">
      <Box surface="surface" padding={4} radius="md" bordered>
        Surface
      </Box>
      <Box surface="muted" padding={4} radius="md" bordered>
        Muted
      </Box>
      <Box surface="brand" padding={4} radius="md">
        Brand
      </Box>
    </div>
  );
}

export function Padding() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
      {([2, 4, 6, 8] as const).map((padding) => (
        <Box key={padding} surface="surface" padding={padding} radius="sm" bordered>
          {padding}
        </Box>
      ))}
    </div>
  );
}
