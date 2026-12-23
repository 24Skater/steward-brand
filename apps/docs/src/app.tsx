import type { ComponentType } from "react";
import {
  allPages,
  componentPath,
  components,
  componentsPage,
  emailsPage,
  examplesPage,
  releasesPage,
  type PageEntry,
} from "./registry";
import { examplePath, examples as exampleEntries } from "./exampleRegistry";
import type { ScreenModule } from "./pages/ExamplePage";
import type { ComponentDoc } from "./types";

type PageModule = { default: ComponentType };
type ExampleModule = Record<string, ComponentType>;

const exampleModules = import.meta.glob<ExampleModule>("./examples/*.tsx");
const screenModules = import.meta.glob<ScreenModule>("./screens/*.tsx");
const componentDocs = import.meta.glob<ComponentDoc>("./generated/components/*.json", {
  import: "default",
});

const pageLoaders: Record<string, () => Promise<PageModule>> = {
  "": () => import("./pages/Landing"),
  "get-started/": () => import("./pages/GetStarted"),
  "your-church/": () => import("./pages/YourChurch"),
  "foundations/logo/": () => import("./pages/Logo"),
  "foundations/color/": () => import("./pages/Color"),
  "foundations/type/": () => import("./pages/TypeScale"),
  "foundations/shape/": () => import("./pages/Shape"),
  "foundations/icons/": () => import("./pages/Icons"),
  "foundations/voice/": () => import("./pages/Voice"),
  "foundations/themes/": () => import("./pages/Themes"),
  [componentsPage.path]: () => import("./pages/ComponentsIndex"),
  [examplesPage.path]: () => import("./pages/ExamplesIndex"),
  [emailsPage.path]: () => import("./pages/Emails"),
  [releasesPage.path]: () => import("./pages/Releases"),
};

export const paths = ["", ...allPages.map((page) => page.path)];

const landing: PageEntry = {
  path: "",
  title: "Steward brand kit",
  description: `Colors, type, icons and ${components.length} React components for church software. Free and open source.`,
};

export interface LoadedPage {
  Page: ComponentType;
  meta: PageEntry;
}

export async function loadPage(path: string): Promise<LoadedPage> {
  const meta = path === "" ? landing : allPages.find((page) => page.path === path);
  const load = pageLoaders[path];
  if (meta && load) return { Page: (await load()).default, meta };

  const example = exampleEntries.find((entry) => examplePath(entry.slug) === path);
  const loadScreen = example && screenModules[`./screens/${example.slug}.tsx`];
  if (meta && loadScreen) {
    const [{ ExamplePage }, screen] = await Promise.all([
      import("./pages/ExamplePage"),
      loadScreen(),
    ]);
    return { Page: () => <ExamplePage entry={example} screen={screen} />, meta };
  }

  const entry = components.find((component) => componentPath(component.slug) === path);
  const loadExamples = entry && exampleModules[`./examples/${entry.slug}.tsx`];
  const loadDoc = entry && componentDocs[`./generated/components/${entry.slug}.json`];
  if (!meta || !loadExamples || !loadDoc) {
    return {
      Page: (await import("./pages/NotFound")).default,
      meta: { path, title: "Page not found", description: "This page does not exist." },
    };
  }

  const [{ ComponentPage }, examples, doc] = await Promise.all([
    import("./pages/ComponentPage"),
    loadExamples(),
    loadDoc(),
  ]);
  return { Page: () => <ComponentPage entry={entry} examples={examples} doc={doc} />, meta };
}
