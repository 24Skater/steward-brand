import { CalendarDays, House, Users } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarLink,
} from "@steward-apps/ui";
import snippets from "../generated/snippets.json";
import { Code } from "../site/Code";
import { Mark } from "../site/Mark";
import { PageHeader, Section, Shell } from "../site/Shell";
import { productThemes } from "../site/themes";

interface PreviewProps {
  themeKey: string;
  name: string;
  mode: "light" | "dark";
}

const Preview = ({ themeKey, name, mode }: PreviewProps) => (
  <div
    data-panel
    data-theme={mode}
    className="overflow-hidden rounded-lg border border-border"
    aria-label={`${name} theme, ${mode} mode`}
    role="group"
  >
    <div data-product={themeKey} className="flex h-80 bg-background text-foreground">
      <Sidebar className="hidden w-44 sm:flex">
        <SidebarHeader className="gap-2 text-sm font-semibold">
          <Mark className="h-5 text-primary" />
          {name}
        </SidebarHeader>
        <SidebarContent>
          <SidebarLink active icon={<House />}>
            Home
          </SidebarLink>
          <SidebarLink icon={<Users />}>People</SidebarLink>
          <SidebarLink icon={<CalendarDays />}>Events</SidebarLink>
        </SidebarContent>
      </Sidebar>
      <div className="min-w-0 flex-1 space-y-4 p-5">
        <Input aria-label="Search" placeholder="Search…" />
        <Card>
          <CardHeader className="p-4">
            <CardTitle>This Sunday</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-4 pt-0 text-sm">
            <div className="flex justify-between">
              9 am service <Badge variant="secondary">212</Badge>
            </div>
            <div className="flex justify-between">
              11 am service <Badge variant="outline">Open</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Start check-in</Button>
              <span className="rounded-md bg-accent px-3 py-1.5 font-medium text-accent-foreground">
                Accent
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

export default function Themes() {
  return (
    <Shell current="foundations/themes/">
      <PageHeader title="Product themes">
        Every app keeps the same gold, navy and components. In light mode the theme changes the
        paper they sit on. In dark mode they share the same navy.
      </PageHeader>
      <div className="mb-14 space-y-12">
        {productThemes.map((theme) => (
          <section key={theme.key}>
            <h2 className="text-h3 font-semibold">{theme.name}</h2>
            <p className="mb-3 text-sm text-muted-foreground">
              {theme.use} · <code className="font-mono text-xs">data-product="{theme.key}"</code>
            </p>
            <div className="grid gap-4 xl:grid-cols-2">
              <Preview themeKey={theme.key} name={theme.name} mode="light" />
              <Preview themeKey={theme.key} name={theme.name} mode="dark" />
            </div>
          </section>
        ))}
      </div>
      <Section title="Use a theme">
        <div className="max-w-3xl">
          <Code {...snippets.theme} />
        </div>
      </Section>
    </Shell>
  );
}
