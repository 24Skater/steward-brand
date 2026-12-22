import { BarChart } from "@steward-apps/ui";

/** Hover, or Tab into the chart. */
export function SideBySide() {
  return (
    <BarChart
      aria-label="Attendance by service, January to June"
      series={[
        { key: "early", label: "9 am" },
        { key: "late", label: "11 am" },
      ]}
      data={[
        { label: "Jan", early: 142, late: 218 },
        { label: "Feb", early: 151, late: 224 },
        { label: "Mar", early: 168, late: 240 },
        { label: "Apr", early: 212, late: 305 },
        { label: "May", early: 175, late: 251 },
        { label: "Jun", early: 149, late: 203 },
      ]}
    />
  );
}

/** Use this when the total matters as much as the parts. */
export function Stacked() {
  return (
    <BarChart
      stacked
      aria-label="Volunteers by team, first quarter"
      series={[
        { key: "kids", label: "Kids" },
        { key: "worship", label: "Worship" },
        { key: "welcome", label: "Welcome" },
      ]}
      data={[
        { label: "Jan", kids: 24, worship: 12, welcome: 18 },
        { label: "Feb", kids: 26, worship: 14, welcome: 17 },
        { label: "Mar", kids: 31, worship: 14, welcome: 22 },
      ]}
    />
  );
}

/** Values below zero hang from the baseline. */
export function BelowZero() {
  return (
    <BarChart
      aria-label="Budget difference by month"
      formatValue={(value) => `${value < 0 ? "−" : ""}$${Math.abs(value).toLocaleString("en-US")}`}
      series={[{ key: "difference", label: "Difference" }]}
      data={[
        { label: "Jan", difference: 1200 },
        { label: "Feb", difference: -800 },
        { label: "Mar", difference: 450 },
        { label: "Apr", difference: 2100 },
        { label: "May", difference: -350 },
      ]}
    />
  );
}
