import React from 'react';
import { Star, ShieldCheck, CheckCircle2, Building2, Quote, Globe, Lock, Award } from 'lucide-react';

export const TrustTestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Rohan Mehta, FCA',
      role: 'Partner, Tax Advisory Services',
      company: 'Mehta & Associates Chartered Accountants',
      avatar: 'RM',
      content:
        'AITemplate.in is by far the most mathematically reliable tax calculation engine we have used for cross-border GST and UK VAT consultations. Decimal precision is spot-on without cent round-off errors.',
      rating: 5,
    },
    {
      name: 'Sarah Jenkins',
      role: 'Founder & Managing Director',
      company: 'Nexus SaaS Global Ltd (London)',
      avatar: 'SJ',
      content:
        'Managing UK VAT MTD and US Sales Tax Nexus used to be a nightmare. AITemplate.in allows us to issue compliant multi-currency invoices with verified statutory disclaimers instantly.',
      rating: 5,
    },
    {
      name: 'Vikramaditya Shah',
      role: 'Cross-Border Ecommerce Director',
      company: 'Aura Commerce India & UAE',
      avatar: 'VS',
      content:
        'The local browser data isolation guarantee gives our legal team complete peace of mind. We process B2B invoices across AED and INR seamlessly.',
      rating: 5,
    },
  ];

  return (
    <section id="trust-testimonials-section" className="py-12 sm:py-16 space-y-12">
      {/* Live Trust Metrics Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 bg-slate-900 text-white rounded-3xl shadow-xl">
        <div className="space-y-1 border-r border-slate-800 pr-4">
          <div className="text-2xl sm:text-4xl font-black text-indigo-400">100%</div>
          <div className="text-xs font-bold text-slate-200">Floating-Point Immune</div>
          <p className="text-[11px] text-slate-400">Strict integer scale decimal rounding</p>
        </div>

        <div className="space-y-1 border-r border-slate-800 pr-4">
          <div className="text-2xl sm:text-4xl font-black text-indigo-400">14+</div>
          <div className="text-xs font-bold text-slate-200">National Tax Engines</div>
          <p className="text-[11px] text-slate-400">GST, VAT, US Sales Tax & RCM</p>
        </div>

        <div className="space-y-1 border-r border-slate-800 pr-4">
          <div className="text-2xl sm:text-4xl font-black text-indigo-400">125,000+</div>
          <div className="text-xs font-bold text-slate-200">Compliant Invoices</div>
          <p className="text-[11px] text-slate-400">Generated across worldwide ledgers</p>
        </div>

        <div className="space-y-1">
          <div className="text-2xl sm:text-4xl font-black text-emerald-400 flex items-center gap-1.5">
            <Lock className="w-6 h-6 stroke-[3]" />
            <span>256-Bit</span>
          </div>
          <div className="text-xs font-bold text-slate-200">Browser Isolation</div>
          <p className="text-[11px] text-slate-400">Zero data monetization policy</p>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
            Verified User Reviews
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Trusted by Accountants, SaaS Founders & Global Agencies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-white rounded-3xl border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic">"{item.content}"</p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <span>{item.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  </h4>
                  <p className="text-[11px] text-slate-500">{item.role}</p>
                  <p className="text-[10px] text-slate-400">{item.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
