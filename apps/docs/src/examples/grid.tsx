import { Box, Grid } from "@steward-apps/ui";

/** Narrow the window. Columns drop when they no longer fit. */
export function AsManyAsFit() {
  return (
    <Grid minItemWidth="7rem" gap={3} className="w-full">
      {["Kids", "Youth", "Adults", "Seniors", "Missions", "Care"].map((name) => (
        <Box key={name} surface="surface" padding={4} radius="md" bordered className="text-sm">
          {name}
        </Box>
      ))}
    </Grid>
  );
}

export function FixedColumns() {
  return (
    <Grid columns={4} gap={2} className="w-full max-w-sm">
      {Array.from({ length: 8 }, (_, i) => (
        <Box
          key={i}
          surface="muted"
          padding={4}
          radius="sm"
          bordered
          className="text-center text-sm"
        >
          {i + 1}
        </Box>
      ))}
    </Grid>
  );
}

/** Items can take more than one column. */
export function Spanning() {
  return (
    <Grid columns={3} gap={3} className="w-full max-w-sm text-sm">
      <Box surface="brand" padding={4} radius="md" className="col-span-2">
        This Sunday
      </Box>
      <Box surface="surface" padding={4} radius="md" bordered>
        Prayer
      </Box>
      <Box surface="surface" padding={4} radius="md" bordered>
        Giving
      </Box>
      <Box surface="surface" padding={4} radius="md" bordered className="col-span-2">
        Volunteers
      </Box>
    </Grid>
  );
}
