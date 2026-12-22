import { TextLink } from "@steward-apps/ui";

export function InText() {
  return (
    <p className="max-w-xs text-sm leading-6">
      New here? <TextLink href="#InText">Plan your first visit</TextLink> and we'll save you a
      parking space.
    </p>
  );
}

/** For lists of links, where underlining all of them is noise. */
export function Subtle() {
  return (
    <ul className="space-y-2 text-sm">
      {["Service times", "Directions", "Kids check-in"].map((label) => (
        <li key={label}>
          <TextLink variant="subtle" href="#Subtle">
            {label}
          </TextLink>
        </li>
      ))}
    </ul>
  );
}

export function External() {
  return (
    <TextLink href="https://github.com/24Skater/steward-brand" external className="text-sm">
      Steward brand on GitHub
    </TextLink>
  );
}
