import * as ministryIcons from "@steward-apps/icons";
import {
  Archive,
  ArrowRight,
  Baby,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Church,
  CircleAlert,
  Clock,
  CreditCard,
  Download,
  Ellipsis,
  Eye,
  Filter,
  Gift,
  HandHeart,
  Heart,
  House,
  Image,
  Info,
  Lock,
  LogOut,
  type LucideIcon,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Mic,
  Music,
  Pencil,
  Phone,
  Plus,
  Printer,
  QrCode,
  Search,
  Settings,
  Share2,
  Trash2,
  Upload,
  User,
  Users,
  Video,
  X,
} from "lucide-react";
import { useState } from "react";
import { SearchBar, TextLink } from "@steward-apps/ui";
import { PageHeader, Section, Shell } from "../site/Shell";

const lucide: Record<string, LucideIcon> = {
  Archive,
  ArrowRight,
  Baby,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Church,
  CircleAlert,
  Clock,
  CreditCard,
  Download,
  Ellipsis,
  Eye,
  Filter,
  Gift,
  HandHeart,
  Heart,
  House,
  Image,
  Info,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Mic,
  Music,
  Pencil,
  Phone,
  Plus,
  Printer,
  QrCode,
  Search,
  Settings,
  Share2,
  Trash2,
  Upload,
  User,
  Users,
  Video,
  X,
};

export default function Icons() {
  const [query, setQuery] = useState("");
  const matches = Object.entries(lucide).filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <Shell current="foundations/icons/">
      <PageHeader title="Icons">
        Thin, rounded lines that take the color of the text around them.
      </PageHeader>

      <Section title="Ministry icons" intro="Drawn for church work, in @steward-apps/icons.">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-5">
          {Object.entries(ministryIcons).map(([name, Icon]) => (
            <li
              key={name}
              className="flex flex-col items-center gap-4 bg-surface px-2 py-8 text-center"
            >
              <Icon size={36} />
              <span className="font-mono text-xs text-muted-foreground">{name}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Everyday icons"
        intro={
          <>
            Everything else comes from{" "}
            <TextLink href="https://lucide.dev/icons" external>
              Lucide
            </TextLink>
            . These are the ones Steward apps should reach for first.
          </>
        }
      >
        <SearchBar
          className="mb-5 max-w-sm"
          placeholder="Filter icons…"
          value={query}
          onValueChange={setQuery}
        />
        {matches.length === 0 && (
          <p role="status" className="text-sm text-muted-foreground">
            Not in this short list. Lucide may still have it.
          </p>
        )}
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-y-6">
          {matches.map(([name, Icon]) => (
            <li key={name} className="flex flex-col items-center gap-2 text-center">
              <Icon className="size-5" />
              <span className="font-mono text-[11px] text-muted-foreground">{name}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Sizes">
        <div className="flex items-end gap-10">
          {[
            [16, "In buttons and inputs"],
            [20, "In lists and menus"],
            [24, "On their own"],
          ].map(([size, use]) => (
            <div key={size} className="text-sm">
              <ministryIcons.WorshipIcon size={Number(size)} />
              <span className="mt-2 block font-medium">{size}px</span>
              <span className="text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
