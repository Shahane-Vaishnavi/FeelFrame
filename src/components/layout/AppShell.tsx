"use client";

import { usePathname } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { SiteSidebar } from './SiteSidebar';
import { SiteHeader } from './SiteHeader';
import { useIsMobile } from '@/hooks/use-mobile';

const AUTH_ROUTES = ['/login', '/signup'];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const isAuthPage = AUTH_ROUTES.includes(pathname);

  if (isAuthPage) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4">
        {children}
      </main>
    );
  }

  return (
    <SidebarProvider>
        <Sidebar>
            <SiteSidebar />
        </Sidebar>
        <SidebarInset>
            <div className="flex h-full flex-col">
                <SiteHeader />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
