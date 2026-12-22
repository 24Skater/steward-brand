import { useRef, useState } from "react";
import {
  Banknote,
  BookHeart,
  Bookmark,
  BookOpen,
  CakeSlice,
  Coffee,
  CreditCard,
  CupSoda,
  FileMusic,
  GlassWater,
  HardHat,
  Minus,
  Music,
  NotebookPen,
  Plus,
  Shirt,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import {
  AppBar,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Chip,
  ConfirmDialog,
  Grid,
  List,
  ListItem,
  Radio,
  RadioGroup,
  SearchBar,
  Snackbar,
} from "@steward-apps/ui";
import { money } from "../site/AppShell";
import { Feature, type Note } from "../site/Explain";
import { Mark } from "../site/Mark";

export const notes: Note[] = [
  {
    id: "bar",
    title: "Which register am I on?",
    text: "The navy bar says which register this is and that it's online. A volunteer can check both before the first sale.",
    uses: ["app-bar", "badge", "avatar"],
  },
  {
    id: "find",
    title: "Two ways to find an item",
    text: "Type a name or tap a category. Both work together, so “mug” in Café still finds the mug.",
    uses: ["search-bar", "chip"],
  },
  {
    id: "items",
    title: "Big tap targets",
    text: "Each item is one large button, made for a touch screen and a line of people. Tap one to add it to the sale.",
    uses: ["button", "grid"],
  },
  {
    id: "cart",
    title: "The sale so far",
    text: "Plus and minus fix a mistake without opening anything. Clearing the whole sale asks first, because it can't be undone.",
    uses: ["list", "confirm-dialog"],
  },
  {
    id: "pay",
    title: "Payment",
    text: "The two choices are cards, so the whole box can be tapped. The gold button repeats the total, so the cashier can say it out loud.",
    uses: ["radio-group", "button", "snackbar"],
  },
];

interface Item {
  name: string;
  category: string;
  cents: number;
  Icon: LucideIcon;
}

const items: Item[] = [
  { name: "Study Bible", category: "Books", cents: 4500, Icon: BookOpen },
  { name: "Prayer journal", category: "Books", cents: 1800, Icon: NotebookPen },
  { name: "Kids Bible", category: "Books", cents: 2200, Icon: BookHeart },
  { name: "Bookmarks", category: "Books", cents: 600, Icon: Bookmark },
  { name: "Church T-shirt", category: "Clothing", cents: 2500, Icon: Shirt },
  { name: "Church cap", category: "Clothing", cents: 2000, Icon: HardHat },
  { name: "Worship album", category: "Music", cents: 1500, Icon: Music },
  { name: "Songbook", category: "Music", cents: 1000, Icon: FileMusic },
  { name: "Coffee", category: "Café", cents: 300, Icon: Coffee },
  { name: "Muffin", category: "Café", cents: 350, Icon: CakeSlice },
  { name: "Water", category: "Café", cents: 150, Icon: GlassWater },
  { name: "Coffee mug", category: "Café", cents: 1200, Icon: CupSoda },
];
const categories = [...new Set(items.map((item) => item.category))];
const TAX_RATE = 0.08;

type Cart = Record<string, number>;

const Items = ({ onAdd }: { onAdd: (name: string) => void }) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const shown = items.filter(
    (item) =>
      (!category || item.category === category) &&
      item.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  return (
    <div className="min-w-0 space-y-6 p-4 sm:p-6">
      <Feature id="find">
        <SearchBar placeholder="Search items…" value={query} onValueChange={setQuery} />
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((name) => (
            <Chip
              key={name}
              selected={category === name}
              onClick={() => setCategory(category === name ? null : name)}
            >
              {name}
            </Chip>
          ))}
        </div>
      </Feature>
      <Feature id="items">
        <Grid minItemWidth="9rem" gap={3}>
          {shown.map(({ name, cents, Icon }) => (
            <Button
              key={name}
              variant="outline"
              className="h-36 flex-col gap-1 whitespace-normal bg-surface"
              onClick={() => onAdd(name)}
            >
              <Icon className="mb-2 !size-7 text-muted-foreground" />
              {name}
              <span className="font-normal tabular-nums text-muted-foreground">
                {money(cents / 100, 2)}
              </span>
            </Button>
          ))}
        </Grid>
        {shown.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No items match. Try another word or category.
          </p>
        )}
      </Feature>
    </div>
  );
};

interface SaleProps {
  cart: Cart;
  onChange: (name: string, by: number) => void;
  onClear: () => void;
  onPay: () => void;
}

