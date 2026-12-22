import { LineChart } from "@steward-apps/ui";

export function Area() {
  return (
    <LineChart
      area
      aria-label="Weekly giving, March and April"
      formatValue={(value) => `$${value.toLocaleString("en-US")}`}
      series={[{ key: "giving", label: "Giving" }]}
      data={[
        { label: "Mar 2", giving: 8200 },
        { label: "Mar 9", giving: 7900 },
        { label: "Mar 16", giving: 9100 },
        { label: "Mar 23", giving: 8700 },
        { label: "Mar 30", giving: 9800 },
        { label: "Apr 6", giving: 10400 },
        { label: "Apr 13", giving: 9900 },
        { label: "Apr 20", giving: 14200 },
      ]}
    />
  );
}

/** Up to five lines. Beyond three, think about separate charts. */
export function SeveralLines() {
  return (
    <LineChart
      aria-label="Attendance by campus, January to June"
      series={[
        { key: "downtown", label: "Downtown" },
        { key: "north", label: "North" },
        { key: "online", label: "Online" },
      ]}
      data={[
        { label: "Jan", downtown: 360, north: 142, online: 95 },
        { label: "Feb", downtown: 375, north: 158, online: 110 },
        { label: "Mar", downtown: 408, north: 171, online: 104 },
        { label: "Apr", downtown: 517, north: 230, online: 160 },
        { label: "May", downtown: 426, north: 196, online: 121 },
        { label: "Jun", downtown: 352, north: 188, online: 134 },
      ]}
    />
  );
}
