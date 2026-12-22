import { Tabs, TabsContent, TabsList, TabsTrigger } from "@steward-apps/ui";

export function Basic() {
  return (
    <Tabs defaultValue="details" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="family">Family</TabsTrigger>
        <TabsTrigger value="giving">Giving</TabsTrigger>
      </TabsList>
      <TabsContent value="details" className="pt-3 text-sm">
        Sarah joined in March 2019 and serves on the kids team.
      </TabsContent>
      <TabsContent value="family" className="pt-3 text-sm">
        Married to Daniel. Two children, Lily and Sam.
      </TabsContent>
      <TabsContent value="giving" className="pt-3 text-sm">
        Only the finance team can see giving.
      </TabsContent>
    </Tabs>
  );
}

export function FullWidth() {
  return (
    <Tabs defaultValue="in" className="w-full max-w-sm">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="in">Check in</TabsTrigger>
        <TabsTrigger value="out">Check out</TabsTrigger>
      </TabsList>
      <TabsContent value="in" className="pt-3 text-sm">
        Scan a tag or search by phone number.
      </TabsContent>
      <TabsContent value="out" className="pt-3 text-sm">
        Match the pickup tag first.
      </TabsContent>
    </Tabs>
  );
}

export function DisabledTab() {
  return (
    <Tabs defaultValue="draft">
      <TabsList>
        <TabsTrigger value="draft">Draft</TabsTrigger>
        <TabsTrigger value="sent" disabled>
          Sent
        </TabsTrigger>
      </TabsList>
      <TabsContent value="draft" className="pt-3 text-sm">
        Nothing sent yet.
      </TabsContent>
    </Tabs>
  );
}
