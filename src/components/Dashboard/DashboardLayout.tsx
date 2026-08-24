'use client';

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { HeaderBar } from './HeaderBar';
import { TransactionDetailModal } from './TransactionDetailModal';
import { DashboardAuthGuard } from './DashboardAuthGuard';
import { useApp } from '@/context/AppContext';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { selectedTxForDetail, setSelectedTxForDetail } = useApp();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <DashboardAuthGuard>
      <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex">
        <Sidebar
          isMobileOpen={isMobileSidebarOpen}
          setIsMobileOpen={setIsMobileSidebarOpen}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <HeaderBar onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)} />
          <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto flex-1">{children}</main>
        </div>

        <TransactionDetailModal
          transaction={selectedTxForDetail}
          onClose={() => setSelectedTxForDetail(null)}
        />
      </div>
    </DashboardAuthGuard>
  );
};
