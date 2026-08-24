'use client';

import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { ArrowRight, ChevronDown, Info, RefreshCw, ArrowLeftRight } from 'lucide-react';
import { SUPPORTED_CURRENCIES } from '../../../data/currencies';
import { SearchableCountrySelect } from '../../Common/SearchableCountrySelect';

export const Step1Details: React.FC = () => {
  const { transferState, updateTransferState, ratesLoading, refreshRates, addToast } = useApp();
  const [isBreakdownExpanded, setIsBreakdownExpanded] = useState(true);

  const sendCurrencies = SUPPORTED_CURRENCIES.filter((c) => c.type === 'send' || c.type === 'both');
  const receiveCurrencies = SUPPORTED_CURRENCIES.filter((c) => c.type === 'receive' || c.type === 'both');

  const activeReceiveCurrencyObj =
    SUPPORTED_CURRENCIES.find((c) => c.code === transferState.receiveCurrency) ||
    receiveCurrencies[0];

  const availableDeliveryMethods = activeReceiveCurrencyObj.deliveryMethods;

  const handleNext = () => {
    if (transferState.sendAmount <= 0) {
      addToast({
        title: 'Invalid Amount',
        description: 'Please enter an amount greater than zero.',
        type: 'error',
      });
      return;
    }

    updateTransferState({ currentStep: 2 });
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">Step 1: Transfer Details</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Select sending & receiving amounts with real-time guaranteed exchange rates.
          </p>
        </div>

        <button
          onClick={() => refreshRates()}
          className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold flex items-center gap-1"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${ratesLoading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="space-y-4">
        {/* You Send */}
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>You Send</span>
            <span>Sending From</span>
          </div>
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-2.5 focus-within:ring-2 focus-within:ring-[#E53935] focus-within:bg-white transition-all">
            <input
              type="number"
              min="10"
              value={transferState.sendAmount}
              onChange={(e) =>
                updateTransferState({ sendAmount: Math.max(0, Number(e.target.value)) })
              }
              className="w-full bg-transparent text-2xl font-black px-3 text-slate-900 focus:outline-none"
            />

            <div className="shrink-0 border-l border-slate-200 pl-2">
              <SearchableCountrySelect
                value={transferState.sendCurrency}
                onChange={(code) => updateTransferState({ sendCurrency: code })}
                label="Sending From (Country / Currency)"
                buttonClassName="bg-white border-slate-200 shadow-none py-2 px-3"
              />
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center -my-2 relative z-20">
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
            className="w-9 h-9 bg-[#E53935] hover:bg-[#D32F2F] active:scale-95 transition-all rounded-full flex items-center justify-center text-white cursor-pointer shadow-md border-2 border-white"
            title="Swap Sending & Receiving Countries"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        {/* Recipient Receives */}
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>Recipient Receives</span>
            <span>Receiving In</span>
          </div>
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-2.5 focus-within:ring-2 focus-within:ring-[#E53935] focus-within:bg-white transition-all">
            <input
              type="number"
              readOnly
              value={transferState.receiveAmount}
              className="w-full bg-transparent text-2xl font-black px-3 text-emerald-700 focus:outline-none cursor-default"
            />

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
                buttonClassName="bg-white border-slate-200 shadow-none py-2 px-3"
              />
            </div>
          </div>
        </div>

        {/* Delivery Method Dropdown */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Delivery Method
          </label>
          <div className="relative">
            <select
              value={transferState.deliveryMethod}
              onChange={(e) => updateTransferState({ deliveryMethod: e.target.value as any })}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 pr-10 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#E53935]"
            >
              {availableDeliveryMethods.map((method) => (
                <option key={method} value={method}>
                  {method === 'bKash / Nagad' ? '⚡ ' + method + ' (Instant)' : method}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Breakdown box */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2">
          <div
            onClick={() => setIsBreakdownExpanded(!isBreakdownExpanded)}
            className="flex items-center justify-between text-xs font-bold text-slate-700 cursor-pointer select-none"
          >
            <span className="flex items-center gap-1.5 text-slate-900">
              <Info className="w-3.5 h-3.5 text-[#E53935]" />
              Exchange Breakdown
            </span>
            <span className="text-[11px] text-[#E53935] hover:underline">
              {isBreakdownExpanded ? 'Hide' : 'Expand'}
            </span>
          </div>

          {isBreakdownExpanded && (
            <div className="pt-2 border-t border-slate-200/60 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Our Guaranteed FX Rate</span>
                <span className="font-bold text-slate-900">
                  1 {transferState.sendCurrency} = {transferState.exchangeRate}{' '}
                  {transferState.receiveCurrency}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Transfer Fee</span>
                <span className="font-bold text-emerald-600">
                  {transferState.fee === 0
                    ? 'FREE ($0.00)'
                    : `${transferState.fee} ${transferState.sendCurrency}`}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex justify-between font-black text-slate-900 text-sm">
                <span>Total Amount To Pay</span>
                <span>
                  {transferState.totalSending} {transferState.sendCurrency}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 flex justify-end">
          <button
            onClick={handleNext}
            className="py-3.5 px-8 bg-[#E53935] hover:bg-[#D32F2F] text-white font-extrabold text-xs rounded-2xl shadow-xl shadow-red-500/20 transition-all flex items-center gap-2"
          >
            <span>Next: Select Recipient</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
