'use client';

import React, { useState } from 'react';
import { MapPin, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { SUPPORTED_CURRENCIES } from '../../data/currencies';
import { useApp } from '../../context/AppContext';
import { useRouter } from 'next/navigation';

export const GlobalLocations: React.FC = () => {
  const { setViewMode } = useApp();
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState<'all' | 'africa' | 'asia' | 'europe'>('all');

  const locations = [
    {
      country: 'Bangladesh',
      code: 'BD',
      flag: '🇧🇩',
      region: 'asia',
      payoutMethods: ['bKash (Instant)', 'Nagad (Instant)', 'Bank Transfer', 'Cash Pickup'],
      agents: '25,000+ Agents',
    },
    {
      country: 'Eritrea',
      code: 'ER',
      flag: '🇪🇷',
      region: 'africa',
      payoutMethods: ['Cash Pickup (Commercial Bank)', 'Direct Bank Transfer'],
      agents: '1,200+ Counters',
    },
    {
      country: 'Kenya',
      code: 'KE',
      flag: '🇰🇪',
      region: 'africa',
      payoutMethods: ['M-Pesa Mobile Wallet', 'Bank Transfer', 'Equity Cash Pickup'],
      agents: '45,000+ Agents',
    },
    {
      country: 'Ethiopia',
      code: 'ET',
      flag: '🇪🇹',
      region: 'africa',
      payoutMethods: ['CBE Birr Wallet', 'Telebirr', 'Commercial Bank of Ethiopia'],
      agents: '15,000+ Branches',
    },
    {
      country: 'Sweden & EU',
      code: 'SE',
      flag: '🇸🇪',
      region: 'europe',
      payoutMethods: ['Bank Direct', 'SEPA Transfer', 'Card Payout'],
      agents: 'Digital Instant',
    },
    {
      country: 'India',
      code: 'IN',
      flag: '🇮🇳',
      region: 'asia',
      payoutMethods: ['UPI Payment', 'IMPS Bank Transfer', 'Cash Pickup'],
      agents: '60,000+ Locations',
    },
  ];

  const filtered = locations.filter(
    (loc) => selectedRegion === 'all' || loc.region === selectedRegion
  );

  return (
    <section id="locations" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="px-3 py-1 rounded-full bg-red-100 text-[#E53935] text-xs font-extrabold uppercase tracking-wider">
              Payout Coverage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Global Network & Payout Locations
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-xl">
              Delivering money safely through banks, mobile wallets, and cash agent pickup counters across continents.
            </p>
          </div>

          {/* Region Tabs */}
          <div className="flex bg-slate-200 p-1 rounded-2xl text-xs font-bold text-slate-700">
            {(['all', 'africa', 'asia', 'europe'] as const).map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-4 py-2 rounded-xl capitalize transition-all ${
                  selectedRegion === reg
                    ? 'bg-white text-slate-900 shadow-sm font-extrabold'
                    : 'hover:text-slate-900'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((loc) => (
            <div
              key={loc.country}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl">{loc.flag}</span>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">{loc.country}</h3>
                    <span className="text-[11px] text-slate-500 font-medium">{loc.agents}</span>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Active Corridor
                </span>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Supported Delivery Channels
                </span>
                {loc.payoutMethods.map((pm, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E53935]" />
                    <span>{pm}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setViewMode('dashboard');
                    router.push('/dashboard/send');
                  }}
                  className="text-xs font-bold text-[#E53935] hover:underline flex items-center gap-1"
                >
                  <span>Send to {loc.country}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
