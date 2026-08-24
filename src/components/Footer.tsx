'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Globe2, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setViewMode } = useApp();
  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 text-sm">
      {/* Sleek Partner Header Bar */}
      <div className="border-b border-slate-800 py-6 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              Our Partners
            </div>
            <div className="flex items-center gap-6 opacity-80 hover:opacity-100 transition-all">
              <span className="text-white font-black italic tracking-tighter text-xl">VISA</span>
              <span className="text-white font-black italic tracking-tighter text-xl">mastercard</span>
              <span className="text-white font-bold tracking-tight text-xl text-pink-400">bKash</span>
              <span className="text-white font-bold tracking-tight text-xl text-orange-400">Nagad</span>
              <span className="text-white font-extrabold tracking-wider text-sm text-blue-400">SWIFT</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-500 text-[11px] font-medium">
            <span className="px-2.5 py-1 bg-slate-800 rounded-md text-slate-300 font-semibold border border-slate-700">
              256-bit SSL Secure
            </span>
            <span>© {new Date().getFullYear()} Hidmona Financial. All rights reserved.</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#E53935] rounded-xl flex items-center justify-center text-white shadow-md shadow-red-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <span className="font-bold text-xl text-white tracking-tight">Hidmona</span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Licensed & regulated global financial technology platform. Direct API payout integrations to bank accounts & mobile wallets globally.
          </p>
        </div>

        {/* Col 2: Navigation */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => {
                  setViewMode('landing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setViewMode('dashboard');
                  router.push('/dashboard/send');
                }}
                className="hover:text-white transition-colors text-[#E53935] font-semibold cursor-pointer"
              >
                Send Money Now
              </button>
            </li>
            <li>
              <a href="#why-us" className="hover:text-white transition-colors">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#debit-card" className="hover:text-white transition-colors">
                Hidmona Card
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Compliance & Legal */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
            Compliance & Legal
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a href="#terms" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#aml" className="hover:text-white transition-colors">
                AML & KYC Policy
              </a>
            </li>
            <li>
              <a href="#security" className="hover:text-white transition-colors">
                Security Guarantee
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact & Support */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
            24/7 Support
          </h4>
          <div className="space-y-2 text-xs text-slate-300">
            <p>Kungsgatan 42, Stockholm, Sweden</p>
            <p>+46 8 123 4567</p>
            <p>support@hidmona.com</p>
            <div className="pt-1">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
