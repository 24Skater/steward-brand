import { useId } from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FormField,
  Input,
} from "@steward-apps/ui";

export function WithForm() {
  const id = useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add an event</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add an event</DialogTitle>
          <DialogDescription>You can add details and photos later.</DialogDescription>
        </DialogHeader>
        <FormField label="Name" htmlFor={`${id}-name`}>
          <Input id={`${id}-name`} placeholder="Spring potluck" />
        </FormField>
        <FormField label="Date" htmlFor={`${id}-date`}>
          <Input id={`${id}-date`} type="date" />
        </FormField>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Add event</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Long content scrolls inside, so the buttons stay in reach. */
export function LongContent() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Read the child safety policy</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Child safety policy</DialogTitle>
          <DialogDescription>Every volunteer reads this once a year.</DialogDescription>
        </DialogHeader>
        <div tabIndex={0} className="max-h-60 space-y-4 overflow-y-auto text-sm leading-6">
          <p>Two screened adults are in the room at all times.</p>
          <p>Children leave only with an adult who has the matching pickup tag.</p>
          <p>Doors stay open, or have a window that is never covered.</p>
          <p>Write down any injury the same day, however small, and tell the parent.</p>
          <p>Photos are taken only by staff, and only with a parent's written yes.</p>
          <p>Report a concern to the safety lead at once. You never need proof to report.</p>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>I've read it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
