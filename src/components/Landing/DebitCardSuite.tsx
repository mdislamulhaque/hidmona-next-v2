'use client';

import React, { useState } from 'react';
import { CreditCard, Shield, Smartphone, Zap, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DebitCardSuite: React.FC = () => {
  const { user, setAuthModal, isLoggedIn, addToast } = useApp();
  const [showCardNumber, setShowCardNumber] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);

  const handleOrderCard = () => {
    if (!isLoggedIn) {
      setAuthModal('signup');
    } else {
      addToast({
        title: 'Debit Card Application Requested',
        description: 'Your virtual Hidmona Card is ready for activation in your account.',
        type: 'success',
      });
    }
  };

  return (
    <section id="debit-card" className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Interactive Card Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Debit Card Graphic */}
            <div
              className={`w-full max-w-sm h-56 rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden transition-all duration-300 ${
                isFrozen
                  ? 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 border-2 border-dashed border-sky-400/50 opacity-80'
                  : 'bg-gradient-to-br from-slate-950 via-slate-900 to-[#D32F2F] border border-slate-700/80 shadow-red-500/20'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#E53935] flex items-center justify-center font-black text-white text-sm">
                    H
                  </div>
                  <span className="font-extrabold tracking-tight text-white text-base">
                    Hidmona
                  </span>
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white/10 text-white backdrop-blur">
                  PREMIUM VISA
                </span>
              </div>

              {/* Chip & Wireless */}
              <div className="flex items-center gap-4 my-2">
                <div className="w-10 h-7 rounded-md bg-gradient-to-r from-amber-200 to-amber-400 border border-amber-500/40 shadow-inner"></div>
                <div className="text-slate-400">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                </div>
              </div>

              {/* Card Number */}
              <div>
                <div className="text-xs font-mono tracking-widest text-slate-300 flex items-center justify-between">
                  <span>
                    {showCardNumber ? '4242 •••• •••• 8812' : '•••• •••• •••• 8812'}
                  </span>
                  <button
                    onClick={() => setShowCardNumber(!showCardNumber)}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    {showCardNumber ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Footer details */}
                <div className="flex justify-between items-end mt-3 text-[11px]">
                  <div>
                    <span className="block text-slate-400 text-[9px] uppercase font-bold">
                      Cardholder
                    </span>
                    <span className="font-bold text-white uppercase">
                      {isLoggedIn ? user.fullName : 'ALEXANDER WRIGHT'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-400 text-[9px] uppercase font-bold">
                      Expires
                    </span>
                    <span className="font-bold text-white">12/28</span>
                  </div>
                  <div className="font-bold italic text-white text-base">VISA</div>
                </div>
              </div>
            </div>

            {/* Card Controls interactive bar */}
            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={() => setIsFrozen(!isFrozen)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isFrozen
                    ? 'bg-sky-500 text-white border-sky-400'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                }`}
              >
                {isFrozen ? '❄️ Card Frozen (Click to Unfreeze)' : 'Freeze Card'}
              </button>
            </div>
          </div>

          {/* Right Column: Features & 3-Step Process */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-red-950 text-[#E53935] text-xs font-extrabold uppercase tracking-wider border border-red-800/50">
                Hidmona Debit Card
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
                Spend Anywhere Worldwide with 0% Foreign Fees
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                Connect your multi-currency balance directly to a physical or virtual Hidmona Visa Debit Card. Pay in 150+ countries with interbank exchange rates.
              </p>
            </div>

            {/* Card Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">0% Foreign Transaction Fees</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    No hidden FX markup on POS purchases or global online shopping.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
                <Smartphone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Apple Pay & Google Wallet</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Add virtual card instantly to your phone for touchless payments.
                  </p>
                </div>
              </div>
            </div>

            {/* 3-Step Card Issue Process */}
            <div className="pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                3-Step Card Issue Process
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[#E53935] font-black text-sm block mb-1">01.</span>
                  <h5 className="font-bold text-white">Register & Verify</h5>
                  <p className="text-slate-400 text-[11px] mt-0.5">Quick 1-minute ID check</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[#E53935] font-black text-sm block mb-1">02.</span>
                  <h5 className="font-bold text-white">Choose Card</h5>
                  <p className="text-slate-400 text-[11px] mt-0.5">Instant virtual or physical</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[#E53935] font-black text-sm block mb-1">03.</span>
                  <h5 className="font-bold text-white">Spend Worldwide</h5>
                  <p className="text-slate-400 text-[11px] mt-0.5">Over 50M+ Visa merchants</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleOrderCard}
                className="py-3.5 px-6 rounded-2xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-sm shadow-xl shadow-red-500/20 transition-all flex items-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Get Your Free Hidmona Card</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
