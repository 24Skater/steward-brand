import { Typography } from "@steward-apps/ui";

export function Scale() {
  return (
    <div className="space-y-4">
      <Typography variant="display" as="p">
        Welcome home
      </Typography>
      <Typography variant="h1" as="p">
        Sunday services
      </Typography>
      <Typography variant="h2" as="p">
        First-time guests
      </Typography>
      <Typography variant="h3" as="p">
        The Alvarez family
      </Typography>
      <Typography>Join us at 9 or 11 am, in person or online.</Typography>
      <Typography variant="small">Doors open 30 minutes early.</Typography>
      <Typography variant="caption">Updated today</Typography>
    </div>
  );
}

export function Tones() {
  return (
    <div className="space-y-2">
      <Typography>The main thing to read.</Typography>
      <Typography tone="muted">Supporting detail.</Typography>
      <Typography tone="danger">Something needs fixing.</Typography>
    </div>
  );
}

/** Looks like an h3 but stays an h2 in the outline. */
export function LookAndLevel() {
  return (
    <Typography variant="h3" as="h2">
      Upcoming events
    </Typography>
  );
}

export function Quote() {
  return (
    <figure className="max-w-sm border-l-2 border-primary pl-5">
      <Typography variant="h3" as="blockquote" className="font-display font-normal">
        Each of you should use whatever gift you have received to serve others.
      </Typography>
      <figcaption className="mt-2 text-sm text-muted-foreground">1 Peter 4:10</figcaption>
    </figure>
  );
}
