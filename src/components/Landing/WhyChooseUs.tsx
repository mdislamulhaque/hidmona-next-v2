import React from 'react';
import { Zap, Percent, ShieldCheck, Headphones, Smartphone, Globe } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-[#E53935]" />,
      title: 'Lightning Fast Delivery',
      desc: 'Mobile wallet transfers to bKash, Nagad, and M-Pesa arrive in under 60 seconds directly into recipient accounts.',
    },
    {
      icon: <Percent className="w-6 h-6 text-[#E53935]" />,
      title: 'Guaranteed Best FX Rates',
      desc: 'Lock in real-time competitive exchange rates with zero hidden markups. What you calculate is exactly what is delivered.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#E53935]" />,
      title: 'Bank-Grade Security',
      desc: 'Protected by 256-bit SSL encryption, automated anti-fraud monitoring, and licensed international compliance.',
    },
    {
      icon: <Headphones className="w-6 h-6 text-[#E53935]" />,
      title: '24/7 WhatsApp & Phone Support',
      desc: 'Our dedicated multilingual support team is available around the clock via WhatsApp, email, and live phone call.',
    },
    {
      icon: <Smartphone className="w-6 h-6 text-[#E53935]" />,
      title: 'Seamless Mobile Experience',
      desc: 'Send money, track transaction statuses in real-time, and save recipients with a few taps on any mobile device.',
    },
    {
      icon: <Globe className="w-6 h-6 text-[#E53935]" />,
      title: 'Wide Payout Network',
      desc: 'Over 100,000+ cash pickup locations and bank direct partners across East Africa, Europe, and South Asia.',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="px-3 py-1 rounded-full bg-red-100 text-[#E53935] text-xs font-extrabold uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Why Choose Hidmona Money Transfer?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Engineered for reliability, speed, and absolute financial security. Built by experts to keep your loved ones connected without exorbitant fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-5  transition-colors">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feat.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
