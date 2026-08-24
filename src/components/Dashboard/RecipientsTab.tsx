'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Plus, Edit, Trash2, Eye, Users, Phone, MapPin, Building, Smartphone } from 'lucide-react';
import { Recipient } from '../../types';
import { AddRecipientModal } from './AddRecipientModal';

export const RecipientsTab: React.FC = () => {
  const { recipients, deleteRecipient, setIsAddRecipientModalOpen, isAddRecipientModalOpen } =
    useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [editingRecipient, setEditingRecipient] = useState<Recipient | null>(null);

  const filteredRecipients = recipients.filter((rec) => {
    const q = searchQuery.toLowerCase();
    return (
      rec.fullName.toLowerCase().includes(q) ||
      rec.phone.toLowerCase().includes(q) ||
      rec.country.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Add Recipient CTA */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#E53935]" />
            Saved Recipients
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage saved bank accounts, mobile wallets, and cash pickup contacts.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingRecipient(null);
            setIsAddRecipientModalOpen(true);
          }}
          className="py-3 px-5 bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-xs rounded-2xl shadow-lg shadow-red-500/20 transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add New Recipient</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search recipients by name, phone number, or country..."
          className="w-full bg-transparent text-xs font-medium text-slate-900 focus:outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-slate-400 hover:text-slate-600 font-bold"
          >
            Clear
          </button>
        )}
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-extrabold uppercase text-slate-500">
                <th className="p-4">Recipient Name</th>
                <th className="p-4">Country</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Payout Method & Details</th>
                <th className="p-4">Date Added</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredRecipients.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No recipients found matching "{searchQuery}".
                  </td>
                </tr>
              ) : (
                filteredRecipients.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-bold text-slate-900">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-800 font-bold flex items-center justify-center text-xs border border-slate-200">
                          {rec.fullName.charAt(0)}
                        </div>
                        <div>
                          <div>{rec.fullName}</div>
                          {rec.email && <div className="text-[11px] text-slate-400 font-normal">{rec.email}</div>}
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-semibold text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{rec.country}</span>
                      </div>
                    </td>

                    <td className="p-4 font-mono text-slate-800 font-semibold">{rec.phone}</td>

                    <td className="p-4">
                      <span className="font-bold text-slate-900 block">{rec.deliveryMethod}</span>
                      <span className="text-[11px] text-slate-500">
                        {rec.accountNumber
                          ? `Acc: ${rec.accountNumber} (${rec.bankName || 'Bank'})`
                          : rec.mobileWalletNumber
                          ? `Wallet: ${rec.mobileWalletNumber}`
                          : 'Cash Counter Pickup'}
                      </span>
                    </td>

                    <td className="p-4 text-slate-500 font-medium">{rec.createdAt}</td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setEditingRecipient(rec);
                            setIsAddRecipientModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                          title="Edit Recipient"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => deleteRecipient(rec.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#E53935] transition-colors"
                          title="Delete Recipient"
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

      {/* Shared Modal for Add or Edit */}
      <AddRecipientModal
        isOpen={isAddRecipientModalOpen}
        onClose={() => {
          setIsAddRecipientModalOpen(false);
          setEditingRecipient(null);
        }}
        editRecipient={editingRecipient}
      />
    </div>
  );
};
