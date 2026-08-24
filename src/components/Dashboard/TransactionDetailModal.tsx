'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Printer, Download, CheckCircle2, ShieldCheck, Clock, AlertTriangle } from 'lucide-react';
import { Transaction } from '../../types';
import { getReceiptDetails, downloadReceiptPDF, printReceipt } from '../../utils/receiptGenerator';

interface TransactionDetailModalProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({
  transaction,
  onClose,
}) => {
  const { addToast } = useApp();

  if (!transaction) return null;

  const details = getReceiptDetails(transaction);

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 my-8">
        {/* Printable Section */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Top Receipt Bar */}
          <div className="flex items-start justify-between border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#E53935] flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                H
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">
                  Hidmona Money Transfer
                </h3>
                <span className="text-xs text-slate-500">Official Transfer Receipt</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-between bg-slate-50 border border-slate-200/80 p-4 rounded-2xl">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Tracking Number
              </span>
              <span className="text-base font-extrabold font-mono text-slate-900">
                {transaction.trackingNumber}
              </span>
            </div>

            <span
              className={`px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 ${
                transaction.status === 'Completed'
                  ? 'bg-emerald-100 text-emerald-800'
                  : transaction.status === 'Pending'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {transaction.status}
            </span>
          </div>

          {/* Money Breakdown Grid */}
          <div className="grid grid-cols-2 gap-4 bg-red-50/50 border border-red-100 p-4 rounded-2xl text-xs">
            <div>
              <span className="text-slate-500 block mb-0.5">Amount Sent</span>
              <span className="text-base font-extrabold text-slate-900">
                {transaction.sendAmount} {transaction.sendCurrency}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block mb-0.5">Recipient Receives</span>
              <span className="text-base font-extrabold text-emerald-700">
                {transaction.receiveAmount} {transaction.receiveCurrency}
              </span>
            </div>
          </div>

          {/* Transaction Details Table */}
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Sender Name</span>
              <span className="font-bold text-slate-900">{transaction.senderName}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Recipient Name</span>
              <span className="font-bold text-slate-900">{transaction.recipientName}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Recipient Phone</span>
              <span className="font-bold text-slate-900">{transaction.recipientPhone}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Payout Delivery Method</span>
              <span className="font-bold text-slate-900">{transaction.deliveryMethod}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Locked FX Exchange Rate</span>
              <span className="font-bold text-slate-900">
                1 {transaction.sendCurrency} = {transaction.exchangeRate}{' '}
                {transaction.receiveCurrency}
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Transfer Fee</span>
              <span className="font-bold text-slate-900">
                {transaction.fee} {transaction.sendCurrency}
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Payment Method</span>
              <span className="font-bold text-slate-900">{transaction.paymentMethod}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Purpose of Transfer</span>
              <span className="font-bold text-slate-900">{transaction.purpose}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Date & Time</span>
              <span className="font-bold text-slate-900">{transaction.date}</span>
            </div>
          </div>

          {/* Footer security stamp */}
          <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-slate-400 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Secured with 256-Bit SSL Encryption • FINMA Regulated</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-white"
          >
            Close
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2.5 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
