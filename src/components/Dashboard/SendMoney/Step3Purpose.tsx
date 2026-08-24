'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';
import { ArrowLeft, ArrowRight, Heart, Briefcase, GraduationCap, ShieldCheck, Stethoscope } from 'lucide-react';

export const Step3Purpose: React.FC = () => {
  const { transferState, updateTransferState } = useApp();

  const purposes = [
    { id: 'Family Support', label: 'Family Support / Living Expenses', icon: <Heart className="w-4 h-4 text-rose-500" /> },
    { id: 'Medical', label: 'Medical & Healthcare Expenses', icon: <Stethoscope className="w-4 h-4 text-emerald-500" /> },
    { id: 'Education', label: 'Education & School Fees', icon: <GraduationCap className="w-4 h-4 text-sky-500" /> },
    { id: 'Savings', label: 'Savings & Personal Investments', icon: <ShieldCheck className="w-4 h-4 text-amber-500" /> },
    { id: 'Business', label: 'Business & Commercial Payments', icon: <Briefcase className="w-4 h-4 text-purple-500" /> },
  ];

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
      <div className="pb-4 border-b border-slate-100">
        <h3 className="text-xl font-extrabold text-slate-900">Step 3: Reason for Transfer</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Select the primary purpose for compliance and banking regulatory records.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">
            Sending Purpose *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {purposes.map((p) => {
              const isSelected = transferState.purpose === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => updateTransferState({ purpose: p.id })}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'bg-red-50/60 border-[#E53935] shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100/60'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-white shadow-xs">{p.icon}</div>
                  <span className="text-xs font-bold text-slate-900">{p.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <button
            onClick={() => updateTransferState({ currentStep: 2 })}
            className="py-3 px-6 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={() => updateTransferState({ currentStep: 4 })}
            className="py-3.5 px-8 bg-[#E53935] hover:bg-[#D32F2F] text-white font-extrabold text-xs rounded-2xl shadow-xl shadow-red-500/20 transition-all flex items-center gap-2"
          >
            <span>Next: Review & Declare</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
