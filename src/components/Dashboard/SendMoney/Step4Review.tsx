'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';
import { ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

export const Step4Review: React.FC = () => {
  const { transferState, updateTransferState, recipients, addToast } = useApp();

  const recipient = recipients.find((r) => r.id === transferState.selectedRecipientId);

  const handleNext = () => {
    if (!transferState.termsAgreed) {
      addToast({
        title: 'Agreement Required',
        description: 'Please accept the Terms & Conditions and compliance declarations.',
        type: 'error',
      });
      return;
    }

    updateTransferState({ currentStep: 5 });
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
      <div className="pb-4 border-b border-slate-100">
        <h3 className="text-xl font-extrabold text-slate-900">Step 4: Review & Compliance Declaration</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Review your transfer details and answer mandatory compliance questions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Your Money Information */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs">
          <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] text-[#E53935] flex items-center gap-1.5">
            <FileText className="w-4 h-4" />
            1. Your Money Information
          </h4>

          <div className="space-y-2 pt-1 border-t border-slate-200/60">
            <div className="flex justify-between">
              <span className="text-slate-500">You Send Amount:</span>
              <span className="font-extrabold text-slate-900">
                {transferState.sendAmount} {transferState.sendCurrency}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Recipient Receives:</span>
              <span className="font-extrabold text-emerald-700">
                {transferState.netReceiving} {transferState.receiveCurrency}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Exchange Rate:</span>
              <span className="font-bold text-slate-900">
                1 {transferState.sendCurrency} = {transferState.exchangeRate}{' '}
                {transferState.receiveCurrency}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Transfer Fee:</span>
              <span className="font-bold text-slate-900">
                {transferState.fee === 0 ? 'FREE' : `${transferState.fee} ${transferState.sendCurrency}`}
              </span>
            </div>

            <div className="flex justify-between pt-2 border-t border-slate-200 font-extrabold text-slate-900">
              <span>Total Payable Amount:</span>
              <span>
                {transferState.totalSending} {transferState.sendCurrency}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Recipient Information */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs">
          <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] text-[#E53935] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            2. Recipient Information
          </h4>

          <div className="space-y-2 pt-1 border-t border-slate-200/60">
            <div className="flex justify-between">
              <span className="text-slate-500">Full Name:</span>
              <span className="font-extrabold text-slate-900">{recipient?.fullName || 'N/A'}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Country:</span>
              <span className="font-bold text-slate-900">{recipient?.country || 'N/A'}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Phone Number:</span>
              <span className="font-mono font-bold text-slate-900">{recipient?.phone || 'N/A'}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Delivery Channel:</span>
              <span className="font-bold text-slate-900">{transferState.deliveryMethod}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Transfer Purpose:</span>
              <span className="font-bold text-slate-900">{transferState.purpose}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Questions */}
      <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4 text-xs">
        <h4 className="font-extrabold text-white text-sm flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#E53935]" />
          Mandatory Compliance Questions
        </h4>

        {/* Q1 */}
        <div className="space-y-1.5 pt-2 border-t border-slate-800">
          <p className="font-bold text-slate-200">1. Are you the sole legal owner of the funds being transferred?</p>
          <div className="flex gap-4">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="soleOwner"
                checked={transferState.isSoleOwner === true}
                onChange={() => updateTransferState({ isSoleOwner: true })}
                className="text-[#E53935] focus:ring-[#E53935]"
              />
              <span>Yes, I am the sole owner</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="soleOwner"
                checked={transferState.isSoleOwner === false}
                onChange={() => updateTransferState({ isSoleOwner: false })}
                className="text-[#E53935] focus:ring-[#E53935]"
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {/* Q2 */}
        <div className="space-y-1.5 pt-2 border-t border-slate-800">
          <p className="font-bold text-slate-200">2. Is this your 1st transaction from a Swiss bank account?</p>
          <div className="flex gap-4">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="swissBank"
                checked={transferState.isFirstSwissTx === true}
                onChange={() => updateTransferState({ isFirstSwissTx: true })}
                className="text-[#E53935] focus:ring-[#E53935]"
              />
              <span>Yes</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="swissBank"
                checked={transferState.isFirstSwissTx === false}
                onChange={() => updateTransferState({ isFirstSwissTx: false })}
                className="text-[#E53935] focus:ring-[#E53935]"
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {/* Terms Checkbox */}
        <div className="pt-3 border-t border-slate-800">
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={transferState.termsAgreed}
              onChange={(e) => updateTransferState({ termsAgreed: e.target.checked })}
              className="mt-0.5 rounded text-[#E53935] focus:ring-[#E53935]"
            />
            <span className="text-slate-300 leading-tight">
              I agree and accept the Hidmona Money Transfer Terms & Conditions, Privacy Policy, and Anti-Money Laundering (AML) declaration.
            </span>
          </label>
        </div>
      </div>

      {/* Navigation */}
      <div className="pt-4 flex items-center justify-between border-t border-slate-100">
        <button
          onClick={() => updateTransferState({ currentStep: 3 })}
          className="py-3 px-6 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNext}
          className="py-3.5 px-8 bg-[#E53935] hover:bg-[#D32F2F] text-white font-extrabold text-xs rounded-2xl shadow-xl shadow-red-500/20 transition-all flex items-center gap-2"
        >
          <span>Proceed to Payment</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
