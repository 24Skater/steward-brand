import { TextLink } from "@steward-apps/ui";
import snippets from "../generated/snippets.json";
import { Code } from "../site/Code";
import { href } from "../site/href";
import { PageHeader, Section, Shell } from "../site/Shell";

export default function GetStarted() {
  return (
    <Shell current="get-started/">
      <PageHeader title="Get started">
        For React 18 or later and Tailwind CSS v4. Not using React? The tokens package is plain CSS
        and works anywhere.
      </PageHeader>
      <div className="max-w-3xl">
        <Section title="1. Install">
          <Code {...snippets.install} />
        </Section>
        <Section title="2. Load the styles" intro="This brings in Tailwind and the design tokens.">
          <Code {...snippets.styles} />
          <div className="mt-3">
            <Code {...snippets.config} />
          </div>
        </Section>
        <Section title="3. Use a component">
          <Code {...snippets.usage} />
        </Section>
        <Section
          title="Dark mode"
          intro="Components follow the nearest data-theme, so no component needs dark styles of its own."
        >
          <Code {...snippets.dark} />
        </Section>
        <Section
          title="Product themes"
          intro={
            <>
              Steward apps add their own theme on top.{" "}
              <TextLink href={href("foundations/themes/")}>See every theme</TextLink>, or{" "}
              <TextLink href={href("your-church/")}>make one for your church</TextLink>.
            </>
          }
        >
          <Code {...snippets.theme} />
        </Section>
      </div>
    </Shell>
  );
}
