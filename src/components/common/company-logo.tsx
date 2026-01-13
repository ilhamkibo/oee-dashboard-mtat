"use client";

import Image from "next/image";
import Link from "next/link";
import { SidebarMenu, SidebarMenuItem } from "../../context/SidebarContext";

export function CompanyLogo() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Link href="/" className="flex items-center gap-3 px-3 py-2">
          <Image
            src="/images/mtat-logo-remove.png"
            alt="MTAT Indonesia"
            width={60}
            height={60}
            className="rounded-lg"
          />

          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-sm">MTAT Indonesia</span>
            <span className="text-xs text-muted-foreground">OEE Dashboard</span>
          </div>
        </Link>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
