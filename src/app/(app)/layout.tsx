"use client";

import React from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { AppLogo } from "@/components/app-logo";
import { MainNav } from "@/components/main-nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-2">
          <AppLogo />
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
        <SidebarFooter className="flex-col items-start gap-3 p-2">
          <Separator className="mb-2" />
          <div className="flex w-full items-center gap-3">
            <Avatar className="size-8">
              {userAvatar && (
                <AvatarImage
                  src={userAvatar.imageUrl}
                  data-ai-hint={userAvatar.imageHint}
                  alt="User Avatar"
                />
              )}
              <AvatarFallback>CA</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-sm font-medium">
                Community Admin
              </span>
              <span className="truncate text-xs text-sidebar-foreground/70">
                admin@example.com
              </span>
            </div>
            <Button variant="ghost" size="icon" className="ml-auto shrink-0">
              <LogOut className="size-4" />
              <span className="sr-only">Log Out</span>
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
