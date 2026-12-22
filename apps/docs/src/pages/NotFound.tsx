import { Button } from "@steward-apps/ui";
import { href } from "../site/href";
import { PageHeader, Shell } from "../site/Shell";

export default function NotFound() {
  return (
    <Shell current="404">
      <PageHeader title="This page isn't here">
        It may have moved. Search the kit, or pick a page from the menu.
      </PageHeader>
      <Button asChild>
        <a href={href("components/")}>See all components</a>
      </Button>
    </Shell>
  );
}
