import { Accordion, AccordionItem } from "@steward-apps/ui";

/** Opening one closes the others. */
export function OneAtATime() {
  return (
    <Accordion exclusive className="max-w-md">
      <AccordionItem title="What should I wear?" defaultOpen>
        Whatever you're comfortable in. You'll see jeans and you'll see ties.
      </AccordionItem>
      <AccordionItem title="What about my kids?">
        Check-in opens 20 minutes before each service. Every volunteer is screened.
      </AccordionItem>
      <AccordionItem title="Where do I park?">
        The first row by the front door is saved for guests.
      </AccordionItem>
    </Accordion>
  );
}

/** Each item is its own card, and several can be open. */
export function Separated() {
  return (
    <Accordion variant="separated" className="max-w-md">
      <AccordionItem title="Email receipts" defaultOpen>
        Sent right after each gift.
      </AccordionItem>
      <AccordionItem title="Yearly statements">Sent every January.</AccordionItem>
    </Accordion>
  );
}
