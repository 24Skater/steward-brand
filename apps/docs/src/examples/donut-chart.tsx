import { DonutChart } from "@steward-apps/ui";

export function Basic() {
  return (
    <DonutChart
      aria-label="Giving by fund, March"
      formatValue={(value) => `$${value.toLocaleString("en-US")}`}
      centerLabel="March"
      data={[
        { label: "General", value: 38450 },
        { label: "Building", value: 11200 },
        { label: "Missions", value: 9620 },
        { label: "Benevolence", value: 2730 },
      ]}
    />
  );
}

export function TwoParts() {
  return (
    <DonutChart
      aria-label="Guests who came back"
      centerLabel="Guests"
      data={[
        { label: "Came back", value: 34 },
        { label: "One visit", value: 19 },
      ]}
    />
  );
}
