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

export interface EmailDoc {
  /** The function that makes it */
  name: string;
  code: string;
  html: string;
  /** Options only this email has */
  props: PropDoc[];
}

export interface Release {
  package: string;
  /** Missing for work that has not been released */
  version?: string;
  date?: string;
  changes: { level: "major" | "minor" | "patch"; text: string }[];
}
