'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../../context/AppContext';
import { Lock, ShieldCheck, RefreshCw, CheckCircle2 } from 'lucide-react';

export const Step6OTP: React.FC = () => {
  const { transferState, updateTransferState, addTransaction, recipients, user, addToast } =
    useApp();

  const [otp, setOtp] = useState<string[]>(['1', '2', '3', '4', '5', '6']);
  const [timer, setTimer] = useState(60);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto focus next field
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setTimer(60);
    setOtp(['1', '2', '3', '4', '5', '6']);
    addToast({
      title: 'New OTP Sent',
      description: 'A new 6-digit code was sent to your registered mobile number.',
      type: 'info',
    });
  };

  const handleVerify = () => {
    const fullOtp = otp.join('');
    if (fullOtp.length < 6) {
      addToast({
        title: 'Incomplete Code',
        description: 'Please enter all 6 digits of the verification code.',
        type: 'error',
      });
      return;
    }

    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);

      const selectedRec = recipients.find((r) => r.id === transferState.selectedRecipientId);

      // Create completed transaction
      const newTx = addTransaction({
        senderName: user.fullName,
        recipientId: selectedRec?.id || 'rec_unknown',
        recipientName: selectedRec?.fullName || 'Recipient',
        recipientPhone: selectedRec?.phone || '',
        recipientCountry: selectedRec?.country || transferState.receiveCurrency,
        sendAmount: transferState.sendAmount,
        sendCurrency: transferState.sendCurrency,
        receiveAmount: transferState.netReceiving,
        receiveCurrency: transferState.receiveCurrency,
        deliveryMethod: transferState.deliveryMethod,
        exchangeRate: transferState.exchangeRate,
        fee: transferState.fee,
        totalPaid: transferState.totalSending,
        status: 'Completed',
        paymentMethod: `Debit Card (ending ${transferState.cardNumber.slice(-4) || '4242'})`,
        purpose: transferState.purpose,
      });

      addToast({
        title: 'Payment Successful!',
        description: `Transaction ${newTx.trackingNumber} completed successfully.`,
        type: 'success',
      });

      // Move to Step 7: Success
      updateTransferState({ currentStep: 7 });
    }, 1200);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6 max-w-lg mx-auto">
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-3xl bg-red-50 text-[#E53935] flex items-center justify-center mx-auto shadow-md">
          <Lock className="w-7 h-7" />
        </div>

        <h3 className="text-xl font-extrabold text-slate-900">Step 6: Security OTP Verification</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
          We sent a 6-digit 3D Secure verification code to your registered phone ending in{' '}
          <span className="font-bold text-slate-900">
            {user.phone ? user.phone.slice(-4) : '4567'}
          </span>
          .
        </p>

        {/* Test Hint */}
        <div className="inline-block px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-[11px] text-amber-800 font-semibold">
          💡 Demo Mode: Pre-filled with test code <span className="font-extrabold">123456</span>
        </div>
      </div>

      {/* 6 Digit Inputs */}
      <div className="flex justify-center gap-2.5 my-6">
        {otp.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className="w-11 h-13 text-center text-xl font-black rounded-2xl bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white shadow-xs"
          />
        ))}
      </div>

      {/* Timer & Resend */}
      <div className="text-center text-xs text-slate-500">
        {timer > 0 ? (
          <p>
            Resend code in <span className="font-bold text-slate-900">{timer}s</span>
          </p>
        ) : (
          <button
            onClick={handleResend}
            className="text-[#E53935] font-bold hover:underline inline-flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Resend OTP Code</span>
          </button>
        )}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleVerify}
        disabled={isVerifying}
        className="w-full py-4 px-6 bg-[#E53935] hover:bg-[#D32F2F] text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-red-500/20 transition-all flex items-center justify-center gap-2"
      >
        {isVerifying ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span>Verifying Payment...</span>
          </>
        ) : (
          <>
            <ShieldCheck className="w-5 h-5" />
            <span>Verify & Complete Payment</span>
          </>
        )}
      </button>
    </div>
  );
};
