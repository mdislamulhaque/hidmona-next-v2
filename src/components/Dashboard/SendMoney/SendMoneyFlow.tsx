'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';
import { Check } from 'lucide-react';
import { Step1Details } from './Step1Details';
import { Step2Recipient } from './Step2Recipient';
import { Step3Purpose } from './Step3Purpose';
import { Step4Review } from './Step4Review';
import { Step5Payment } from './Step5Payment';
import { Step6OTP } from './Step6OTP';
import { Step7Success } from './Step7Success';

export const SendMoneyFlow: React.FC = () => {
  const { transferState } = useApp();

  const steps = [
    { num: 1, label: 'Details' },
    { num: 2, label: 'Recipient' },
    { num: 3, label: 'Purpose' },
    { num: 4, label: 'Review' },
    { num: 5, label: 'Payment' },
    { num: 6, label: 'OTP' },
    { num: 7, label: 'Confirmation' },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Progress Steps Header Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-md">
        <div className="flex items-center justify-between relative">
          {/* Progress Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-slate-100 z-0">
            <div
              className="h-full bg-[#E53935] transition-all duration-300"
              style={{
                width: `${((transferState.currentStep - 1) / (steps.length - 1)) * 100}%`,
              }}
            />
          </div>

          {steps.map((step) => {
            const isCompleted = transferState.currentStep > step.num;
            const isCurrent = transferState.currentStep === step.num;

            return (
              <div key={step.num} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-extrabold text-xs transition-all ${
                    isCompleted
                      ? 'bg-emerald-500 text-white shadow-md'
                      : isCurrent
                      ? 'bg-[#E53935] text-white shadow-lg shadow-red-500/30 scale-110 ring-4 ring-red-100'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.num}
                </div>

                <span
                  className={`hidden sm:block text-[10px] font-bold mt-1.5 transition-colors ${
                    isCurrent ? 'text-[#E53935]' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Render Active Step Component */}
      <div>
        {transferState.currentStep === 1 && <Step1Details />}
        {transferState.currentStep === 2 && <Step2Recipient />}
        {transferState.currentStep === 3 && <Step3Purpose />}
        {transferState.currentStep === 4 && <Step4Review />}
        {transferState.currentStep === 5 && <Step5Payment />}
        {transferState.currentStep === 6 && <Step6OTP />}
        {transferState.currentStep === 7 && <Step7Success />}
      </div>
    </div>
  );
};
