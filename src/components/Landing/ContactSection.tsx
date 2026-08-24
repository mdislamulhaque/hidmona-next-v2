import React from 'react';
import { MessageSquare, Mail, Phone, MapPin, Clock, ShieldAlert } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#E53935]/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="px-3 py-1 rounded-full bg-red-500/20 text-[#E53935] text-xs font-bold uppercase tracking-wider border border-red-500/30">
                24/7 Dedicated Support
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Need Help with Your Money Transfer?
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                Our support desk is available 24/7 to answer transfer inquiries, verify payment status, and assist with account setup in English, Swedish, Tigrinya, Arabic, and Bengali.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                {/* WhatsApp Button */}
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 transition-all flex items-center gap-2 active:scale-[0.98]"
                >
                  <MessageSquare className="w-4 h-4 fill-white/20" />
                  <span>Chat on WhatsApp</span>
                </a>

                {/* Email Support Button */}
                <a
                  href="mailto:support@hidmona.com"
                  className="py-3.5 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition-all flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email: support@hidmona.com</span>
                </a>
              </div>
            </div>

            {/* Right Contact Details Card */}
            <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 p-6 rounded-2xl space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Customer Support Hotline</h4>
                  <p className="text-slate-400 mt-0.5">+46 8 123 4567 (International Hotline)</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-800">
                <MapPin className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Headquarters</h4>
                  <p className="text-slate-400 mt-0.5">Kungsgatan 42, 111 35 Stockholm, Sweden</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-800">
                <Clock className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Operating Hours</h4>
                  <p className="text-slate-400 mt-0.5">24 Hours / 7 Days a week continuous service</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
