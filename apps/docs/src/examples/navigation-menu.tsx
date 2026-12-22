import { Baby, HandHeart, Music } from "lucide-react";
import { NavigationMenu } from "@steward-apps/ui";

/** Open Ministries. Each link can have an icon and a line of description. */
export function WithMenu() {
  return (
    <NavigationMenu
      aria-label="Church website"
      items={[
        { label: "Home", href: "#WithMenu", active: true },
        {
          label: "Ministries",
          items: [
            {
              label: "Kids",
              href: "#kids",
              description: "Birth to fifth grade, every service",
              icon: <Baby />,
            },
            {
              label: "Worship",
              href: "#worship",
              description: "Band, choir and production",
              icon: <Music />,
            },
            {
              label: "Care",
              href: "#care",
              description: "Meals, visits and prayer",
              icon: <HandHeart />,
            },
          ],
        },
        { label: "Events", href: "#WithMenu" },
        { label: "Give", href: "#WithMenu" },
      ]}
    />
  );
}

export function Vertical() {
  return (
    <NavigationMenu
      aria-label="Settings"
      orientation="vertical"
      className="w-56"
      items={[
        { label: "Church profile", href: "#Vertical" },
        { label: "Campuses", href: "#Vertical", active: true },
        { label: "Team", href: "#Vertical" },
        {
          label: "Giving",
          items: [
            { label: "Funds", href: "#funds" },
            { label: "Receipts", href: "#receipts" },
          ],
        },
      ]}
    />
  );
}
