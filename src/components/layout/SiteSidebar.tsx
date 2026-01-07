"use client"

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { usePathname, useRouter } from "next/navigation"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  CheckSquare,
  Lightbulb,
  LogOut,
  Smile,
  Zap,
} from "lucide-react"

export function SiteSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const menuItems = [
    {
      path: "/",
      label: "Mood",
      icon: Smile,
    },
    {
      path: "/tasks",
      label: "Tasks",
      icon: CheckSquare,
    },
    {
      path: "/suggestions",
      label: "Suggestions",
      icon: Lightbulb,
    },
    {
      path: "/analytics",
      label: "Analytics",
      icon: BarChart3,
    },
  ]

  return (
    <>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary"/>
            <div className="font-headline text-lg font-semibold">MoodBoost</div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.path}>
              <SidebarMenuButton
                onClick={() => router.push(item.path)}
                isActive={pathname === item.path}
                tooltip={item.label}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarSeparator />
        <div className="flex items-center gap-3 p-2">
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/user/40/40" />
            <AvatarFallback>V</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Vaishnavi Shahane</span>
            <span className="text-xs text-muted-foreground">user@moodboost.com</span>
          </div>
        </div>
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
            <a href="/login">
                <LogOut />
                <span>Logout</span>
            </a>
        </Button>
      </SidebarFooter>
    </>
  )
}
