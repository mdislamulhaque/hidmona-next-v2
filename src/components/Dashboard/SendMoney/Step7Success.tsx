'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';
import { CheckCircle2, Printer, Download, ArrowRight, RefreshCw, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { getReceiptDetails, downloadReceiptPDF, printReceipt } from '../../../utils/receiptGenerator';
import { useRouter } from 'next/navigation';

export const Step7Success: React.FC = () => {
  const router = useRouter();
  const {
    transferState,
    resetTransferState,
    transactions,
    setSelectedTxForDetail,
    addToast,
    userProfile,
  } = useApp();

  const latestTx = transactions[0];

  const details = getReceiptDetails({
    transferState,
    user: userProfile,
    latestTx,
  });

  const handlePrint = () => {
    printReceipt(details);
    addToast({
      title: 'Printing Receipt',
      description: `Opening print view for ${details.trackingNumber}...`,
      type: 'success',
    });
  };

  const handleDownload = () => {
    const success = downloadReceiptPDF(details);
    if (success) {
      addToast({
        title: 'Receipt PDF Downloaded',
        description: `Official receipt for ${details.trackingNumber} saved to your downloads.`,
        type: 'success',
      });
    } else {
      addToast({
        title: 'Download Failed',
        description: 'Unable to generate PDF receipt. Please try printing instead.',
        type: 'error',
      });
    }
  };

  const handleSendAgain = () => {
    resetTransferState();
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6 max-w-2xl mx-auto text-center">
      {/* Success Animated Checkmark */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20"
      >
        <CheckCircle2 className="w-12 h-12" />
      </motion.div>

      <div>
        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          Payment Verified
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
          Money Transfer Completed Successfully!
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Tracking ID:{' '}
          <span className="font-mono font-extrabold text-slate-900">
            {latestTx?.trackingNumber || 'HID-88492025'}
          </span>
        </p>
      </div>

      {/* Summary Card */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-left space-y-3 text-xs">
        <div className="flex justify-between items-center pb-3 border-b border-slate-200/80">
          <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
            Recipient
          </span>
          <span className="font-extrabold text-slate-900 text-sm">
            {latestTx?.recipientName || 'Recipient'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 py-2 bg-white p-3 rounded-xl border border-slate-200/60">
          <div>
            <span className="text-slate-400 block text-[10px]">Sent Amount</span>
            <span className="font-extrabold text-slate-900 text-sm">
              {latestTx?.sendAmount || transferState.sendAmount}{' '}
              {latestTx?.sendCurrency || transferState.sendCurrency}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Recipient Receives</span>
            <span className="font-extrabold text-emerald-700 text-sm">
              {latestTx?.receiveAmount || transferState.netReceiving}{' '}
              {latestTx?.receiveCurrency || transferState.receiveCurrency}
            </span>
          </div>
        </div>

        <div className="space-y-1.5 pt-2 text-slate-600">
          <div className="flex justify-between">
            <span>Delivery Method:</span>
            <span className="font-bold text-slate-900">{latestTx?.deliveryMethod}</span>
          </div>

          <div className="flex justify-between">
            <span>Exchange Rate:</span>
            <span className="font-bold text-slate-900">
              1 {transferState.sendCurrency} = {transferState.exchangeRate}{' '}
              {transferState.receiveCurrency}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Estimated Payout Time:</span>
            <span className="font-bold text-emerald-600">⚡ Instant (Under 60s)</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          onClick={handlePrint}
          className="py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-2"
        >
          <Printer className="w-4 h-4" />
          <span>Print Receipt</span>
        </button>

        <button
          onClick={handleDownload}
          className="py-3 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Download PDF</span>
        </button>

        <button
          onClick={handleSendAgain}
          className="py-3 px-5 rounded-2xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-xs shadow-lg shadow-red-500/20 flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Send Money Again</span>
        </button>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <button
          onClick={() => {
            resetTransferState();
            router.push('/dashboard');
          }}
          className="text-xs font-extrabold text-slate-600 hover:text-slate-900 hover:underline flex items-center justify-center gap-1 mx-auto"
        >
          <span>Return to Dashboard Overview</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
