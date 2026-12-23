import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@steward-apps/ui";
import type { ComponentDoc } from "../types";
import { inline } from "./inline";

export const PropsTable = ({ component, props }: ComponentDoc["props"][number]) => (
  <div className="mb-8">
    <h3 className="mb-2 font-mono text-sm font-semibold">{component}</h3>
    {props.length === 0 ? (
      <p className="text-sm text-muted-foreground">
        No props of its own. It passes everything on to the element or Radix part it wraps.
      </p>
    ) : (
      <div className="rounded-lg border border-border bg-surface">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Prop</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Default</TableHead>
              <TableHead>What it does</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {props.map((prop) => (
              <TableRow key={prop.name}>
                <TableCell className="whitespace-nowrap align-top font-mono text-xs font-medium">
                  {prop.name}
                  {prop.required && <span className="text-muted-foreground"> (required)</span>}
                </TableCell>
                <TableCell className="max-w-72 break-words align-top font-mono text-xs text-muted-foreground">
                  {prop.type}
                </TableCell>
                <TableCell className="align-top font-mono text-xs text-muted-foreground">
                  {prop.defaultValue ?? ""}
                </TableCell>
                <TableCell className="min-w-48 align-top text-sm">
                  {inline(prop.description)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )}
  </div>
);
