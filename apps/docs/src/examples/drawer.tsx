import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Radio,
  RadioGroup,
} from "@steward-apps/ui";

export function Filters() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Filter members</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filter members</DrawerTitle>
          <DrawerDescription>Shows 482 people now.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <RadioGroup label="Status" defaultValue="active">
            <Radio value="active">Active</Radio>
            <Radio value="away">Away</Radio>
            <Radio value="all">Everyone</Radio>
          </RadioGroup>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button>Show people</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function EverySide() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(["left", "right", "top", "bottom"] as const).map((side) => (
        <Drawer key={side}>
          <DrawerTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </DrawerTrigger>
          <DrawerContent side={side}>
            <DrawerHeader>
              <DrawerTitle>From the {side}</DrawerTitle>
              <DrawerDescription>Press Escape to close.</DrawerDescription>
            </DrawerHeader>
            <DrawerBody className="text-sm">Anything can go here.</DrawerBody>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
