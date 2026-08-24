'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  Bell,
  Search,
  RefreshCw,
  User,
  ShieldCheck,
  ChevronDown,
  X,
  CheckCircle2,
} from 'lucide-react';

interface HeaderBarProps {
  onToggleMobileSidebar: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ onToggleMobileSidebar }) => {
  const { user, liveRates, ratesLoading, refreshRates, setDashboardTab } = useApp();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 'n1',
      title: 'Transfer Completed',
      desc: 'HID-88492019 of 2,500 SEK was delivered to Tarikul Islam via bKash.',
      time: '10 min ago',
      read: false,
    },
    {
      id: 'n2',
      title: 'Exchange Rate Alert',
      desc: 'BDT exchange rate increased to 11.30 per SEK.',
      time: '2 hours ago',
      read: true,
    },
    {
      id: 'n3',
      title: 'Security Verification',
      desc: '256-Bit SSL protection & KYC status confirmed.',
      time: '1 day ago',
      read: true,
    },
  ];

  return (
    <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs">
      {/* Left: Mobile Toggle & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:block">
          <h2 className="text-base font-extrabold text-slate-900 leading-tight">
            Welcome back, {user.fullName.split(' ')[0]} 👋
          </h2>
          <p className="text-xs text-slate-500">
            Send money globally with live guaranteed FX exchange rates.
          </p>
        </div>
      </div>

      {/* Center: Live FX Ticker pill */}
      <div className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Live FX Rate:</span>
        <span className="font-extrabold text-slate-900">
          1 SEK = {liveRates['BDT'] ? (liveRates['BDT'] * 0.992).toFixed(2) : '11.30'} BDT
        </span>
        <span className="text-slate-400">|</span>
        <span className="font-extrabold text-slate-900">
          1 SEK = {liveRates['ERN'] ? (liveRates['ERN'] * 0.992).toFixed(2) : '1.42'} ERN
        </span>
        <button
          onClick={() => refreshRates()}
          className="p-1 hover:text-[#E53935] transition-colors"
          title="Refresh rates"
        >
          <RefreshCw className={`w-3 h-3 ${ratesLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E53935]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                  Notifications
                </h4>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-2xl border text-xs transition-colors ${
                      !n.read ? 'bg-red-50/50 border-red-100' : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-slate-900">{n.title}</span>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Quick Button */}
        <button
          onClick={() => { setDashboardTab('profile'); router.push('/dashboard/profile'); }}
          className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
        >
          <div className="w-8 h-8 rounded-xl bg-[#E53935] flex items-center justify-center text-white font-bold text-xs shadow-xs">
            {user.fullName.charAt(0)}
          </div>
          <div className="hidden sm:block text-left">
            <span className="block text-xs font-bold text-slate-900 leading-none">
              {user.fullName}
            </span>
            <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-0.5">
              <ShieldCheck className="w-2.5 h-2.5" />
              Verified
            </span>
          </div>
        </button>
      </div>
    </header>
  );
};
