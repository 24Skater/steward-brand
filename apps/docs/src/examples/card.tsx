import { CalendarDays, MapPin } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Pattern,
} from "@steward-apps/ui";

export function Basic() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Newcomers' lunch</CardTitle>
        <CardDescription>Meet the pastors and ask anything.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p className="flex items-center gap-2">
          <CalendarDays className="size-4" /> Sunday, 12:30 pm
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="size-4" /> Fellowship hall
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button>Save my seat</Button>
        <Button variant="ghost">Details</Button>
      </CardFooter>
    </Card>
  );
}

/** Use a brand pattern when there is no photo. */
export function WithCover() {
  return (
    <Card className="w-full max-w-sm overflow-hidden">
      <div className="relative h-36 bg-[#0d1b2e]">
        <Pattern name="arches" className="text-primary opacity-40" />
        <Badge className="absolute left-4 top-4">6 weeks</Badge>
      </div>
      <CardHeader>
        <CardTitle>Foundations class</CardTitle>
        <CardDescription>Wednesdays at 7 pm, starting April 9.</CardDescription>
      </CardHeader>
    </Card>
  );
}

export function Profile() {
  return (
    <Card className="w-full max-w-xs text-center">
      <CardContent className="flex flex-col items-center pt-8">
        <Avatar size="xl">
          <AvatarFallback>ML</AvatarFallback>
        </Avatar>
        <h3 className="mt-4 font-semibold">Marcus Lee</h3>
        <p className="text-sm text-muted-foreground">Worship pastor</p>
        <Button variant="outline" size="sm" className="mt-5">
          Send message
        </Button>
      </CardContent>
    </Card>
  );
}
