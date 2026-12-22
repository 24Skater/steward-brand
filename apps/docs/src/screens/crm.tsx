import { useId, useState, type FormEvent } from "react";
import { CalendarDays, House, ListChecks, Mail, Settings, Users } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Combobox,
  FormField,
  List,
  ListItem,
  Stepper,
  Textarea,
} from "@steward-apps/ui";
import { AppShell, initials, ScreenHeader, shellNotes, type NavSection } from "../site/AppShell";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  ...shellNotes,
  {
    id: "where",
    title: "A way back",
    text: "Shows where this page sits. One tap goes back to every guest.",
    uses: ["breadcrumb"],
  },
  {
    id: "guests",
    title: "Pick a guest",
    text: "The list stays on screen while you work, so you can go through all three without going back. The selected row is also announced to screen readers.",
    uses: ["list", "avatar", "badge"],
  },
  {
    id: "steps",
    title: "How far along they are",
    text: "Every guest gets the same four steps. Anyone on the team can see what has happened and what's next.",
    uses: ["stepper"],
  },
  {
    id: "owner",
    title: "One person in charge",
    text: "Type to find someone on the team. When one name is on it, nobody assumes someone else made the call.",
    uses: ["combobox", "form"],
  },
  {
    id: "note",
    title: "Say what happened",
    text: "Saving an empty note shows what's wrong next to the field, not in a pop-up. A saved note goes to the top of the list.",
    uses: ["textarea", "form", "button"],
  },
];

const nav: NavSection[] = [
  {
    links: [
      ["Home", House],
      ["Guests", Users],
      ["Tasks", ListChecks],
      ["Messages", Mail],
      ["Visits", CalendarDays],
    ],
  },
  { title: "Church", links: [["Settings", Settings]] },
];

const steps = [
  { label: "Visited" },
  { label: "Thank-you note" },
  { label: "Phone call" },
  { label: "Coffee" },
];
const team = [
  { value: "ana", label: "Ana Alvarez" },
  { value: "marcus", label: "Marcus Lee" },
  { value: "sarah", label: "Sarah Chen" },
];
const guests = [
  { name: "Ben Okafor", visit: "Visited Sunday", status: "New", step: 1, owner: "marcus" },
  { name: "Maya Brooks", visit: "Visited twice", status: "Call", step: 2, owner: "ana" },
  { name: "Theo Park", visit: "Visited in March", status: "Coffee", step: 3, owner: "" },
];
type Guest = (typeof guests)[number];

const NoteForm = ({ onSave }: { onSave: (note: string) => void }) => {
  const id = useId();
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!note.trim()) return setError("Write a few words about the call.");
    onSave(note.trim());
    setNote("");
  };
  return (
    <form onSubmit={save} noValidate>
      <FormField label="Add a note" htmlFor={id} error={error}>
        <Textarea
          id={id}
          value={note}
          onChange={(event) => {
            setNote(event.target.value);
            setError(undefined);
          }}
        />
      </FormField>
      <Button type="submit" className="mt-3">
        Save note
      </Button>
    </form>
  );
};

interface FollowUp {
  owner: string;
  notes: string[];
}

interface GuestCardProps {
  guest: Guest;
  followUp: FollowUp;
  onChange: (change: Partial<FollowUp>) => void;
}

const GuestCard = ({ guest, followUp, onChange }: GuestCardProps) => {
  const ownerId = useId();
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{initials(guest.name)}</AvatarFallback>
          </Avatar>
          {guest.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <Feature id="steps">
          <Stepper steps={steps} current={guest.step} />
        </Feature>
        <Feature id="owner" className="max-w-sm">
          <FormField label="Who's following up?" htmlFor={ownerId}>
            <Combobox
              id={ownerId}
              value={followUp.owner}
              onChange={(owner) => onChange({ owner })}
              placeholder="Choose someone"
              searchPlaceholder="Search the team…"
              emptyMessage="Nobody by that name."
              options={team}
            />
          </FormField>
        </Feature>
        <Feature id="note">
          <NoteForm onSave={(note) => onChange({ notes: [note, ...followUp.notes] })} />
        </Feature>
        <ul aria-label="Notes" className="divide-y divide-border text-sm">
          {followUp.notes.map((note, index) => (
            <li key={followUp.notes.length - index} className="break-words py-3">
              {note}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default function Crm() {
  const [guest, setGuest] = useState<Guest>(guests[0]!);
  const [followUps, setFollowUps] = useState<Record<string, FollowUp>>(() =>
    Object.fromEntries(
      guests.map(({ name, owner }) => [
        name,
        { owner, notes: ["Filled out a guest card at the welcome desk."] },
      ])
    )
  );
  const followUp = followUps[guest.name]!;
  return (
    <AppShell app="crm" nav={nav} page="Guests" user="AA">
      <Feature id="where" className="w-fit">
        <Breadcrumb items={[{ label: "Guests", href: "#" }, { label: guest.name }]} />
      </Feature>
      <ScreenHeader title="Guest follow-up" description="3 people waiting to hear from us" />
      <div className="grid gap-6 xl:grid-cols-[20rem_1fr]">
        <Feature id="guests" className="min-w-0">
          <List bordered divided>
            {guests.map((person) => (
              <ListItem
                key={person.name}
                leading={
                  <Avatar size="sm">
                    <AvatarFallback>{initials(person.name)}</AvatarFallback>
                  </Avatar>
                }
                title={person.name}
                description={person.visit}
                trailing={<Badge variant="outline">{person.status}</Badge>}
                selected={person === guest}
                onClick={() => setGuest(person)}
              />
            ))}
          </List>
        </Feature>
        {/* The key clears a half-written note for each guest. */}
        <GuestCard
          key={guest.name}
          guest={guest}
          followUp={followUp}
          onChange={(change) =>
            setFollowUps({ ...followUps, [guest.name]: { ...followUp, ...change } })
          }
        />
      </div>
    </AppShell>
  );
}
