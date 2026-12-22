import { AlignCenter, AlignLeft, AlignRight, ChevronDown } from "lucide-react";
import {
  Button,
  ButtonGroup,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@steward-apps/ui";

export function Basic() {
  return (
    <ButtonGroup aria-label="Export">
      <Button variant="outline">CSV</Button>
      <Button variant="outline">Excel</Button>
      <Button variant="outline">PDF</Button>
    </ButtonGroup>
  );
}

/** The usual action on the left, its variations behind the arrow. */
export function SplitButton() {
  return (
    <ButtonGroup aria-label="Send message">
      <Button className="mr-px">Send now</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" aria-label="More ways to send" className="rounded-r-md">
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Schedule for Sunday</DropdownMenuItem>
          <DropdownMenuItem>Save as draft</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}

export function IconToolbar() {
  return (
    <ButtonGroup aria-label="Align text">
      <Button variant="outline" size="icon" aria-label="Left">
        <AlignLeft />
      </Button>
      <Button variant="outline" size="icon" aria-label="Center">
        <AlignCenter />
      </Button>
      <Button variant="outline" size="icon" aria-label="Right">
        <AlignRight />
      </Button>
    </ButtonGroup>
  );
}

export function Vertical() {
  return (
    <ButtonGroup aria-label="Move slide" orientation="vertical">
      <Button variant="outline">Move up</Button>
      <Button variant="outline">Move down</Button>
    </ButtonGroup>
  );
}
