import { Baby, Clock, HandHeart, MapPin, Music } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AppBar,
  Button,
  Card,
  CardContent,
  Carousel,
  Container,
  Grid,
  NavigationMenu,
  Pattern,
  TextLink,
} from "@steward-apps/ui";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  {
    id: "menu",
    title: "A short menu",
    text: "Four choices, in words a guest would use. Open Ministries to see the larger menu, with an icon and one line about each.",
    uses: ["app-bar", "navigation-menu"],
  },
  {
    id: "hero",
    title: "Answer the first question",
    text: "A guest wants to know when and where, so both are here before any scrolling. The big type is Georgia, which the kit saves for moments like this, on navy with a quiet arch pattern.",
    uses: ["pattern", "button"],
  },
  {
    id: "times",
    title: "Service times",
    text: "Three facts, one card each. They stack on a phone, where most guests will read them.",
    uses: ["card", "grid"],
  },
  {
    id: "events",
    title: "Coming up",
    text: "Swipe it, use the arrows, or press the arrow keys. It never moves by itself, so people can finish reading.",
    uses: ["carousel"],
  },
  {
    id: "questions",
    title: "What guests ask",
    text: "Closed questions keep the page short. They open with a tap, or with Tab and Enter.",
    uses: ["accordion", "link"],
  },
];

const menu = [
  { label: "I'm new", href: "#", active: true },
  {
    label: "Ministries",
    items: [
      {
        label: "Kids",
        href: "#kids",
        description: "Birth to fifth grade, every service",
        icon: <Baby />,
      },
      {
        label: "Worship",
        href: "#worship",
        description: "Band, choir and production",
        icon: <Music />,
      },
      {
        label: "Care",
        href: "#care",
        description: "Meals, visits and prayer",
        icon: <HandHeart />,
      },
    ],
  },
  { label: "Events", href: "#" },
  { label: "Give", href: "#" },
];

const facts = [
  { Icon: Clock, title: "Sundays", text: "9 am and 11 am" },
  { Icon: MapPin, title: "Downtown", text: "Guest parking by the front door" },
  { Icon: Baby, title: "Kids welcome", text: "Check-in opens at 8:40 am" },
];

const events = [
  { title: "Baptism Sunday", text: "April 20, both services", pattern: "arches" },
  { title: "Serve day", text: "Saturday at 8 am. Bring gloves.", pattern: "weave" },
  { title: "Night of worship", text: "Friday at 7 pm in the chapel", pattern: "quatrefoil" },
] as const;

const Hero = () => (
  <div className="relative overflow-hidden bg-[#0d1b2e] px-6 py-20 text-center text-[#f5eed8] sm:py-28">
    <Pattern name="arches" fade="bottom" className="text-primary opacity-20" />
    <div className="relative mx-auto max-w-2xl">
      <h2 className="font-display text-display font-bold sm:text-[3.5rem] sm:leading-[1.05]">
        Come as you are this Sunday
      </h2>
      <p className="mx-auto mt-5 max-w-md text-lg">
        9 and 11 am, downtown. An hour together, then coffee, with someone at the door to show you
        around.
      </p>
      <Button size="lg" className="mt-8">
        Plan your visit
      </Button>
    </div>
  </div>
);

const Events = () => (
  <Carousel aria-label="Events">
    {events.map((event) => (
      <div
        key={event.title}
        className="relative flex h-72 flex-col justify-end overflow-hidden bg-[#1a2f4a] p-6 text-[#f5eed8]"
      >
        <Pattern name={event.pattern} fade="bottom" className="text-primary opacity-40" />
        <p className="relative font-display text-h1 font-bold">{event.title}</p>
        <p className="relative text-sm">{event.text}</p>
      </div>
    ))}
  </Carousel>
);

export default function Website() {
  return (
    <>
      <AppBar
        brand="Grace Community"
        actions={
          <Button size="sm" variant="outline">
            Watch live
          </Button>
        }
      >
        <Feature id="menu" className="hidden md:block">
          <NavigationMenu aria-label="Church website" items={menu} />
        </Feature>
      </AppBar>
      <Feature id="hero" edge>
        <Hero />
      </Feature>
      <Container className="space-y-14 py-12">
        <Feature id="times">
          <Grid minItemWidth="14rem">
            {facts.map(({ Icon, title, text }) => (
              <Card key={title}>
                <CardContent className="flex items-center gap-4 p-5">
                  <Icon aria-hidden="true" className="size-6 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Grid>
        </Feature>
        <div className="grid gap-10 lg:grid-cols-2">
          <section className="min-w-0">
            <h3 className="mb-4 text-h2 font-semibold">Coming up</h3>
            <Feature id="events">
              <Events />
            </Feature>
          </section>
          <section className="min-w-0">
            <h3 className="mb-4 text-h2 font-semibold">Before you come</h3>
            <Feature id="questions">
              <Accordion exclusive>
                <AccordionItem title="What should I wear?" defaultOpen>
                  Whatever you're comfortable in. You'll see jeans and you'll see ties.
                </AccordionItem>
                <AccordionItem title="What about my kids?">
                  They have their own rooms, and every volunteer is screened.
                </AccordionItem>
                <AccordionItem title="Will I be asked for money?">
                  No. Giving is for people who call this church home.
                </AccordionItem>
              </Accordion>
              <p className="mt-4 text-sm">
                Something else? <TextLink href="#">Ask us</TextLink>
              </p>
            </Feature>
          </section>
        </div>
      </Container>
    </>
  );
}
