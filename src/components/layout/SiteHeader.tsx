"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Zap } from "lucide-react";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";

export function SiteHeader() {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
        {isMobile && <SidebarTrigger />}
        <Link href="/" className="flex items-center gap-2 font-bold font-headline text-lg">
            <Zap className="h-6 w-6 text-primary" />
            <span className="">MoodBoost</span>
        </Link>
    </header>
  );
}