const Sale = ({ cart, onChange, onClear, onPay }: SaleProps) => {
  const [isAsking, setIsAsking] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  // For when the button that had focus is gone or disabled.
  const focusHeading = () => setTimeout(() => headingRef.current?.focus());
  const lines = items.filter((item) => cart[item.name]);
  const subtotal = lines.reduce((sum, item) => sum + item.cents * cart[item.name]!, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const total = money((subtotal + tax) / 100, 2);

  return (
    <div className="flex flex-col gap-6 border-t border-border bg-surface p-4 sm:p-6 lg:border-l lg:border-t-0">
      <Feature id="cart" className="flex-1 pt-3">
        <div className="flex items-center justify-between">
          <h2 ref={headingRef} tabIndex={-1} className="text-h3 font-semibold outline-none">
            Current sale
          </h2>
          <Button
            variant="ghost"
            size="sm"
            disabled={lines.length === 0}
            onClick={() => setIsAsking(true)}
          >
            <Trash2 /> Clear
          </Button>
        </div>
        <List divided className="mt-2">
          {lines.map((item) => (
            <ListItem
              key={item.name}
              title={item.name}
              description={`${money(item.cents / 100, 2)} each`}
              trailing={
                <span className="flex items-center gap-1 text-foreground">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={`One less ${item.name}`}
                    onClick={() => {
                      onChange(item.name, -1);
                      if (cart[item.name] === 1) focusHeading();
                    }}
                  >
                    <Minus />
                  </Button>
                  <span className="w-8 text-center tabular-nums">{cart[item.name]}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={`One more ${item.name}`}
                    onClick={() => onChange(item.name, 1)}
                  >
                    <Plus />
                  </Button>
                </span>
              }
            />
          ))}
        </List>
        {lines.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            Tap an item to start a sale.
          </p>
        )}
      </Feature>
      <Feature id="pay" className="pt-3">
        <dl className="mb-5 grid grid-cols-2 gap-y-2 text-sm tabular-nums [&>dd]:text-right">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd>{money(subtotal / 100, 2)}</dd>
          <dt className="text-muted-foreground">Tax (8%)</dt>
          <dd>{money(tax / 100, 2)}</dd>
          <dt className="mt-1 border-t border-border pt-3 text-h3 font-semibold">Total</dt>
          <dd className="mt-1 border-t border-border pt-3 text-h3 font-semibold">{total}</dd>
        </dl>
        <RadioGroup label="Pay with" variant="card" orientation="horizontal" defaultValue="card">
          <Radio value="card">
            <span className="flex items-center gap-2">
              <CreditCard aria-hidden="true" className="size-4" /> Card
            </span>
          </Radio>
          <Radio value="cash">
            <span className="flex items-center gap-2">
              <Banknote aria-hidden="true" className="size-4" /> Cash
            </span>
          </Radio>
        </RadioGroup>
        <Button size="lg" className="mt-5 w-full" disabled={lines.length === 0} onClick={onPay}>
          Finish sale, {total}
        </Button>
      </Feature>
      <ConfirmDialog
        open={isAsking}
        onOpenChange={(open) => {
          setIsAsking(open);
          if (!open) focusHeading();
        }}
        variant="destructive"
        title="Clear this sale?"
        description="Every item comes off. You can't undo this."
        confirmLabel="Clear sale"
        cancelLabel="Keep it"
        onConfirm={onClear}
      />
    </div>
  );
};

export default function Pos() {
  const [cart, setCart] = useState<Cart>({ "Study Bible": 1, Coffee: 2 });
  const [isDone, setIsDone] = useState(false);
  const change = (name: string, by: number) =>
    setCart({ ...cart, [name]: Math.max(0, (cart[name] ?? 0) + by) });

  return (
    <>
      <Feature id="bar" edge>
        <AppBar
          variant="brand"
          brand={
            <>
              <Mark className="h-6 text-primary" /> StewardPOS
            </>
          }
          className="pr-14"
          actions={
            <>
              <Badge variant="success">Online</Badge>
              <Avatar size="sm">
                <AvatarFallback>ML</AvatarFallback>
              </Avatar>
            </>
          }
        >
          <span className="hidden truncate text-sm opacity-80 sm:inline">
            Register 1, Bookstore
          </span>
        </AppBar>
      </Feature>
      <div className="grid min-h-[44rem] lg:grid-cols-[1fr_24rem]">
        <Items onAdd={(name) => change(name, 1)} />
        <Sale
          cart={cart}
          onChange={change}
          onClear={() => setCart({})}
          onPay={() => {
            setCart({});
            setIsDone(true);
          }}
        />
      </div>
      <Snackbar
        open={isDone}
        onOpenChange={setIsDone}
        position="right"
        message="Sale finished. Receipt printed."
      />
    </>
  );
}
