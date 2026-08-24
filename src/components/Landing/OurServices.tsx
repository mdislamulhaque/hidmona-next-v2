'use client';

import React from 'react';
import { Send, Wallet, Building2, Store, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useRouter } from 'next/navigation';

export const OurServices: React.FC = () => {
  const { setViewMode } = useApp();
  const router = useRouter();

  const services = [
    {
      icon: <Send className="w-6 h-6 text-[#E53935]" />,
      title: 'Global Money Transfer',
      desc: 'Send funds instantly to family and friends with locked-in FX rates, zero hidden fees, and transparent tracking.',
      badge: 'Popular',
    },
    {
      icon: <Wallet className="w-6 h-6 text-[#E53935]" />,
      title: 'Multi-Currency Wallets',
      desc: 'Hold, convert, and manage EUR, USD, SEK, GBP, and local currencies simultaneously in one unified digital account.',
      badge: 'New Feature',
    },
    {
      icon: <Building2 className="w-6 h-6 text-[#E53935]" />,
      title: 'Business & Merchant Payments',
      desc: 'Seamless B2B bulk payouts, invoice settlements, and supplier payments across international corridors.',
      badge: 'Enterprise',
    },
    {
      icon: <Store className="w-6 h-6 text-[#E53935]" />,
      title: 'Over-The-Counter Cash Pickup',
      desc: 'Instant cash pickup at thousands of verified agent counters across East Africa and South Asia.',
      badge: '100k+ Agents',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="px-3 py-1 rounded-full bg-red-100 text-[#E53935] text-xs font-extrabold uppercase tracking-wider">
            Financial Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Our Services - Premium Financial Solutions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Tailored financial products designed for individuals, families, and growing international businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center">
                    {srv.icon}
                  </div>
                  <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-slate-200 text-slate-800 uppercase tracking-wide">
                    {srv.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">{srv.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{srv.desc}</p>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-200/60">
                <button
                  onClick={() => {
                    setViewMode('dashboard');
                    router.push('/dashboard/send');
                  }}
                  className="w-full py-2.5 px-4 bg-white hover:bg-slate-900 hover:text-white text-slate-900 font-bold text-xs rounded-xl border border-slate-300 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Explore Service</span>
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
