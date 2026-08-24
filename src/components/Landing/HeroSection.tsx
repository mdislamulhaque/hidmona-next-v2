'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Star,
  ChevronDown,
  RefreshCw,
  Info,
  ChevronLeft,
  ChevronRight,
  Lock,
  ArrowLeftRight,
} from 'lucide-react';
import { SUPPORTED_CURRENCIES } from '../../data/currencies';
import { motion, AnimatePresence } from 'motion/react';
import { SearchableCountrySelect } from '../Common/SearchableCountrySelect';
import { useRouter } from 'next/navigation';

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const {
    transferState,
    updateTransferState,
    handleSendNowFromHero,
    isLoggedIn,
    ratesLoading,
    refreshRates,
    addToast,
  } = useApp();

  // Carousel slider state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isBreakdownExpanded, setIsBreakdownExpanded] = useState(true);

  const slides = [
    {
      badge: '⚡ Instant Express Transfers',
      title: 'Send Money Home in Minutes with Zero Hassle',
      description:
        'Transfer directly to bKash, Nagad, Mobile Wallets, and Bank Accounts across East Africa & South Asia with locked-in FX rates.',
      accent: '2-min Delivery Guarantee',
    },
    {
      badge: '💎 Best Exchange Rates Guaranteed',
      title: 'Maximize Every Transfer with Competitive Live Rates',
      description:
        'We match real interbank market rates with zero hidden markups or surprise transfer fees. What you see is what your family gets.',
      accent: '0% Hidden Commissions',
    },
    {
      badge: '🛡️ Bank-Grade Security',
      title: '256-Bit SSL Encryption & FINMA Regulatory Compliance',
      description:
        'Your hard-earned money is protected by multi-factor security protocols and end-to-end encrypted transaction audits.',
      accent: '100% Money-Back Guarantee',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const sendCurrencies = SUPPORTED_CURRENCIES.filter((c) => c.type === 'send' || c.type === 'both');
  const receiveCurrencies = SUPPORTED_CURRENCIES.filter((c) => c.type === 'receive' || c.type === 'both');

  const activeSendCurrencyObj = SUPPORTED_CURRENCIES.find(
    (c) => c.code === transferState.sendCurrency
  ) || sendCurrencies[0];

  const activeReceiveCurrencyObj = SUPPORTED_CURRENCIES.find(
    (c) => c.code === transferState.receiveCurrency
  ) || receiveCurrencies[0];

  // Available delivery methods based on selected receiving currency
  const availableDeliveryMethods = activeReceiveCurrencyObj.deliveryMethods;

  return (
    <section id="hero" className="relative bg-slate-50 text-slate-900 py-12 lg:py-16 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Carousel & Marketing */}
          <div className="lg:col-span-6 space-y-6">
            {/* Live FX Rates Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-50 text-[#E53935] text-xs font-bold rounded-full border border-red-100 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span>LIVE FX RATES ACTIVE</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Sending Money <br />
              <span className="text-[#E53935]">Home</span> Made Easy.
            </h1>

            {/* Description / Carousel Slider */}
            <div className="min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <div className="inline-block px-3 py-1 rounded-lg bg-red-100/60 text-[#E53935] text-xs font-bold tracking-wide">
                    {slides[currentSlide].badge}
                  </div>

                  <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-lg">
                    {slides[currentSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Navigation Controls */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      currentSlide === idx
                        ? 'w-8 bg-[#E53935]'
                        : 'w-2 bg-slate-200 hover:bg-slate-300'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
                  }
                  className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                  className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80">
              <div className="flex flex-col gap-1">
                <div className="text-3xl font-extrabold text-slate-900">0.0%</div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Transfer Fee
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="text-3xl font-extrabold text-slate-900">120+</div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Countries
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="text-3xl font-extrabold text-slate-900">24/7</div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Support
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Transfer Calculator Widget */}
          <div className="lg:col-span-6 flex items-center justify-center p-2 sm:p-6 bg-slate-100/50 rounded-3xl relative">
            <div className="absolute right-0 top-0 w-64 h-64 bg-red-500/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-300/50 border border-slate-100 p-6 sm:p-8 z-10 relative">
              {/* Header badge */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>
                  Calculate Transfer
                </h2>

                <button
                  onClick={() => refreshRates()}
                  disabled={ratesLoading}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer"
                  title="Refresh Live Exchange Rates"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${ratesLoading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              </div>

              {/* Input 1: You Send */}
              <div className="space-y-4">
                <div className="relative">
                  <label className="text-[10px] font-bold text-slate-400 uppercase absolute left-4 top-2 z-10">
                    You Send
                  </label>
                  <div className="flex items-center border-2 border-slate-100 rounded-2xl bg-slate-50 focus-within:border-red-200 transition-all p-1.5">
                    <input
                      type="number"
                      min="10"
                      max="1000000"
                      value={transferState.sendAmount}
                      onChange={(e) =>
                        updateTransferState({ sendAmount: Math.max(0, Number(e.target.value)) })
                      }
                      className="w-full bg-transparent pt-4 pb-1 px-3 text-xl font-black text-slate-900 focus:outline-none"
                    />

                    {/* Send Searchable Country Select */}
                    <div className="shrink-0 border-l border-slate-200 pl-2">
                      <SearchableCountrySelect
                        value={transferState.sendCurrency}
                        onChange={(code) => updateTransferState({ sendCurrency: code })}
                        label="Sending From (Country / Currency)"
                        buttonClassName="bg-white border-0 shadow-none py-1 px-2"
                      />
                    </div>
                  </div>
                </div>

                {/* Swap Icon Button */}
                <div className="flex justify-center my-2 relative z-20">
                  <div className="bg-white p-1.5 rounded-full border border-slate-200 shadow-md hover:scale-105 transition-transform">
                    <button
                      type="button"
                      onClick={() => {
                        const currentSend = transferState.sendCurrency;
                        const currentReceive = transferState.receiveCurrency;

                        const newReceiveObj = SUPPORTED_CURRENCIES.find((c) => c.code === currentSend);
                        const defaultMethod = newReceiveObj?.deliveryMethods[0] || 'Bank Transfer';

                        updateTransferState({
                          sendCurrency: currentReceive,
                          receiveCurrency: currentSend,
                          deliveryMethod: defaultMethod as any,
                        });

                        const sendCountryObj = SUPPORTED_CURRENCIES.find((c) => c.code === currentReceive);
                        const receiveCountryObj = SUPPORTED_CURRENCIES.find((c) => c.code === currentSend);

                        addToast({
                          title: 'Countries Swapped',
                          description: `Swapped to ${sendCountryObj?.country || currentReceive} ➔ ${receiveCountryObj?.country || currentSend}`,
                          type: 'info',
                        });
                      }}
                      className="w-9 h-9 bg-[#E53935] hover:bg-[#D32F2F] active:scale-95 transition-all rounded-full flex items-center justify-center text-white cursor-pointer shadow-sm"
                      title="Swap Sending & Receiving Countries"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Input 2: Recipient Receives */}
                <div className="relative">
                  <label className="text-[10px] font-bold text-slate-400 uppercase absolute left-4 top-2 z-10">
                    They Receive
                  </label>
                  <div className="flex items-center border-2 border-slate-100 rounded-2xl bg-slate-50 p-1.5">
                    <input
                      type="number"
                      readOnly
                      value={transferState.receiveAmount}
                      className="w-full bg-transparent pt-4 pb-1 px-3 text-xl font-black text-[#E53935] focus:outline-none cursor-default"
                    />

                    {/* Receive Searchable Country Select */}
                    <div className="shrink-0 border-l border-slate-200 pl-2">
                      <SearchableCountrySelect
                        value={transferState.receiveCurrency}
                        onChange={(code) => {
                          const currObj = SUPPORTED_CURRENCIES.find((c) => c.code === code);
                          const defaultMethod = currObj?.deliveryMethods[0] || 'Bank Transfer';
                          updateTransferState({
                            receiveCurrency: code,
                            deliveryMethod: defaultMethod as any,
                          });
                        }}
                        label="Receiving In (Country / Currency)"
                        buttonClassName="bg-white border-0 shadow-none py-1 px-2"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Method Selector */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                    Delivery Method
                  </label>
                  <div className="relative">
                    <select
                      value={transferState.deliveryMethod}
                      onChange={(e) =>
                        updateTransferState({ deliveryMethod: e.target.value as any })
                      }
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 pr-8 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#E53935] cursor-pointer"
                    >
                      {availableDeliveryMethods.map((method) => (
                        <option key={method} value={method}>
                          {method === 'bKash / Nagad' ? '⚡ ' + method + ' (Instant)' : method}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Calculation Breakdown Box */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400 font-medium">Exchange Rate</span>
                    <span className="text-slate-900 font-bold">
                      1 {transferState.sendCurrency} = {transferState.exchangeRate}{' '}
                      {transferState.receiveCurrency}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400 font-medium">Transfer Fee</span>
                    <span className="text-green-600 font-bold">
                      {transferState.fee === 0
                        ? 'FREE'
                        : `${transferState.fee} ${transferState.sendCurrency}`}
                    </span>
                  </div>

                  <div className="h-[1px] bg-slate-200 my-2"></div>

                  <div className="flex justify-between text-sm">
                    <span className="text-slate-900 font-bold">Total to Pay</span>
                    <span className="text-slate-900 font-extrabold">
                      {transferState.totalSending} {transferState.sendCurrency}
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => {
                    handleSendNowFromHero();
                    if (isLoggedIn) router.push('/dashboard/send');
                  }}
                  className="w-full py-4 bg-[#E53935] text-white font-bold rounded-2xl shadow-lg shadow-red-200 hover:bg-[#D32F2F] transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
                >
                  <span>Send Money Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
