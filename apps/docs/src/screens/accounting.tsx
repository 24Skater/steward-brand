import { useState } from "react";
import { ChartColumn, FileText, HandCoins, House, Landmark, Receipt, Settings } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  BarChart,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Grid,
  Pagination,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
} from "@steward-apps/ui";
import { AppShell, money, ScreenHeader, shellNotes, type NavSection } from "../site/AppShell";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  ...shellNotes,
  {
    id: "over",
    title: "The one thing to look at",
    text: "Bad news goes first, in plain words, with the amount. There's one alert, not five, so it still gets read.",
    uses: ["alert"],
  },
  {
    id: "totals",
    title: "The month in three numbers",
    text: "Money in, money out and what's left. The kit lines digits up, so amounts are easy to compare.",
    uses: ["stat-card", "grid"],
  },
  {
    id: "chart",
    title: "Income next to spending",
    text: "Bars side by side answer “did we spend more than we took in?” without any math. Point at a month for the exact amounts.",
    uses: ["bar-chart", "card"],
  },
  {
    id: "ledger",
    title: "The ledger",
    text: "Amounts line up on the right. Money out has a minus sign as well as a different label, so it's clear without color.",
    uses: ["table", "badge"],
  },
  {
    id: "pages",
    title: "Pages, not endless scrolling",
    text: "People looking for a gift from last week can remember it was on page two.",
    uses: ["pagination"],
  },
];

const nav: NavSection[] = [
  {
    links: [
      ["Overview", House],
      ["Transactions", Receipt],
      ["Donations", HandCoins],
      ["Accounts", Landmark],
    ],
  },
  {
    title: "Reports",
    links: [
      ["Budget", ChartColumn],
      ["Statements", FileText],
      ["Settings", Settings],
    ],
  },
];

const months = [
  { label: "Jan", income: 48250, spending: 41180 },
  { label: "Feb", income: 46900, spending: 43720 },
  { label: "Mar", income: 57750, spending: 44960 },
  { label: "Apr", income: 61300, spending: 52410 },
  { label: "May", income: 49800, spending: 51240 },
  { label: "Jun", income: 52640, spending: 44870 },
];

const transactions = [
  { date: "Jun 29", what: "Sunday offering", fund: "General", amount: 8450 },
  { date: "Jun 27", what: "City Power", fund: "Facilities", amount: -842.5 },
  { date: "Jun 25", what: "Online gifts", fund: "General", amount: 2150 },
  { date: "Jun 24", what: "Office supplies", fund: "Office", amount: -156.78 },
  { date: "Jun 22", what: "Building pledge", fund: "Building", amount: 5000 },
  { date: "Jun 20", what: "VBS snacks", fund: "Kids", amount: -312.4 },
  { date: "Jun 18", what: "Mission partner", fund: "Missions", amount: -1200 },
  { date: "Jun 15", what: "Sunday offering", fund: "General", amount: 7980 },
];
const PAGE_SIZE = 4;

const Ledger = () => {
  const [page, setPage] = useState(1);
  const rows = transactions.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
      </CardHeader>
      <CardContent className="px-1 sm:px-6">
        <Feature id="ledger">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="hidden sm:table-cell">Fund</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.date}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {row.date}
                  </TableCell>
                  <TableCell className="font-medium">{row.what}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant={row.amount < 0 ? "outline" : "secondary"}>{row.fund}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{money(row.amount, 2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Feature>
        <Feature id="pages" className="mx-auto mt-6 w-fit">
          <Pagination
            currentPage={page}
            totalPages={Math.ceil(transactions.length / PAGE_SIZE)}
            onPageChange={setPage}
          />
        </Feature>
      </CardContent>
    </Card>
  );
};

export default function Accounting() {
  return (
    <AppShell app="accounting" nav={nav} page="Overview" user="DM">
      <ScreenHeader title="June overview" description="All campuses">
        <Tooltip content="Downloads a spreadsheet">
          <Button variant="outline">Export</Button>
        </Tooltip>
      </ScreenHeader>
      <Feature id="over">
        <Alert variant="warning">
          <AlertTitle>Facilities is $420 over budget</AlertTitle>
          <AlertDescription>The power bill was higher than planned this month.</AlertDescription>
        </Alert>
      </Feature>
      <Feature id="totals">
        <Grid minItemWidth="13rem">
          <StatCard label="Income" value="$52,640" change={6} changeLabel="vs May" />
          <StatCard label="Spending" value="$44,870" change={-12} changeLabel="vs May" />
          <StatCard label="Left over" value="$7,770" />
        </Grid>
      </Feature>
      <Feature id="chart">
        <Card>
          <CardHeader>
            <CardTitle>Income and spending</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart
              aria-label="Income and spending, January to June"
              formatValue={(value) => money(value)}
              series={[
                { key: "income", label: "Income" },
                { key: "spending", label: "Spending" },
              ]}
              data={months}
            />
          </CardContent>
        </Card>
      </Feature>
      <Ledger />
    </AppShell>
  );
}
