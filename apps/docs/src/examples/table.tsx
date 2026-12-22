import { useState } from "react";
import { ArrowDown, ArrowUp, Ellipsis } from "lucide-react";
import {
  Badge,
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@steward-apps/ui";

/** Line up numbers on the right, with tabular-nums. */
export function Basic() {
  const funds = [
    { name: "General fund", budget: 42000, given: 38450 },
    { name: "Missions", budget: 9000, given: 9620 },
    { name: "Building", budget: 15000, given: 11200 },
  ];
  const money = (value: number) => `$${value.toLocaleString("en-US")}`;
  return (
    <Table>
      <TableCaption>Giving by fund, March</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Fund</TableHead>
          <TableHead className="text-right">Budget</TableHead>
          <TableHead className="text-right">Given</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {funds.map((fund) => (
          <TableRow key={fund.name}>
            <TableCell className="font-medium">{fund.name}</TableCell>
            <TableCell className="text-right tabular-nums">{money(fund.budget)}</TableCell>
            <TableCell className="text-right tabular-nums">{money(fund.given)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-right tabular-nums">{money(66000)}</TableCell>
          <TableCell className="text-right tabular-nums">{money(59270)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

/** Sort with the header, pick rows and open a menu on each one. */
export function MemberTable() {
  const [ascending, setAscending] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);
  const members = [
    { name: "Ana Alvarez", group: "Kids team", status: "Active" },
    { name: "Ben Okafor", group: "Worship", status: "Active" },
    { name: "Priya Nair", group: "Hospitality", status: "Away" },
    { name: "Sarah Chen", group: "Kids team", status: "Active" },
  ].sort((a, b) => a.name.localeCompare(b.name) * (ascending ? 1 : -1));
  const toggle = (name: string) =>
    setPicked(picked.includes(name) ? picked.filter((p) => p !== name) : [...picked, name]);

  return (
    <div className="w-full">
      <p className="mb-2 text-sm text-muted-foreground" aria-live="polite">
        {picked.length} of {members.length} picked
      </p>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox
                aria-label="Pick everyone"
                checked={picked.length === members.length}
                onCheckedChange={(on) => setPicked(on ? members.map((m) => m.name) : [])}
              />
            </TableHead>
            <TableHead aria-sort={ascending ? "ascending" : "descending"}>
              <Button
                variant="ghost"
                size="sm"
                className="-ml-3"
                onClick={() => setAscending(!ascending)}
              >
                Name {ascending ? <ArrowUp /> : <ArrowDown />}
              </Button>
            </TableHead>
            <TableHead>Group</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow
              key={member.name}
              data-state={picked.includes(member.name) ? "selected" : undefined}
            >
              <TableCell>
                <Checkbox
                  aria-label={`Pick ${member.name}`}
                  checked={picked.includes(member.name)}
                  onCheckedChange={() => toggle(member.name)}
                />
              </TableCell>
              <TableCell className="font-medium">{member.name}</TableCell>
              <TableCell>{member.group}</TableCell>
              <TableCell>
                <Badge variant={member.status === "Active" ? "success" : "outline"}>
                  {member.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label={`Actions for ${member.name}`}>
                      <Ellipsis />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Open profile</DropdownMenuItem>
                    <DropdownMenuItem>Send message</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
