import { PageHeader, Section, Shell } from "../site/Shell";

const situations = [
  {
    when: "Nothing here yet",
    say: "No members yet. Invite your first one.",
    not: "No data available.",
  },
  {
    when: "Something failed",
    say: "We couldn't save that. Try again.",
    not: "Error 500: request failed.",
  },
  { when: "It worked", say: "Donation recorded.", not: "Success! Your operation completed." },
  {
    when: "It can't be undone",
    say: "Delete this member? This can't be undone.",
    not: "Are you sure?",
  },
  {
    when: "Getting started",
    say: "Let's set up your first campus.",
    not: "Initialize organization.",
  },
];

const rules = [
  {
    title: "Write for the church office",
    text: "The reader is a volunteer on a Sunday, not a developer. Say “people”, not “records”.",
  },
  {
    title: "Sentence case",
    text: "Capitalize the first word and names. “Add a member”, not “Add A Member”.",
  },
  { title: "Name the action", text: "A button says what happens: “Send receipt”, not “Submit”." },
  { title: "Never blame", text: "Say what to do next. Skip “invalid”, “illegal” and “failed to”." },
  {
    title: "Be careful with people's lives",
    text: "Prayer requests, giving and family details are private. Never joke near them.",
  },
];

export default function Voice() {
  return (
    <Shell current="foundations/voice/">
      <PageHeader title="Voice">
        Steward sounds like a good church administrator: warm, brief and clear about what happens
        next.
      </PageHeader>
      <Section title="In the moment">
        <div className="divide-y divide-border border-y border-border">
          {situations.map((item) => (
            <div key={item.when} className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[11rem_1fr_1fr]">
              <h3 className="text-sm font-medium text-muted-foreground">{item.when}</h3>
              <p className="font-display text-h3">{item.say}</p>
              <p className="text-muted-foreground">
                <span className="text-sm">Not: </span>
                <s>{item.not}</s>
              </p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Five rules">
        <dl className="max-w-3xl space-y-6">
          {rules.map((rule) => (
            <div key={rule.title}>
              <dt className="font-semibold">{rule.title}</dt>
              <dd className="text-muted-foreground">{rule.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </Shell>
  );
}
