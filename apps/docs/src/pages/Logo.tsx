import horizontal from "../../../../assets/logo/steward-lockup-horizontal.svg";
import stacked from "../../../../assets/logo/steward-lockup-stacked.svg";
import markLight from "../../../../assets/logo/steward-mark-light.svg";
import mark from "../../../../assets/logo/steward-mark.svg";
import wordmark from "../../../../assets/logo/steward-wordmark.svg";
import { cn, TextLink } from "@steward-apps/ui";
import { REPO_URL } from "../site/href";
import { Mark } from "../site/Mark";
import { PageHeader, Section, Shell } from "../site/Shell";

const files = [
  { src: horizontal, name: "Horizontal lockup", use: "Wide headers and marketing", wide: true },
  { src: stacked, name: "Stacked lockup", use: "Square places" },
  { src: mark, name: "Gold mark", use: "Dark backgrounds, app icons", dark: true },
  { src: markLight, name: "Navy mark", use: "Light backgrounds, one-color print" },
  { src: wordmark, name: "Wordmark", use: "Beside other brands", wide: true },
];

const mistakes = [
  { name: "Don't recolor it", className: "text-[#b4467f]" },
  { name: "Don't stretch it", className: "text-primary scale-x-[1.8]" },
  { name: "Don't rotate it", className: "text-primary rotate-[24deg]" },
  { name: "Don't put navy on navy", className: "text-[#1b2a41]", dark: true },
];

export default function Logo() {
  return (
    <Shell current="foundations/logo/">
      <PageHeader title="Logo">
        A cross that is also an anchor: foundation, faithfulness and direction. It is the only
        symbol Steward uses.
      </PageHeader>

      <Section
        title="Files"
        intro={
          <>
            Every file is an SVG in{" "}
            <TextLink href={`${REPO_URL}/tree/main/assets/logo`}>assets/logo</TextLink>.
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-6">
          {files.map((file) => (
            <figure
              key={file.name}
              className={cn(
                "overflow-hidden rounded-lg border border-border bg-surface",
                file.wide ? "md:col-span-4" : "md:col-span-2"
              )}
            >
              <div
                className={cn(
                  "flex h-52 items-center justify-center p-8",
                  file.dark ? "bg-[#0d1b2e]" : "bg-white"
                )}
              >
                <img src={file.src} alt={`Steward ${file.name}`} className="max-h-full" />
              </div>
              <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-border px-4 py-3 text-sm">
                <span>
                  <span className="block font-medium">{file.name}</span>
                  <span className="text-muted-foreground">{file.use}</span>
                </span>
                <TextLink href={file.src} download>
                  Download
                </TextLink>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section
        title="Clear space"
        intro="Keep the height of the mark free on every side. Nothing else goes inside it. Never show the wordmark narrower than 120px."
      >
        <div className="flex justify-center rounded-lg border border-border bg-surface p-8">
          {/* The mark is 64 by 82 units, so 64px tall at this 50px width. */}
          <div className="relative border border-dashed border-muted p-[64px]">
            <Mark className="w-[50px] text-primary" />
            <span className="absolute left-0 top-1/2 w-[64px] border-t border-muted pt-1 text-center text-xs text-muted-foreground">
              height
            </span>
          </div>
        </div>
      </Section>

      <Section title="Mistakes to avoid">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {mistakes.map((mistake) => (
            <figure key={mistake.name}>
              <div
                className={cn(
                  "flex h-40 items-center justify-center overflow-hidden rounded-lg border border-border",
                  mistake.dark ? "bg-[#0d1b2e]" : "bg-white"
                )}
              >
                <Mark className={cn("h-20", mistake.className)} />
              </div>
              <figcaption className="mt-2 text-sm">{mistake.name}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
