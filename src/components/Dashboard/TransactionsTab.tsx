'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Filter, Eye, Trash2, History, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { TransactionStatus } from '../../types';

export const TransactionsTab: React.FC = () => {
  const { transactions, deleteTransaction, setSelectedTxForDetail } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TransactionStatus>('All');

  const filteredTransactions = transactions.filter((tx) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      tx.trackingNumber.toLowerCase().includes(q) ||
      tx.recipientName.toLowerCase().includes(q) ||
      tx.recipientPhone.toLowerCase().includes(q) ||
      tx.purpose.toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' || tx.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <History className="w-5 h-5 text-[#E53935]" />
            Transaction Audit & History
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Full audit log of all completed and pending international transfers.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex items-center gap-3 w-full sm:w-auto flex-1">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Tracking ID (e.g. HID-88492019), recipient name or phone..."
            className="w-full bg-transparent text-xs font-medium text-slate-900 focus:outline-none"
          />
        </div>

        {/* Status Dropdown */}
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-extrabold uppercase text-slate-500">
                <th className="p-4">Tracking ID</th>
                <th className="p-4">Recipient</th>
                <th className="p-4">Sent Amount</th>
                <th className="p-4">Received Amount</th>
                <th className="p-4">Delivery Method</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-mono font-bold text-slate-900">{tx.trackingNumber}</td>

                    <td className="p-4 font-bold text-slate-900">
                      <div>{tx.recipientName}</div>
                      <div className="text-[11px] text-slate-400 font-normal">{tx.recipientPhone}</div>
                    </td>

                    <td className="p-4 font-bold text-slate-900">
                      {tx.sendAmount} {tx.sendCurrency}
                    </td>

                    <td className="p-4 font-bold text-emerald-700">
                      {tx.receiveAmount} {tx.receiveCurrency}
                    </td>

                    <td className="p-4 text-slate-700 font-medium">{tx.deliveryMethod}</td>

                    <td className="p-4 text-slate-500 font-medium">{tx.date}</td>

                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          tx.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : tx.status === 'Pending'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedTxForDetail(tx)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                          title="View Receipt"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => deleteTransaction(tx.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#E53935] transition-colors"
                          title="Delete / Cancel Record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
