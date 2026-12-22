import { Calculator, MonitorPlay, ShoppingCart, Users } from "lucide-react";
import { AppSwitcher } from "@steward-apps/ui";

/** Apps a church can't open stay in the list, with the reason. */
export function Basic() {
  return (
    <div className="flex h-96 w-full max-w-sm items-start">
      <AppSwitcher
        currentAppKey="people"
        manageHref="#Basic"
        apps={[
          {
            key: "people",
            name: "Congregation",
            href: "#Basic",
            description: "People and groups",
            icon: <Users />,
          },
          {
            key: "accounting",
            name: "Accounting",
            href: "#Basic",
            description: "Funds and reports",
            icon: <Calculator />,
            access: "read-only",
          },
          {
            key: "register",
            name: "StewardPOS",
            href: "#Basic",
            icon: <ShoppingCart />,
            access: "ended",
          },
          {
            key: "display",
            name: "Display",
            href: "#Basic",
            icon: <MonitorPlay />,
            access: "not-subscribed",
          },
        ]}
      />
    </div>
  );
}
