import { useEffect, useState } from "react";
import {
  ChartColumn,
  ChefHat,
  ClipboardList,
  Package,
  Settings,
  SlidersHorizontal,
  Truck,
  Users,
  Utensils,
} from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Snackbar,
  ToggleGroup,
} from "@steward-apps/ui";
import { AppShell, ScreenHeader, shellNotes, type NavSection } from "../site/AppShell";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  ...shellNotes,
  {
    id: "filter",
    title: "One view for each job",
    text: "The person packing deliveries doesn't need to see pickups. This filters the board without leaving it.",
    uses: ["toggle-group"],
  },
  {
    id: "stock",
    title: "A warning that says what to do",
    text: "Alerts stay on the page until the problem is gone. This one gives the count and the next step.",
    uses: ["alert"],
  },
  {
    id: "board",
    title: "The kitchen board",
    text: "Orders move from left to right. Press the button on a card and it goes to the next column. The bottom message has an Undo, in case of a wrong tap.",
    uses: ["card", "button", "snackbar"],
  },
  {
    id: "late",
    title: "Late orders stand out",
    text: "After 15 minutes the time turns red and says “late”. The word matters, because a cook across the room may not see the color.",
    uses: ["badge"],
  },
];

const nav: NavSection[] = [
  {
    links: [
      ["Orders", ClipboardList],
      ["Kitchen", ChefHat],
      ["Drivers", Truck],
      ["Customers", Users],
    ],
  },
  {
    title: "Catalog",
    links: [
      ["Menu items", Utensils],
      ["Modifiers", SlidersHorizontal],
      ["Inventory", Package],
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

const LATE_MINUTES = 15;
const stages = [
  { title: "New", action: "Start cooking" },
  { title: "Cooking", action: "Mark ready" },
  { title: "Ready", action: "Hand off" },
];

interface Order {
  id: number;
  name: string;
  type: "pickup" | "delivery";
  minutes: number;
  /** Index in `stages`. One past the end means handed off. */
  stage: number;
  food: string[];
}

const startOrders: Order[] = [
  {
    id: 118,
    name: "Alvarez",
    type: "pickup",
    minutes: 2,
    stage: 0,
    food: ["6 pupusas, cheese", "1 curtido"],
  },
  { id: 117, name: "Okafor", type: "delivery", minutes: 4, stage: 0, food: ["2 tamale plates"] },
  {
    id: 115,
    name: "Chen",
    type: "pickup",
    minutes: 17,
    stage: 1,
    food: ["4 pupusas, bean", "2 horchatas"],
  },
  { id: 114, name: "Nair", type: "delivery", minutes: 11, stage: 1, food: ["1 family tray"] },
  { id: 112, name: "Lee", type: "pickup", minutes: 13, stage: 2, food: ["3 tamale plates"] },
];
const LATE_ORDER_ID = startOrders.find((order) => order.minutes > LATE_MINUTES)?.id;

const Minutes = ({ order }: { order: Order }) => {
  const isLate = order.minutes > LATE_MINUTES;
  const badge = (
    <Badge variant={isLate ? "danger" : "outline"}>
      {order.minutes} min{isLate && " late"}
    </Badge>
  );
  return order.id === LATE_ORDER_ID ? <Feature id="late">{badge}</Feature> : badge;
};

const OrderCard = ({ order, onAdvance }: { order: Order; onAdvance: () => void }) => (
  <Card>
    <CardHeader className="flex-row items-start justify-between space-y-0 p-4 pb-2">
      <div>
        <CardTitle>
          {order.id} {order.name}
        </CardTitle>
        <p className="mt-1 text-sm capitalize text-muted-foreground">{order.type}</p>
      </div>
      <Minutes order={order} />
    </CardHeader>
    <CardContent className="p-4 pt-0 text-sm">
      <ul>
        {order.food.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </CardContent>
    <CardFooter className="p-4 pt-0">
      <Button
        variant={order.stage === 2 ? "primary" : "outline"}
        className="w-full"
        data-order={order.id}
        aria-label={`${stages[order.stage]!.action}, order ${order.id}`}
        onClick={onAdvance}
      >
        {stages[order.stage]!.action}
      </Button>
    </CardFooter>
  </Card>
);

export default function Table() {
  const [orders, setOrders] = useState(startOrders);
  const [type, setType] = useState("all");
  const [moved, setMoved] = useState<Order | null>(null);
  const [dismissed, setDismissed] = useState<Order | null>(null);

  // The card was redrawn in another column, so keyboard focus has to follow it.
  useEffect(() => {
    if (moved) document.querySelector<HTMLElement>(`[data-order="${moved.id}"]`)?.focus();
  }, [moved]);

  const setStage = (id: number, stage: number) =>
    setOrders((all) => all.map((order) => (order.id === id ? { ...order, stage } : order)));
  const shown = orders.filter((order) => type === "all" || order.type === type);

  return (
    <AppShell app="table" nav={nav} page="Kitchen" user="AA">
      <ScreenHeader title="Kitchen" description="Pupusa sale, Saturday">
        <Feature id="filter">
          <ToggleGroup
            aria-label="Orders to show"
            options={[
              { value: "all", label: "All" },
              { value: "pickup", label: "Pickup" },
              { value: "delivery", label: "Delivery" },
            ]}
            value={[type]}
            onValueChange={([value]) => setType(value ?? "all")}
          />
        </Feature>
      </ScreenHeader>
      <Feature id="stock">
        <Alert variant="warning">
          <AlertTitle>8 cheese pupusas left</AlertTitle>
          <AlertDescription>Make more, or mark them sold out on the menu.</AlertDescription>
        </Alert>
      </Feature>
      <Feature id="board">
        <div className="grid gap-6 md:grid-cols-3">
          {stages.map((stage, index) => {
            const column = shown.filter((order) => order.stage === index);
            return (
              <section key={stage.title} aria-label={stage.title} className="space-y-3">
                <h3 className="flex items-center justify-between font-semibold">
                  {stage.title} <Badge variant="secondary">{column.length}</Badge>
                </h3>
                {column.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onAdvance={() => {
                      setStage(order.id, order.stage + 1);
                      setMoved(order);
                    }}
                  />
                ))}
                {column.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    Nothing here
                  </p>
                )}
              </section>
            );
          })}
        </div>
      </Feature>
      <Snackbar
        key={moved && `${moved.id}-${moved.stage}`}
        position="right"
        open={moved !== dismissed}
        // An older message's timer keeps running, so each one may only close itself.
        onOpenChange={(open) => !open && setDismissed(moved)}
        message={
          moved &&
          `Order ${moved.id} ${moved.stage === 2 ? "handed off" : `moved to ${stages[moved.stage + 1]!.title}`}.`
        }
        actionLabel="Undo"
        onAction={() => moved && setStage(moved.id, moved.stage)}
      />
    </AppShell>
  );
}
