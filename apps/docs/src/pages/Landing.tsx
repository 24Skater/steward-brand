import { useState } from "react";
import { ArrowRight, CalendarDays, Check } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  LineChart,
  List,
  ListItem,
  Progress,
  SearchBar,
  Sparkline,
  StatCard,
  Switch,
} from "@steward-apps/ui";
import snippets from "../generated/snippets.json";
import { componentPath, components, groups } from "../registry";
import { Code } from "../site/Code";
import { href, REPO_URL } from "../site/href";
import { Mark } from "../site/Mark";
import { Shell } from "../site/Shell";
import { productThemes } from "../site/themes";

const Hero = () => (
  <section
    data-theme="dark"
    className="site-night relative overflow-hidden bg-background text-foreground"
  >
    <Mark className="pointer-events-none absolute -right-24 -top-40 h-[62rem] text-primary opacity-[0.07]" />
    <div className="relative mx-auto grid max-w-[88rem] items-center gap-14 px-4 py-16 sm:px-6 lg:min-h-[42rem] lg:grid-cols-[1.15fr_1fr] lg:py-20">
      <div>
        <h1 className="hero-title font-bold">
          One look for every <span className="text-primary">church app</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          The colors, type, icons and {components.length} components behind Steward. Free for any
          church to build with.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={href("components/")}>
              Browse components <ArrowRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={href("get-started/")}>Get started</a>
          </Button>
        </div>
      </div>

      {/* Real components, arranged like a Sunday morning desk. */}
      <div className="relative hidden h-[30rem] lg:block">
        <Card className="absolute right-0 top-0 w-72 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle>Just checked in</CardTitle>
          </CardHeader>
          <CardContent className="px-2 pb-3">
            <List>
              {["Lily Chen", "Sam Chen", "Noah Alvarez"].map((name) => (
                <ListItem
                  key={name}
                  className="[&>div]:py-2"
                  leading={
                    <Avatar size="sm">
                      <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  }
                  title={name}
                  trailing={<Check aria-label="Checked in" className="size-4" />}
                />
              ))}
            </List>
          </CardContent>
        </Card>
        <StatCard
          className="absolute left-0 top-24 w-72 shadow-lg"
          label="Weekly giving"
          value="$14,200"
          change={43}
          changeLabel="vs last week"
        >
          <Sparkline
            aria-label="Giving, rising over eight weeks"
            values={[82, 79, 91, 87, 98, 104, 99, 142]}
          />
        </StatCard>
        <Card className="absolute bottom-0 left-20 w-80 shadow-lg">
          <CardContent className="space-y-4 pt-6 text-sm">
            <div className="flex items-center justify-between font-medium">
              Building fund <Badge>62%</Badge>
            </div>
            <Progress value={62} aria-label="Building fund" />
            <div className="flex items-center justify-between">
              Give every month
              <Switch defaultChecked aria-label="Give every month" />
            </div>
            <Button className="w-full">Give now</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

const Dashboard = () => (
  <div className="grid h-full gap-5 bg-background p-5 text-foreground sm:p-8 md:grid-cols-[1.6fr_1fr]">
    <Card>
      <CardHeader className="pb-4">
        <CardTitle>Attendance</CardTitle>
      </CardHeader>
      <CardContent>
        <LineChart
          area
          height={190}
          aria-label="Attendance, January to June"
          series={[{ key: "people", label: "People" }]}
          data={[
            { label: "Jan", people: 360 },
            { label: "Feb", people: 375 },
            { label: "Mar", people: 408 },
            { label: "Apr", people: 517 },
            { label: "May", people: 426 },
            { label: "Jun", people: 452 },
          ]}
        />
      </CardContent>
    </Card>
    <Card className="hidden md:block">
      <CardHeader className="pb-2">
        <CardTitle>This week</CardTitle>
      </CardHeader>
      <CardContent className="px-2">
        <List>
          <ListItem
            leading={<CalendarDays />}
            title="Newcomers' lunch"
            description="Sunday, 12:30 pm"
            trailing={<Badge variant="outline">24 going</Badge>}
          />
          <ListItem
            leading={<CalendarDays />}
            title="Worship practice"
            description="Thursday, 7 pm"
            trailing={<Badge>Tonight</Badge>}
          />
        </List>
        <div className="px-4 pt-3">
          <Button variant="outline" className="w-full">
            Open calendar
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
);

/** One dashboard, drawn twice. The slider moves the edge between light and dark. */
const LightAndDark = () => {
  const [edge, setEdge] = useState(55);
  return (
    <section className="mx-auto max-w-[88rem] px-4 py-20 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="section-title font-bold">Sunday morning to Sunday night</h2>
          <p className="mt-3 text-muted-foreground">
            Every component has a light and a dark side. Drag the edge to compare them.
          </p>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={edge}
          onChange={(event) => setEdge(event.target.valueAsNumber)}
          aria-label="Share shown in light mode"
          aria-valuetext={`${edge}% light`}
          className="w-full cursor-ew-resize accent-[var(--st-primary)] sm:w-80"
        />
      </div>
      <div className="relative overflow-hidden rounded-lg border border-border">
        <div data-panel data-theme="light">
          <Dashboard />
        </div>
        {/* A copy for the eye only, so nothing is read or focused twice. */}
        <div
          data-theme="dark"
          aria-hidden="true"
          {...({ inert: "" } as object)}
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${edge}%)` }}
        >
          <Dashboard />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary"
          style={{ left: `${edge}%` }}
        />
      </div>
    </section>
  );
};

const Directory = () => {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const matches = (item: (typeof components)[number]) =>
    `${item.title} ${item.keywords ?? ""}`.toLowerCase().includes(words);
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title max-w-lg font-bold">
            {components.length} components, each with its own page
          </h2>
          <SearchBar
            className="max-w-xs bg-background"
            placeholder="Find a component…"
            value={query}
            onValueChange={setQuery}
          />
        </div>
        {!components.some(matches) && (
          <p role="status" className="text-muted-foreground">
            Nothing matches “{query}”.
          </p>
        )}
        <div className="columns-2 gap-8 md:columns-3 lg:columns-4">
          {groups.map((group) => {
            const items = group.items.filter(matches);
            return (
              items.length > 0 && (
                <div key={group.title} className="mb-8 break-inside-avoid">
                  <h3 className="mb-2 border-b border-border pb-2 text-sm font-semibold">
                    {group.title}
                  </h3>
                  <ul>
                    {items.map((item) => (
                      <li key={item.slug}>
                        <a
                          href={href(componentPath(item.slug))}
                          className="block rounded-sm py-1 text-muted-foreground transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Family = () => (
  <section className="mx-auto grid max-w-[88rem] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
    <div>
      <h2 className="section-title font-bold">A family, not a set of twins</h2>
      <p className="mt-4 max-w-md text-muted-foreground">
        Each Steward app sits on its own paper. The gold, the navy and the components stay the same,
        so people who know one app already know the next.
      </p>
      <Button asChild variant="outline" className="mt-6">
        <a href={href("foundations/themes/")}>See the themes</a>
      </Button>
    </div>
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {productThemes.map((theme) => (
        <li key={theme.key} data-theme="light">
          <div
            data-product={theme.key}
            className="flex h-40 rounded-lg flex-col justify-between border border-border bg-background p-4 text-foreground"
          >
            <span className="flex h-12 w-full gap-1.5">
              <span className="w-4 rounded-sm bg-[var(--st-sidebar-bg,#0d1b2e)]" />
              <span className="flex-1 rounded-sm border border-border bg-surface p-2">
                <span className="block h-1.5 w-2/3 rounded-full bg-primary" />
                <span className="mt-1.5 block h-1.5 rounded-full bg-border" />
              </span>
            </span>
            <span className="text-sm font-medium">{theme.name}</span>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

const Start = () => (
  <section
    data-theme="dark"
    className="site-night relative overflow-hidden bg-background text-foreground"
  >
    <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
      <div>
        <h2 className="section-title font-bold">Build something for your church</h2>
        <p className="mt-4 max-w-md text-muted-foreground">
          The code is open source. Use it as it is, or put your church's color in place of ours.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <a href={href("your-church/")}>Try your color</a>
          </Button>
          <Button asChild variant="outline">
            <a href={REPO_URL}>View the source</a>
          </Button>
        </div>
      </div>
      <div className="min-w-0 rounded-lg border border-border">
        <Code {...snippets.usage} />
      </div>
    </div>
  </section>
);

export default function Landing() {
  return (
    <Shell current="" bare>
      <Hero />
      <LightAndDark />
      <Directory />
      <Family />
      <Start />
    </Shell>
  );
}
