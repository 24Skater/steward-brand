import { Carousel, Pattern } from "@steward-apps/ui";

/** Swipe, use the buttons, or focus it and press the arrow keys. */
export function Announcements() {
  const slides = [
    { title: "Baptism Sunday", text: "April 20, both services", pattern: "arches" },
    { title: "Serve day", text: "Saturday at 8 am. Bring gloves.", pattern: "weave" },
    { title: "Night of worship", text: "Friday at 7 pm in the chapel", pattern: "quatrefoil" },
  ] as const;
  return (
    <Carousel aria-label="Announcements" className="w-full max-w-md">
      {slides.map((slide) => (
        <div
          key={slide.title}
          className="relative flex h-56 flex-col justify-end overflow-hidden bg-[#0d1b2e] p-6 text-[#f5eed8]"
        >
          <Pattern name={slide.pattern} fade="bottom" className="text-primary opacity-40" />
          <p className="relative font-display text-h1 font-bold">{slide.title}</p>
          <p className="relative text-sm">{slide.text}</p>
        </div>
      ))}
    </Carousel>
  );
}
