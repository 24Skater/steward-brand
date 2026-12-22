import { useId, useState } from "react";
import { LayoutTemplate, MonitorPlay, Settings, Shapes, Tv, Users } from "lucide-react";
import {
  Badge,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FormField,
  Input,
  Label,
  List,
  ListItem,
  Pattern,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "@steward-apps/ui";
import { AppShell, ScreenHeader, shellNotes, type NavSection } from "../site/AppShell";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  ...shellNotes,
  {
    id: "preview",
    title: "What the lobby will see",
    text: "The preview uses the same colors, type and pattern as the real TV. It changes as you edit, so there's nothing to guess.",
    uses: ["pattern"],
  },
  {
    id: "edit",
    title: "Words and look, kept apart",
    text: "Two tabs keep the panel short. Most weeks a volunteer only changes the words and never opens the second tab.",
    uses: ["tabs", "input", "textarea"],
  },
  {
    id: "clock",
    title: "Changes that happen right away",
    text: "A switch is for things that turn on now. Flip it and the clock leaves the preview.",
    uses: ["switch"],
  },
  {
    id: "tvs",
    title: "Is every TV on?",
    text: "Each TV says whether it's online in words, next to its name. No need to walk the building before the service.",
    uses: ["list", "badge"],
  },
  {
    id: "pair",
    title: "Add a TV",
    text: "A short job that shouldn't lose the editor behind it, so it opens in a dialog. Escape closes it and puts you back on the button.",
    uses: ["dialog", "form"],
  },
];

const nav: NavSection[] = [
  {
    links: [
      ["Screens", MonitorPlay],
      ["TVs", Tv],
      ["Widgets", Shapes],
      ["Presets", LayoutTemplate],
    ],
  },
  {
    title: "Church",
    links: [
      ["Team", Users],
      ["Settings", Settings],
    ],
  },
];

const patterns = ["arches", "weave", "quatrefoil", "dots"] as const;

interface Screen {
  title: string;
  text: string;
  pattern: (typeof patterns)[number];
  strength: number;
  hasClock: boolean;
}

const Preview = ({ screen }: { screen: Screen }) => (
  <div className="relative flex aspect-video flex-col justify-end overflow-hidden rounded-lg bg-[#0d1b2e] p-6 text-[#f5eed8] sm:p-10">
    <div className="absolute inset-0 text-primary" style={{ opacity: screen.strength / 100 }}>
      <Pattern name={screen.pattern} fade="bottom" />
    </div>
    {screen.hasClock && (
      <p className="absolute right-6 top-5 text-h2 font-semibold tabular-nums sm:right-10 sm:top-8">
        9:42
      </p>
    )}
    <p className="relative break-words font-display text-h1 font-bold sm:text-display">
      {screen.title}
    </p>
    <p className="relative mt-2 whitespace-pre-line break-words sm:text-lg">{screen.text}</p>
  </div>
);

interface EditorProps {
  screen: Screen;
  onChange: (change: Partial<Screen>) => void;
}

const Editor = ({ screen, onChange }: EditorProps) => {
  const id = useId();
  return (
    <Tabs defaultValue="words">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="words">Words</TabsTrigger>
        <TabsTrigger value="look">Look</TabsTrigger>
      </TabsList>
      <TabsContent value="words" className="space-y-4 pt-3">
        <FormField label="Title" htmlFor={`${id}-title`}>
          <Input
            id={`${id}-title`}
            maxLength={40}
            value={screen.title}
            onChange={(event) => onChange({ title: event.target.value })}
          />
        </FormField>
        <FormField label="Details" htmlFor={`${id}-text`}>
          <Textarea
            id={`${id}-text`}
            maxLength={120}
            value={screen.text}
            onChange={(event) => onChange({ text: event.target.value })}
          />
        </FormField>
      </TabsContent>
      <TabsContent value="look" className="space-y-5 pt-3">
        <FormField label="Pattern" htmlFor={`${id}-pattern`}>
          <Select
            value={screen.pattern}
            onValueChange={(pattern) => onChange({ pattern: pattern as Screen["pattern"] })}
          >
            <SelectTrigger id={`${id}-pattern`} className="capitalize">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {patterns.map((name) => (
                <SelectItem key={name} value={name} className="capitalize">
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
        <Slider
          label="Pattern strength"
          value={screen.strength}
          onValueChange={(strength) => onChange({ strength })}
          formatValue={(value) => `${value}%`}
        />
      </TabsContent>
    </Tabs>
  );
};

const PairDialog = () => {
  const id = useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Add a TV
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a TV</DialogTitle>
          <DialogDescription>Open Display on the TV and type the code it shows.</DialogDescription>
        </DialogHeader>
        <FormField label="Code on the TV" htmlFor={id} helpText="Six letters and numbers">
          <Input id={id} maxLength={6} autoComplete="off" className="uppercase tracking-widest" />
        </FormField>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Add TV</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default function Display() {
  const clockId = useId();
  const [screen, setScreen] = useState<Screen>({
    title: "Baptism Sunday",
    text: "April 20, both services\nSign up at the welcome desk",
    pattern: "arches",
    strength: 40,
    hasClock: true,
  });
  const change = (update: Partial<Screen>) => setScreen({ ...screen, ...update });

  return (
    <AppShell app="display" nav={nav} page="Screens" user="ML">
      <ScreenHeader title="Main lobby" description="Shows on 2 TVs" />
      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-6">
          <Feature id="preview">
            <Preview screen={screen} />
          </Feature>
          <section aria-labelledby={`${clockId}-tvs`}>
            <div className="mb-3 flex items-center justify-between">
              <h3 id={`${clockId}-tvs`} className="text-h3 font-semibold">
                TVs with this screen
              </h3>
              <Feature id="pair">
                <PairDialog />
              </Feature>
            </div>
            <Feature id="tvs">
              <List bordered divided>
                <ListItem
                  leading={<Tv />}
                  title="Front doors"
                  description="Landscape, 1080p"
                  trailing={<Badge variant="success">Online</Badge>}
                />
                <ListItem
                  leading={<Tv />}
                  title="Kids hallway"
                  description="Still showing the last screen it loaded"
                  trailing={<Badge variant="warning">Offline</Badge>}
                />
              </List>
            </Feature>
          </section>
        </div>
        <div className="space-y-6">
          <Feature id="edit">
            <Editor screen={screen} onChange={change} />
          </Feature>
          <Feature id="clock">
            <div className="flex items-center justify-between rounded-lg border border-border bg-surface p-4">
              <Label htmlFor={clockId}>Show the clock</Label>
              <Switch
                id={clockId}
                checked={screen.hasClock}
                onCheckedChange={(hasClock) => change({ hasClock })}
              />
            </div>
          </Feature>
        </div>
      </div>
    </AppShell>
  );
}
