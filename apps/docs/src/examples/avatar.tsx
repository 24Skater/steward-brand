import { Avatar, AvatarFallback, AvatarImage } from "@steward-apps/ui";

export function Sizes() {
  return (
    <div className="flex items-center gap-4">
      {(["sm", "md", "lg", "xl"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}

export function WithImage() {
  const photo =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23c49a2e'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%230d1b2e'/%3E%3Cpath d='M6 40a14 14 0 0 1 28 0' fill='%230d1b2e'/%3E%3C/svg%3E";
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarImage src={photo} alt="" />
      </Avatar>
      <div className="text-sm">
        <p className="font-medium">Marcus Lee</p>
        <p className="text-muted-foreground">Worship pastor</p>
      </div>
    </div>
  );
}

export function Group() {
  return (
    <div className="flex items-center -space-x-2">
      {["SC", "ML", "AA"].map((initials) => (
        <Avatar key={initials} className="ring-2 ring-background">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
      <Avatar className="ring-2 ring-background">
        <AvatarFallback className="bg-surface-muted text-foreground">+9</AvatarFallback>
      </Avatar>
    </div>
  );
}
