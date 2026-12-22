import { useState } from "react";
import { Badge, TextLink, ToggleGroup } from "@steward-apps/ui";
import releasesData from "../generated/releases.json";
import { releasesPage } from "../registry";
import { REPO_URL } from "../site/href";
import { inline } from "../site/inline";
import { PageHeader, Shell } from "../site/Shell";
import type { Release } from "../types";

const releases = releasesData as Release[];
const shortName = (name: string) => name.replace("@steward-apps/", "");
const packages = [...new Set(releases.map((release) => shortName(release.package)))].sort();

const levelNames = { major: "Breaking or first release", minor: "New", patch: "Fixed" };

const ChangeText = ({ text }: { text: string }) => (
  <div className="space-y-2">
    {text.split(/\n\s*\n/).map((block, i) =>
      block.trimStart().startsWith("- ") ? (
        <ul key={i} className="list-disc space-y-1 pl-5">
          {block
            .split(/^\s*- /m)
            .filter((item) => item.trim())
            .map((item) => (
              <li key={item}>{inline(item)}</li>
            ))}
        </ul>
      ) : (
        <p key={i}>{inline(block)}</p>
      )
    )}
  </div>
);

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default function Releases() {
  const [filter, setFilter] = useState("all");
  const shown = releases.filter((r) => filter === "all" || shortName(r.package) === filter);

  return (
    <Shell current={releasesPage.path}>
      <PageHeader title="Releases">
        {releasesPage.description} Packages use semantic versions, so only a major number can break
        your app.
      </PageHeader>
      <ToggleGroup
        aria-label="Package"
        className="mb-10"
        options={[
          { value: "all", label: "All" },
          ...packages.map((name) => ({ value: name, label: name })),
        ]}
        value={[filter]}
        onValueChange={([next]) => setFilter(next ?? "all")}
      />
      <ol className="max-w-4xl">
        {shown.map((release) => {
          const name = shortName(release.package);
          const tag = encodeURIComponent(`${release.package}@${release.version}`);
          return (
            <li
              key={`${release.package}@${release.version}`}
              className="grid gap-x-8 gap-y-3 border-t border-border py-8 md:grid-cols-[11rem_1fr]"
            >
              <div>
                <h2 className="text-h3 font-semibold">
                  {name} {release.version}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {!release.version
                    ? "Not released yet"
                    : release.date
                      ? formatDate(release.date)
                      : "Date not recorded"}
                </p>
                {release.date && (
                  <TextLink className="text-sm" href={`${REPO_URL}/releases/tag/${tag}`}>
                    View on GitHub
                  </TextLink>
                )}
              </div>
              <div className="min-w-0 space-y-6 text-sm leading-6">
                {release.changes.map((change) => (
                  <div key={change.text}>
                    <Badge variant="outline" className="mb-2">
                      {levelNames[change.level]}
                    </Badge>
                    <ChangeText text={change.text} />
                  </div>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}
