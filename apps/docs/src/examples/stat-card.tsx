import { Users } from "lucide-react";
import { Grid, Sparkline, StatCard } from "@steward-apps/ui";

export function WithTrend() {
  return (
    <StatCard
      className="w-full max-w-xs"
      label="Weekly giving"
      value="$14,200"
      change={43}
      changeLabel="vs last week"
    >
      <Sparkline aria-label="Rising over eight weeks" values={[82, 79, 91, 87, 98, 104, 99, 142]} />
    </StatCard>
  );
}

export function DashboardRow() {
  return (
    <Grid minItemWidth="12rem" className="w-full">
      <StatCard label="Attendance" value="430" change={6} changeLabel="vs last Sunday" />
      <StatCard label="First-time guests" value="11" change={-15} changeLabel="vs last Sunday" />
      <StatCard label="Volunteers" value="67" change={0} changeLabel="vs last Sunday" />
    </Grid>
  );
}

export function WithIcon() {
  return (
    <StatCard className="w-full max-w-xs" label="Members" value="482">
      <Users aria-hidden="true" className="size-8 text-muted-foreground" />
    </StatCard>
  );
}
