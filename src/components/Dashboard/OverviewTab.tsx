'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext';
import {
  Send,
  Users,
  History,
  TrendingUp,
  ArrowUpRight,
  Eye,
  CheckCircle2,
  Clock,
  Plus,
} from 'lucide-react';

export const OverviewTab: React.FC = () => {
  const {
    transactions,
    recipients,
    setSelectedTxForDetail,
    setIsAddRecipientModalOpen,
  } = useApp();
  const router = useRouter();

  const totalSentSEK = transactions.reduce((acc, t) => acc + (t.sendAmount || 0), 0);
  const activeRecipientsCount = recipients.length;
  const totalTxCount = transactions.length;

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Top Banner & Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Stat 1: Total Sent */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Sent Balance
            </span>
            <div className="p-2.5 rounded-2xl bg-red-50 text-[#E53935]">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-900">{totalSentSEK.toLocaleString()} SEK</h3>
          <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            100% Guaranteed FX Rate
          </p>
        </div>

        {/* Stat 2: Active Recipients */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Saved Recipients
            </span>
            <div className="p-2.5 rounded-2xl bg-sky-50 text-sky-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-900">{activeRecipientsCount}</h3>
          <button
            onClick={() => router.push('/dashboard/recipients')}
            className="text-xs font-bold text-[#E53935] hover:underline mt-1 block"
          >
            Manage Recipients →
          </button>
        </div>

        {/* Stat 3: Total Transactions */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Transfers
            </span>
            <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-600">
              <History className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-900">{totalTxCount}</h3>
          <button
            onClick={() => router.push('/dashboard/transactions')}
            className="text-xs font-bold text-[#E53935] hover:underline mt-1 block"
          >
            View History →
          </button>
        </div>

        {/* Stat 4: Quick Action CTA */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-xl flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#E53935] uppercase tracking-wider">
              Express Transfer
            </span>
            <h4 className="text-lg font-bold mt-1">Send Money Now</h4>
          </div>

          <button
            onClick={() => router.push('/dashboard/send')}
            className="w-full py-2.5 px-4 bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-4"
          >
            <Send className="w-4 h-4" />
            <span>Start Transfer</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Recent Transactions Table & Quick Recipients */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table Column */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-md p-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">Recent Transactions</h3>
              <p className="text-xs text-slate-500">
                Latest money transfers and instant mobile wallet payouts.
              </p>
            </div>

            <button
              onClick={() => router.push('/dashboard/transactions')}
              className="text-xs font-bold text-[#E53935] hover:underline"
            >
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-extrabold uppercase text-slate-400">
                  <th className="pb-3 font-extrabold">Recipient</th>
                  <th className="pb-3 font-extrabold">Sent Amount</th>
                  <th className="pb-3 font-extrabold">Received</th>
                  <th className="pb-3 font-extrabold">Status</th>
                  <th className="pb-3 font-extrabold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5">
                      <div className="font-bold text-slate-900">{tx.recipientName}</div>
                      <div className="text-[11px] text-slate-400">{tx.deliveryMethod}</div>
                    </td>

                    <td className="py-3.5 font-bold text-slate-900">
                      {tx.sendAmount} {tx.sendCurrency}
                    </td>

                    <td className="py-3.5 font-bold text-emerald-700">
                      {tx.receiveAmount} {tx.receiveCurrency}
                    </td>

                    <td className="py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          tx.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>

                    <td className="py-3.5 text-right">
                      <button
                        onClick={() => setSelectedTxForDetail(tx)}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                        title="View Receipt"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Panel: Saved Recipients Quick Panel */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="text-base font-extrabold text-slate-900">Quick Send</h3>
              <button
                onClick={() => setIsAddRecipientModalOpen(true)}
                className="p-1.5 rounded-xl bg-red-50 text-[#E53935] hover:bg-red-100 transition-colors"
                title="Add Recipient"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {recipients.slice(0, 4).map((rec) => (
                <div
                  key={rec.id}
                  onClick={() => router.push('/dashboard/send')}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-200 hover:bg-red-50/20 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-800 font-bold flex items-center justify-center text-xs group-hover:bg-[#E53935] group-hover:text-white transition-colors">
                      {rec.fullName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{rec.fullName}</h4>
                      <p className="text-[11px] text-slate-500">
                        {rec.country} • {rec.deliveryMethod}
                      </p>
                    </div>
                  </div>

                  <Send className="w-4 h-4 text-slate-400 group-hover:text-[#E53935] transition-colors" />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4">
            <button
              onClick={() => router.push('/dashboard/recipients')}
              className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors text-center"
            >
              View All {recipients.length} Recipients
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
