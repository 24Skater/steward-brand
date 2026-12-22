export interface ExampleDoc {
  name: string;
  title: string;
  description: string;
  code: string;
  /** `code`, highlighted at build time by Shiki */
  html: string;
}

export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
}

export interface ComponentDoc {
  examples: ExampleDoc[];
  props: { component: string; props: PropDoc[] }[];
}

export interface Release {
  package: string;
  /** Missing for work that has not been released */
  version?: string;
  date?: string;
  changes: { level: "major" | "minor" | "patch"; text: string }[];
}
