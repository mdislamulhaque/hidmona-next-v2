'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, UserPlus, Save, Building, Smartphone, MapPin } from 'lucide-react';
import { DeliveryMethod, Recipient } from '../../types';
import { SUPPORTED_CURRENCIES } from '../../data/currencies';

interface AddRecipientModalProps {
  isOpen: boolean;
  onClose: () => void;
  editRecipient?: Recipient | null;
  onSuccessSelect?: (rec: Recipient) => void;
}

export const AddRecipientModal: React.FC<AddRecipientModalProps> = ({
  isOpen,
  onClose,
  editRecipient,
  onSuccessSelect,
}) => {
  const { addRecipient, updateRecipient } = useApp();

  const [fullName, setFullName] = useState(editRecipient?.fullName || '');
  const [email, setEmail] = useState(editRecipient?.email || '');
  const [phone, setPhone] = useState(editRecipient?.phone || '+880 ');
  const [country, setCountry] = useState(editRecipient?.country || 'Bangladesh');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(
    editRecipient?.deliveryMethod || 'bKash / Nagad'
  );
  const [accountNumber, setAccountNumber] = useState(editRecipient?.accountNumber || '');
  const [bankName, setBankName] = useState(editRecipient?.bankName || '');
  const [mobileWalletNumber, setMobileWalletNumber] = useState(
    editRecipient?.mobileWalletNumber || '+880 '
  );
  const [city, setCity] = useState(editRecipient?.city || 'Dhaka');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editRecipient) {
      updateRecipient(editRecipient.id, {
        fullName,
        email,
        phone,
        country,
        deliveryMethod,
        accountNumber,
        bankName,
        mobileWalletNumber,
        city,
      });
      onClose();
    } else {
      const created = addRecipient({
        fullName,
        email,
        phone,
        country,
        countryCode: country === 'Bangladesh' ? 'BD' : country === 'Eritrea' ? 'ER' : 'KE',
        deliveryMethod,
        accountNumber,
        bankName,
        mobileWalletNumber,
        city,
      });
      if (onSuccessSelect) {
        onSuccessSelect(created);
      }
      onClose();
    }
  };

  const countries = Array.from(new Set(SUPPORTED_CURRENCIES.map((c) => c.country)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-100 my-8">
        <div className="bg-slate-900 text-white p-6 relative flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#E53935]" />
              {editRecipient ? 'Edit Saved Recipient' : 'Add New Recipient'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Enter recipient details for seamless future money transfers.
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Recipient Full Name *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Tarikul Islam"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Country *</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]"
              >
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1712 345678"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Preferred Delivery Method *
              </label>
              <select
                value={deliveryMethod}
                onChange={(e) => setDeliveryMethod(e.target.value as DeliveryMethod)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]"
              >
                <option value="bKash / Nagad">bKash / Nagad (Instant)</option>
                <option value="Mobile Wallet">Mobile Wallet</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash Pickup">Cash Pickup</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">City / Region</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Dhaka, Asmara, Nairobi"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]"
              />
            </div>
          </div>

          {/* Conditional Delivery Detail Fields */}
          {deliveryMethod === 'Bank Transfer' ? (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Building className="w-4 h-4 text-[#E53935]" />
                Bank Account Information
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="Bank Name (e.g., Dutch-Bangla)"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs"
                />
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Account Number / IBAN"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs"
                />
              </div>
            </div>
          ) : (deliveryMethod === 'bKash / Nagad' || deliveryMethod === 'Mobile Wallet') ? (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                Mobile Wallet Account Number
              </h4>
              <input
                type="tel"
                required
                value={mobileWalletNumber}
                onChange={(e) => setMobileWalletNumber(e.target.value)}
                placeholder="Wallet Registered Number (e.g. +880 1712 345678)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs"
              />
            </div>
          ) : null}

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-3 px-6 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-xs shadow-lg shadow-red-500/20 flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{editRecipient ? 'Save Changes' : 'Save Recipient'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
