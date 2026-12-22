import type { FC } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import * as icons from ".";

const all = Object.entries(icons) as [string, FC<icons.IconProps>][];
const draw = (Icon: FC<icons.IconProps>, props: icons.IconProps = {}) =>
  render(<Icon {...props} />).container.querySelector("svg")!;

describe("the icon set", () => {
  it("exports every ministry icon by name", () => {
    expect(all.map(([name]) => name).sort()).toEqual([
      "AttendanceIcon",
      "BulletinIcon",
      "CampusIcon",
      "EventsIcon",
      "GivingIcon",
      "KidsCheckinIcon",
      "MinistryIcon",
      "PrayerIcon",
      "VolunteerIcon",
      "WorshipIcon",
    ]);
  });

  it("draws a different picture for each icon", () => {
    const drawings = all.map(([, Icon]) => draw(Icon).innerHTML);
    expect(new Set(drawings).size).toBe(all.length);
  });
});

describe.each(all)("%s", (name, Icon) => {
  it("shows its own name in React tools", () => {
    expect(Icon.displayName).toBe(name);
  });

  it("is 24px and takes the text color by default", () => {
    const svg = draw(Icon);
    expect(svg.getAttribute("width")).toBe("24");
    expect(svg.getAttribute("height")).toBe("24");
    expect(svg.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(svg.getAttribute("stroke")).toBe("currentColor");
    expect(svg.childElementCount).toBeGreaterThan(0);
  });

  it("scales without changing its drawing area", () => {
    const svg = draw(Icon, { size: 40, className: "text-primary" });
    expect(svg.getAttribute("width")).toBe("40");
    expect(svg.getAttribute("height")).toBe("40");
    expect(svg.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(svg.getAttribute("class")).toBe("text-primary");
  });

  it("is hidden from screen readers until it has a label", () => {
    const plain = draw(Icon);
    expect(plain.getAttribute("aria-hidden")).toBe("true");
    expect(plain.hasAttribute("role")).toBe(false);

    const labelled = draw(Icon, { "aria-label": "Giving" });
    expect(labelled.getAttribute("role")).toBe("img");
    expect(labelled.getAttribute("aria-label")).toBe("Giving");
    expect(labelled.hasAttribute("aria-hidden")).toBe(false);
  });

  it("lets the caller decide whether it is hidden", () => {
    expect(draw(Icon, { "aria-hidden": false }).getAttribute("aria-hidden")).toBe("false");
  });
});
