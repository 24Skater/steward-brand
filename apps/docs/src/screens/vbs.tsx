import { useState } from "react";
import {
  CalendarDays,
  ChartColumn,
  ClipboardCheck,
  GraduationCap,
  House,
  Settings,
  Users,
} from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Chip,
  DonutChart,
  Progress,
  SearchBar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@steward-apps/ui";
import { AppShell, ScreenHeader, shellNotes, type NavSection } from "../site/AppShell";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  ...shellNotes,
  {
    id: "progress",
    title: "Who's still missing",
    text: "Counts up as children arrive. The number and the bar say the same thing, for people who read and people who glance.",
    uses: ["progress", "card"],
  },
  {
    id: "find",
    title: "Find a child quickly",
    text: "Parents are waiting, so the list gets shorter with every letter. The chips narrow it to one age group.",
    uses: ["search-bar", "chip"],
  },
  {
    id: "roster",
    title: "One tap to check in",
    text: "Tick the box and the child is here. Each box has the child's name as its label, so a screen reader says who is being checked in.",
    uses: ["table", "checkbox"],
  },
  {
    id: "allergy",
    title: "Allergies are never hidden",
    text: "The allergy is written next to the name, in amber, on every list the child appears in.",
    uses: ["badge"],
  },
  {
    id: "ages",
    title: "Children by age group",
    text: "The chart keeps up with check-in. The labels carry the numbers, so it still works in a black-and-white printout.",
    uses: ["donut-chart"],
  },
];

const nav: NavSection[] = [
  {
    links: [
      ["Dashboard", House],
      ["Check-in", ClipboardCheck],
      ["Students", Users],
      ["Teachers", GraduationCap],
      ["Schedule", CalendarDays],
    ],
  },
  {
    title: "Church",
    links: [
      ["Reports", ChartColumn],
      ["Settings", Settings],
    ],
  },
];

const groups = ["Preschool", "Elementary", "Preteen"];
const students = [
  { name: "Lily Chen", group: "Elementary", teacher: "Mr. Lee" },
  { name: "Sam Chen", group: "Preschool", teacher: "Mrs. Alvarez", allergy: "Peanuts" },
  { name: "Noah Alvarez", group: "Elementary", teacher: "Mr. Lee" },
  { name: "Ada Okafor", group: "Preteen", teacher: "Miss Nair" },
  { name: "Theo Okafor", group: "Preschool", teacher: "Mrs. Alvarez" },
  { name: "Maya Brooks", group: "Preteen", teacher: "Miss Nair" },
  { name: "Eli Brooks", group: "Elementary", teacher: "Mr. Lee" },
];

export default function Vbs() {
  const [here, setHere] = useState(["Lily Chen", "Sam Chen", "Ada Okafor"]);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const shown = students.filter(
    (student) =>
      (!group || student.group === group) &&
      student.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AppShell app="vbs" nav={nav} page="Check-in" user="PN">
      <ScreenHeader title="Check-in" description="Vacation Bible School, day 2 of 5" />
      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-6">
          <Feature id="find">
            <SearchBar placeholder="Search children…" value={query} onValueChange={setQuery} />
            <div className="mt-3 flex flex-wrap gap-2">
              {groups.map((name) => (
                <Chip
                  key={name}
                  selected={group === name}
                  onClick={() => setGroup(group === name ? null : name)}
                >
                  {name}
                </Chip>
              ))}
            </div>
          </Feature>
          <Feature id="roster">
            <div className="rounded-lg border border-border bg-surface">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Here</TableHead>
                    <TableHead>Child</TableHead>
                    <TableHead>Group</TableHead>
                    <TableHead className="hidden sm:table-cell">Teacher</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shown.map((student) => (
                    <TableRow key={student.name}>
                      <TableCell>
                        <Checkbox
                          aria-label={`${student.name} is here`}
                          checked={here.includes(student.name)}
                          onCheckedChange={(checked) =>
                            setHere(
                              checked
                                ? [...here, student.name]
                                : here.filter((name) => name !== student.name)
                            )
                          }
                        />
                      </TableCell>
                      <TableCell className="font-medium">
                        <span className="flex flex-wrap items-center gap-3">
                          {student.name}
                          {student.allergy && (
                            <Feature id="allergy">
                              <Badge variant="warning">{student.allergy}</Badge>
                            </Feature>
                          )}
                        </span>
                      </TableCell>
                      <TableCell>{student.group}</TableCell>
                      <TableCell className="hidden sm:table-cell">{student.teacher}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {shown.length === 0 && (
                <p className="p-10 text-center text-sm text-muted-foreground">
                  No child by that name. Check the spelling or clear the filters.
                </p>
              )}
            </div>
          </Feature>
        </div>
        <div className="space-y-6">
          <Feature id="progress">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Here today</CardTitle>
              </CardHeader>
              <CardContent>
                <p aria-live="polite" className="mb-3 text-h1 font-bold tabular-nums">
                  {here.length}{" "}
                  <span className="text-base font-normal text-muted-foreground">
                    of {students.length} children
                  </span>
                </p>
                <Progress value={here.length} max={students.length} aria-label="Checked in" />
              </CardContent>
            </Card>
          </Feature>
          <Feature id="ages">
            <Card>
              <CardHeader>
                <CardTitle>By age group</CardTitle>
              </CardHeader>
              <CardContent>
                <DonutChart
                  aria-label="Children here, by age group"
                  centerLabel="Here"
                  data={groups.map((label) => ({
                    label,
                    value: students.filter(
                      (student) => student.group === label && here.includes(student.name)
                    ).length,
                  }))}
                />
              </CardContent>
            </Card>
          </Feature>
        </div>
      </div>
    </AppShell>
  );
}
