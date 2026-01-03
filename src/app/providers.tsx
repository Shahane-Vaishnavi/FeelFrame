"use client";

import { AppStateProvider } from '@/context/AppStateContext'; 

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AppStateProvider>
      {children}
    </AppStateProvider>
  );
}
