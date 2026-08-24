'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Send,
  Users,
  History,
  User,
  LogOut,
  Home,
  ShieldCheck,
  ChevronRight,
  X,
} from 'lucide-react';
import { DashboardTab } from '../../types';

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, setIsMobileOpen }) => {
  const { dashboardTab, setDashboardTab, setViewMode, user, logout } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  const navItems: { id: DashboardTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      id: 'send',
      label: 'Send Money',
      icon: <Send className="w-5 h-5" />,
      badge: 'Fast',
    },
    {
      id: 'recipients',
      label: 'Recipients',
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: 'transactions',
      label: 'Transactions',
      icon: <History className="w-5 h-5" />,
    },
    {
      id: 'profile',
      label: 'Profile & Settings',
      icon: <User className="w-5 h-5" />,
    },
  ];

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-slate-300 flex flex-col justify-between border-r border-slate-800 transition-transform duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Top Logo */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div
              onClick={() => { setViewMode('landing'); router.push('/'); }}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#E53935] flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-red-500/20">
                H
              </div>
              <div>
                <span className="font-black text-lg text-white tracking-tight">Hidmona</span>
                <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider -mt-1">
                  User Portal
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Status Badge */}
          <div className="p-4 mx-3 my-3 rounded-2xl bg-slate-850 bg-slate-800/60 border border-slate-700/60 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E53935] to-amber-500 flex items-center justify-center font-bold text-white shadow">
              {user.fullName.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-white truncate">{user.fullName}</h4>
              <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold mt-0.5">
                <ShieldCheck className="w-3 h-3" />
                <span>KYC {user.kycStatus}</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 space-y-1.5">
            <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              Main Menu
            </div>

            {navItems.map((item) => {
              const isActive = pathname === (item.id === 'overview' ? '/dashboard' : `/dashboard/${item.id}`);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setDashboardTab(item.id);
                    router.push(item.id === 'overview' ? '/dashboard' : `/dashboard/${item.id}`);
                    setIsMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl font-bold text-xs transition-all ${
                    isActive
                      ? 'bg-[#E53935] text-white shadow-lg shadow-red-500/20'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                        isActive ? 'bg-white/20 text-white' : 'bg-emerald-950 text-emerald-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-800 space-y-1.5">
          <button
            onClick={() => { setViewMode('landing'); router.push('/'); }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Website</span>
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/40 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
