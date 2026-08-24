'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AppProvider, useApp } from '@/context/AppContext';
import { ToastContainer } from '@/components/ToastContainer';
import type { DashboardTab } from '@/types';
import { ThemeProvider } from 'next-themes';

const routeToTab: Record<string, DashboardTab> = {
  '/dashboard': 'overview',
  '/dashboard/send': 'send',
  '/dashboard/recipients': 'recipients',
  '/dashboard/transactions': 'transactions',
  '/dashboard/profile': 'profile',
};

function NavigationSync() {
  const pathname = usePathname();
  const { setViewMode, setDashboardTab } = useApp();

  // The URL is the single source of truth for navigation.
  // Context only mirrors the current route for legacy UI state.
  useEffect(() => {
    if (pathname.startsWith('/dashboard')) {
      setViewMode('dashboard');
      setDashboardTab(routeToTab[pathname] ?? 'overview');
    } else {
      setViewMode('landing');
    }
  }, [pathname, setViewMode, setDashboardTab]);

  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
  attribute="class"
  defaultTheme="light"
  enableSystem={false}
  disableTransitionOnChange
>
  <AppProvider>
    <NavigationSync />
    {children}
    <ToastContainer />
  </AppProvider>
</ThemeProvider>
  );
}
