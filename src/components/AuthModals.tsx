'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Eye, EyeOff, Lock, X, Check, Globe, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SUPPORTED_CURRENCIES } from '../data/currencies';

export const AuthModals: React.FC = () => {
  const { authModal, setAuthModal, login, signup } = useApp();

  // Sign In local state
  const [signInEmail, setSignInEmail] = useState('alexander.wright@example.com');
  const [signInPassword, setSignInPassword] = useState('Password123!');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [otpTab, setOtpTab] = useState<'email' | 'sms'>('email');

  // Sign Up local state
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPhone, setSignUpPhone] = useState('');
  const [signUpDob, setSignUpDob] = useState('1995-06-20');
  const [signUpCountry, setSignUpCountry] = useState('Sweden');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [signUpError, setSignUpError] = useState('');

  if (!authModal) return null;

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(signInEmail, signInPassword);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignUpError('');

    if (!signUpName || !signUpEmail || !signUpPhone || !signUpPassword) {
      setSignUpError('Please fill in all required fields.');
      return;
    }

    if (signUpPassword !== signUpConfirmPassword) {
      setSignUpError('Passwords do not match.');
      return;
    }

    if (!agreeTerms) {
      setSignUpError('Please accept the Terms & Conditions.');
      return;
    }

    signup({
      fullName: signUpName,
      email: signUpEmail,
      phone: signUpPhone,
      dateOfBirth: signUpDob,
      country: signUpCountry,
    });
  };

  const countries = Array.from(new Set(SUPPORTED_CURRENCIES.map((c) => c.country)));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 my-8"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white relative">
            <button
              onClick={() => setAuthModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 p-1.5 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <div className="w-9 h-9 rounded-xl bg-[#E53935] flex items-center justify-center font-bold text-white shadow-lg shadow-red-500/30">
                H
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Hidmona</span>
            </div>

            <h3 className="text-xl font-bold">
              {authModal === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {authModal === 'login'
                ? 'Sign in to send money worldwide with guaranteed exchange rates.'
                : 'Join Hidmona for zero hidden fees and instant international transfers.'}
            </p>
          </div>

          {/* Modal Content */}
          <div className="p-6">
            {authModal === 'login' ? (
              <form onSubmit={handleSignInSubmit} className="space-y-4">
                {/* OTP Tab selection */}
                <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold text-slate-600 mb-2">
                  <button
                    type="button"
                    onClick={() => setOtpTab('email')}
                    className={`flex-1 py-2 text-center rounded-lg transition-all ${
                      otpTab === 'email'
                        ? 'bg-white text-slate-900 shadow-sm font-bold'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Email OTP Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setOtpTab('sms')}
                    className={`flex-1 py-2 text-center rounded-lg transition-all ${
                      otpTab === 'sms'
                        ? 'bg-white text-slate-900 shadow-sm font-bold'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    SMS OTP Login
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {otpTab === 'email' ? 'Email Address' : 'Registered Mobile Number'}
                  </label>
                  <input
                    type={otpTab === 'email' ? 'email' : 'tel'}
                    required
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder={
                      otpTab === 'email' ? 'name@example.com' : '+46 70 123 4567'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700">Password</label>
                    <a
                      href="#forgot"
                      onClick={(e) => e.preventDefault()}
                      className="text-xs font-semibold text-[#E53935] hover:underline"
                    >
                      Forgot?
                    </a>
                  </div>
                  <div className="relative">
                    <input
                      type={showSignInPassword ? 'text' : 'password'}
                      required
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 pr-11 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignInPassword(!showSignInPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                    >
                      {showSignInPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 bg-[#E53935] hover:bg-[#D32F2F] active:scale-[0.99] text-white font-bold rounded-xl shadow-lg shadow-red-500/20 transition-all text-sm flex items-center justify-center gap-2 mt-2"
                >
                  <Lock className="w-4 h-4" />
                  Sign In Securely
                </button>

                <div className="text-center pt-2">
                  <p className="text-xs text-slate-500">
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthModal('signup')}
                      className="font-bold text-[#E53935] hover:underline"
                    >
                      Sign Up Now
                    </button>
                  </p>
                </div>

                {/* Footer Security Badge */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Secured with 256-bit SSL Encryption</span>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignUpSubmit} className="space-y-3">
                {signUpError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
                    {signUpError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Legal Name
                  </label>
                  <input
                    type="text"
                    required
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    placeholder="e.g. Alexander Wright"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={signUpPhone}
                      onChange={(e) => setSignUpPhone(e.target.value)}
                      placeholder="+46 70 123 4567"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      required
                      value={signUpDob}
                      onChange={(e) => setSignUpDob(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Residence Country
                    </label>
                    <select
                      value={signUpCountry}
                      onChange={(e) => setSignUpCountry(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white"
                    >
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      value={signUpConfirmPassword}
                      onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 rounded text-[#E53935] focus:ring-[#E53935]"
                    />
                    <span className="text-xs text-slate-600 leading-tight">
                      I agree to the{' '}
                      <a href="#terms" className="font-semibold text-[#E53935] underline">
                        Terms & Conditions
                      </a>{' '}
                      and Privacy Policy.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-[#E53935] hover:bg-[#D32F2F] active:scale-[0.99] text-white font-bold rounded-xl shadow-lg shadow-red-500/20 transition-all text-sm flex items-center justify-center gap-2 mt-2"
                >
                  Create Account
                </button>

                <div className="text-center pt-2">
                  <p className="text-xs text-slate-500">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthModal('login')}
                      className="font-bold text-[#E53935] hover:underline"
                    >
                      Sign In
                    </button>
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Secured with 256-bit SSL Encryption</span>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
