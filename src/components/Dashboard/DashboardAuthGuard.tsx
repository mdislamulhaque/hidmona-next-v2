'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export function DashboardAuthGuard({ children }: { children: React.ReactNode }) {
  const { isLoggedIn,authHydrated  } = useApp();
  const router = useRouter();
  // const [ready, setReady] = useState(false);

  useEffect(() => {
  if (!authHydrated) return;

  if (!isLoggedIn) {
    router.replace('/');
  }
}, [authHydrated, isLoggedIn, router]);

  if (!authHydrated || !isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-[#E53935] animate-spin mx-auto" />
          <p className="mt-4 text-sm font-semibold text-slate-500">Checking your session…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
