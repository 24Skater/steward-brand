import { CalendarDays, DollarSign, House, Settings, Users } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarLink,
  SidebarSection,
  SidebarSectionTitle,
  SidebarSeparator,
} from "@steward-apps/ui";

export function Complete() {
  return (
    <div className="h-[28rem] overflow-hidden rounded-lg">
      <Sidebar>
        <SidebarHeader className="font-semibold">Congregation</SidebarHeader>
        <SidebarContent>
          <SidebarSection>
            <SidebarLink active icon={<House />} href="#Complete">
              Home
            </SidebarLink>
          </SidebarSection>
          <SidebarSection>
            <SidebarSectionTitle>Ministry</SidebarSectionTitle>
            <SidebarLink icon={<Users />} href="#Complete">
              People
              <Badge className="ml-auto">12</Badge>
            </SidebarLink>
            <SidebarLink icon={<CalendarDays />} href="#Complete">
              Events
            </SidebarLink>
            <SidebarLink icon={<DollarSign />} href="#Complete">
              Giving
            </SidebarLink>
          </SidebarSection>
          <SidebarSeparator />
          <SidebarLink icon={<Settings />} href="#Complete">
            Settings
          </SidebarLink>
        </SidebarContent>
        <SidebarFooter className="flex items-center gap-3 text-sm">
          <Avatar size="sm">
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          Sarah Chen
        </SidebarFooter>
      </Sidebar>
    </div>
  );
}

/** Give icon-only links an sr-only label, so they still have a name. */
export function IconsOnly() {
  return (
    <div className="h-64 overflow-hidden rounded-lg">
      <Sidebar className="w-16">
        <SidebarContent className="space-y-1">
          <SidebarLink active icon={<House />} href="#IconsOnly" className="justify-center px-0">
            <span className="sr-only">Home</span>
          </SidebarLink>
          <SidebarLink icon={<Users />} href="#IconsOnly" className="justify-center px-0">
            <span className="sr-only">People</span>
          </SidebarLink>
          <SidebarLink icon={<Settings />} href="#IconsOnly" className="justify-center px-0">
            <span className="sr-only">Settings</span>
          </SidebarLink>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
