import { useId } from "react";
import {
  FormField,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@steward-apps/ui";

export function Basic() {
  const id = useId();
  return (
    <FormField label="Campus" htmlFor={id} className="w-full max-w-xs">
      <Select>
        <SelectTrigger id={id}>
          <SelectValue placeholder="Choose a campus" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="downtown">Downtown</SelectItem>
          <SelectItem value="north">North</SelectItem>
          <SelectItem value="online">Online</SelectItem>
        </SelectContent>
      </Select>
    </FormField>
  );
}

export function Grouped() {
  return (
    <Select defaultValue="nursery">
      <SelectTrigger aria-label="Ministry" className="max-w-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Children</SelectLabel>
          <SelectItem value="nursery">Nursery</SelectItem>
          <SelectItem value="elementary">Elementary</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Adults</SelectLabel>
          <SelectItem value="worship">Worship team</SelectItem>
          <SelectItem value="hospitality">Hospitality</SelectItem>
          <SelectItem value="care" disabled>
            Care team (full)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function Disabled() {
  return (
    <Select disabled defaultValue="owner">
      <SelectTrigger aria-label="Role" className="max-w-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="owner">Owner</SelectItem>
      </SelectContent>
    </Select>
  );
}
