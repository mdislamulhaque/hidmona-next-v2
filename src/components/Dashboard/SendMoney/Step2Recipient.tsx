'use client';

import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { ArrowLeft, ArrowRight, UserPlus, Users, CheckCircle2, Building, Smartphone, MapPin } from 'lucide-react';
import { Recipient } from '../../../types';
import { AddRecipientModal } from '../AddRecipientModal';

export const Step2Recipient: React.FC = () => {
  const {
    transferState,
    updateTransferState,
    recipients,
    isAddRecipientModalOpen,
    setIsAddRecipientModalOpen,
    addToast,
  } = useApp();

  const selectedRecipient = recipients.find((r) => r.id === transferState.selectedRecipientId);

  const handleSelectRecipient = (id: string) => {
    updateTransferState({ selectedRecipientId: id });
  };

  const handleNext = () => {
    if (!transferState.selectedRecipientId) {
      addToast({
        title: 'Recipient Required',
        description: 'Please select a recipient or add a new one to proceed.',
        type: 'error',
      });
      return;
    }
    updateTransferState({ currentStep: 3 });
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">Step 2: Recipient Information</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose a saved recipient or add a new contact for payout.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Dropdown Selector Row */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Select Recipient
          </label>
          <div className="flex items-center gap-2">
            <select
              value={transferState.selectedRecipientId || ''}
              onChange={(e) => handleSelectRecipient(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E53935]"
            >
              <option value="" disabled>
                -- Choose Recipient --
              </option>
              {recipients.map((rec) => (
                <option key={rec.id} value={rec.id}>
                  {rec.fullName} ({rec.country} • {rec.deliveryMethod})
                </option>
              ))}
            </select>

            {/* Integrated Add Recipient Modal Trigger Icon Button */}
            <button
              type="button"
              onClick={() => setIsAddRecipientModalOpen(true)}
              className="p-3.5 rounded-2xl bg-[#E53935] hover:bg-[#D32F2F] text-white transition-colors shrink-0 shadow-md shadow-red-500/20"
              title="Add New Recipient"
            >
              <UserPlus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Selected Recipient Preview Card */}
        {selectedRecipient ? (
          <div className="p-5 rounded-2xl bg-red-50/50 border border-red-100 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#E53935] text-white font-black flex items-center justify-center text-sm shadow">
                  {selectedRecipient.fullName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900">
                    {selectedRecipient.fullName}
                  </h4>
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#E53935]" />
                    {selectedRecipient.country} • {selectedRecipient.phone}
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                Verified Recipient
              </span>
            </div>

            <div className="pt-2 border-t border-red-100/80 text-xs text-slate-700 space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery Channel:</span>
                <span className="font-bold text-slate-900">{selectedRecipient.deliveryMethod}</span>
              </div>
              {selectedRecipient.bankName && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Bank & Account:</span>
                  <span className="font-bold text-slate-900">
                    {selectedRecipient.bankName} ({selectedRecipient.accountNumber})
                  </span>
                </div>
              )}
              {selectedRecipient.mobileWalletNumber && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Mobile Wallet Number:</span>
                  <span className="font-bold text-slate-900 font-mono">
                    {selectedRecipient.mobileWalletNumber}
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-8 text-center bg-slate-50 border border-slate-200/80 rounded-2xl">
            <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs text-slate-500">
              No recipient selected yet. Choose one from the dropdown or click the Red '+' button to add.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <button
            onClick={() => updateTransferState({ currentStep: 1 })}
            className="py-3 px-6 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            className="py-3.5 px-8 bg-[#E53935] hover:bg-[#D32F2F] text-white font-extrabold text-xs rounded-2xl shadow-xl shadow-red-500/20 transition-all flex items-center gap-2"
          >
            <span>Next: Transfer Purpose</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Add Recipient Modal Modal */}
      <AddRecipientModal
        isOpen={isAddRecipientModalOpen}
        onClose={() => setIsAddRecipientModalOpen(false)}
        onSuccessSelect={(newRec) => {
          updateTransferState({ selectedRecipientId: newRec.id });
        }}
      />
    </div>
  );
};
