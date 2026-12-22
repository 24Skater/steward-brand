import {
  Boxes,
  CalendarDays,
  ChartColumn,
  HandCoins,
  House,
  MessageSquare,
  Music,
  Phone,
  Plus,
  Settings,
  UserPlus,
  Users,
  UsersRound,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Grid,
  LineChart,
  List,
  ListItem,
  Progress,
  Sparkline,
  StatCard,
} from "@steward-apps/ui";
import {
  AppShell,
  initials,
  money,
  ScreenHeader,
  shellNotes,
  type NavSection,
} from "../site/AppShell";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  ...shellNotes,
  {
    id: "add",
    title: "One gold button",
    text: "This screen has one main action, so it has one gold button. This one opens a menu, so adding a member, an event or a gift doesn't take three buttons.",
    uses: ["button", "dropdown-menu"],
  },
  {
    id: "stats",
    title: "Numbers at a glance",
    text: "Each card has one number and how it changed. The arrow and the words carry the meaning, so nobody has to rely on color.",
    uses: ["stat-card", "grid"],
  },
  {
    id: "attendance",
    title: "Attendance over time",
    text: "Point at a week, or press Tab to move through them, to read the numbers. Both services use the kit's chart colors, which were checked for color blindness.",
    uses: ["line-chart", "card"],
  },
  {
    id: "calls",
    title: "People to call",
    text: "Names come before numbers in a church. Each row pairs a person with the reason to call, and the button names who it calls for screen readers.",
    uses: ["list", "avatar", "badge"],
  },
  {
    id: "funds",
    title: "Giving by fund",
    text: "The bar shows how close each fund is. The amounts sit next to it, because a bar alone can't say how much is left.",
    uses: ["progress"],
  },
];

const nav: NavSection[] = [
  { links: [["Dashboard", House]] },
  {
    title: "People & groups",
    links: [
      ["Members", Users],
      ["Groups", UsersRound],
      ["Kids check-in", Boxes],
    ],
  },
  {
    title: "Events & worship",
    links: [
      ["Events", CalendarDays],
      ["Songs", Music],
    ],
  },
  {
    title: "Church office",
    links: [
      ["Donations", HandCoins],
      ["Messages", MessageSquare],
      ["Reports", ChartColumn],
      ["Settings", Settings],
    ],
  },
];

const attendance = [
  { label: "3/2", early: 168, late: 240 },
  { label: "3/9", early: 159, late: 251 },
  { label: "3/16", early: 174, late: 246 },
  { label: "3/23", early: 181, late: 262 },
  { label: "3/30", early: 177, late: 270 },
  { label: "4/6", early: 192, late: 284 },
];

const calls = [
  { name: "Ana Alvarez", reason: "Home from the hospital Friday", tag: "Care" },
  { name: "Ben Okafor", reason: "First visit yesterday, with two kids", tag: "Guest" },
  { name: "Priya Nair", reason: "Asked about small groups", tag: "Groups" },
];

const funds = [
  { name: "General", given: 38450, goal: 42000 },
  { name: "Building", given: 11200, goal: 15000 },
  { name: "Missions", given: 8100, goal: 9000 },
];

const AddMenu = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button>
        <Plus /> Add
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem>
        <UserPlus /> Member
      </DropdownMenuItem>
      <DropdownMenuItem>
        <CalendarDays /> Event
      </DropdownMenuItem>
      <DropdownMenuItem>
        <HandCoins /> Gift
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

const Attendance = () => (
  <Card className="h-full">
    <CardHeader>
      <CardTitle>Attendance</CardTitle>
    </CardHeader>
    <CardContent>
      <LineChart
        aria-label="Attendance by service, March 2 to April 6"
        series={[
          { key: "early", label: "9 am" },
          { key: "late", label: "11 am" },
        ]}
        data={attendance}
      />
    </CardContent>
  </Card>
);

const Calls = () => (
  <Card className="h-full">
    <CardHeader className="pb-2">
      <CardTitle>People to call</CardTitle>
    </CardHeader>
    <CardContent className="px-2 pb-3">
      <List>
        {calls.map((person) => (
          <ListItem
            key={person.name}
            leading={
              <Avatar size="sm">
                <AvatarFallback>{initials(person.name)}</AvatarFallback>
              </Avatar>
            }
            title={
              <span className="flex items-center gap-2">
                {person.name} <Badge variant="outline">{person.tag}</Badge>
              </span>
            }
            description={person.reason}
            trailing={
              <Button variant="ghost" size="icon" aria-label={`Call ${person.name}`}>
                <Phone />
              </Button>
            }
          />
        ))}
      </List>
    </CardContent>
  </Card>
);

const Funds = () => (
  <Card>
    <CardHeader>
      <CardTitle>Giving in March</CardTitle>
    </CardHeader>
    <CardContent className="grid gap-6 md:grid-cols-3">
      {funds.map((fund) => (
        <div key={fund.name}>
          <p className="mb-2 flex justify-between gap-2 text-sm">
            <span className="font-medium">{fund.name}</span>
            <span className="tabular-nums text-muted-foreground">
              {money(fund.given)} of {money(fund.goal)}
            </span>
          </p>
          <Progress value={fund.given} max={fund.goal} aria-label={`${fund.name} fund`} />
        </div>
      ))}
    </CardContent>
  </Card>
);

export default function Congregation() {
  return (
    <AppShell app="congregation" nav={nav} page="Dashboard" user="SC">
      <ScreenHeader title="Good morning, Sarah" description="Monday, April 7">
        <Feature id="add">
          <AddMenu />
        </Feature>
      </ScreenHeader>
      <Feature id="stats">
        <Grid minItemWidth="13rem">
          <StatCard label="Sunday attendance" value="476" change={6} changeLabel="vs last Sunday">
            <Sparkline
              aria-label="Attendance, rising over six weeks"
              values={attendance.map((week) => week.early + week.late)}
            />
          </StatCard>
          <StatCard label="First-time guests" value="11" change={22} changeLabel="vs last Sunday" />
          <StatCard label="Kids checked in" value="94" change={-3} changeLabel="vs last Sunday" />
        </Grid>
      </Feature>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Feature id="attendance" className="min-w-0">
          <Attendance />
        </Feature>
        <Feature id="calls" className="min-w-0">
          <Calls />
        </Feature>
      </div>
      <Feature id="funds">
        <Funds />
      </Feature>
    </AppShell>
  );
}
