"use client";

import * as React from "react";
import {
  ChevronRight,
  Command,
  GalleryVerticalEnd,
  LayoutDashboard,
  Settings,
  UserCog,
} from "lucide-react";

import {
  SidebarGroup,
  SidebarGroupLabel,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarMenuAction,
} from "@/src/context/SidebarContext";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { usePathname } from "next/navigation";
import { CompanyLogo } from "../common/company-logo";

type NavSubItem = {
  title: string;
  url: string;
};

type NavAdminItem = {
  name: string;
  url: string;
  icon: React.ElementType;
  items?: NavSubItem[];
};

const data: { navMain: NavAdminItem[]; navAdmin: NavAdminItem[] } = {
  navMain: [
    {
      name: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
      items: [],
    },
    {
      name: "Production Details",
      url: "/production-details",
      icon: GalleryVerticalEnd,
      items: [
        { title: "Machine A", url: "/machine-a" },
        { title: "Machine B", url: "/machine-b" },
        { title: "Machine C", url: "/machine-c" },
      ],
    },
  ],
  navAdmin: [
    {
      name: "User Management",
      url: "/admin/users",
      icon: UserCog,
      items: [],
    },
    {
      name: "Parameter Settings",
      url: "/admin/settings",
      icon: Settings,
      items: [],
    },
  ],
};

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  return (
    <Sidebar variant="sidebar" {...props}>
      <SidebarHeader>
        <CompanyLogo />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>MAIN MENU</SidebarGroupLabel>

          <SidebarMenu>
            {data.navMain.map((group) =>
              group.items && group.items.length > 0 ? (
                // <Collapsible
                //   key={group.name}
                //   defaultOpen
                //   className="group/collapsible"
                // >
                //   <SidebarMenuItem>
                //     <SidebarMenuButton asChild>
                //       <CollapsibleTrigger className="flex items-center gap-2">
                //         <group.icon className="size-4" />
                //         <span>{group.name}</span>
                //         <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                //       </CollapsibleTrigger>
                //     </SidebarMenuButton>
                //   </SidebarMenuItem>

                //   <CollapsibleContent>
                //     <SidebarMenuSub className="ml-4 border-l pl-2">
                //       {group.items.map((item) => (
                //         <SidebarMenuSubItem key={item.title}>
                //           <SidebarMenuSubButton
                //             asChild
                //             isActive={item.url === pathname}
                //           >
                //             <a href={item.url}>
                //               <span>{item.title}</span>
                //             </a>
                //           </SidebarMenuSubButton>
                //         </SidebarMenuSubItem>
                //       ))}
                //     </SidebarMenuSub>
                //   </CollapsibleContent>
                // </Collapsible>
                <Collapsible
                  key={group.name}
                  asChild
                  defaultOpen={group.url === pathname}
                >
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip={group.name}
                      isActive={group.url === pathname}
                    >
                      <a href={group.url}>
                        <group.icon />
                        <span>{group.name}</span>
                      </a>
                    </SidebarMenuButton>
                    {group.items?.length ? (
                      <>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuAction className="data-[state=open]:rotate-90">
                            <ChevronRight />
                            <span className="sr-only">Toggle</span>
                          </SidebarMenuAction>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {group.items?.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  asChild
                                  isActive={subItem.url === pathname}
                                >
                                  <a href={subItem.url}>
                                    <span>{subItem.title}</span>
                                  </a>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </>
                    ) : null}
                  </SidebarMenuItem>
                </Collapsible>
              ) : (
                <SidebarMenuItem key={group.name}>
                  <SidebarMenuButton asChild isActive={group.url === pathname}>
                    <a href={group.url} className="flex items-center gap-2">
                      <group.icon className="size-4" />
                      <span>{group.name}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            )}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>ADMINISTRATOR</SidebarGroupLabel>

          <SidebarMenu>
            {data.navAdmin.map((group) =>
              group.items && group.items.length > 0 ? (
                <Collapsible
                  key={group.name}
                  defaultOpen
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <CollapsibleTrigger className="flex items-center gap-2">
                        <group.icon className="size-4" />
                        <span>{group.name}</span>
                        <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                      </CollapsibleTrigger>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <CollapsibleContent>
                    <SidebarMenuSub className="ml-4 border-l pl-2">
                      {group.items.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={item.url === pathname}
                          >
                            <a href={item.url}>
                              <span>{item.title}</span>
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              ) : (
                <SidebarMenuItem key={group.name}>
                  <SidebarMenuButton asChild isActive={group.url === pathname}>
                    <a href={group.url} className="flex items-center gap-2">
                      <group.icon className="size-4" />
                      <span>{group.name}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
