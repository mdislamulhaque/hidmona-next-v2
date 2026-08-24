'use client';

import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { ArrowLeft, ArrowRight, CreditCard, Lock, ShieldCheck, Building2 } from 'lucide-react';

export const Step5Payment: React.FC = () => {
  const { transferState, updateTransferState, addToast } = useApp();
  const [paymentOption, setPaymentOption] = useState<'card' | 'bank'>('card');

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentOption === 'card') {
      if (!transferState.cardNumber || transferState.cardNumber.length < 12) {
        addToast({
          title: 'Card Details Required',
          description: 'Please enter a valid credit or debit card number.',
          type: 'error',
        });
        return;
      }
    }

    // Move to Step 6: OTP Verification
    updateTransferState({ currentStep: 6 });
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
      <div className="pb-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">Step 5: Payment Details</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Your Transaction Amount:{' '}
            <span className="font-extrabold text-[#E53935]">
              {transferState.totalSending} {transferState.sendCurrency}
            </span>
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>256-Bit SSL Encrypted</span>
        </div>
      </div>

      <form onSubmit={handlePay} className="space-y-5">
        {/* Payment Method Selector */}
        <div className="grid grid-cols-2 gap-3">
          <div
            onClick={() => setPaymentOption('card')}
            className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
              paymentOption === 'card'
                ? 'bg-red-50/60 border-[#E53935] shadow-xs'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <CreditCard className="w-5 h-5 text-[#E53935]" />
            <div>
              <h4 className="text-xs font-bold text-slate-900">Credit / Debit Card</h4>
              <p className="text-[10px] text-slate-500">Visa, Mastercard, Maestro</p>
            </div>
          </div>

          <div
            onClick={() => setPaymentOption('bank')}
            className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
              paymentOption === 'bank'
                ? 'bg-red-50/60 border-[#E53935] shadow-xs'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <Building2 className="w-5 h-5 text-slate-700" />
            <div>
              <h4 className="text-xs font-bold text-slate-900">Instant Bank Direct</h4>
              <p className="text-[10px] text-slate-500">SEPA / Trustly / SWIFT</p>
            </div>
          </div>
        </div>

        {paymentOption === 'card' ? (
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Cardholder Name</label>
              <input
                type="text"
                required
                value={transferState.cardName}
                onChange={(e) => updateTransferState({ cardName: e.target.value })}
                placeholder="e.g. Alexander Wright"
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E53935]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Card Number</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={transferState.cardNumber}
                  onChange={(e) => updateTransferState({ cardNumber: e.target.value })}
                  placeholder="4242 4242 4242 4242"
                  className="w-full px-4 py-3 pr-10 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E53935]"
                />
                <CreditCard className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Expiration Date</label>
                <input
                  type="text"
                  required
                  value={transferState.expiryDate}
                  onChange={(e) => updateTransferState({ expiryDate: e.target.value })}
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E53935]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Security Code (CVC)</label>
                <input
                  type="password"
                  maxLength={4}
                  required
                  value={transferState.cvc}
                  onChange={(e) => updateTransferState({ cvc: e.target.value })}
                  placeholder="***"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E53935]"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-2">
            <Building2 className="w-8 h-8 text-slate-500 mx-auto" />
            <h4 className="text-xs font-bold text-slate-900">Direct Bank Transfer Selected</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You will receive SWIFT / IBAN payment details after confirming with your 3D Secure OTP in the next step.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <button
            type="button"
            onClick={() => updateTransferState({ currentStep: 4 })}
            className="py-3 px-6 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            type="submit"
            className="py-3.5 px-8 bg-[#E53935] hover:bg-[#D32F2F] text-white font-extrabold text-xs rounded-2xl shadow-xl shadow-red-500/20 transition-all flex items-center gap-2"
          >
            <Lock className="w-4 h-4" />
            <span>
              Pay {transferState.totalSending} {transferState.sendCurrency}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};
