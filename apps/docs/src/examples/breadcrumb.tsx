import { House } from "lucide-react";
import { Breadcrumb } from "@steward-apps/ui";

export function Basic() {
  return (
    <Breadcrumb
      items={[
        { label: "People", href: "#Basic" },
        { label: "Families", href: "#Basic" },
        { label: "The Alvarez family" },
      ]}
    />
  );
}

export function WithIcon() {
  return (
    <Breadcrumb
      items={[
        {
          label: (
            <>
              <House className="size-4" />
              <span className="sr-only">Home</span>
            </>
          ),
          href: "#WithIcon",
        },
        { label: "Giving", href: "#WithIcon" },
        { label: "Statements" },
      ]}
    />
  );
}

export function OtherSeparator() {
  return (
    <Breadcrumb
      separator={<span aria-hidden="true">/</span>}
      items={[{ label: "Events", href: "#OtherSeparator" }, { label: "Spring retreat" }]}
    />
  );
}
