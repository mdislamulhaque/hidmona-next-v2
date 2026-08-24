'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  MessageSquare,
  Mail,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { Language } from '../types';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import ThemeToggle from './Common/ThemeToggle';

export const Header: React.FC = () => {
  const router = useRouter();

  const {
    viewMode,
    setViewMode,
    setAuthModal,
    isLoggedIn,
    logout,
    language,
    setLanguage,
  } = useApp();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track active section for highlight
  const [activeSection, setActiveSection] = useState<string>('hero');

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'services', label: 'Services' },
    { id: 'debit-card', label: 'Debit Card' },
    { id: 'locations', label: 'Location' },
    { id: 'contact', label: 'Contact Us' },
  ];

  // Languages
  const languages: {
    code: Language;
    label: string;
    country: string;
  }[] = [
    {
      code: 'EN',
      label: 'English (EN)',
      country: 'gb',
    },
    {
      code: 'FR',
      label: 'French (FR)',
      country: 'fr',
    },
    {
      code: 'ES',
      label: 'Spanish (ES)',
      country: 'es',
    },
    {
      code: 'DE',
      label: 'German (DE)',
      country: 'de',
    },
    {
      code: 'AR',
      label: 'Arabic (AR)',
      country: 'sa',
    },
  ];

  // Active language
  const activeLang =
    languages.find((l) => l.code === language) || languages[0];

  // Dynamic FlagCDN URL
  const getFlagUrl = (country: string, width = 40) =>
    `https://flagcdn.com/w${width}/${country}.png`;

  // Detect active section on scroll
  useEffect(() => {
    if (viewMode !== 'landing') return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const item of navItems) {
        const element = document.getElementById(item.id);

        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (
            scrollPosition >= top &&
            scrollPosition < top + height
          ) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [viewMode]);

  // Scroll to section
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);

    const performScroll = () => {
      const el = document.getElementById(id);

      if (el) {
        el.scrollIntoView({
          behavior: 'smooth',
        });
      }
    };

    if (viewMode !== 'landing') {
      setViewMode('landing');

      setTimeout(performScroll, 100);
    } else {
      performScroll();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 backdrop-blur-md text-slate-900 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 shadow-sm transition-colors">

      {/* =========================================================
          Top Micro Bar
      ========================================================= */}
      <div className="bg-slate-50 dark:bg-slate-800 py-1.5 px-4 sm:px-8 text-xs border-b border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">

            <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>

              Live Rates Active
            </span>

            <span className="hidden md:inline text-slate-500 font-medium">
              ⚡ Guaranteed 0% Hidden Fees • 256-Bit SSL Encrypted
            </span>

          </div>

          <div className="flex items-center gap-4">

            {/* WhatsApp */}
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700 font-bold transition-colors"
              title="Chat with Hidmona Support on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-emerald-600/20" />

              <span className="hidden sm:inline">
                WhatsApp Support
              </span>
            </a>

            {/* Email */}
            <a
              href="mailto:support@hidmona.com"
              className="flex items-center gap-1.5 hover:text-slate-900 transition-colors text-slate-500 font-medium"
            >
              <Mail className="w-3.5 h-3.5" />

              <span className="hidden sm:inline">
                support@hidmona.com
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* =========================================================
          Main Navbar
      ========================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">

        {/* Brand Logo */}
        <div
          onClick={() => {
            setViewMode('landing');
            scrollToSection('hero');
          }}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <Image
            src="/logo.png"
            alt="Hidmona Logo"
            width={150}
            height={150}
          />
        </div>

        {/* =====================================================
            Center Desktop Links
        ===================================================== */}
        <nav className="hidden lg:flex items-center gap-8">

          {navItems.map((item) => {
            const isActive =
              viewMode === 'landing' &&
              activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm transition-all py-1 ${
                  isActive
                    ? 'font-bold text-[#E53935] border-b-2 border-[#E53935]'
                    : 'font-medium text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}

        </nav>

        {/* =====================================================
            Right Controls
        ===================================================== */}
        <div className="flex items-center gap-4">

          {/* =================================================
              Language Toggler
          ================================================= */}
          <div className="relative">

            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1.5 border border-slate-200 cursor-pointer hover:bg-slate-200/70 transition-colors"
            >

              {/* Dynamic Flag */}
              <img
                src={getFlagUrl(activeLang.country, 40)}
                alt={activeLang.label}
                className="w-5 h-4 object-cover rounded-sm"
              />

              {/* Language Code */}
              <span className="text-xs font-bold text-slate-700 uppercase">
                {activeLang.code}
              </span>

              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />

            </button>

            {/* Language Dropdown */}
            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden py-1 z-50">

                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
                  Select Language
                </div>

                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between transition-colors ${
                      language === l.code
                        ? 'bg-red-50 text-[#E53935] font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >

                    {/* Flag + Language */}
                    <span className="flex items-center gap-2">

                      <img
                        src={getFlagUrl(l.country, 40)}
                        alt={l.label}
                        className="w-5 h-4 object-cover rounded-sm"
                      />

                      {l.label}

                    </span>

                    {/* Active Check */}
                    {language === l.code && (
                      <span className="text-[#E53935]">
                        ✓
                      </span>
                    )}

                  </button>
                ))}

              </div>
            )}

          </div>
          {/* theme toggle */}
          <ThemeToggle />

          {/* =================================================
              Auth Controls / Dashboard
          ================================================= */}
          {isLoggedIn ? (

            <div className="flex items-center gap-2">

              {/* Dashboard */}
              <button
                onClick={() => {
                  setViewMode('dashboard');
                  router.push('/dashboard');
                }}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#E53935] text-white text-sm font-bold rounded-lg shadow-md shadow-red-200 hover:bg-[#D32F2F] transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />

                <span className="hidden sm:inline">
                  Dashboard
                </span>
              </button>

              {/* Logout */}
              <button
                onClick={logout}
                title="Sign Out"
                className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>

            </div>

          ) : (

            <div className="hidden sm:flex items-center gap-3">

              {/* Login */}
              <button
                onClick={() => setAuthModal('login')}
                className="px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                Log In
              </button>

              {/* Sign Up */}
              <button
                onClick={() => setAuthModal('signup')}
                className="px-6 py-2.5 bg-[#E53935] text-white text-sm font-bold rounded-lg shadow-md shadow-red-200 hover:bg-[#D32F2F] transition-all cursor-pointer"
              >
                Sign Up
              </button>

            </div>

          )}

          {/* =================================================
              Mobile Menu Toggle
          ================================================= */}
          <button
            onClick={() =>
              setIsMobileMenuOpen(!isMobileMenuOpen)
            }
            className="lg:hidden p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

        </div>
      </div>

      {/* =========================================================
          Mobile Drawer
      ========================================================= */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 p-4 space-y-3">

          {/* Mobile Navigation */}
          <nav className="flex flex-col gap-2 font-medium text-sm text-slate-700">

            {navItems.map((item) => {

              const isActive =
                viewMode === 'landing' &&
                activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left py-2 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-red-50 font-bold text-[#E53935]'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              );

            })}

          </nav>

          {/* Mobile Auth */}
          {!isLoggedIn && (
            <div className="pt-2 border-t border-slate-100 flex gap-2">

              {/* Login */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setAuthModal('login');
                }}
                className="flex-1 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-semibold text-sm text-center hover:bg-slate-50"
              >
                Log In
              </button>

              {/* Sign Up */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setAuthModal('signup');
                }}
                className="flex-1 py-2.5 rounded-lg bg-[#E53935] text-white font-bold text-sm text-center shadow-md shadow-red-200 hover:bg-[#D32F2F]"
              >
                Sign Up
              </button>

            </div>
          )}

        </div>
      )}

    </header>
  );
};